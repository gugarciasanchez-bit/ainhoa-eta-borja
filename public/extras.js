import {proximamente, setupNotifyButton} from '/avisos.js?v=2';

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

const apps = [
  {href: '/fotomaton', label: 'Fotomatón', className: 'extras-app-camera',
    icon: '<path d="M5 10h5l2-4h8l2 4h5v15H5z"/><circle cx="16" cy="17" r="5"/><path d="M23 13h1"/>'},
  {href: '/reels', label: 'Filtros', className: 'extras-app-reels',
    icon: '<rect x="8" y="3" width="16" height="26" rx="3"/><path d="M16 9.5c.5 3.2 1.8 4.5 5 5-3.2.5-4.5 1.8-5 5-.5-3.2-1.8-4.5-5-5 3.2-.5 4.5-1.8 5-5Z"/><path d="M12.5 24.5h7"/>'},
  {href: '/cuanto-nos-conoces', label: '¿Cuánto nos conoces?', className: 'extras-app-quiz', topic: 'quiz',
    icon: '<path d="M7 6h18v16H14l-7 5z"/><path d="M13 11a3 3 0 0 1 6 0c0 2-3 2.5-3 4m0 3h.01"/>'},
  {href: '/galeria', label: 'Galería', className: 'extras-app-gallery', topic: 'galeria',
    icon: '<rect x="5" y="7" width="22" height="18" rx="2"/><circle cx="12" cy="13" r="2"/><path d="m5 22 7-6 5 4 4-3 6 5"/>'},
  {href: '/ramo', label: 'El ramo', className: 'extras-app-ramo',
    icon: '<path d="M16 15c-4.500 0-7-2.500-7-6.500C11.500 8.500 13 9 13.500 10.500 13.500 7.500 14.500 5.500 16 4c1.500 1.500 2.500 3.500 2.500 6.500C19 9 20.500 8.500 23 8.500c0 4-2.500 6.500-7 6.500Z"/><path d="M16 15v13M16 23c-4 0-6-1.700-6.500-4.500 4 0 6 1.500 6.500 4.500Zm0 2.500c.5-3 2.500-4.500 6.500-4.500-.5 2.800-2.500 4.500-6.500 4.500Z"/>'},
  {href: '/capsula', label: 'Cápsula del tiempo', className: 'extras-app-capsule',
    icon: '<path d="M8 4h16M8 28h16M10 4v4c0 4 6 5 6 8s-6 4-6 8v4M22 4v4c0 4-6 5-6 8s6 4 6 8v4"/>'},
];

// Vista previa: el modo administrador, /galeria?vista-previa o /cuanto-nos-conoces?vista-previa
const preview = () => window.modo.activo || new URLSearchParams(location.search).has('vista-previa');

const guestsCannotSee = app => window.modo.activo && (window.modo.oculta(app.href) || proximamente.includes(app.topic));

export function renderExtras(root, view) {
  if (view === 'quiz') {
    if (proximamente.includes('quiz') && !preview()) return renderComingSoon(root, 'quiz', 'NUESTRA HISTORIA', '¿Cuánto nos conoces?');
    renderQuiz(root);
    requestJSON('/api/quiz/status').then(({enabled})=>{
      if (enabled && root.isConnected) renderRankedQuiz(root);
    }).catch(()=>{});
    return;
  }
  if (view === 'gallery') {
    if (proximamente.includes('galeria') && !preview()) return renderComingSoon(root, 'galeria', 'NUESTROS MOMENTOS', 'Galería');
    root.textContent = 'Cargando…';
    import('/galeria.js?v=1').then(({renderGallery}) => {
      if (root.isConnected) renderGallery(root, {heading, back, preview: proximamente.includes('galeria')});
    }).catch(() => { if (root.isConnected) root.textContent = 'No hemos podido abrir la galería.'; });
    return;
  }
  if (view === 'capsule') {
    root.textContent = 'Cargando…';
    import('/capsula.js?v=7').then(({renderCapsule}) => {
      if (root.isConnected) renderCapsule(root, {heading, back});
    }).catch(() => { if (root.isConnected) root.textContent = 'No hemos podido abrir la cápsula. Inténtalo de nuevo en un rato.'; });
    return;
  }
  root.innerHTML = `<h1 class="extras-launcher-title">Extras</h1>
    <ul class="extras-launcher">${apps.filter(app => window.modo.visible(app.href)).map(app => `<li><a href="${app.href}"${guestsCannotSee(app) ? ' class="solo-admin"' : ''}>
        <span class="extras-app-icon ${app.className}" aria-hidden="true"><svg viewBox="0 0 32 32">${app.icon}</svg></span><span>${app.label}</span>
      </a></li>`).join('')}
    </ul>`;
}

function renderComingSoon(root, topic, eyebrow, title) {
  root.innerHTML = heading(eyebrow, title) + back +
    `<section class="extras-panel extras-soon">
      <svg class="extras-soon-bell" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a3 3 0 0 1 3 3v1.4A12 12 0 0 1 36 22v8l4 5H8l4-5v-8a12 12 0 0 1 9-11.6V9a3 3 0 0 1 3-3Z"/><path d="M19.5 39a4.5 4.5 0 0 0 9 0"/></svg>
      <h2>Próximamente</h2>
      <p>Activa las notificaciones para avisarte cuando esté disponible.</p>
      <button type="button" data-notify>Activar notificaciones</button>
      <p class="extras-soon-status" role="status"></p>
    </section>`;
  setupNotifyButton(root.querySelector('[data-notify]'), root.querySelector('[role=status]'), topic);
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

async function requestJSON(url, body) {
  const response = await fetch(url, body === undefined ? undefined : {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

