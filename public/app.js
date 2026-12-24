const showSocialExtras = true;
// Historia está oculta por ahora. Para recuperarla, cambia a true (y descomenta su línea en admin/panel.js).
const showStory = false;
const calendarIndex = 10;
const visibleTabs = [0, 1, 2, calendarIndex, 3, 4, 5, 6].filter(i => showStory || i !== 1);
const tabPosition = routeIndex => Math.max(0, visibleTabs.indexOf(routeIndex >= 7 && routeIndex !== calendarIndex ? 5 : routeIndex));
const pages=['Inicio','Nuestra historia','El gran día','Cómo llegar','Confirmar',showSocialExtras?'Extras':'El fotomatón','Contacto'],routes=['/','/historia','/el-gran-dia','/como-llegar','/confirmar','/extras','/contacto','/fotomaton','/cuanto-nos-conoces','/galeria','/calendario'];let stream,timer,session=0;const app=document.querySelector('#app');const navIcons=["<path d=\"m3 10 9-7 9 7v10H3z\"/><path d=\"M9 20v-7h6v7\"/>", "<path d=\"M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3zM12 6v16\"/>", "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>", "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2\"/>", "<rect x=\"3\" y=\"5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"m7 12 3 3 7-7\"/>", "<path d=\"M3 7h4l2-3h6l2 3h4v14H3z\"/><circle cx=\"12\" cy=\"14\" r=\"4\"/>", "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/>"],navLabels=['Inicio','Historia','El día','Lugar','Confirmar',showSocialExtras?'Extras':'Cámara','Contacto'];pages[calendarIndex]=navLabels[calendarIndex]='Calendario';navIcons[calendarIndex]='<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/><path d="M12 18.5s-3.5-2-3.5-4a1.8 1.8 0 0 1 3.5-.7 1.8 1.8 0 0 1 3.5.7c0 2-3.5 4-3.5 4Z"/>';document.querySelector('nav').setAttribute('aria-label','Navegación principal');document.querySelector('nav').style.setProperty('--tabs',visibleTabs.length);document.querySelector('nav').innerHTML=visibleTabs.map(i=>[pages[i],i]).map(([p,i])=>`<a href="${i===5&&!showSocialExtras ? routes[7] : routes[i]}" aria-label="${p}"><svg viewBox="0 0 24 24" aria-hidden="true">${navIcons[i]}</svg><span>${navLabels[i]}</span></a>`).join('');document.querySelector('#menu').onclick=()=>document.querySelector('nav').classList.toggle('open');const title=(n,t)=>`<div class="page-title"><div class="eyebrow">${n}</div><h1>${t}</h1></div>`;document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&routes.includes(a.getAttribute('href'))){e.preventDefault();navigateChapter(a.getAttribute('href'))}});onpopstate=()=>changeScene(render);
function render(){stopVenueFilms?.();stopVenueFilms=undefined;session++;stream?.getTracks().forEach(t=>t.stop());clearInterval(timer);document.querySelector('nav').classList.remove('open');let i=routes.indexOf(location.pathname.replace(/\/$/,'')||'/');if(i<0)i=0;if(!showStory && i===1){history.replaceState(history.state,'','/');i=0;}if(!showSocialExtras && (i===5 || i===8 || i===9)){history.replaceState(history.state,'','/fotomaton');i=7;}document.querySelectorAll('nav a').forEach((a,j)=>(a.classList.toggle('active',j===tabPosition(i)),j===tabPosition(i)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')));window.scrollTo(0,0);app.dataset.page=routes[i].slice(1)||'inicio';document.body.dataset.page=app.dataset.page;
if(i===0){app.innerHTML=`<section class="cover premiere"><video class="cover-film background-film" muted playsinline loop autoplay aria-hidden="true" poster="/bosque.jpg"></video><img class="cover-film-poster background-film-poster" src="/bosque.jpg" alt="" aria-hidden="true"><div class="cover-meta"><span>AINHOA & BORJA</span><time class="date-pill" datetime="2027-06-19">2027.06.19</time></div><div class="scene-orbits" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div></div><div class="hero-content"><div class="eyebrow">PAGAIGOIKOA · MUXIKA · BIZKAIA</div><h1><span>Ainhoa</span><em>&</em><span>Borja</span></h1><div class="cover-breathing-room" aria-hidden="true"></div></div><p class="hero-line" lang="eu">minutuak momentu bilakatu</p><div class="cover-bottom"><div><span class="micro">CUENTA ATRÁS PARA EL GRAN DÍA</span><div class="count" id="count"></div></div><button class="trailer-button" id="open-films"><span class="play-icon" aria-hidden="true">▷</span><span>Ver los vídeos</span></button></div>${weddingFilms}</section>${weddingInvitation}`;startCoverFilm();setupWeddingFilms();setupWeddingLetter();const tick=()=>{let d=Math.max(0,new Date('2027-06-19T12:00:00+02:00')-Date.now());document.querySelector('#count').innerHTML=`<b>${Math.floor(d/86400000)}<small>DÍAS</small></b><b>${String(Math.floor(d/3600000)%24).padStart(2,'0')}<small>HORAS</small></b><b>${String(Math.floor(d/60000)%60).padStart(2,'0')}<small>MINUTOS</small></b><b>${String(Math.floor(d/1000)%60).padStart(2,'0')}<small>SEGUNDOS</small></b>`;};tick();timer=setInterval(tick,1000)}
if(i===1) app.innerHTML = weddingStory;
if(i===0 || i===1) setupPhotoViewer([...app.querySelectorAll('.memory-photo')]);
if(i===2){
  app.innerHTML = title('LA PROGRAMACIÓN','El gran día') + `<ol class="day-timeline">${dayMoments.map(({name, description, symbol, time}) => `
    <li>
      <span class="day-thumbnail" aria-hidden="true">${symbol}</span>
      <article>
        <h2>${name}</h2>
        ${time ? `<time datetime="${time}">${time}</time>` : ''}
        <p>${description}</p>
      </article>
    </li>`).join('')}</ol>`;
}
if(i===3){
  app.innerHTML = venuePage;
  stopVenueFilms = setupVenueFilms();
  setupVenuePhotos();
  const busNotify = app.querySelector('.bus-notify');
  import('/avisos.js?v=1').then(({setupNotifyButton})=>{
    if (busNotify.isConnected) setupNotifyButton(busNotify.querySelector('[data-notify]'), busNotify.querySelector('[role=status]'), 'autobus', 'Te avisaremos cuando estén disponibles.');
  }).catch(()=>{});
}
if(i===4){
  app.innerHTML = title('RESERVA TU PAPEL', 'Confirmar asistencia') + attendanceForm;
  const form = app.querySelector('form');
  const send = form.querySelector('button[type="submit"]');
  const status = form.querySelector('#rsvp-status');
  const gift = app.querySelector('#rsvp-gift');
  const dialog = form.querySelector('#duplicate-confirmation');
  const controls = [...form.querySelectorAll('input:not([type=file]), textarea')];
  const summary = app.querySelector('#rsvp-summary');
  let previous;
  let sending = false;
  function showAttendance(data, bus) {
    previous = data;
    summary.hidden = false;
    summary.querySelector('[data-attendance]').textContent = {yes:'Has confirmado que vienes.',no:'Has indicado que no puedes venir.',unsure:'Has indicado que todavía no lo sabes.'}[data.attendance];
    summary.querySelector('[data-stay]').textContent = data.stay === 'yes' ? 'Has pedido alojamiento.' : 'No has pedido alojamiento.';
    const busStatus = summary.querySelector('[data-bus]');
    busStatus.textContent = data.bus === 'yes' ? 'Has pedido autobús.' : 'No has pedido autobús.';
    if (data.bus === 'yes' && data.attendance === 'yes') {
      const details = document.createElement('p');
      details.textContent = bus?.stop && bus?.time ? [bus.stop,bus.time,bus.return].filter(Boolean).join(' · ') :
        'La parada y el horario de tu autobús aparecerán aquí cuando estén confirmados.';
      busStatus.after(details);
      if (typeof bus?.map === 'string' && bus.map.startsWith('https://')) {
        const link = document.createElement('a');
        link.href = bus.map;
        link.rel = 'noopener';
        link.target = '_blank';
        link.textContent = 'Abrir mapa';
        details.after(link);
      }
    }
    send.textContent = 'Actualizar información';
  }
  async function loadAttendance() {
    send.disabled = true;
    try {
      const response = await fetch('/api/confirmacion',{cache:'no-store'});
      if (!response.ok) return;
      const {attendance,editable,bus} = await response.json();
      if (!form.isConnected || !attendance) return;
      for (const control of controls) {
        const value = attendance[control.name];
        if (control.type === 'radio') control.checked = control.value === value;
        else control.value = value || '';
      }
      showAttendance(attendance,bus);
      syncDiet();
      if (!editable) {
        controls.forEach(control=>{control.disabled = true;});
        send.hidden = true;
        status.textContent = 'El plazo para editar la confirmación ha terminado.';
      }
    } catch {
      if (form.isConnected) status.textContent = 'No se ha podido cargar tu confirmación guardada.';
    } finally { send.disabled = false; }
  }
  function showSuccessDialogs(data, result, firstSave) {
    if (!firstSave || !form.isConnected) return;
    const queue = [
      app.querySelector('#rsvp-deadline'),
      ...(data.attendance === 'yes' ? [gift] : []),
    ];
    function next() {
      const dialog = queue.shift();
      if (!dialog?.isConnected) return;
      dialog.addEventListener('close',next,{once:true});
      dialog.showModal();
    }
    next();
  }
  function syncDiet() {
    const show = form.elements.diet.value === 'yes';
    const details = form.querySelector('#dietary-details');
    details.inert = !show;
    details.classList.toggle('is-open', show);
    form.elements.dietaryNotes.required = show;
    form.elements.dietaryNotes.disabled = !show;
  }
  form.addEventListener('change', syncDiet);
  form.addEventListener('input', () => {
    status.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled || sending) return;
    const firstSave = !previous;
    const data = Object.fromEntries(new FormData(form));
    const review = dialog.querySelector('dl');
    review.replaceChildren();
    for (const control of controls) {
      if (control.disabled || (control.type === 'radio' && !control.checked)) continue;
      const title = document.createElement('dt');
      const value = document.createElement('dd');
      title.textContent = control.closest('fieldset')?.querySelector('legend').textContent || control.labels[0].textContent;
      value.textContent = control.type === 'radio' ? control.labels[0].textContent.trim() : control.value || '—';
      review.append(title, value);
    }
    send.disabled = sending = true;
    controls.forEach(control => { control.disabled = true; });
    try {
      let overwrite;
      for (;;) {
        status.textContent = 'Enviando confirmación…';
        const response = await fetch('/api/confirmacion', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({...data, overwrite})});
        if (response.status === 410) {
          status.textContent = 'El plazo para editar la confirmación ha terminado.';
          break;
        }
        const result = await response.json();
        if (response.status === 409 && result.phoneConflict) {
          status.textContent = 'Ese teléfono pertenece a otra confirmación. Usa un número distinto.';
          break;
        }
        if (response.status === 409 && result.revision) {
          status.textContent = '';
          dialog.returnValue = '';
          dialog.showModal();
          await new Promise(resolve => dialog.addEventListener('close', resolve, {once:true}));
          if (dialog.returnValue !== 'overwrite') {
            status.textContent = 'Se mantiene la confirmación anterior.';
            break;
          }
          overwrite = result.revision;
          continue;
        }
        if (!response.ok || !result.ok) throw new Error();
        status.textContent = firstSave ? 'Hemos recibido tu confirmación.' : 'Tu confirmación se ha actualizado.';
        summary.querySelectorAll('[data-bus] ~ *').forEach(node=>node.remove());
        showAttendance(result.attendance || data,result.bus);
        showSuccessDialogs(data,result,firstSave);
        break;
      }
    } catch {
      status.textContent = 'No hemos podido confirmar el envío. Contacta con nosotros si el problema continúa.';
    } finally {
      controls.forEach(control => { control.disabled = false; });
      syncDiet();
      send.disabled = sending = false;
    }
  });
  dialog.querySelectorAll('button').forEach(button => button.addEventListener('click', () => dialog.close(button.value)));
  gift.querySelector('a').addEventListener('click', () => gift.close());
  syncDiet();
  loadAttendance();
}
if(i===6){
  app.innerHTML = title('HABLEMOS', 'Contacto') + `
    <div class="contact-list">
      ${weddingContacts.map((person, index) => `
        <button type="button" class="contact-card" aria-haspopup="dialog" aria-controls="contact-${index}">
          ${contactPortrait(person)}
          <strong>${person.name}</strong>
        </button>
      `).join('')}
    </div>
    <div class="contact-email">
      <p>Si quieres, puedes escribirnos por correo.</p>
      <a class="contact-email-button" href="mailto:gu.garciasanchez@gmail.com">gu.garciasanchez@gmail.com</a>
    </div>
    <div class="contact-planner-section">
      <p>Y si quieres prepararnos una sorpresa sin que nos enteremos…</p>
      <a class="contact-planner" href="mailto:naiara.eneventos@outlook.es">Contactar con la Coordinadora de Boda</a>
    </div>
    ${weddingContacts.map((person, index) => `
      <dialog class="contact-dialog" id="contact-${index}" aria-labelledby="contact-name-${index}">
        <form method="dialog">
          <button type="submit" class="contact-close" aria-label="Cerrar" autofocus>×</button>
        </form>
        <h2 id="contact-name-${index}">${person.name}</h2>
        ${contactPortrait(person)}
        <p class="contact-phone">${person.phone}</p>
        <div class="contact-actions">
          <a href="tel:+34${person.phone.replaceAll(' ', '')}">Llamar</a>
          <a class="contact-whatsapp" href="https://wa.me/34${person.phone.replaceAll(' ', '')}">Escribir por WhatsApp</a>
        </div>
      </dialog>
    `).join('')}`;
  for (const card of app.querySelectorAll('.contact-card')) {
    card.addEventListener('click', () => {
      document.getElementById(card.getAttribute('aria-controls')).showModal();
    });
  }
}
if(i===5 || i===8 || i===9){
  const extrasView = document.createElement('section');
  extrasView.className = 'extras-view';
  app.replaceChildren(extrasView);
  const view = {5:'menu', 8:'quiz', 9:'gallery'}[i];
  import('/extras.js?v=21').then(({renderExtras})=>{
    if(extrasView.isConnected) renderExtras(extrasView,view);
  }).catch(()=>{
    if(extrasView.isConnected) extrasView.textContent='No hemos podido abrir Extras.';
  });
}
if(i===calendarIndex){
  const calendarView = document.createElement('section');
  app.replaceChildren(calendarView);
  import('/calendario.js?v=1').then(({renderCalendar})=>{
    if(calendarView.isConnected) renderCalendar(calendarView);
  }).catch(()=>{
    if(calendarView.isConnected) calendarView.textContent='No hemos podido abrir el calendario.';
  });
}
if(i===7){app.innerHTML=title('CUATRO INSTANTES, UN RECUERDO','El fotomatón')+`${showSocialExtras?'<a class="extras-back" href="/extras">Volver a Extras</a>':''}<div class="split"><div class="booth"><div class="eyebrow">CABINA FOTOGRÁFICA</div><video autoplay muted playsinline></video><div id="counter" aria-live="polite"></div><button id="camera">Abrir cámara</button> <button id="shoot" disabled>Empezar sesión</button><p id="status" role="status">Cuatro fotos · Blanco y negro · Una tira</p></div><article class="paper" style="text-align:center"><h2>Pasad. Cerrad la cortina.</h2><p>Mirad al objetivo. Tenéis tres segundos entre cada fotografía para cambiar de pose.</p><p class="muted">Las imágenes se procesan en este dispositivo y no se suben a ningún servidor.</p></article></div><section class="photo-dispenser" aria-label="Expendedor de fotografías"><div class="dispenser-face"><span>PHOTO AUTOMATIQUE</span><small id="print-status" role="status">TU RECUERDO SALDRÁ POR AQUÍ</small><div class="dispenser-slot" aria-hidden="true"></div></div><div class="print-window"><img id="result" alt="" hidden></div><div id="download"></div></section><div class="booth-flash" aria-hidden="true"></div>`;const video=app.querySelector('video'),status=app.querySelector('#status');app.querySelector('#camera').onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});video.srcObject=stream;await video.play();app.querySelector('#shoot').disabled=false;status.textContent='Cámara preparada.'}catch(e){status.textContent='No se pudo abrir la cámara. Revisa los permisos y utiliza un navegador con conexión HTTPS.'}};app.querySelector('#shoot').onclick=async()=>{let sid=session;const result=app.querySelector('#result'),dispenser=app.querySelector('.photo-dispenser');dispenser.classList.remove('printing','printed');result.hidden=true;result.removeAttribute('src');app.querySelector('#download').innerHTML='';app.querySelector('#print-status').textContent='QUATRE POSES · CUATRO INSTANTES';app.querySelector('#shoot').disabled=true;app.querySelector('#camera').disabled=true;let c=document.createElement('canvas');c.width=640;c.height=2110;let x=c.getContext('2d');x.fillStyle='#F9F7F1';x.fillRect(0,0,640,2110);try{for(let j=0;j<4;j++){for(let n=3;n;n--){if(sid!==session)return;app.querySelector('#counter').textContent=n;await new Promise(r=>setTimeout(r,1000))}if(sid!==session)return;let w=video.videoWidth,h=video.videoHeight;if(!w||!h)throw Error();let ratio=580/450,sw=w,sh=w/ratio;if(sh>h){sh=h;sw=h*ratio}x.save();x.translate(610,30+j*480);x.scale(-1,1);x.filter='grayscale(1) contrast(.88) brightness(1.06)';x.drawImage(video,(w-sw)/2,(h-sh)/2,sw,sh,0,0,580,450);x.restore();const flash=app.querySelector('.booth-flash');if(!reducedMotion.matches)flash.animate([{opacity:0},{opacity:.78,offset:.12},{opacity:0}],{duration:420,easing:'ease-out'});app.querySelector('#counter').textContent='';status.textContent=`Fotografía ${j+1} de 4`}let data=x.getImageData(0,0,640,1950);for(let k=0;k<data.data.length;k+=4){let noise=(Math.random()-.5)*12;for(let v=0;v<3;v++)data.data[k+v]+=noise}x.putImageData(data,0,0);x.fillStyle='#2C3E50';x.textAlign='center';x.font='28px serif';x.fillText('AINHOA & BORJA',320,2000);x.font='20px serif';x.fillText('2027.06.19',320,2040);let url=c.toDataURL('image/png');result.src=url;result.alt='Tira de cuatro fotografías en blanco y negro';await result.decode();if(sid!==session)return;result.hidden=false;const slot=dispenser.querySelector('.dispenser-slot'),face=dispenser.querySelector('.dispenser-face');dispenser.style.setProperty('--slot-to-edge',(face.getBoundingClientRect().bottom-slot.getBoundingClientRect().bottom+2)+'px');app.querySelector('#counter').textContent='';status.textContent='Revelando tu tira…';app.querySelector('#print-status').textContent='REVELANDO VUESTROS CUATRO INSTANTES';dispenser.classList.add('printing');dispenser.scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'start'});if(!reducedMotion.matches){const print=result.animate([{transform:'translateY(-101%)'},{transform:'translateY(0)'}],{duration:2600,easing:'cubic-bezier(.22,.55,.25,1)',fill:'both'});await print.finished;if(sid!==session)return;print.cancel()}dispenser.classList.remove('printing');dispenser.classList.add('printed');app.querySelector('#print-status').textContent='VUESTRA TIRA ESTÁ LISTA';app.querySelector('#download').innerHTML=`<a class="button" download="ainhoa-borja-fotomaton.png" href="${url}">Descargar tira PNG</a>`;app.querySelector('#counter').textContent='';status.textContent='Tu tira está lista para descargar.'}catch(e){if(sid===session){status.textContent='La sesión se ha interrumpido. Vuelve a abrir la cámara.';app.querySelector('#print-status').textContent='SESIÓN INTERRUMPIDA · VUELVE A INTENTARLO';app.querySelector('.photo-dispenser').classList.remove('printing')}}finally{if(sid===session){app.querySelector('#shoot').disabled=false;app.querySelector('#camera').disabled=false}}}}
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');

