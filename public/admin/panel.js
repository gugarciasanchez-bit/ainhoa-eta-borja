import {proximamente} from '/avisos.js?v=2';
import {preparePhoto, photoForm} from '/galeria.js?v=2';

const element = id => document.getElementById(id);
const login = element('login');
const panel = element('panel');
const status = element('status');
const items = element('items');
const more = element('more');
const confirm = element('confirm');
confirm.setAttribute('aria-labelledby','confirm-title');
const sheetURL = 'https://docs.google.com/spreadsheets/d/1JlZ4m5YerjO337q-ZdM2u3yqN8_Kaz3KrWWe5s1fl2o/edit';
const titles = {overview:'Resumen de la boda',confirmations:'Confirmaciones de asistencia',gallery:'Galería',notifications:'Avisos a invitados',capsula:'Cápsula del tiempo',ramo:'El ramo'};
const comingSoon = {galeria:['Galería','/galeria'], quiz:['¿Cuánto nos conoces?','/cuanto-nos-conoces']};
let galleryState = 'pendiente';
const madrid = ms => new Date(ms).toLocaleString('es-ES',{timeZone:'Europe/Madrid',dateStyle:'medium',timeStyle:'short'});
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

// El modo administrador se guarda en este dispositivo: enseña en la app lo que los invitados todavía no ven.
function adminModeBox() {
  const box = document.createElement('section');
  box.className = 'admin-preview';
  const link = (label, href) => {
    const node = text('a', label);
    node.href = href;
    node.className = 'admin-link-button';
    node.onclick = () => window.modo.poner('si');
    return node;
  };
  const pages = [...window.modo.ocultas.map(({nombre, ruta}) => [nombre, ruta]), ...proximamente.filter(topic => comingSoon[topic]).map(topic => comingSoon[topic])];
  const enter = link('Ver la app completa', '/');
  enter.classList.add('is-main');
  box.append(text('h3', 'Modo administrador'),
    text('p', 'Enseña la app entera en este dispositivo, también lo que los invitados todavía no ven. Para volver aquí desde la app, toca cinco veces seguidas el logotipo.'), enter);
  if (pages.length) {
    const list = document.createElement('div');
    list.className = 'actions';
    list.append(...pages.map(([label, href]) => link(label, href)));
    box.append(text('p', 'Oculto a los invitados:'), list);
  }
  return box;
}

