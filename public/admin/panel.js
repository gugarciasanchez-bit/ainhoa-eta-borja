import {preparePhoto} from '/extras.js?v=4';

const element = id => document.getElementById(id);
const login = element('login');
const panel = element('panel');
const status = element('status');
const items = element('items');
const more = element('more');
const confirm = element('confirm');
confirm.setAttribute('aria-labelledby','confirm-title');
const sheetURL = 'https://docs.google.com/spreadsheets/d/1JlZ4m5YerjO337q-ZdM2u3yqN8_Kaz3KrWWe5s1fl2o/edit';
const titles = {overview:'Resumen de la boda',posts:'Publicaciones de ABstagram',profiles:'Perfiles',confirmations:'Confirmaciones de asistencia'};
const sides = {borja:'Borja',ainhoa:'Ainhoa',both:'De los dos',crasher:'Me he colado'};
const relations = {family:'Familia',friends:'Amigos',work:'Compañeros de trabajo',other:'Otra relación'};
const attendanceState = {yes:'Asiste',no:'No asiste',unsure:'Sin decidir'};
const fold = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
let profileFilter = '';
let profileSearch = '';
let key = sessionStorage.getItem('wedding-admin-key') || '';
let generation = 0;
let loading = false;
let cursor;

async function request(path, method = 'GET', body) {
  const response = await fetch('/api/admin/' + path,{
    method,
    headers: {'Authorization':'Bearer ' + key, ...(body ? {'Content-Type':'application/json'} : {})},
    body: body && JSON.stringify(body),
    cache:'no-store',
  });
  if (!response.ok) throw new Error(String(response.status));
  return response;
}