const weddingContacts = [
  {name: 'Borja', phone: '647 688 316', photo: '/contacto/borja.jpg'},
  {name: 'Ainhoa', phone: '666 140 106', photo: '/contacto/ainhoa-retrato.jpg', portraitClass: 'contact-photo-ainhoa'}
];

function contactPortrait(person) {
  if (person.portraitClass) {
    return `<span class="contact-photo ${person.portraitClass}"><img src="${person.photo}" width="1086" height="1448" alt="" decoding="async"></span>`;
  }
  return person.photo
    ? `<img class="contact-photo" src="${person.photo}" width="720" height="960" alt="" decoding="async">`
    : `<span class="contact-photo contact-placeholder" aria-hidden="true">${person.initial}</span>`;
}

function attendanceChoices(name, question, undecided = false) {
  const options = [['yes', 'Sí'], ['no', 'No']];
  if (undecided) options.push(['unsure', 'Aún no lo sé']);
  return `<fieldset class="rsvp-choices"><legend>${question}</legend><div class="rsvp-options">
    ${options.map(([value, label]) => `<label><input type="radio" name="${name}" value="${value}" required><span>${label}</span></label>`).join('')}
  </div></fieldset>`;
}

const attendanceForm = `
  <section id="rsvp-summary" class="rsvp-card rsvp-summary" hidden>
    <h2>Mi asistencia</h2>
    <p data-attendance></p>
    <p data-stay></p>
    <h3>Mi autobús</h3>
    <p data-bus></p>
  </section>
  <form class="rsvp-card rsvp-form">
    <div class="rsvp-section">
      <div class="rsvp-pair rsvp-identity">
        <div class="rsvp-field">
          <label for="guest-name">Nombre y apellidos</label>
          <input id="guest-name" name="name" autocomplete="name" required>
        </div>
        <div class="rsvp-field">
          <label for="guest-phone">Teléfono</label>
          <input id="guest-phone" name="phone" type="tel" autocomplete="tel" required>
        </div>
      </div>
      ${attendanceChoices('attendance', '¿Te apuntas?', true)}
    </div>
    <div class="rsvp-section">
      <div class="rsvp-field">
        <label for="guest-origin">¿De dónde vienes?</label>
        <input id="guest-origin" name="origin" required>
      </div>
      <div class="rsvp-pair">
        ${attendanceChoices('bus', '¿Necesitas autobús?')}
        ${attendanceChoices('stay', '¿Necesitas alojamiento?')}
      </div>
    </div>
    <div class="rsvp-section">
      <div>
        ${attendanceChoices('diet', '¿Tienes alergias, intolerancias o sigues alguna dieta especial?')}
        <div id="dietary-details" inert><div>
          <div class="rsvp-field rsvp-diet-field">
            <label for="dietary-notes">Cuéntanos con detalle tu caso</label>
            <textarea id="dietary-notes" name="dietaryNotes" rows="4" disabled></textarea>
          </div>
        </div></div>
      </div>
      <div class="rsvp-field">
        <label for="guest-notes">¿Hay alguna cosa que quieras contarnos? ¿Alguna canción que no pueda faltar? ¡Déjanoslo escrito aquí!</label>
        <textarea id="guest-notes" name="notes" rows="4"></textarea>
      </div>
      <div class="rsvp-submit">
        <button type="submit">Enviar asistencia</button>
        <dialog id="duplicate-confirmation" aria-labelledby="duplicate-title">
          <h2 id="duplicate-title">Este teléfono ya tiene una confirmación.</h2>
          <p>¿Quieres sustituir la respuesta anterior por estos datos?</p>
          <dl translate="no"></dl>
          <button type="button" value="keep" autofocus>Mantener la anterior</button>
          <button type="button" value="overwrite">Sobrescribir con estos datos</button>
        </dialog>
        <p id="rsvp-status" role="status"></p>
      </div>
    </div>
  </form>

  <dialog class="rsvp-gift" id="rsvp-deadline" aria-labelledby="rsvp-deadline-title" aria-describedby="rsvp-deadline-description">
    <h2 id="rsvp-deadline-title">Puedes editar tu confirmación</h2>
    <p id="rsvp-deadline-description">Hasta el 20 de mayo.</p>
    <form method="dialog"><button class="button" autofocus>Continuar</button></form>
  </dialog>
  <dialog class="rsvp-gift" id="rsvp-gift" aria-labelledby="rsvp-gift-title" aria-describedby="rsvp-gift-description">
    <form method="dialog"><button class="contact-close" aria-label="Cerrar" autofocus>×</button></form>
    <h2 id="rsvp-gift-title">¿Quieres tener un detalle con nosotros?</h2>
    <p id="rsvp-gift-description">Contacta con nosotros y te contamos cómo hacerlo.</p>
    <a class="button" href="/contacto">Contacto</a>
  </dialog>`;

