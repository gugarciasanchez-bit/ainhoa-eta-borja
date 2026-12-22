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
// Cambia a true cuando cada sección esté lista (y avisa desde el panel de administración).
const disponible = {quiz: false, galeria: false};

const apps = [
  {href: '/fotomaton', label: 'Fotomatón', className: 'extras-app-camera',
    icon: '<path d="M5 10h5l2-4h8l2 4h5v15H5z"/><circle cx="16" cy="17" r="5"/><path d="M23 13h1"/>'},
  {href: '/cuanto-nos-conoces', label: '¿Cuánto nos conoces?', className: 'extras-app-quiz',
    icon: '<path d="M7 6h18v16H14l-7 5z"/><path d="M13 11a3 3 0 0 1 6 0c0 2-3 2.5-3 4m0 3h.01"/>'},
  {href: '/galeria', label: 'Galería', className: 'extras-app-gallery',
    icon: '<rect x="5" y="7" width="22" height="18" rx="2"/><circle cx="12" cy="13" r="2"/><path d="m5 22 7-6 5 4 4-3 6 5"/>'},
];

export function renderExtras(root, view) {
  if (view === 'quiz') {
    if (!disponible.quiz) return renderComingSoon(root, 'quiz', 'NUESTRA HISTORIA', '¿Cuánto nos conoces?');
    renderQuiz(root);
    requestJSON('/api/quiz/status').then(({enabled})=>{
      if (enabled && root.isConnected) renderRankedQuiz(root);
    }).catch(()=>{});
    return;
  }
  if (view === 'gallery') return renderComingSoon(root, 'galeria', 'NUESTROS MOMENTOS', 'Galería');
  root.innerHTML = `<h1 class="extras-launcher-title">Extras</h1>
    <ul class="extras-launcher">${apps.map(app => `<li><a href="${app.href}">
        <span class="extras-app-icon ${app.className}" aria-hidden="true"><svg viewBox="0 0 32 32">${app.icon}</svg></span><span>${app.label}</span>
      </a></li>`).join('')}
    </ul>`;
}

const avisosKey = 'ab-avisos';
// Una sola activación sirve para todo lo que aún está «Próximamente».
const pendingTopics = () => Object.keys(disponible).filter(topic => !disponible[topic]);
const subscribeTopics = (subscription, topics) =>
  requestJSON('/api/notificaciones', {subscription: subscription.toJSON(), topics});
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const keyBytes = value => {
  const text = atob(value.replaceAll('-', '+').replaceAll('_', '/') + '==='.slice((value.length + 3) % 4));
  return Uint8Array.from(text, ch => ch.charCodeAt(0));
};

function renderComingSoon(root, topic, eyebrow, title) {
  root.innerHTML = heading(eyebrow, title) + back +
    `<section class="extras-panel extras-soon">
      <svg class="extras-soon-bell" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a3 3 0 0 1 3 3v1.4A12 12 0 0 1 36 22v8l4 5H8l4-5v-8a12 12 0 0 1 9-11.6V9a3 3 0 0 1 3-3Z"/><path d="M19.5 39a4.5 4.5 0 0 0 9 0"/></svg>
      <h2>Próximamente</h2>
      <p>Activa las notificaciones para avisarte cuando esté disponible.</p>
      <button type="button" data-notify>Activar notificaciones</button>
      <p class="extras-soon-status" role="status"></p>
    </section>`;
  const button = root.querySelector('[data-notify]');
  const status = root.querySelector('[role=status]');
  const done = () => {
    button.textContent = 'Notificaciones activadas';
    button.disabled = true;
    status.textContent = 'Te avisaremos en cuanto esté disponible.';
  };
  if (!pushSupported()) {
    button.hidden = true;
    status.textContent = 'Este navegador no permite notificaciones. En el móvil, abre la invitación desde el icono AB de tu pantalla de inicio.';
    return;
  }
  if (Notification.permission === 'denied') {
    button.hidden = true;
    status.textContent = 'Has bloqueado las notificaciones. Puedes activarlas en los ajustes de tu móvil o navegador.';
    return;
  }
  // Si ya se activaron en otra página, se muestra como activado y se apunta también a esta sección.
  if (Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(registration => registration.pushManager.getSubscription()).then(async subscription => {
      if (!subscription || !root.isConnected) return;
      done();
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem(avisosKey) || '[]'); } catch {}
      const missing = [topic, ...pendingTopics()].filter((t, i, all) => all.indexOf(t) === i && !saved.includes(t));
      if (!missing.length) return;
      await subscribeTopics(subscription, missing);
      try { localStorage.setItem(avisosKey, JSON.stringify([...saved, ...missing])); } catch {}
    }).catch(() => {});
  }
  button.onclick = async () => {
    button.disabled = true;
    status.textContent = 'Activando…';
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        status.textContent = permission === 'denied'
          ? 'Has bloqueado las notificaciones. Puedes activarlas en los ajustes de tu móvil o navegador.'
          : 'No se han activado las notificaciones.';
        button.disabled = false;
        return;
      }
      const {publicKey} = await requestJSON('/api/notificaciones/clave');
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) {
        subscription = await registration.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: keyBytes(publicKey)});
      }
      const topics = [topic, ...pendingTopics()].filter((t, i, all) => all.indexOf(t) === i);
      await subscribeTopics(subscription, topics);
      try { localStorage.setItem(avisosKey, JSON.stringify(topics)); } catch {}
      if (root.isConnected) done();
    } catch {
      if (!root.isConnected) return;
      status.textContent = 'No hemos podido activar las notificaciones. Inténtalo de nuevo en un rato.';
      button.disabled = false;
    }
  };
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