function text(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function button(label, action, className = '') {
  const node = text('button',label);
  node.type = 'button';
  node.className = className;
  node.onclick = action;
  return node;
}

function clearSession() {
  generation++;
  key = '';
  sessionStorage.removeItem('wedding-admin-key');
  items.replaceChildren();
  panel.hidden = true;
  login.hidden = false;
  status.textContent = '';
  element('key').focus();
}

function askDelete(message) {
  if (confirm.open) return Promise.resolve(false);
  element('warning').textContent = message;
  confirm.returnValue = '';
  confirm.showModal();
  return new Promise(resolve => confirm.addEventListener('close',()=>resolve(confirm.returnValue === 'delete'),{once:true}));
}

function sheetLink() {
  const node = text('a','Abrir hoja de confirmaciones');
  node.className = 'button';
  node.href = sheetURL;
  node.target = '_blank';
  node.rel = 'noopener';
  return node;
}

function profileForm(item) {
  const editor=element('profile-editor');
  const form=element('edit-profile');
  const feedback=form.querySelector('[role=status]');
  feedback.textContent='';
  form.elements.name.value=item.name;
  form.elements.bio.value=item.bio || '';
  for (const [field,choices] of [['invitedBy',{borja:sides.borja,ainhoa:sides.ainhoa}],['relationship',relations]]) {
    const select=form.elements[field];
    select.replaceChildren(new Option('Sin indicar',''),...Object.entries(choices).map(([id,label])=>new Option(label,id)));
    select.value=Object.hasOwn(choices,item[field]) ? item[field] : '';
  }
  element('cancel-edit').onclick=()=>editor.close();
  form.onsubmit=async event=>{
    event.preventDefault();
    const values=Object.fromEntries(new FormData(form));
    if ([values.invitedBy,values.relationship,values.bio.trim()].filter(Boolean).length % 3 !== 0) {
      feedback.textContent='Completa la parte, la relación y la descripción, o deja esos tres campos en blanco.';
      return;
    }
    const save=form.querySelector('[type=submit]');
    save.disabled=true;
    try {
      await request('profiles/'+item.id,'POST',values);
      editor.close();
      await load('profiles');
      status.textContent='Perfil guardado.';
    } catch { feedback.textContent='No se ha podido guardar el perfil.'; }
    finally { save.disabled=false; }
  };
  editor.showModal();
}

function searchBox(label) {
  const input=document.createElement('input');
  input.type='search';
  input.placeholder=label;
  input.setAttribute('aria-label',label);
  return input;
}

function renderProfiles(data) {
  const toolbar=document.createElement('section');
  const search=searchBox('Buscar perfiles');
  const filter=document.createElement('select');
  filter.setAttribute('aria-label','Filtrar perfiles');
  filter.replaceChildren(new Option('Activos',''),new Option('Completos','complete'),new Option('Incompletos','pending'),
    new Option('Nombres repetidos','duplicates'),new Option('Eliminados','archived'));
  search.value=profileSearch;
  filter.value=profileFilter;
  toolbar.className='attendance-toolbar';
  toolbar.append(filter,search);
  const cards=document.createElement('div');
  cards.className='attendance-cards';
  const tally=new Map();
  for (const item of data.items) {
    if (item.archivedAt) continue;
    const name=fold(item.name).trim();
    tally.set(name,(tally.get(name) || 0)+1);
  }
  function paint() {
    profileSearch=search.value;
    profileFilter=filter.value;
    const term=fold(profileSearch).trim();
    const visible=data.items.filter(item=>{
      if (!!item.archivedAt !== (profileFilter==='archived')) return false;
      if (profileFilter==='complete' && !item.invitedBy) return false;
      if (profileFilter==='pending' && item.invitedBy) return false;
      if (profileFilter==='duplicates' && tally.get(fold(item.name).trim())<2) return false;
      return [item.name,sides[item.invitedBy],relations[item.relationship]].some(value=>fold(value).includes(term));
    });
    cards.replaceChildren(...visible.map(item=>makeCard('profiles',item)));
    if (!visible.length) cards.append(text('p','No hay perfiles con ese filtro.'));
  }
  search.oninput=filter.onchange=paint;
  items.append(toolbar,cards);
  paint();
}

function openResetDialog() {
  const dialog=element('reset-dialog');
  const form=element('reset-form');
  const input=form.elements.confirmation;
  const submit=form.querySelector('[type=submit]');
  const cancel=element('cancel-reset');
  const feedback=element('reset-feedback');
  let sending=false;
  form.reset();
  feedback.textContent='';
  submit.disabled=true;
  cancel.disabled=false;
  input.disabled=false;
  input.oninput=()=>{submit.disabled=input.value!=='BORRAR TODO';};
  cancel.onclick=()=>dialog.close();
  dialog.oncancel=event=>{if(sending) event.preventDefault();};
  form.onsubmit=async event=>{
    event.preventDefault();
    if (sending || input.value!=='BORRAR TODO') return;
    sending=true;
    submit.disabled=cancel.disabled=input.disabled=true;
    feedback.textContent='Borrando datos…';
    try {
      const response=await fetch('/api/admin/reset',{
        method:'POST',
        headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
        body:JSON.stringify({confirmation:input.value}),
        cache:'no-store',
      });
      const result=await response.json();
      if (!response.ok || !result.ok) {
        feedback.textContent=result.stage==='busy' ? 'Ya hay un reinicio en curso.' :
          result.stage==='app' ? 'La hoja se vació, pero no se completó el borrado en la app. Vuelve a intentarlo.' :
          'No se pudo confirmar el borrado en Google Sheets. Comprueba la hoja antes de volver a intentarlo.';
        return;
      }
      dialog.close();
      await load('overview');
      status.textContent='Datos reiniciados.';
    } catch {
      feedback.textContent='No se ha podido comprobar si terminó el reinicio. Revisa el resumen antes de volver a intentarlo.';
    } finally { sending=false; cancel.disabled=input.disabled=false; submit.disabled=input.value!=='BORRAR TODO'; }
  };
  dialog.showModal();
}

function renderOverview(summary,attendance) {
  const records = attendance?.items ?? [];
  const yes = records.filter(record=>record.attendance==='Sí');
  const grid=document.createElement('div');
  grid.className='admin-overview';
  const metrics=[
    ['Respuestas recibidas', records.length, 'confirmations'],
    ['Asisten', yes.length, 'confirmations'],
    ['No asisten', records.filter(item=>item.attendance==='No').length, 'confirmations'],
    ['Sin decidir', records.filter(item=>item.attendance==='Aún no lo sé').length, 'confirmations'],
    ['Solicitan autobús', yes.filter(item=>item.bus==='Sí').length, 'confirmations'],
    ['Solicitan alojamiento', yes.filter(item=>item.stay==='Sí').length, 'confirmations'],
    ['Dietas especiales', yes.filter(item=>item.diet==='Sí').length, 'confirmations'],
    ['Perfiles completos', summary.completed, 'profiles'],
    ['Perfiles incompletos', summary.pending, 'profiles'],
    ['Perfiles eliminados', summary.archived, 'profiles'],
  ];
  for (const [label,total,section] of metrics) {
    if (section==='confirmations' && !attendance) continue;
    const tile=button('',()=>load(section),'admin-metric');
    tile.append(text('strong',total),text('span',label));
    grid.append(tile);
  }
  items.append(grid);
  if (!attendance || attendance.partial) items.append(text('p',attendance?'Las cifras de asistencia muestran solo las respuestas disponibles en la app.':'No se han podido consultar las confirmaciones.'));
  const reset = document.createElement('details');
  reset.className = 'admin-reset';
  reset.append(text('summary','Reiniciar datos de la app'),
    text('p','Vacía los datos de todos los invitados para empezar de cero. Se conservan el diseño, el contenido de la boda y el acceso de administración.'),
    button('Preparar reinicio',openResetDialog,'danger'));
  items.append(reset);
}

function makeCard(section, item) {
  const card = document.createElement('article');
  const actions = document.createElement('div');
  actions.className = 'actions';

  async function remove(control, path, message, body, after) {
    if (!await askDelete(message)) return;
    control.disabled = true;
    try {
      await request(path,'DELETE',body);
      after();
      status.textContent = 'Se ha borrado.';
    } catch (error) {
      status.textContent = error.message === '409' ? 'La fila ha cambiado. Vuelve a abrir Confirmaciones.' : 'No se ha podido borrar.';
    } finally { control.disabled = false; }
  }

  if (section === 'posts') {
    const photo = document.createElement('img');
    photo.alt = 'Foto de la publicación';
    photo.loading = 'lazy';
    photo.src = '/api/abstagram/photo/' + item.id;
    card.append(photo,text('h3',item.author),text('p',item.caption));
    actions.append(button('Borrar publicación',event=>remove(event.currentTarget,'posts/'+item.id,
      'Se borrarán la foto, el texto, los comentarios y los me gusta de esta publicación.',undefined,()=>card.remove()),'danger'));
  } else if (section === 'profiles') {
    card.append(text('h3',item.name));
    card.append(text('p',[
      item.archivedAt ? 'Eliminado' : item.invitedBy ? 'Perfil completo' : 'Perfil incompleto',
      attendanceState[item.attendance] ?? (item.canPost ? 'Asistencia confirmada' : ''),
      item.posts===1 ? '1 publicación' : item.posts+' publicaciones',
    ].filter(Boolean).join(' · ')));
    const detail=[sides[item.invitedBy],relations[item.relationship]].filter(Boolean).join(' · ');
    if (detail) card.append(text('p',detail));
    if (item.bio) card.append(text('p',item.bio));
    if (item.archivedAt) {
      actions.append(button('Restaurar perfil',async event=>{
        const control=event.currentTarget;
        control.disabled=true;
        try {
          await request('profiles/'+item.id,'POST',{restore:true});
          await load('profiles');
          status.textContent='Perfil restaurado.';
        } catch { status.textContent='No se ha podido restaurar el perfil.'; }
        finally { control.disabled=false; }
      }));
      card.append(actions);
      return card;
    }
    const photo = document.createElement('img');
    photo.className = 'avatar';
    photo.alt = 'Foto de perfil';
    const path = 'profiles/'+item.id+'/photo';
    const removeAvatar = button('Quitar foto',event=>remove(event.currentTarget,path,'Se borrará la foto de este perfil.',undefined,()=>{
      photo.removeAttribute('src');
      photo.hidden = true;
      removeAvatar.hidden = true;
    }),'danger');
    photo.hidden = removeAvatar.hidden = !item.hasAvatar;
    async function showPhoto() {
      const response = await request(path);
      const url = URL.createObjectURL(await response.blob());
      photo.addEventListener('load',()=>URL.revokeObjectURL(url),{once:true});
      photo.addEventListener('error',()=>URL.revokeObjectURL(url),{once:true});
      photo.src = url;
      photo.hidden = removeAvatar.hidden = false;
    }
    if (item.hasAvatar) showPhoto().catch(()=>{photo.hidden=true;});
    const file = document.createElement('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.setAttribute('aria-label','Elegir foto de perfil');
    file.hidden = true;
    const upload = button('Añadir o cambiar foto',()=>file.click());
    file.onchange = async () => {
      const selected = file.files[0];
      if (!selected) return;
      upload.disabled = removeAvatar.disabled = true;
      try {
        await request(path,'POST',{photo:await preparePhoto(selected)});
        await showPhoto();
        status.textContent = 'Foto de perfil guardada.';
      } catch {
        status.textContent = 'No se ha podido guardar la foto.';
      } finally {
        upload.disabled = removeAvatar.disabled = false;
        file.value = '';
      }
    };
    card.append(photo);
    actions.append(button('Editar perfil',()=>profileForm(item)),file,upload,removeAvatar,
      button('Eliminar perfil',event=>remove(event.currentTarget,'profiles/'+item.id,
        'Se retirará el perfil de '+item.name+' y se cerrará su acceso a ABstagram. Su confirmación y sus publicaciones se conservarán. Puedes restaurar el perfil desde Eliminados.',
        undefined,()=>load('profiles')),'danger'));
  } else {
    card.append(text('h3',item.name),text('p',[item.attendance,item.phone,item.date].filter(Boolean).join(' · ')));
    const indicators=[item.bus==='Sí'?'Autobús':null,item.stay==='Sí'?'Alojamiento':null,item.diet==='Sí'?'Dieta especial':null].filter(Boolean);
    if (indicators.length) card.append(text('p',indicators.join(' · ')));
    if (item.origin) card.append(text('p','Procedencia: '+item.origin));
    if (item.dietaryNotes) card.append(text('p','Detalle alimentario: '+item.dietaryNotes));
    if (item.notes) card.append(text('p','Comentarios o canción: '+item.notes));
    if (item.revision) actions.append(button('Borrar confirmación',event=>remove(event.currentTarget,'confirmations',
      'Se borrará de la hoja de asistencia la confirmación de '+item.name+'.',{revision:item.revision},()=>card.remove()),'danger'));
  }
  card.append(actions);
  return card;
}

function renderAttendance(data) {
  const toolbar=document.createElement('section');
  const filter=document.createElement('select');
  filter.setAttribute('aria-label','Filtrar confirmaciones');
  const choices=[
    ['Todas',()=>true],
    ['Asisten',item=>item.attendance==='Sí'],
    ['No asisten',item=>item.attendance==='No'],
    ['Sin decidir',item=>item.attendance==='Aún no lo sé'],
    ['Autobús',item=>item.attendance==='Sí' && item.bus==='Sí'],
    ['Alojamiento',item=>item.attendance==='Sí' && item.stay==='Sí'],
    ['Dieta especial',item=>item.attendance==='Sí' && item.diet==='Sí'],
  ];
  choices.forEach(([label,test],index)=>{
    const option=text('option',label+' ('+data.items.filter(test).length+')');
    option.value=index;
    filter.append(option);
  });
  toolbar.className='attendance-toolbar';
  const search=searchBox('Buscar por nombre, teléfono o procedencia');
  toolbar.append(filter,search,sheetLink());
  if (data.partial) toolbar.append(text('p','Aquí se muestran las confirmaciones guardadas desde esta actualización. Para consultar la lista completa o borrar respuestas, abre la hoja.'));
  const cards=document.createElement('div');
  cards.className='attendance-cards';
  function paint() {
    const term=fold(search.value).trim();
    const matching=data.items.filter(item=>choices[Number(filter.value)][1](item) &&
      [item.name,item.phone,item.origin].some(value=>fold(value).includes(term)));
    cards.replaceChildren(...matching.map(item=>makeCard('confirmations',item)));
    if (!matching.length) cards.append(text('p','No hay confirmaciones con ese filtro.'));
  }
  filter.onchange=search.oninput=paint;
  items.append(toolbar,cards);
  paint();
}

async function load(section, append = false) {
  if (append && loading) return;
  const current = ++generation;
  loading = true;
  if (!append) {
    items.replaceChildren();
    cursor = undefined;
    element('heading').textContent = titles[section];
    panel.querySelectorAll('[data-section]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.section===section)));
  }
  more.hidden = true;
  status.textContent = 'Cargando…';
  try {
    const query = append && cursor ? '?' + new URLSearchParams({[section==='posts'?'before':'after']:cursor}) : '';
    const data = await (await request(section+query)).json();
    if (current !== generation) return;
    if (section === 'overview') {
      const attendance=await request('confirmations').then(response=>response.json()).catch(()=>null);
      if (current !== generation) return;
      renderOverview(data,attendance);
    } else if (section === 'confirmations') renderAttendance(data);
    else if (section === 'profiles') renderProfiles(data);
    else data.items.forEach(item=>items.append(makeCard(section,item)));
    cursor = data.items?.at(-1)?.id;
    more.hidden = !data.more;
    more.onclick = ()=>load(section,true);
    status.textContent = section === 'posts' && !data.items.length ? 'No hay registros.' : '';
    login.hidden = true;
    panel.hidden = false;
    sessionStorage.setItem('wedding-admin-key',key);
  } catch (error) {
    if (current !== generation) return;
    if (error.message === '401') {
      clearSession();
      status.textContent = 'La clave de administración no es válida.';
    } else if (error.message === '429') {
      status.textContent = 'Demasiados intentos. Espera 15 minutos antes de volver a probar.';
    } else if (section === 'confirmations') {
      items.replaceChildren(sheetLink());
      status.textContent = 'La lista integrada no está disponible. Puedes consultar y gestionar las respuestas en la hoja.';
    } else {
      status.textContent = 'No se ha podido cargar esta sección.';
    }
  } finally { if (current === generation) loading = false; }
}

login.onsubmit = event => {
  event.preventDefault();
  key = element('key').value.trim();
  element('key').value = '';
  load('overview');
};
panel.querySelectorAll('[data-section]').forEach(node=>node.onclick=()=>load(node.dataset.section));
element('logout').onclick = clearSession;
if (key) load('overview');