const memories = {
  toledo: {file: 'toledo.webp', width: 2048, height: 1143, alt: 'Ainhoa y Borja con Toledo al fondo'},
  mar: {file: 'mar.webp', width: 1600, height: 1600, alt: 'Abrazados frente al mar'},
  cala: {file: 'cala.webp', width: 1536, height: 2048, alt: 'Juntos en las rocas de una cala'},
  puerto: {file: 'puerto.webp', width: 2048, height: 1536, alt: 'Paseo junto al puerto'},
  faro: {file: 'faro.webp', width: 1151, height: 2048, alt: 'Los dos junto al faro de colores'},
  castillo: {file: 'castillo.webp', width: 1407, height: 2048, alt: 'Entre las torres del castillo'},
  fiestas: {file: 'fiestas.jpg', width: 768, height: 1024, alt: 'Ainhoa, Borja y Lea de fiestas'},
  playa: {file: 'playa.webp', width: 1536, height: 2048, alt: 'Ainhoa y Lea en la orilla del mar'},
  caravana: {file: 'caravana.webp', width: 2048, height: 1152, alt: 'En la puerta de Celeste, nuestra caravana, entre los pinos'},
  mirador: {file: 'mirador.webp', width: 2048, height: 1536, alt: 'Un beso en el mirador sobre los viñedos'},
  atardecer: {file: 'atardecer.webp', width: 1393, height: 2048, alt: 'Nuestras siluetas al atardecer'},
  nieve: {file: 'nieve.webp', width: 1536, height: 2048, alt: 'Entre risas en la nieve'},
  beso: {file: 'beso.webp', width: 1536, height: 2048, alt: 'Un beso en el bosque nevado'},
  balcon: {file: 'balcon.webp', width: 1536, height: 2048, alt: 'Una mirada en el balcón de Pagaigoikoa'},
  pagaigoikoa: {file: 'pagaigoikoa.webp', width: 1536, height: 2048, alt: 'Un beso sobre el cartel de Pagaigoikoa'},
};