function renderOverview(summary,attendance) {
  const records = attendance?.items ?? [];
  const yes = records.filter(record=>record.attendance==='Sí');
  items.append(adminModeBox());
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

async function authImage(img, path) {
  try {
    const response = await request(path);
    const url = URL.createObjectURL(await response.blob());
    img.addEventListener('load', () => URL.revokeObjectURL(url), {once: true});
    img.src = url;
  } catch { img.alt = 'No se ha podido cargar'; }
}

function renderAdminGallery(data, append) {
  if (!append) {
    const bar = document.createElement('section');
    bar.className = 'admin-gallery-bar';
    const tabs = document.createElement('div');
    tabs.className = 'admin-tabs';
    for (const [value, label] of [['pendiente', `Por revisar (${data.pendientes})`], ['aprobada', `Publicadas (${data.publicadas})`]]) {
      const tab = button(label, () => { galleryState = value; load('gallery'); });
      tab.setAttribute('aria-pressed', String(galleryState === value));
      tabs.append(tab);
    }
    const file = document.createElement('input');
    file.type = 'file'; file.accept = 'image/*'; file.multiple = true; file.hidden = true;
    const upload = button('Subir fotos del fotógrafo', () => file.click());
    const progress = text('p', '');
    progress.setAttribute('role', 'status');
    file.onchange = async () => {
      const files = [...file.files];
      file.value = '';
      if (!files.length) return;
      upload.disabled = true;
      let ok = 0;
      for (const [i, selected] of files.entries()) {
        progress.textContent = `Subiendo ${i + 1} de ${files.length}…`;
        try {
          const response = await fetch('/api/admin/galeria', {method: 'POST', headers: {'Authorization': 'Bearer ' + key}, body: photoForm(await preparePhoto(selected), 'Fotógrafo')});
          if (response.ok) ok++;
        } catch {}
      }
      upload.disabled = false;
      progress.textContent = `${ok} de ${files.length} fotos publicadas en «Del fotógrafo».`;
      if (galleryState === 'aprobada') load('gallery');
    };
    bar.append(tabs, upload, file, progress);
    items.append(bar);
  }
  if (!data.items.length && !append) {
    items.append(text('p', galleryState === 'pendiente' ? 'No hay fotos pendientes de revisar.' : 'Todavía no hay fotos publicadas.'));
    return;
  }
  for (const item of data.items) {
    const card = document.createElement('article');
    card.className = 'admin-photo';
    const img = document.createElement('img');
    img.alt = 'Foto de ' + item.nombre;
    img.style.aspectRatio = `${item.ancho} / ${item.alto}`;
    authImage(img, `galeria/${item.id}/mini`);
    const actions = document.createElement('div');
    actions.className = 'actions';
    const remove = async (event, message) => {
      const control = event.currentTarget;
      if (!await askDelete(message)) return;
      control.disabled = true;
      try { await request(`galeria/${item.id}`, 'DELETE'); card.remove(); status.textContent = 'Foto eliminada.'; }
      catch { status.textContent = 'No se ha podido eliminar la foto.'; }
    };
    if (item.origen !== 'oficial' && galleryState === 'pendiente') {
      actions.append(button('Publicar', async event => {
        event.currentTarget.disabled = true;
        const control = event.currentTarget;
        try { await request(`galeria/${item.id}`, 'POST', {}); card.remove(); status.textContent = 'Foto publicada.'; }
        catch { status.textContent = 'No se ha podido publicar.'; control.disabled = false; }
      }), button('Rechazar', event => remove(event, 'La foto se borrará y no se publicará.'), 'danger'));
    } else {
      actions.append(button('Eliminar', event => remove(event, 'La foto dejará de verse en la galería y se borrará.'), 'danger'));
    }
    card.append(img, text('h3', item.nombre), text('p', (item.origen === 'oficial' ? 'Fotógrafo · ' : '') + madrid(item.creada)), actions);
    items.append(card);
  }
}

function renderAdminCapsule({apertura, enviados, mensajes}) {
  if (!mensajes) {
    const total = enviados.length;
    const box = document.createElement('section');
    box.className = 'admin-capsula';
    box.append(text('strong', total), text('h3', total === 1 ? 'mensaje guardado' : 'mensajes guardados'),
      text('p', `La cápsula está cerrada. Podréis leer los mensajes aquí a partir del ${madrid(apertura)}.`),
      text('p', 'Cada invitado puede dejar un mensaje, y cambiarlo o borrarlo hasta las 00:01 del 18 de junio de 2027.'));
    items.append(box);
    if (!total) return;
    const people = document.createElement('section');
    people.className = 'admin-enviados';
    const list = document.createElement('ul');
    for (const {nombre, actualizado} of enviados.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))) {
      const row = document.createElement('li');
      row.append(text('strong', nombre), text('span', madrid(actualizado)));
      list.append(row);
    }
    people.append(text('h3', 'Quién ha escrito'), list);
    items.append(people);
    return;
  }
  if (!mensajes.length) items.append(text('p', 'No hay mensajes en la cápsula.'));
  for (const {nombre, mensaje} of mensajes) {
    const card = document.createElement('article');
    card.className = 'admin-carta';
    card.append(text('p', mensaje), text('h3', nombre));
    items.append(card);
  }
}

