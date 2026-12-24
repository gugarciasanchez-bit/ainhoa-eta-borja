// Calendario: fechas señaladas de 2027.
// Para añadir una fecha, ponla en `dates` y su traducción en language.js.
// Se muestran los meses de `shownMonths`, tengan o no alguna fecha.
const year = 2027;
const dates = [
  {from: '01-05', kind: 'birthday', when: '5 de enero', name: 'Cumpleaños de Borja'},
  {from: '04-06', kind: 'met', when: '6 de abril', name: '14 años desde que nos conocimos'},
  {from: '04-27', kind: 'kiss', when: '27 de abril', name: '14 años desde nuestro primer beso'},
  {from: '04-30', kind: 'together', when: '30 de abril', name: '14 años desde que empezamos a salir'},
  {from: '05-16', kind: 'proposal', when: '16 de mayo', name: 'Aniversario de la pedida de mano'},
  {from: '05-17', kind: 'birthday', when: '17 de mayo', name: 'Cumpleaños de Ainhoa'},
  {from: '06-19', kind: 'wedding', when: '19 de junio', name: 'Nuestra boda'},
  {from: '06-21', to: '07-05', kind: 'honeymoon', when: 'Del 21 de junio al 5 de julio', name: 'Luna de miel en China'},
];
const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const shownMonths = months.slice(0, 7); // de enero a julio
const weekdays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

const symbols = {
  birthday: '<path d="M4 20h16v-8H4zM4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M12 12V8"/><path d="M12 3c1.3 1.5 1.3 3 0 3s-1.3-1.5 0-3Z"/>',
  proposal: '<circle cx="12" cy="15" r="6"/><path d="m9 3h6l2 2.5L12 9 7 5.5z"/>',
  met: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c0-3.5 2.5-5.5 5.5-5.5 1.6 0 3 .5 4 1.5 1-1 2.4-1.5 4-1.5 3 0 5.5 2 5.5 5.5"/>',
  kiss: '<path d="M3 11.5C6 9 7.5 7 9.5 7c1 0 1.7.4 2.5 1 .8-.6 1.5-1 2.5-1 2 0 3.5 2 6.5 4.5-2.5 3.5-5.5 5.5-9 5.5s-6.5-2-9-5.5Z"/><path d="M3 11.5c3.5 0 6 .8 9 .8s5.5-.8 9-.8"/>',
  together: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
  wedding: '<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z"/>',
  honeymoon: '<path d="M10.5 13.5 3 11l1.5-1.5 7 .5L16 5.5c1-1 2.7-1.5 3.5-1s0 2.5-1 3.5L14 12.5l.5 7L13 21z"/>',
};

const pad = number => String(number).padStart(2, '0');
const eventsBetween = (first, last) => dates.filter(({from, to = from}) => from <= last && to >= first);

function monthCard(name, index) {
  const month = pad(index + 1);
  const length = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
  const firstColumn = (new Date(Date.UTC(year, index, 1)).getUTCDay() + 6) % 7 + 1;
  const days = Array.from({length}, (_, i) => {
    const day = `${month}-${pad(i + 1)}`;
    const [event] = eventsBetween(day, day);
    const classes = event ? ['is-marked', `is-${event.kind}`] : [];
    if (event?.to) {
      classes.push('is-range');
      if (day === event.from) classes.push('is-first');
      if (day === event.to) classes.push('is-last');
    }
    const start = i ? '' : ` style="grid-column:${firstColumn}"`;
    return event
      ? `<button type="button" class="${classes.join(' ')}"${start} data-event="${dates.indexOf(event)}" aria-haspopup="dialog" aria-label="${event.when}"><b>${i + 1}</b></button>`
      : `<span${start}><b>${i + 1}</b></span>`;
  }).join('');
  return `<section class="calendar-month" aria-labelledby="calendar-${month}">
    <h2 id="calendar-${month}">${name}</h2>
    <div class="calendar-grid">${weekdays.map(day => `<small aria-hidden="true">${day}</small>`).join('')}${days}</div>
  </section>`;
}

const eventDetails = event => `
  <form method="dialog"><button class="contact-close" aria-label="Cerrar" autofocus>×</button></form>
  <span class="calendar-symbol is-${event.kind}" aria-hidden="true"><svg viewBox="0 0 24 24">${symbols[event.kind]}</svg></span>
  <time datetime="${year}-${event.from}${event.to ? `/${year}-${event.to}` : ''}">${event.when}</time>
  <h2 id="calendar-event-title">${event.name}</h2>
  ${event.kind === 'wedding' ? '<a class="button" href="/boda.ics" download>Guardar la boda en el calendario</a>' : ''}`;

export function renderCalendar(root) {
  root.innerHTML = `<div class="page-title"><div class="eyebrow">FECHAS SEÑALADAS · ${year}</div><h1>Calendario</h1></div>
    <p class="calendar-hint">Pulsa en los días de color para ver qué celebramos.</p>
    <div class="calendar-months">${shownMonths.map(monthCard).join('')}</div>
    <dialog class="calendar-dialog" aria-labelledby="calendar-event-title"></dialog>`;
  const dialog = root.querySelector('dialog');
  root.querySelector('.calendar-months').addEventListener('click', ({target}) => {
    const day = target.closest('[data-event]');
    if (!day) return;
    dialog.innerHTML = eventDetails(dates[day.dataset.event]);
    dialog.showModal();
  });
  // Pulsar fuera de la ficha también la cierra.
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}