function memoryPhoto(key, style = '') {
  const {file, width, height, alt} = memories[key];
  return `<button type="button" class="memory-photo ${style}" aria-haspopup="dialog">
      <img src="/historia/fotos/${file}" alt="${alt}" width="${width}" height="${height}"
        ${key === 'mar' ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    </button>`;
}

const inkHeart = `<svg class="ink-heart" viewBox="0 0 96 48" aria-hidden="true">
  <path d="M5 33Q26 26 40 31M52 39C45 34 24 11 39 8Q46 6 50 19C55 3 71 5 64 19Q61 28 51 39M62 30Q77 32 91 26"/>
</svg>`;

function chapter(id, heading, content) {
  return `<section class="story-section" aria-labelledby="story-${id}">
    <h2 id="story-${id}" class="story-section-heading">${heading}</h2>
    <div class="story-layout story-${id}">${content}</div>
  </section>`;
}

const weddingStory = `
  <div class="story-hero">
    ${memoryPhoto('mar')}
    ${title('EL ARCHIVO PERSONAL', 'Nuestra historia')}
  </div>
  <div class="wedding-story">
    ${chapter('start', '6 de abril de 2013', `
      <div class="story-entry">
        <p>Han pasado casi 14 años desde que coincidimos una noche en aquel bar de Barakaldo. A pesar de ser ambos de Basauri, nunca antes nos habíamos cruzado. Hasta aquel 6 de abril, cuando todo cambió.</p>
        <p>No tardamos en empezar a salir, pues desde el primer momento teníamos claro que queríamos estar juntos. Y fue entonces, el 30 de abril de 2013, cuando comenzó nuestra historia.</p>
        <p>Desde entonces, hemos ido creciendo juntos en nuestras distintas etapas, aprendiendo el uno del otro.</p>
        ${inkHeart}
      </div>
      ${memoryPhoto('cala', 'print')}`)}
    ${chapter('travel', 'Primeros viajes', `
      <div class="story-entry"><h3>Empezamos por París. Después llegaron Marrakech, El Cairo…</h3></div>
      ${memoryPhoto('puerto')}
      ${memoryPhoto('faro')}
      ${memoryPhoto('castillo')}`)}
    ${chapter('family', '2022: nuestro primer hogar', `
      <div class="story-entry"><p>Con Lea, hicimos de una casa de alquiler nuestro primer hogar.</p></div>
      ${memoryPhoto('fiestas', 'print')}
      ${memoryPhoto('playa', 'print')}
      <figure class="story-caravan">
        ${memoryPhoto('caravana')}
        <figcaption>Y para las escapadas, Celeste, nuestra caravana.</figcaption>
      </figure>`)}
    ${chapter('home', '2024: creando un hogar', `
      <div class="story-entry">
        <p>Innumerables visitas al Ikea, pintar por aquí, taladro por allá…</p>
        <h3>¡Máster en bricolaje!</h3>
      </div>`)}
    ${chapter('may', 'Mayo de 2025: proposición y lágrimas', `
      ${memoryPhoto('mirador')}
      ${memoryPhoto('atardecer', 'print')}`)}
    ${chapter('winter', 'Navidad de 2025: tenemos algo que contaros…', `
      <div class="story-entry">
        <p>Ni una rotura de tibia y peroné pudo con las ganas que teníamos de contároslo. El 2 de enero de 2026 os mandamos un vídeo desde el Hospital de Galdakao.</p>
        <h3>¡Nos casábamos!</h3>
      </div>
      ${memoryPhoto('nieve')}
      ${memoryPhoto('beso')}`)}
    ${chapter('finale', '19 de junio de 2027: el gran día', `
      <div class="story-entry">
        <p>Cada vez queda menos para poder disfrutar todos juntos de un día muy especial. Llevamos mucho tiempo preparando todo para que ese día sea perfecto.</p>
      </div>
      ${memoryPhoto('balcon')}
      ${memoryPhoto('pagaigoikoa')}
      <div class="story-entry">
        <h3>¿Estás listo/a?</h3>
        ${inkHeart}
      </div>`)}
  </div>`;


