const questions = [
  ['¿Cuándo nos conocimos?', ['6 de abril de 2013', '19 de junio de 2016', '2 de enero de 2020'], 0],
  ['¿En qué año llegó nuestro primer hogar?', ['2019', '2022', '2025'], 1],
  ['¿En qué mes fue la proposición?', ['Febrero de 2025', 'Septiembre de 2025', 'Mayo de 2025'], 2],
  ['¿Desde dónde grabamos el primer vídeo anunciando la boda?', ['Desde Pagaigoikoa', 'Desde el Hospital de Galdakao', 'Desde casa'], 1],
  ['¿Quién acababa de salir de quirófano en ese vídeo?', ['Ainhoa', 'Borja', 'Los dos'], 1],
  ['¿Cuándo os enviamos el vídeo en el que desvelamos el lugar?', ['19 de junio de 2026', '2 de enero de 2026', '19 de junio de 2025'], 0],
];

const heading = (eyebrow, title) => `<div class="page-title"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div>`;
const back = '<a class="extras-back" href="/extras">Volver a Extras</a>';
const photoChallenges = [
  "Mi primera foto con Ainhoa",
  "Mi primera foto con Borja",
  "Mi primera foto con los dos",
  "Un recuerdo de la infancia",
  "Una foto de cuando éramos adolescentes",
  "Nuestro primer viaje juntos",
  "Una escapada improvisada",
  "Una noche que acabó en anécdota",
  "La foto más graciosa que tengo",
  "Una foto que pide explicación",
  "Un look que hoy no repetiríamos",
  "Un día que nunca olvidaremos",
  "Una foto de fiesta en el pueblo",
  "Un plan al aire libre",
  "Un día de lluvia que salió bien",
  "Un brindis que merecía una foto",
  "Una foto con Lea",
  "Un momento en familia",
  "Una foto que parece de película",
  "Mi foto favorita de Ainhoa y Borja"
];
const retiredChallenges = new Set([3,5,13,14,15,16]);
const api = '/api/abstagram';

export function renderExtras(root, view) {
  if (view === 'quiz') {
    renderQuiz(root);
    requestJSON('/api/quiz/status').then(({enabled})=>{
      if (enabled && root.isConnected) renderRankedQuiz(root);
    }).catch(()=>{});
    return;
  }
  if (view === 'feed') return renderFeed(root);
  root.innerHTML = `<h1 class="extras-launcher-title">Extras</h1>
    <ul class="extras-launcher">
      <li><a href="/fotomaton">
        <span class="extras-app-icon extras-app-camera" aria-hidden="true">
          <svg viewBox="0 0 32 32"><path d="M5 10h5l2-4h8l2 4h5v15H5z"/><circle cx="16" cy="17" r="5"/><path d="M23 13h1"/></svg>
        </span><span>Fotomatón</span>
      </a></li>
      <li><a href="/cuanto-nos-conoces">
        <span class="extras-app-icon extras-app-quiz" aria-hidden="true">
          <svg viewBox="0 0 32 32"><path d="M7 6h18v16H14l-7 5z"/><path d="M13 11a3 3 0 0 1 6 0c0 2-3 2.5-3 4m0 3h.01"/></svg>
        </span><span>¿Cuánto nos conoces?</span>
      </a></li>
      <li><a href="/abstagram">
        <img class="extras-app-icon" src="/abstagram/logo.webp" alt="" width="76" height="76"><span>ABstagram</span>
      </a></li>
    </ul>`;
}

