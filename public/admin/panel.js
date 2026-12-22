const element = id => document.getElementById(id);
const login = element('login');
const panel = element('panel');
const status = element('status');
const items = element('items');
const more = element('more');
const confirm = element('confirm');
confirm.setAttribute('aria-labelledby','confirm-title');
const sheetURL = 'https://docs.google.com/spreadsheets/d/1JlZ4m5YerjO337q-ZdM2u3yqN8_Kaz3KrWWe5s1fl2o/edit';
const titles = {overview:'Resumen de la boda',confirmations:'Confirmaciones de asistencia',notifications:'Avisos a invitados'};
const fold = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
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

function searchBox(label) {
  const input=document.createElement('input');
  input.type='search';
  input.placeholder=label;
  input.setAttribute('aria-label',label);
  return input;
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
    ['Avisos activados', summary.notifications?.total ?? 0, 'notifications'],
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

  {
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

function renderNotifications(data) {
  const counts = data.notifications ?? {total:0, quiz:0, galeria:0, autobus:0};
  const grid = document.createElement('div');
  grid.className = 'admin-overview';
  for (const [label,total] of [['Avisos activados',counts.total],['Esperan el quiz',counts.quiz],['Esperan la galería',counts.galeria],['Esperan el autobús',counts.autobus ?? 0]]) {
    const tile = document.createElement('div');
    tile.className = 'admin-metric';
    tile.append(text('strong',total),text('span',label));
    grid.append(tile);
  }
  const form = document.createElement('form');
  form.className = 'admin-notify';
  const pageOptions = [['/','Inicio'],['/historia','Historia'],['/el-gran-dia','El día'],['/como-llegar','Lugar'],
    ['/confirmar','Confirmar'],['/extras','Extras'],['/galeria','Galería'],['/cuanto-nos-conoces','¿Cuánto nos conoces?'],['/contacto','Contacto']];
  form.innerHTML = `<h3>Enviar un aviso</h3>
    <label>A quién<select name="topic">
      <option value="todos">Todos los que activaron avisos</option>
      <option value="galeria">Quienes esperan la galería</option>
      <option value="quiz">Quienes esperan el quiz</option>
      <option value="autobus">Quienes esperan los horarios del autobús</option>
    </select></label>
    <label>Título<input name="title" maxlength="80" required placeholder="Ej.: ¡Ya tenemos los horarios del autobús!"></label>
    <label>Mensaje<textarea name="body" maxlength="240" rows="3" placeholder="Ej.: Entra en Lugar para ver los puntos de salida."></textarea></label>
    <label>Al tocar el aviso se abre<select name="url">${pageOptions.map(([value,label]) => `<option value="${value}">${label}</option>`).join('')}</select></label>
    <div class="actions"><button type="button" data-test>Enviarme una prueba</button><button type="submit">Enviar aviso</button></div>
    <p class="muted">La prueba llega solo a este dispositivo si en él has activado los avisos desde la invitación.</p>
    <p role="status"></p>`;
  const feedback = form.querySelector('[role=status]');
  const topicPage = {galeria:'/galeria', quiz:'/cuanto-nos-conoces', autobus:'/como-llegar', todos:'/'};
  form.elements.topic.onchange = () => { form.elements.url.value = topicPage[form.elements.topic.value]; };
  const message = extra => ({title: form.elements.title.value, body: form.elements.body.value, url: form.elements.url.value, ...extra});
  const failure = reason => reason === 'keys' ? 'Las notificaciones aún no están configuradas en Cloudflare.'
    : reason === 'title' ? 'Escribe un título.' : null;
  form.querySelector('[data-test]').onclick = async event => {
    const control = event.currentTarget;
    if (!form.elements.title.value.trim()) { feedback.textContent = 'Escribe un título para la prueba.'; return; }
    control.disabled = true;
    try {
      const registration = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration('/') : null;
      const subscription = await registration?.pushManager?.getSubscription();
      if (!subscription) { feedback.textContent = 'Este dispositivo no tiene los avisos activados. Actívalos en la invitación (por ejemplo, en Extras › Galería) desde este mismo navegador o app.'; return; }
      const result = await (await request('notificaciones','POST',message({topic:'todos', endpoint: subscription.endpoint}))).json();
      feedback.textContent = result.ok && result.sent ? 'Prueba enviada a este dispositivo.'
        : failure(result.reason) ?? (result.reason === 'device' ? 'Este dispositivo no está en la lista de avisos. Vuelve a activarlos en la invitación.' : 'No se ha podido entregar la prueba.');
    } catch { feedback.textContent = 'No se ha podido enviar la prueba.'; }
    finally { control.disabled = false; }
  };
  form.onsubmit = async event => {
    event.preventDefault();
    const topic = form.elements.topic.value;
    const audience = {galeria:counts.galeria, quiz:counts.quiz, autobus:counts.autobus, todos:counts.total}[topic];
    if (!audience) { feedback.textContent = 'Nadie ha activado avisos para esa opción todavía.'; return; }
    if (!window.confirm(`Se enviará el aviso a ${audience} ${audience === 1 ? 'dispositivo' : 'dispositivos'}. ¿Continuar?`)) return;
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    let sent = 0, failed = 0, removed = 0, after = '';
    try {
      do {
        feedback.textContent = `Enviando… ${sent} enviados`;
        const result = await (await request('notificaciones','POST',message({topic, after}))).json();
        if (!result.ok) throw new Error(result.reason || 'send');
        sent += result.sent; failed += result.failed; removed += result.removed;
        after = result.next;
      } while (after);
      feedback.textContent = `Aviso enviado a ${sent} ${sent === 1 ? 'dispositivo' : 'dispositivos'}.` +
        (failed ? ` ${failed} no se pudieron entregar${removed ? ` (${removed} ya no existían y se han quitado de la lista)` : ''}.` : '');
      form.elements.title.value = form.elements.body.value = '';
    } catch (error) {
      feedback.textContent = failure(error.message) ?? `No se ha podido terminar el envío (${sent} enviados).`;
    } finally { submit.disabled = false; }
  };
  items.append(grid, form);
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
    const data = await (await request(section === 'notifications' ? 'overview' : section)).json();
    if (current !== generation) return;
    if (section === 'overview') {
      const attendance=await request('confirmations').then(response=>response.json()).catch(()=>null);
      if (current !== generation) return;
      renderOverview(data,attendance);
    } else if (section === 'confirmations') renderAttendance(data);
    else if (section === 'notifications') renderNotifications(data);
    cursor = data.items?.at(-1)?.id;
    more.hidden = !data.more;
    more.onclick = ()=>load(section,true);
    status.textContent = '';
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