function venueScene(heading, description, film, headingTag = 'h2') {
  return `
    <section class="venue-scene" aria-labelledby="${film}-title">
      <video class="background-film" src="/como-llegar/${film}.mp4" poster="/como-llegar/${film}-poster.jpg"
        muted playsinline loop preload="none" aria-hidden="true"></video>
      <img class="background-film-poster" src="/como-llegar/${film}-poster.jpg" alt="" aria-hidden="true">
      <div class="venue-scene-copy">
        <${headingTag} id="${film}-title">${heading}</${headingTag}>
        <p>${description}</p>
      </div>
    </section>`;
}

const venuePhotos = [
  {file: 'fachada.jpg', width: 1600, height: 1200, alt: 'Fachada del baserri Pagaigoikoa'},
  {file: 'con-lea.webp', width: 2048, height: 1536, focus: 50, alt: 'Ainhoa y Lea frente al baserri'},
  {file: 'cartel-pagaigoikoa.jpg', width: 1024, height: 768, alt: 'Cartel de Pagaigoikoa rodeado de flores'},
  {file: 'camino-bosque.jpg', width: 1024, height: 768, alt: 'Camino de acceso entre pinos'},
  {file: 'lea-entre-pinos.webp', width: 1536, height: 2048, focus: 100, alt: 'Lea en el camino entre los pinos'},
  {file: 'pinar.webp', width: 1152, height: 2048, focus: 68, alt: 'El valle entre los pinos de Pagaigoikoa'},
  {file: 'banco.webp', width: 2048, height: 1536, focus: 50, alt: 'Un banco bajo los árboles con vistas al valle'},
  {file: 'vinedo.webp', width: 1536, height: 2048, focus: 68, alt: 'Las viñas al atardecer'},
  {file: 'vista-aerea.jpg', width: 1024, height: 576, alt: 'Vista aérea del baserri y el jardín'},
  {file: 'fachada-entrada.jpg', width: 1024, height: 768, alt: 'Entrada del baserri Pagaigoikoa'},
  {file: 'roble.webp', width: 1536, height: 2048, focus: 80, alt: 'El arco de madera bajo el roble'},
  {file: 'ceremonia.jpg', width: 1600, height: 1200, alt: 'Jardín de la ceremonia en Pagaigoikoa'},
  {file: 'ceremonia-montaje.jpg', width: 1024, height: 682, alt: 'Ceremonia al aire libre bajo el árbol'},
  {file: 'fachada-y-carpa.jpg', width: 2048, height: 1536, alt: 'Vista del baserri y la carpa'},
  {file: 'barra-carpa.jpg', width: 2048, height: 1536, alt: 'Barra dentro de la carpa'},
  {file: 'fachada-vertical.jpg', width: 1536, height: 2048, alt: 'Vista vertical de la fachada del baserri'},
  {file: 'sombreros.webp', width: 1536, height: 2048, focus: 17, alt: 'Ainhoa y Borja lanzando los sombreros desde el balcón'},
  {file: 'balcon-al-atardecer.webp', width: 1731, height: 2048, focus: 53, alt: 'Ainhoa y Borja en el balcón de Pagaigoikoa al atardecer'},
];