function renderAdminRamo({puntuaciones}) {
  items.append(text('p', 'En la web solo se ve el apodo. Si quitas a alguien, podrá volver a entrar con otra partida.'));
  if (!puntuaciones.length) { items.append(text('p', 'Todavía no hay puntuaciones.')); return; }
  puntuaciones.forEach(({apodo, nombre, puntos, creado, partida}, index) => {
    const card = document.createElement('article'), actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Quitar', async event => {
      const control = event.currentTarget;
      if (!await askDelete(`Se quitará a «${apodo}» de la clasificación.`)) return;
      control.disabled = true;
      try { await request('ramo', 'DELETE', {partida}); await load('ramo'); status.textContent = 'Se ha quitado.'; }
      catch { status.textContent = 'No se ha podido quitar.'; control.disabled = false; }
    }, 'danger'));
    card.append(text('h3', `${index + 1}. ${apodo}`), text('p', `${puntos} puntos · ${nombre} · ${madrid(creado)}`), actions);
    items.append(card);
  });
}

async function renderNotifications(data) {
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
  const pageOptions = [['/','Inicio'],
    ['/historia','Historia'],    ['/el-gran-dia','El día'],['/calendario','Calendario'],
    ['/como-llegar','Lugar'],
    ['/confirmar','Confirmar'],['/extras','Extras'],['/reels','Filtros'],['/galeria','Galería'],['/cuanto-nos-conoces','¿Cuánto nos conoces?'],['/ramo','El ramo'],['/capsula','Cápsula del tiempo'],['/contacto','Contacto']].filter(([url]) => !window.modo.oculta(url)); // Un aviso no puede abrir una página oculta.
  form.innerHTML = `<h3>Enviar un aviso</h3>
    <label>A quién<select name="topic">
      <option value="todos">Todos los que activaron avisos</option>
      <option value="galeria">Quienes esperan la galería</option>
      <option value="quiz">Quienes esperan el quiz</option>
      <option value="autobus">Quienes esperan los horarios del autobús</option>
    </select></label>
    <label>Título<input name="title" maxlength="80" required placeholder="Ej.: Horarios del autobús"></label>
    <label>Mensaje<textarea name="body" maxlength="240" rows="3" placeholder="Ej.: Entra en Lugar para ver los puntos de salida."></textarea></label>
    <label>Al tocar el aviso se abre<select name="url">${pageOptions.map(([value,label]) => `<option value="${value}">${label}</option>`).join('')}</select></label>
    <fieldset class="admin-when"><legend>Cuándo</legend>
      <label class="admin-radio"><input type="radio" name="when" value="now" checked> Ahora</label>
      <label class="admin-radio"><input type="radio" name="when" value="later"> Programar</label>
      <input type="datetime-local" name="sendAt" hidden aria-label="Fecha y hora del envío (hora de España)">
    </fieldset>
    <div class="actions"><button type="button" data-test>Enviarme una prueba</button><button type="submit">Enviar aviso</button></div>
    <p class="muted">La prueba llega solo a este dispositivo si en él has activado los avisos desde la invitación.</p>
    <p role="status"></p>`;
  const feedback = form.querySelector('[role=status]');
  const submit = form.querySelector('[type=submit]');
  const sendAt = form.elements.sendAt;
  const topicPage = {galeria:'/galeria', quiz:'/cuanto-nos-conoces', autobus:'/como-llegar', todos:'/'};
  form.elements.topic.onchange = () => { form.elements.url.value = topicPage[form.elements.topic.value]; };
  const pad = n => String(n).padStart(2, '0');
  const localValue = date => `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  form.addEventListener('change', event => {
    if (event.target.name !== 'when') return;
    const later = form.elements.when.value === 'later';
    sendAt.hidden = !later;
    sendAt.required = later;
    if (later && !sendAt.value) { const d = new Date(Date.now() + 3600e3); d.setMinutes(0); sendAt.value = localValue(d); }
    sendAt.min = localValue(new Date());
    submit.textContent = later ? 'Programar aviso' : 'Enviar aviso';
  });
  const message = extra => ({title: form.elements.title.value, body: form.elements.body.value, url: form.elements.url.value, ...extra});
  const failure = reason => reason === 'keys' ? 'Las notificaciones aún no están configuradas en Cloudflare.'
    : reason === 'title' ? 'Escribe un título.' : reason === 'date' ? 'Elige una fecha y hora futuras.' : null;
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
  const audienceOf = topic => ({galeria:counts.galeria, quiz:counts.quiz, autobus:counts.autobus, todos:counts.total}[topic]);
  form.onsubmit = async event => {
    event.preventDefault();
    const topic = form.elements.topic.value;
    if (form.elements.when.value === 'later') {
      const when = new Date(sendAt.value).getTime();
      if (!when || when < Date.now() + 60e3) { feedback.textContent = 'Elige una fecha y hora futuras.'; return; }
      submit.disabled = true;
      try {
        const response = await fetch('/api/admin/programados', {method:'POST', headers:{'Authorization':'Bearer ' + key, 'Content-Type':'application/json'}, body: JSON.stringify(message({topic, sendAt: when}))});
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.reason || 'save');
        feedback.textContent = `Aviso programado para el ${madrid(when)}.`;
        form.elements.title.value = form.elements.body.value = '';
        await paintScheduled();
      } catch (error) {
        feedback.textContent = failure(error.message) ?? 'No se ha podido programar el aviso.';
      } finally { submit.disabled = false; }
      return;
    }
    const audience = audienceOf(topic);
    if (!audience) { feedback.textContent = 'Nadie ha activado avisos para esa opción todavía.'; return; }
    if (!window.confirm(`Se enviará el aviso a ${audience} ${audience === 1 ? 'dispositivo' : 'dispositivos'}. ¿Continuar?`)) return;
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

  const scheduled = document.createElement('section');
  scheduled.className = 'admin-scheduled';
  const audienceNames = {null:'Todos', quiz:'Esperan el quiz', galeria:'Esperan la galería', autobus:'Esperan el autobús'};
  const stateNames = {pendiente:'Programado', enviando:'Enviándose', enviado:'Enviado', cancelado:'Cancelado'};
  async function paintScheduled() {
    let list = [];
    try { list = (await (await request('programados')).json()).items; } catch {}
    scheduled.replaceChildren(text('h3','Avisos programados'));
    if (!list.length) { scheduled.append(text('p','No hay avisos programados.')); return; }
    for (const item of list) {
      const row = document.createElement('article');
      row.className = 'admin-scheduled-item is-' + item.estado;
      row.append(text('strong', item.title), text('p', item.body || ''),
        text('p', `${stateNames[item.estado]} · ${madrid(item.sendAt)} · ${audienceNames[item.topic]}` + (item.estado === 'enviado' ? ` · ${item.sent} entregados` : '')));
      if (item.estado === 'pendiente') {
        row.append(button('Cancelar', async event => {
          const control = event.currentTarget;
          if (!await askDelete('El aviso no se enviará.')) return;
          control.disabled = true;
          try { await request('programados/' + item.id, 'DELETE'); await paintScheduled(); }
          catch { status.textContent = 'No se ha podido cancelar (puede que ya se esté enviando).'; }
        }, 'danger'));
      }
      scheduled.append(row);
    }
  }
  items.append(grid, form, scheduled);
  await paintScheduled();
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
    const path = section === 'notifications' ? 'overview'
      : section === 'gallery' ? 'galeria?' + new URLSearchParams({estado: galleryState, ...(append && cursor ? {antes: cursor} : {})})
      : section;
    const data = await (await request(path)).json();
    if (current !== generation) return;
    if (section === 'overview') {
      const attendance=await request('confirmations').then(response=>response.json()).catch(()=>null);
      if (current !== generation) return;
      renderOverview(data,attendance);
    } else if (section === 'confirmations') renderAttendance(data);
    else if (section === 'notifications') await renderNotifications(data);
    else if (section === 'gallery') renderAdminGallery(data, append);
    else if (section === 'capsula') renderAdminCapsule(data);
    else if (section === 'ramo') renderAdminRamo(data);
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
element('logout').onclick = () => { window.modo.poner(null); clearSession(); };
if (key) load('overview');