function renderRankedQuiz(root) {
  root.innerHTML = heading('NUESTRA HISTORIA','¿Cuánto nos conoces?') + back +
    `<section class="extras-panel extras-quiz"><p>10 preguntas al azar por partida. Tienes 3 intentos y tu mejor resultado aparece en la clasificación.</p>
    <button data-start type="button">Empezar partida</button><button data-rank type="button">Clasificación</button>
    <div data-game></div><p role="status"></p></section>`;
  const game=root.querySelector('[data-game]');
  const start=root.querySelector('[data-start]');
  const rank=root.querySelector('[data-rank]');
  const status=root.querySelector('[role=status]');
  let attempt;
  let answers=[];
  function question() {
    const index=answers.length;
    const entry=attempt.questions[index];
    const current=entry[document.documentElement.lang==='eu'?'eu':'es'];
    game.replaceChildren();
    const progress=document.createElement('p');
    progress.textContent=(index+1)+' / 10';
    const title=document.createElement('h2');
    title.textContent=current.question;
    const choices=document.createElement('div');
    choices.className='extras-answers';
    current.options.forEach((value,i)=>{
      const option=document.createElement('button');
      option.type='button';
      option.textContent=value;
      option.onclick=()=>{
        answers.push(i);
        if (answers.length<10) question();
        else {
          game.replaceChildren();
          const submit=document.createElement('button');
          submit.type='button';
          submit.textContent='Ver resultado';
          submit.onclick=async ()=>{
            submit.disabled=true;
            try {
              const result=await requestJSON('/api/quiz/finish',{id:attempt.id,answers});
              game.replaceChildren();
              status.textContent=result.score+' / 10 · '+(result.duration/1000).toFixed(1)+' s';
              start.disabled=rank.disabled=false;
            } catch {
              status.textContent='No se ha podido guardar el resultado.';
              submit.disabled=false;
            }
          };
          game.append(submit);
          submit.click();
        }
      };
      choices.append(option);
    });
    game.append(progress,title,choices);
  }
  start.onclick=async ()=>{
    start.disabled=rank.disabled=true;
    status.textContent='';
    try {
      attempt=await requestJSON('/api/quiz/start',{});
      answers=[];
      question();
    } catch (error) {
      status.textContent=error.message==='409'?'Has agotado tus 3 intentos.':error.message==='403'?
        'Confirma que asistirás para jugar en la clasificación.':'No se ha podido abrir el juego.';
      start.disabled=rank.disabled=false;
    }
  };
  rank.onclick=async ()=>{
    rank.disabled=true;
    try {
      const {ranking}=await requestJSON('/api/quiz/ranking');
      const list=document.createElement('ol');
      for (const row of ranking) {
        const item=document.createElement('li');
        item.textContent=row.name+' · '+row.score+'/10 · '+(row.duration/1000).toFixed(1)+' s';
        list.append(item);
      }
      game.replaceChildren(list);
      status.textContent=ranking.length?'':'Todavía no hay resultados.';
    } catch { status.textContent='Confirma que asistirás para ver la clasificación.'; }
    finally { rank.disabled=false; }
  };
}

function renderQuiz(root) {
  root.innerHTML = heading('NUESTRA HISTORIA', '¿Cuánto nos conoces?') + back +
    '<section class="extras-panel extras-quiz"></section>';
  const panel = root.querySelector('.extras-quiz');
  let index = 0;
  let score = 0;

  function showQuestion() {
    if (index === questions.length) {
      panel.innerHTML = `<p class="eyebrow">PUNTUACIÓN FINAL</p><p class="extras-score">${score} / ${questions.length}</p>
        <button type="button">Volver a jugar</button>`;
      panel.querySelector('button').onclick = () => {
        index = 0;
        score = 0;
        showQuestion();
      };
      panel.querySelector('button').focus();
      return;
    }
    const [question, answers, correct] = questions[index];
    panel.innerHTML = `<p class="eyebrow">${index + 1} / ${questions.length}</p><h2 tabindex="-1">${question}</h2>
      <div class="extras-answers">${answers.map(answer => `<button type="button">${answer}</button>`).join('')}</div>
      <p role="status" class="extras-feedback"></p><button class="extras-next" type="button" hidden>Siguiente</button>`;
    const buttons = [...panel.querySelectorAll('.extras-answers button')];
    const next = panel.querySelector('.extras-next');
    buttons.forEach((button, choice) => {
      button.onclick = () => {
        const right = choice === correct;
        if (right) score++;
        buttons.forEach(option => { option.disabled = true; });
        button.classList.add('picked');
        buttons[correct].classList.add('correct');
        panel.querySelector('.extras-feedback').textContent = right ? '¡Correcto!' : 'La respuesta correcta está marcada en verde.';
        next.hidden = false;
        next.focus();
      };
    });
    next.onclick = () => {
      index++;
      showQuestion();
    };
    panel.querySelector('h2').focus({preventScroll: true});
  }
  showQuestion();
}