const venuePage = `
  ${venueScene('BASERRI PAGAIGOIKOA', 'El lugar que nos enamoró desde el primer momento', 'pagaigoikoa', 'h1')}
  ${venueScene('EN EL CORAZÓN DE URDAIBAI', 'Este baserri se encuentra en el extremo sur de la Reserva de la Biosfera de Urdaibai, el pulmón de Euskadi.', 'acceso-bosque')}
  <div class="venue-details">
    <section class="venue-photo-gallery" aria-label="Fotos de Pagaigoikoa">
      <div id="venue-photo-track" class="venue-photo-track">
        ${venuePhotos.map(({file, width, height, alt, focus = 50}) => `
          <button class="venue-photo" type="button" aria-haspopup="dialog">
            <img src="/como-llegar/${file}" style="object-position: 50% ${focus}%" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${alt}">
          </button>`).join('')}
      </div>
      <div class="venue-photo-nav">
        <button type="button" data-photo-step="-1" aria-controls="venue-photo-track">Foto anterior</button>
        <span class="venue-photo-count" aria-live="polite"></span>
        <button type="button" data-photo-step="1" aria-controls="venue-photo-track">Foto siguiente</button>
      </div>
    </section>
    <section class="venue-directions" aria-labelledby="venue-directions-title">
      <h2 id="venue-directions-title">CÓMO LLEGAR</h2>
      <div class="venue-travel">
        <div class="venue-map-panel">
          <iframe class="venue-map" title="Mapa del baserri Pagaigoikoa" loading="lazy"
            src="https://maps.google.com/maps?q=Finca%20Pagaigoikoa%20Muxika%20Bizkaia&amp;output=embed"></iframe>
          <a class="button" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=Finca+Pagaigoikoa+Muxika+Bizkaia">Abrir mapa</a>
        </div>
        <div class="paper venue-travel-info">
          <h3>Baserri Pagaigoikoa</h3>
          <p>Muxika, Bizkaia</p>
          <a class="button" href="/boda.ics" download>Guardar la boda en el calendario</a>
          <hr>
          <h3>El autobús</h3>
          <p>Puntos de salida, horarios y regreso:</p>
          <div class="bus-notify">
            <p>Activa las notificaciones para recibir un aviso cuando estén disponibles.</p>
            <button type="button" data-notify>Activar notificaciones</button>
            <p class="bus-notify-status" role="status"></p>
          </div>
          <p>Podéis indicar vuestro interés en el formulario de asistencia.</p>
          <a class="button" href="/confirmar">Confirmar asistencia</a>
        </div>
      </div>
    </section>
  </div>`;

let stopVenueFilms;

function setupVenueFilms() {
  const events = new AbortController();
  const options = {signal: events.signal};
  const filmsByScene = new Map(
    [...app.querySelectorAll('.venue-scene')].map(scene => [scene, scene.querySelector('video')])
  );
  const films = [...filmsByScene.values()];
  const visibleFilms = new Set();

  function syncPlayback(video) {
    if (visibleFilms.has(video) && !document.hidden && !reducedMotion.matches) {
      tryBackgroundPlayback(video);
    } else {
      video.pause();
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, intersectionRatio} of entries) {
      const video = filmsByScene.get(target);
      if (isIntersecting && intersectionRatio >= .15) visibleFilms.add(video);
      else visibleFilms.delete(video);
      syncPlayback(video);
    }
  }, {threshold: .15});

  for (const [scene, video] of filmsByScene) {
    prepareBackgroundFilm(video);
    observer.observe(scene);
  }

  const resumeVisibleFilms = () => films.forEach(syncPlayback);
  window.addEventListener('pageshow', resumeVisibleFilms, options);
  document.addEventListener('visibilitychange', resumeVisibleFilms, options);
  reducedMotion.addEventListener('change', resumeVisibleFilms, options);

  return () => {
    observer.disconnect();
    events.abort();
    for (const video of films) video.pause();
  };
}