export async function preparePhoto(file) {
  if (!file || file.size > 25_000_000) throw new Error('size');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d', {alpha: false});
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [.86, .73, .58, .42]) {
      const photo = canvas.toDataURL('image/jpeg', quality).split(',')[1];
      if (photo && photo.length <= 540_000) return photo;
    }
    throw new Error('size');
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function requestJSON(url, body) {
  const response = await fetch(url, body === undefined ? undefined : {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

const inviteOptions = {borja:'Borja', ainhoa:'Ainhoa'};
const inviteLabels = {...inviteOptions,both:'De los dos',crasher:'Me he colado'};
const relationOptions = {family:'Familia', friends:'Amigos', work:'Compañeros de trabajo', other:'Otra relación'};
const options = choices => Object.entries(choices).map(([key,label]) => `<option value="${key}">${label}</option>`).join('');

async function cropProfilePhoto(file, root) {
  if (file.size > 25_000_000) throw new Error('size');
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
    if (!root.isConnected) return undefined;
    const dialog = document.createElement('dialog');
    dialog.className = 'abstagram-crop';
    dialog.setAttribute('aria-labelledby','abstagram-crop-title');
    dialog.innerHTML = `<h2 id="abstagram-crop-title">Recortar foto de perfil</h2>
      <p>Arrastra la imagen para centrarla y ajusta el zoom.</p>
      <canvas width="512" height="512" tabindex="0" aria-label="Vista previa circular de la foto"></canvas>
      <label>Zoom<input type="range" min="1" max="4" step="0.02" value="1"></label>
      <form method="dialog"><button value="cancel">Cancelar</button><button value="apply">Usar este recorte</button></form>`;
    const canvas = dialog.querySelector('canvas');
    const ctx = canvas.getContext('2d',{alpha:false});
    if (!ctx) throw new Error('canvas');
    const zoom = dialog.querySelector('input');
    const size = canvas.width;
    const cover = size / Math.min(image.naturalWidth,image.naturalHeight);
    let x = 0;
    let y = 0;
    let drag;
    const clamp = (value, limit) => Math.min(limit, Math.max(-limit,value));
    function paint() {
      const scale = cover * Number(zoom.value);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      x = clamp(x,(w-size)/2);
      y = clamp(y,(h-size)/2);
      ctx.drawImage(image,(size-w)/2+x,(size-h)/2+y,w,h);
    }
    zoom.oninput = paint;
    canvas.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
      canvas.setPointerCapture(event.pointerId);
    };
    canvas.onpointermove = event => {
      if (drag?.id !== event.pointerId) return;
      const ratio = size / canvas.getBoundingClientRect().width;
      x += (event.clientX - drag.x) * ratio;
      y += (event.clientY - drag.y) * ratio;
      drag.x = event.clientX;
      drag.y = event.clientY;
      paint();
    };
    canvas.onlostpointercapture = () => { drag = undefined; };
    canvas.onkeydown = event => {
      const offset = {ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[event.key];
      if (!offset) return;
      event.preventDefault();
      x += offset[0];
      y += offset[1];
      paint();
    };
    paint();
    root.append(dialog);
    return await new Promise(resolve => {
      dialog.onclose = () => {
        const avatar = dialog.returnValue === 'apply' ? canvas.toDataURL('image/jpeg',.9).split(',')[1] : undefined;
        dialog.remove();
        resolve(avatar);
      };
      dialog.showModal();
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function profileEditor(root, profile, onSaved, onCancel) {
  root.innerHTML = `<section class="extras-panel"><h2>${profile?.complete ? 'Editar mi perfil' : 'Completa tu perfil'}</h2>
    <form class="abstagram-profile-form">
      <label>Nombre y apellidos<input name="name" maxlength="200" required autocomplete="name"></label>
      <img class="abstagram-avatar-preview" alt="Vista previa circular de la foto" hidden>
      <label class="abstagram-picker">Elegir foto de perfil<input name="avatar" type="file" accept="image/*"></label>
      <label>¿De parte de quién vienes?<select name="invitedBy" required><option value="">Elige una opción</option>${options(inviteOptions)}</select></label>
      <label>¿Qué relación tienes con nosotros?<select name="relationship" required><option value="">Elige una opción</option>${options(relationOptions)}</select></label>
      <label>Cuéntanos un poco sobre ti<textarea name="bio" rows="3" maxlength="500" required></textarea></label>
      <button type="submit">Guardar perfil</button>
      ${onCancel ? '<button data-cancel type="button">Cancelar</button>' : ''}
      <p role="status"></p>
    </form></section>`;
  const form = root.querySelector('form');
  const fields = form.elements;
  fields.name.value = profile?.name ?? '';
  fields.name.readOnly = !!profile?.canPost;
  fields.invitedBy.value = Object.hasOwn(inviteOptions,profile?.invitedBy) ? profile.invitedBy : '';
  fields.relationship.value = profile?.relationship ?? '';
  fields.bio.value = profile?.bio ?? '';
  const status = form.querySelector('[role=status]');
  const preview = form.querySelector('.abstagram-avatar-preview');
  const save = form.querySelector('[type=submit]');
  let avatar;
  if (profile?.hasAvatar) {
    preview.src = api+'/profile-photo';
    preview.hidden = false;
  }
  fields.avatar.onchange = async () => {
    const file = fields.avatar.files[0];
    fields.avatar.value = '';
    if (!file) return;
    fields.avatar.disabled = save.disabled = true;
    status.textContent = '';
    try {
      const cropped = await cropProfilePhoto(file,root);
      if (cropped) {
        avatar = cropped;
        preview.src = 'data:image/jpeg;base64,'+avatar;
        preview.hidden = false;
      }
    } catch {
      status.textContent = 'No hemos podido abrir esa imagen. Prueba con otra foto.';
    } finally { fields.avatar.disabled = save.disabled = false; }
  };
  if (onCancel) form.querySelector('[data-cancel]').onclick = onCancel;
  form.onsubmit = async event => {
    event.preventDefault();
    const values = new FormData(form);
    if (!avatar && !profile?.hasAvatar && !profile?.complete) {
      status.textContent = 'Elige una foto y confirma el recorte.';
      fields.avatar.focus();
      return;
    }
    save.disabled = true;
    try {
      await requestJSON(api+'/profile',{
        name:values.get('name').trim(), invitedBy:values.get('invitedBy'),
        relationship:values.get('relationship'), bio:values.get('bio').trim(), avatar,
      });
      onSaved();
    } catch {
      status.textContent = 'No se ha podido guardar el perfil. Revisa los campos y la foto.';
    } finally { save.disabled = false; }
  };
}

function renderChallengeBadges(container,ids) {
  for (const id of ids) {
    const label=photoChallenges[id-1];
    if (!label) continue;
    const badge=document.createElement('span');
    badge.className='abstagram-challenge';
    badge.textContent=label;
    container.append(badge);
  }
  container.hidden=!container.childElementCount;
}

function openProfileImage(root,src,caption,challengeIds=[]) {
  const dialog=document.createElement('dialog');
  dialog.className='abstagram-image-dialog';
  dialog.innerHTML='<form method="dialog"><button autofocus>Cerrar</button></form><img alt=""><div class="abstagram-challenges" hidden></div><p data-caption translate="no"></p>';
  const image=dialog.querySelector('img');
  image.src=src;
  image.alt=caption || 'Foto de perfil';
  const text=dialog.querySelector('[data-caption]');
  text.textContent=caption;
  text.hidden=!caption;
  renderChallengeBadges(dialog.querySelector('.abstagram-challenges'),challengeIds);
  dialog.onclose=()=>dialog.remove();
  root.append(dialog);
  dialog.showModal();
}

function showProfile(root,id,{mine=false,onBack,onEdit}={}) {
  root.innerHTML=`<section class="abstagram-profile">
    ${onBack?'<button type="button" class="abstagram-profile-back">← <span>Volver</span></button>':''}
    <div class="abstagram-profile-info"></div>
    <h2 class="abstagram-profile-grid-title">Publicaciones</h2>
    <div class="abstagram-profile-grid"></div>
    <p role="status"></p><button type="button" data-more hidden>Ver más fotos</button>
  </section>`;
  const panel=root.querySelector('section');
  const info=panel.querySelector('.abstagram-profile-info');
  const gallery=panel.querySelector('.abstagram-profile-grid');
  const status=panel.querySelector('[role=status]');
  const more=panel.querySelector('[data-more]');
  let before;
  if (onBack) panel.querySelector('.abstagram-profile-back').onclick=onBack;

  function renderPerson(person) {
    const row=document.createElement('div');
    row.className='abstagram-profile-heading';
    if (person.hasAvatar) {
      const avatar=document.createElement('button');
      avatar.className='abstagram-profile-avatar';
      avatar.type='button';
      avatar.setAttribute('aria-label','Ampliar foto de perfil');
      const image=new Image(88,88);
      image.src=`${api}/people/${person.id}/photo`;
      image.alt='';
      avatar.append(image);
      avatar.onclick=()=>openProfileImage(panel,image.src,'');
      row.append(avatar);
    }
    const identity=document.createElement('div');
    const name=document.createElement('h2');
    name.textContent=person.name;
    name.translate=false;
    const detail=document.createElement('p');
    const invited=document.createElement('span');
    const relation=document.createElement('span');
    invited.textContent=inviteLabels[person.invitedBy];
    relation.textContent=relationOptions[person.relationship];
    detail.append(invited,' · ',relation);
    identity.append(name,detail);
    row.append(identity);
    const bio=document.createElement('p');
    bio.className='abstagram-profile-bio';
    bio.translate=false;
    bio.textContent=person.bio;
    const action=document.createElement('button');
    action.className='abstagram-profile-action';
    action.type='button';
    action.textContent=mine?'Editar perfil':'Enviar mensaje privado';
    action.onclick=mine?onEdit:()=>showThread(root,person,()=>showProfile(root,id,{onBack}));
    info.append(row,bio,action);
  }

  async function load() {
    more.disabled=true;
    status.textContent='Cargando perfil…';
    try {
      const data=await requestJSON(api+'/people/'+id+(before?'?before='+before:''));
      if (!panel.isConnected) return;
      if (!before) renderPerson(data.person);
      for (const post of data.posts) {
        const preview=document.createElement('button');
        preview.type='button';
        preview.setAttribute('aria-label','Abrir publicación');
        const image=new Image();
        image.src=`${api}/photo/${post.id}?v=2`;
        image.alt=post.caption || '';
        image.loading='lazy';
        preview.append(image);
        preview.onclick=()=>openProfileImage(panel,image.src,post.caption,post.challengeIds ?? (post.challengeId ? [post.challengeId] : []));
        gallery.append(preview);
      }
      before=data.posts.at(-1)?.id ?? before;
      more.hidden=!data.more;
      status.textContent=gallery.childElementCount?'':'Todavía no hay publicaciones.';
    } catch { status.textContent='No se ha podido cargar el perfil.'; }
    finally { more.disabled=false; }
  }
  more.onclick=load;
  load();
}

function showDirectory(root) {
  root.innerHTML = '<section class="extras-panel abstagram-directory"><h2>Perfiles</h2><p role="status"></p><div class="abstagram-people"></div></section>';
  const list = root.querySelector('.abstagram-people');
  const status = root.querySelector('[role=status]');
  status.textContent = 'Cargando perfiles…';
  requestJSON(api+'/people').then(({people})=>{
    status.textContent = people.length ? '' : 'Todavía no hay otros perfiles.';
    for (const person of people) {
      const card = document.createElement('article');
      const row = document.createElement('div');
      row.className = 'abstagram-user';
      if (person.hasAvatar) {
        const image = new Image(40,40);
        image.src = `${api}/people/${person.id}/photo`;
        image.alt = '';
        image.loading = 'lazy';
        row.append(image);
      }
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'abstagram-author-link';
      name.translate = false;
      name.textContent = person.name;
      name.onclick = () => showProfile(root,person.id,{onBack:()=>showDirectory(root)});
      row.append(name);
      const detail = document.createElement('p');
      const relation = document.createElement('span');
      relation.textContent = relationOptions[person.relationship];
      const invited = document.createElement('span');
      invited.textContent = inviteLabels[person.invitedBy];
      detail.append(invited,' · ',relation);
      const bio = document.createElement('p');
      bio.translate = false;
      bio.textContent = person.bio;
      const send = document.createElement('button');
      send.type = 'button';
      send.textContent = person.lastMessage ? 'Abrir conversación' : 'Enviar mensaje privado';
      send.onclick = () => showThread(root,person);
      card.append(row,detail,bio,send);
      list.append(card);
    }
  }).catch(()=>{status.textContent='No se han podido cargar los perfiles.';});
}

function showThread(root, person, onBack = () => showDirectory(root)) {
  root.innerHTML = `<section class="extras-panel abstagram-thread"><button data-back type="button">Volver a perfiles</button>
    <h2>Conversación privada</h2><p data-name translate="no"></p>
    <button data-earlier type="button" hidden>Ver mensajes anteriores</button>
    <ol></ol><p role="status"></p>
    <form><label>Escribe un mensaje<textarea name="message" rows="2" maxlength="500" required></textarea></label>
    <button type="submit">Enviar mensaje</button><button type="button" data-refresh>Actualizar conversación</button></form></section>`;
  root.querySelector('[data-name]').textContent = person.name;
  root.querySelector('[data-back]').onclick = onBack;
  const list = root.querySelector('ol');
  const earlier = root.querySelector('[data-earlier]');
  const status = root.querySelector('[role=status]');
  const form = root.querySelector('form');
  const endpoint = api+'/messages/'+person.id;
  const messages = new Map();
  let before;
  let loading = false;
  function paint() {
    list.replaceChildren();
    for (const message of [...messages.values()].sort((a,b)=>a.id-b.id)) {
      const line = document.createElement('li');
      line.className = message.mine ? 'mine' : '';
      const content = document.createElement('p');
      content.translate = false;
      content.textContent = message.body;
      const time = document.createElement('time');
      const date = new Date(message.createdAt);
      time.dateTime = date.toISOString();
      time.textContent = date.toLocaleString(document.documentElement.lang,{dateStyle:'short',timeStyle:'short'});
      line.append(content,time);
      list.append(line);
    }
  }

  async function load(older = false) {
    if (loading) return;
    loading = true;
    earlier.disabled = true;
    try {
      const data = await requestJSON(older ? endpoint+'?before='+before : endpoint);
      data.messages.forEach(message=>messages.set(message.id,message));
      if (older || before === undefined) {
        before = data.messages[0]?.id ?? before;
        earlier.hidden = !data.more;
      }
      paint();
      if (!older) list.scrollTop = list.scrollHeight;
      status.textContent = messages.size ? '' : 'Todavía no hay mensajes.';
    } catch {
      status.textContent = 'No se ha podido cargar la conversación.';
    } finally { loading = false; earlier.disabled = false; }
  }
  earlier.onclick = () => load(true);
  root.querySelector('[data-refresh]').onclick = () => load();
  form.onsubmit = async event => {
    event.preventDefault();
    const field = form.elements.message;
    const body = field.value.trim();
    if (!body) return;
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    try {
      const {message} = await requestJSON(endpoint,{body});
      messages.set(message.id,message);
      paint();
      list.scrollTop = list.scrollHeight;
      field.value = '';
      status.textContent = '';
    } catch {
      status.textContent = 'No se ha podido enviar el mensaje.';
    } finally { button.disabled = false; }
  };
  load();
}

function renderFeed(root,initialTab='wall') {
  root.innerHTML = `
    <div class="abstagram-top">
      <div class="abstagram-bar">
        <a class="abstagram-back" href="/extras" aria-label="Volver a Extras">←</a>
        <div class="abstagram-brand"><img src="/abstagram/logo.webp" alt="" width="44" height="44"><h1>ABstagram</h1></div>
        <button class="abstagram-language" type="button" aria-label="Cambiar idioma">ES / EU</button>
      </div>
      <nav class="abstagram-tabs" aria-label="ABstagram" hidden><button type="button" data-wall>Muro</button><button type="button" data-people>Perfiles y mensajes</button><button type="button" data-profile>Mi perfil</button></nav>
    </div>
    <div class="abstagram-account"></div>
    <aside class="abstagram-photo-prompt" hidden><strong>La primera foto del álbum</strong><p>Sube la foto más antigua que tengas con Ainhoa o Borja.</p></aside>
    <div class="abstagram-social"></div>
    <section class="abstagram-feed" aria-label="Fotos de los invitados"></section>
    <p class="abstagram-feed-status" role="status"></p>
    <button class="abstagram-more" type="button" hidden>Ver más fotos</button>`;

  root.querySelector('.abstagram-language').onclick = () => document.querySelector('#language-toggle')?.click();
  const account = root.querySelector('.abstagram-account');
  const feed = root.querySelector('.abstagram-feed');
  const feedStatus = root.querySelector('.abstagram-feed-status');
  const more = root.querySelector('.abstagram-more');
  let before;
  let viewer;
  const seen = new Set();
  const tabs = root.querySelector('.abstagram-tabs');
  const social = root.querySelector('.abstagram-social');
  const photoPrompt = root.querySelector('.abstagram-photo-prompt');
  let moreAvailable = false;
  function showTab(tab, personId) {
    const wall = tab === 'wall';
    [account,feed,feedStatus,photoPrompt].forEach(node=>{node.hidden=!wall;});
    more.hidden = !wall || !moreAvailable;
    social.hidden = wall;
    for (const button of tabs.querySelectorAll('button')) button.setAttribute('aria-pressed',String(tab in button.dataset));
    if (tab === 'people') showDirectory(social);
    if (tab === 'profile') showProfile(social,viewer.id,{mine:true,onEdit:()=>
      profileEditor(social,viewer,()=>renderFeed(root,'profile'),()=>showTab('profile'))});
    if (tab === 'guest') showProfile(social,personId,{onBack:()=>showTab('wall')});
  }
  for (const tab of ['wall','people','profile']) tabs.querySelector('[data-'+tab+']').onclick=()=>showTab(tab);

  function renderAccount() {
    if (!viewer?.canPost) {
      account.innerHTML = '<p>Para publicar una foto, confirma que asistirás a la boda.</p><a class="button" href="/confirmar">Confirmar asistencia</a>';
      return;
    }
    account.innerHTML = `<details class="extras-panel abstagram-composer"><summary><span aria-hidden="true">+</span> <span>Publicar una foto</span></summary>
      <div class="abstagram-user"></div>
      <form class="abstagram-form">
        <label>Foto<input name="image" type="file" accept="image/*" required></label>
        <label>Texto<textarea name="caption" required maxlength="500" rows="3"></textarea></label>
        <fieldset class="abstagram-challenge-picker">
          <legend>Completar retos (opcional)</legend>
          <div class="abstagram-challenge-options">
            ${photoChallenges.map((label,index)=>retiredChallenges.has(index+1) ? '' : `<label class="abstagram-challenge-option">
              <input type="checkbox" name="challenge" value="${index+1}"><span>${label}</span>
            </label>`).join('')}
          </div>
        </fieldset>
        <button type="submit">Publicar foto</button>
        <p role="status"></p>
      </form></details>`;
    const user = account.querySelector('.abstagram-user');
    if (viewer.hasAvatar) {
      const avatar = document.createElement('img');
      avatar.src = `${api}/profile-photo`;
      avatar.alt = '';
      avatar.width = avatar.height = 40;
      user.append(avatar);
    }
    const name = document.createElement('strong');
    name.translate = false;
    name.textContent = viewer.name;
    const attendanceLink = document.createElement('a');
    attendanceLink.href = '/confirmar';
    attendanceLink.textContent = 'Mi asistencia';
    user.append(name,attendanceLink);

    const form = account.querySelector('form');
    const status = form.querySelector('[role=status]');
    const button = form.querySelector('button');
    form.onsubmit = async event => {
      event.preventDefault();
      const fields = new FormData(form);
      const caption = fields.get('caption').trim();
      if (!caption) return;
      button.disabled = true;
      status.textContent = 'Preparando foto…';
      try {
        let photo;
        try {
          photo = await preparePhoto(fields.get('image'));
        } catch {
          status.textContent = 'No hemos podido abrir esa imagen. Prueba con otra foto.';
          return;
        }
        status.textContent = 'Publicando foto…';
        const challengeIds = fields.getAll('challenge').map(Number);
        const {post} = await requestJSON(api, {caption, photo, challengeIds});
        addPost(post, true);
        feedStatus.textContent = '';
        form.reset();
        status.textContent = 'Foto publicada.';
      } catch {
        status.textContent = 'No se ha podido publicar la foto.';
      } finally {
        button.disabled = false;
      }
    };
  }

  function addPost(post, prepend = false) {
    if (seen.has(post.id)) return;
    seen.add(post.id);
    const card = document.createElement('article');
    card.innerHTML = `
      <img class="abstagram-image" loading="lazy" decoding="async" alt="Foto compartida">
      <div class="abstagram-post-body">
        <div class="abstagram-actions">
          <button type="button" data-like aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.6c0 3.8-8.8 9.1-8.8 9.1S3.2 12.4 3.2 8.6a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z"/></svg><span>Me gusta</span><span data-count></span></button>
          <button type="button" data-comment><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18l1-3a7 7 0 0 1-2-4.8C4 6.8 7.6 4 12 4s8 2.8 8 6.2-3.6 6.3-8 6.3a11 11 0 0 1-3-.4L5 18Z"/></svg><span>Comentar</span></button>
        </div>
        <div class="abstagram-challenges" hidden></div>
        <p class="abstagram-caption"><strong translate="no"></strong> <span translate="no"></span></p>
        <button class="abstagram-comment-toggle" type="button" aria-expanded="false">Ver comentarios</button>
        <div class="abstagram-comments" hidden>
          <ul></ul>
          <button class="abstagram-more-comments" type="button" hidden>Ver más comentarios</button>
          <form hidden><label>Tu comentario<textarea name="body" required maxlength="500" rows="2"></textarea></label>
            <button type="submit">Enviar comentario</button></form>
        </div>
        <p class="abstagram-action-status" role="status"></p>
        ${post.canDelete ? '<button class="abstagram-delete" type="button">Borrar publicación</button>' : ''}
      </div>`;
    const author=card.querySelector('.abstagram-caption strong');
    if (post.authorId) {
      const open=document.createElement('button');
      open.type='button';
      open.className='abstagram-author-link';
      open.textContent=post.author;
      open.onclick=()=>post.authorId===viewer.id ? showTab('profile') : showTab('guest',post.authorId);
      author.append(open);
    } else author.textContent=post.author;
    card.querySelector('.abstagram-caption span').textContent = post.caption;
    renderChallengeBadges(card.querySelector('.abstagram-challenges'),post.challengeIds ?? (post.challengeId ? [post.challengeId] : []));
    card.querySelector('img').src = `${api}/photo/${post.id}?v=2`;
    const like = card.querySelector('[data-like]');
    const comment = card.querySelector('[data-comment]');
    const toggle = card.querySelector('.abstagram-comment-toggle');
    const comments = card.querySelector('.abstagram-comments');
    const list = comments.querySelector('ul');
    const commentForm = comments.querySelector('form');
    const next = comments.querySelector('.abstagram-more-comments');
    const status = card.querySelector('[role=status]');
    const commentIDs = new Set();
    let after = 0;
    let loaded = false;
    let loading = false;
    let liked = !!post.liked;
    const endpoint = `${api}/${post.id}`;
    const remove = card.querySelector('.abstagram-delete');
    if (remove) remove.onclick = () => {
      const dialog = document.createElement('dialog');
      dialog.className = 'abstagram-delete-dialog';
      dialog.setAttribute('aria-labelledby', 'abstagram-delete-title');
      dialog.innerHTML = `<h2 id="abstagram-delete-title">¿Borrar la publicación?</h2>
        <p>Se eliminarán la foto, el texto, los comentarios y los me gusta.</p>
        <form method="dialog">
          <button value="cancel" autofocus>Cancelar</button>
          <button value="delete">Borrar publicación</button>
        </form>`;
      dialog.onclose = async () => {
        const confirmed = dialog.returnValue === 'delete';
        dialog.remove();
        if (!confirmed) return;
        remove.disabled = true;
        try {
          const response = await fetch(endpoint, {method: 'DELETE'});
          if (!response.ok) throw new Error(String(response.status));
          card.remove();
          if (!feed.childElementCount && more.hidden) feedStatus.textContent = 'Todavía no hay fotos.';
        } catch {
          status.textContent = 'No se ha podido borrar la publicación.';
          remove.disabled = false;
        }
      };
      card.append(dialog);
      dialog.showModal();
    };


    function updateLike(value, count) {
      liked = !!value;
      like.setAttribute('aria-pressed', String(liked));
      like.querySelector('[data-count]').textContent = count;
    }

    function addComment(entry) {
      if (commentIDs.has(entry.id)) return;
      commentIDs.add(entry.id);
      const item = document.createElement('li');
      const name = document.createElement('strong');
      const body = document.createElement('span');
      item.translate = false;
      name.textContent = entry.name;
      body.textContent = entry.body;
      item.append(name, ' ', body);
      list.append(item);
    }

    async function loadComments() {
      if (loading) return;
      loading = true;
      next.disabled = true;
      try {
        const data = await requestJSON(`${endpoint}/comments?after=${after}`);
        data.comments.forEach(addComment);
        after = data.comments.at(-1)?.id ?? after;
        next.hidden = !data.more;
        loaded = true;
        status.textContent = list.childElementCount ? '' : 'Todavía no hay comentarios.';
      } catch {
        status.textContent = 'No se han podido cargar los comentarios.';
      } finally {
        loading = false;
        next.disabled = false;
      }
    }

    function openComments(writing) {
      comments.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.textContent = 'Ocultar comentarios';
      commentForm.hidden = !viewer;
      if (!loaded) loadComments();
      if (writing && viewer) commentForm.elements.body.focus();
    }

    updateLike(liked, post.likes);
    like.onclick = async () => {
      if (!viewer) {
        status.textContent = 'Rellena Confirmar para dar me gusta o comentar.';
        return;
      }
      like.disabled = true;
      try {
        const result = await requestJSON(`${endpoint}/likes`, {liked: !liked});
        updateLike(result.liked, result.likes);
        status.textContent = '';
      } catch {
        status.textContent = 'No se ha podido guardar el me gusta.';
      } finally {
        like.disabled = false;
      }
    };
    comment.onclick = () => {
      if (viewer) openComments(true);
      else status.textContent = 'Rellena Confirmar para dar me gusta o comentar.';
    };
    toggle.onclick = () => {
      if (comments.hidden) openComments(false);
      else {
        comments.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Ver comentarios';
        status.textContent = '';
      }
    };
    next.onclick = loadComments;
    commentForm.onsubmit = async event => {
      event.preventDefault();
      const body = commentForm.elements.body.value.trim();
      if (!body) return;
      const button = commentForm.querySelector('button');
      button.disabled = true;
      try {
        const result = await requestJSON(`${endpoint}/comments`, {body});
        addComment(result.comment);
        commentForm.reset();
        status.textContent = '';
      } catch {
        status.textContent = 'No se ha podido publicar el comentario.';
      } finally {
        button.disabled = false;
      }
    };

    if (prepend) feed.prepend(card);
    else feed.append(card);
  }

  async function load() {
    more.disabled = true;
    feedStatus.textContent = 'Cargando fotos…';
    try {
      const data = await requestJSON(before ? `${api}?before=${before}` : api);
      if (viewer === undefined) {
        viewer = data.viewer;
        if (!viewer?.complete) {
          profileEditor(account,viewer,()=>renderFeed(root));
          feedStatus.textContent = '';
          return;
        }
        renderAccount();
        tabs.hidden = false;
        showTab(initialTab);
      }
      data.posts.forEach(post => addPost(post));
      before = data.posts.at(-1)?.id ?? before;
      moreAvailable = data.more;
      more.hidden = feed.hidden || !moreAvailable;
      more.textContent = 'Ver más fotos';
      feedStatus.textContent = seen.size ? '' : 'Todavía no hay fotos.';
    } catch {
      feedStatus.textContent = 'No se han podido cargar las fotos.';
      more.textContent = 'Volver a intentar';
      more.hidden = false;
    } finally {
      more.disabled = false;
    }
  }

  more.onclick = load;
  load();
}