function setupVenuePhotos() {
  const track = app.querySelector('.venue-photo-track');
  const slides = [...track.querySelectorAll('.venue-photo')];
  const gallery = track.closest('.venue-photo-gallery');
  const count = gallery.querySelector('.venue-photo-count');
  const [previous, next] = gallery.querySelectorAll('[data-photo-step]');
  let current = -1;

  function updatePosition() {
    const nearest = slides.reduce((closest, slide, index) =>
      Math.abs(track.scrollLeft - slide.offsetLeft) < Math.abs(track.scrollLeft - slides[closest].offsetLeft)
        ? index : closest, 0);
    if (nearest === current) return;
    current = nearest;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    count.textContent = `${current + 1} / ${slides.length}`;
  }
  track.addEventListener('scroll', updatePosition, {passive: true});
  setupPhotoViewer(slides, index => {
    track.scrollTo({left: slides[index].offsetLeft, behavior: 'instant'});
  });
  for (const button of [previous, next]) {
    button.addEventListener('click', () => {
      const slide = slides[current + Number(button.dataset.photoStep)];
      if (slide) track.scrollTo({left: slide.offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    });
  }
  updatePosition();
}

function setupPhotoViewer(buttons, onSelect) {
  const multiple = buttons.length > 1;
  app.insertAdjacentHTML('beforeend', `
    <dialog class="photo-viewer" aria-label="Foto ampliada">
      <form method="dialog"><button class="photo-close" type="submit" aria-label="Cerrar foto">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button></form>
      <div class="venue-zoom-area"><img alt="" draggable="false"></div>
      <div class="photo-controls">
        ${multiple ? `<button type="button" aria-label="Foto anterior" data-step="-1">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
        </button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Foto siguiente" data-step="1">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>` : ''}
        ${onSelect ? '<a download>Descargar foto</a>' : ''}
      </div>
    </dialog>`);
  const viewer = app.querySelector('.photo-viewer');
  const area = viewer.querySelector('.venue-zoom-area');
  const image = area.querySelector('img');
  const download = viewer.querySelector('a');
  const count = viewer.querySelector('span');
  const reset = setupPhotoZoom(area, image);
  let current = 0;
  let swipe = null;

  function show(index) {
    current = (index + buttons.length) % buttons.length;
    const photo = buttons[current].querySelector('img');
    reset();
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    if (count) count.textContent = `${current + 1} / ${buttons.length}`;
    if (download) {
      download.href = image.src;
      download.download = 'pagaigoikoa-' + download.pathname.split('/').pop();
    }
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => {
    show(index);
    viewer.showModal();
  }));
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === area) viewer.close();
  });
  viewer.addEventListener('close', () => {
    reset();
    swipe = null;
    if (onSelect) onSelect(current);
  });
  if (!multiple) return;
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  area.addEventListener('touchstart', event => {
    swipe = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  area.addEventListener('touchcancel', () => { swipe = null; });
  area.addEventListener('touchend', event => {
    if (!swipe) return;
    const dx = event.changedTouches[0].clientX - swipe.clientX;
    const dy = event.changedTouches[0].clientY - swipe.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) show(current + (dx < 0 ? 1 : -1));
    swipe = null;
  });
}


function setupPhotoZoom(area, photo) {
  let start = null;

  function readPinch(touches) {
    const first = touches[0];
    const second = touches[1];
    return {
      x: (first.clientX + second.clientX) / 2,
      y: (first.clientY + second.clientY) / 2,
      distance: Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY),
    };
  }

  function resetZoom() {
    start = null;
    area.classList.remove('is-pinching');
    photo.style.removeProperty('transform');
  }

  area.addEventListener('touchstart', event => {
    if (event.touches.length !== 2) return;
    const pinch = readPinch(event.touches);
    if (!pinch.distance) return;
    const bounds = area.getBoundingClientRect();
    start = {...pinch, centerX: bounds.left + bounds.width / 2, centerY: bounds.top + bounds.height / 2};
    area.classList.add('is-pinching');
    event.preventDefault();
  }, {passive: false});

  area.addEventListener('touchmove', event => {
    if (!start || event.touches.length < 2) return;
    event.preventDefault();
    const pinch = readPinch(event.touches);
    const scale = Math.min(5, Math.max(1, pinch.distance / start.distance));
    if (scale === 1) {
      photo.style.removeProperty('transform');
      return;
    }
    const offsetX = pinch.x - start.centerX - (start.x - start.centerX) * scale;
    const offsetY = pinch.y - start.centerY - (start.y - start.centerY) * scale;
    photo.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
  }, {passive: false});

  area.addEventListener('touchend', event => {
    if (event.touches.length < 2) resetZoom();
  });
  area.addEventListener('touchcancel', resetZoom);
  return resetZoom;
}

const dayMoments = [
  {name: 'Ceremonia', description: 'Nuestra ceremonia civil. Aquí empieza la película.', symbol: '♡'},
  {name: 'Cóctel', description: 'Un brindis entre escenas.', symbol: '🥂'},
  {name: 'Banquete', description: 'La mesa está reservada para vosotros.', symbol: '🍽'},
  {name: 'Fiesta', description: 'Que sigan los créditos hasta el último baile.', symbol: '♫'}
];

function setupWeddingLetter() {
  const letter = app.querySelector('.wedding-letter');
  const summary = letter.querySelector('summary');
  const dialog = letter.querySelector('.letter-dialog');
  const close = dialog.querySelector('.letter-close');
  const scroll = dialog.querySelector('.letter-scroll');
  const paper = dialog.querySelector('.letter-paper');

  // Fit the three folds on screen, even when closing from the end of a long letter.
  function positionFolds() {
    const center = scroll.scrollTop + scroll.clientHeight / 2;
    const offset = center - paper.offsetTop - paper.offsetHeight / 2;
    const scale = Math.min(1, (scroll.clientHeight - 80) / paper.offsetHeight);
    paper.style.setProperty('--fold-offset', offset + 'px');
    paper.style.setProperty('--fold-scale', scale);
  }

  async function finishAnimations(element) {
    await Promise.all(element.getAnimations({subtree: true}).map(animation => animation.finished.catch(() => {})));
  }
  summary.addEventListener('click', async event => {
    event.preventDefault();
    if (letter.open) return;
    letter.open = true;
    if (!reducedMotion.matches) await finishAnimations(summary);
    if (!letter.isConnected) return;
    dialog.showModal();
    scroll.scrollTop = 0;
    positionFolds();
    close.focus({preventScroll: true});
  });
  async function closeLetter() {
    if (close.disabled) return;
    close.disabled = true;
    if (!reducedMotion.matches) {
      positionFolds();
      // Reverse from the current angle if the guest closes mid-unfold.
      const folds = dialog.getAnimations({subtree: true});
      for (const fold of folds) {
        fold.updatePlaybackRate(-1.25);
        fold.play();
      }
      await finishAnimations(dialog);
    }
    dialog.close();
    letter.classList.add('letter-closing');
    if (!reducedMotion.matches) await finishAnimations(summary);
    letter.open = false;
    letter.classList.remove('letter-closing');
    close.disabled = false;
    summary.focus({preventScroll: true});
  }
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeLetter();
  });
  close.addEventListener('click', closeLetter);
}

const weddingInvitation = `
  <section class="wedding-invitation" aria-labelledby="invitation-heading">
    <h2 id="invitation-heading">Nuestro gran día está cerca, ¿nos acompañas?</h2>
    <div class="invitation-keepsakes">
    <details class="wedding-letter">
      <summary aria-label="Abrir la carta" aria-haspopup="dialog">
        <span class="letter-envelope" aria-hidden="true">
          <span class="envelope-flap"></span>
          <span class="envelope-folded-paper"></span>
          <span class="envelope-pocket"></span>
          <span class="envelope-seal"><img src="/logo-ab.png" alt=""></span>
        </span>
      </summary>
      <dialog class="letter-dialog" aria-label="Carta de Ainhoa y Borja">
        <button type="button" class="letter-close" aria-label="Cerrar la carta"></button>
        <div class="letter-scroll" tabindex="0">
          <article class="letter-paper">
            <div class="letter-panel">
              <div class="letter-face">
                <p>Si has llegado hasta aquí es porque eres una persona imprescindible para nosotros, y queremos contar contigo para celebrar nuestra vida juntos.</p>
                <p>Parece que fue ayer cuando te mandamos el primer video anunciando que nos casábamos, un 2 de enero, desde el Hospital de Galdakao, con Borja recién salido de quirófano (para que luego piensen que la “torpe” es Ainhoa).</p>
              </div>
            </div>
            <div class="letter-panel">
              <div class="letter-face">
                <p>Unos meses después, a falta de un año para el gran día, el 19 de junio de 2026, recibiste el ansiado vídeo anunciando donde íbamos a celebrar nuestro gran día. Por fin descubriste aquel lugar que manteníamos en secreto: Pagaigoikoa. Nada más llegar, sabíamos que era el sitio perfecto para celebrar nuestro enlace, y esperamos que cuando llegues allí entiendas el por qué.</p>
              </div>
            </div>
            <div class="letter-panel">
              <div class="letter-face">
                <p>Y ahora, a falta de menos de medio año para el día que llevamos tanto tiempo esperando, no podíamos olvidarnos de ti. Tú, que nos has acompañado en tantos momentos especiales, queremos que también lo hagas en esta ocasión.</p>
                <p>Porque… ¿qué sería de nuestra historia si tú no estás en ella?</p>
                <p>¡Te esperamos!</p>
                <p>Ainhoa & Borja</p>
              </div>
            </div>
          </article>
        </div>
      </dialog>
    </details>
    ${memoryPhoto("toledo", "print")}
    </div>
  </section>`;

const weddingFilms = `
  <dialog class="wedding-films" aria-labelledby="films-title">
    <div class="films-header">
      <h2 id="films-title">Los vídeos de la boda</h2>
      <form method="dialog"><button>Cerrar</button></form>
    </div>
    <div class="films-grid">
      <article>
        <h3 id="invitation-film">La Invitación</h3>
        <time datetime="2026-01-02">2026.01.02</time>
        <p>Os anunciamos que nos casábamos el 19 de junio de 2027.</p>
        <video controls playsinline preload="none" aria-labelledby="invitation-film" src="/videos/la-invitacion.mp4"></video>
      </article>
      <article>
        <h3 id="venue-film">El lugar</h3>
        <time datetime="2026-06-19">2026.06.19</time>
        <p>A un año de la boda, os contamos dónde nos casaríamos: en el baserri Pagaigoikoa, en Muxika.</p>
        <video controls playsinline preload="none" aria-labelledby="venue-film" src="/videos/el-lugar.mp4"></video>
      </article>
    </div>
  </dialog>`;

function setupWeddingFilms() {
  const dialog = app.querySelector('.wedding-films');
  const [invitation, venue] = dialog.querySelectorAll('video');
  app.querySelector('#open-films').addEventListener('click', () => dialog.showModal());
  invitation.addEventListener('play', () => venue.pause());
  venue.addEventListener('play', () => invitation.pause());
  dialog.addEventListener('close', () => {
    invitation.pause();
    venue.pause();
  });
}

function prepareBackgroundFilm(video) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  for (const event of ['pause', 'error', 'emptied']) {
    video.addEventListener(event, () => video.classList.remove('is-playing'));
  }
}

function tryBackgroundPlayback(video) {
  if (!video?.paused || document.hidden || reducedMotion.matches) return;
  video.play().catch(() => {
    // iOS may require a touch before allowing playback.
    video.classList.remove('is-playing');
  });
}

function retryVisibleBackgroundFilms(event) {
  if (event.type === 'touchend' && event.touches.length) return;
  for (const video of app.querySelectorAll('video.background-film')) {
    const bounds = video.getBoundingClientRect();
    const visibleHeight = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
    if (visibleHeight > 0 && visibleHeight >= bounds.height * .15) {
      tryBackgroundPlayback(video);
    }
  }
}

function playCoverFilm() {
  tryBackgroundPlayback(app.querySelector('.cover-film'));
}

function startCoverFilm() {
  const film = app.querySelector('.cover-film');
  prepareBackgroundFilm(film);
  if (reducedMotion.matches) return;
  film.src = '/bosque.mp4';
  playCoverFilm();
}

// Retry synchronously within a real user gesture, including on the navigation bar.
document.addEventListener('touchend', retryVisibleBackgroundFilms, {capture: true, passive: true});
document.addEventListener('click', retryVisibleBackgroundFilms, {capture: true});
window.addEventListener('pageshow', playCoverFilm);
document.addEventListener('visibilitychange', playCoverFilm);

app.classList.add('initial-scene');
render();if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
let sceneBusy = false, pendingHistoryUpdate, sceneObserver;
function navigateChapter(path) {
  if (path === location.pathname.replace(/\/$/, '') || sceneBusy) return;
  changeScene(() => {
    history.pushState({}, '', path);
    render();
  });
}

async function changeScene(update) {
  if (sceneBusy) {
    pendingHistoryUpdate = update;
    return;
  }

  sceneBusy = true;
  try {
    if (reducedMotion.matches) {
      update();
      enhanceScene(false);
      return;
    }

    const exit = app.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }],
      { duration: 170, easing: 'ease-in', fill: 'forwards' }
    );
    await exit.finished.catch(() => {});
    app.classList.remove('initial-scene');
    const showPage = pendingHistoryUpdate || update;
    pendingHistoryUpdate = undefined;
    showPage();
    enhanceScene(false);
    exit.cancel();

    // Keep interior chapters in their final position throughout the fade.
    const enter = app.dataset.page === 'inicio'
      ? app.animate(
        [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
        { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' }
      )
      : app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-in-out' });
    await enter.finished.catch(() => {});
  } finally {
    sceneBusy = false;
    if (pendingHistoryUpdate) {
      const next = pendingHistoryUpdate;
      pendingHistoryUpdate = undefined;
      changeScene(next);
    }
  }
}

function enhanceScene(revealOnScroll = true) {
  sceneObserver?.disconnect();
  { const routeIndex = Math.max(0, routes.indexOf(location.pathname.replace(/\/$/, '') || '/')); document.querySelector('nav').style.setProperty('--active', tabPosition(routeIndex)); }
  if (reducedMotion.matches) return;
  if (revealOnScroll) {
    const targets = app.querySelectorAll('.page-title,.tabs,.split>*,.programme,.form,.gallery>button');
    sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('scene-visible');
        sceneObserver.unobserve(entry.target);
      });
    }, { threshold: .08 });
    targets.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', Math.min(index % 6 * 65, 260) + 'ms');
      element.classList.add('scene-reveal');
      sceneObserver.observe(element);
    });
  }
  let h=app.querySelector('.hero-content h1');if(h)h.setAttribute('aria-label','Ainhoa y Borja');if(h)h.querySelectorAll(':scope > span').forEach((el,j)=>{el.innerHTML=[...el.textContent].map((c,k)=>`<span class="title-letter" aria-hidden="true" style="--letter-delay:${150+j*150+k*50}ms">${c}</span>`).join('')});app.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{let panel=app.querySelector('.programme,.split');if(panel&&!reducedMotion.matches)panel.animate([{opacity:.4,transform:'translateX(12px)'},{opacity:1,transform:'translateX(0)'}],{duration:400,easing:'cubic-bezier(.2,.7,.2,1)'})}));}
// One opening sequence per tab. Its overlay never blocks navigation.
if (!reducedMotion.matches) {
  const intro = document.createElement('div');
  intro.className = 'cinema-intro';
  intro.setAttribute('aria-hidden', 'true');
  intro.innerHTML = '<div class="curtain curtain-left"><img src="/logo-ab.png" alt=""></div><div class="curtain curtain-right"><img src="/logo-ab.png" alt=""></div>';
  document.body.append(intro);
  const finishIntro = () => {
    clearTimeout(introFallback);
    intro.remove();
    requestAnimationFrame(playCoverFilm);
  };
  const introFallback = setTimeout(finishIntro, 4500);
  intro.addEventListener('animationend', event => {
    if (event.animationName === 'curtain-right') finishIntro();
  });
}
// Bounded pointer movement adds depth only on devices with a precise pointer.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){app.addEventListener('pointermove',e=>{if(reducedMotion.matches||!app.querySelector('.scene-orbits'))return;let r=app.getBoundingClientRect();app.style.setProperty('--pointer-x',((e.clientX-r.left)/r.width-.5)*14+'px');app.style.setProperty('--pointer-y',((e.clientY-r.top)/r.height-.5)*10+'px')});app.addEventListener('pointerleave',()=>{app.style.setProperty('--pointer-x','0px');app.style.setProperty('--pointer-y','0px')})}

enhanceScene(app.dataset.page === 'inicio');
