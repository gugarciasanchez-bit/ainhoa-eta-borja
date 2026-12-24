// Textos de los vídeos. Los nombres de los botones van siempre como salen en el móvil
// (en castellano), también en los vídeos en euskera.
window.TEXTOS = {
  es: {
    titulo: 'Instala la invitación',
    en: { iphone: 'en tu iPhone', android: 'en tu Android' },
    paso: (n, total) => `Paso ${n} de ${total}`,
    listo: '¡Listo!',
    fin: 'Nos vemos el<br>19 de junio de 2027',
    menu27: ['En Safari, toca el <b>menú</b> que está a la izquierda de la dirección', 'Si ya ves el botón Compartir {compartir}, tócalo y sigue'],
    menu26: ['En Safari, toca los <b>tres puntos</b>, abajo a la derecha', 'Si ya ves el botón Compartir {compartir}, tócalo y sigue'],
    barra18: ['En Safari, toca <b>Compartir</b>, el cuadrado con la flecha'],
    compartir: ['Toca <b>Compartir</b>'],
    anadir: ['Baja y toca <b>Añadir a pantalla de inicio</b>', 'Si no sale, toca antes «Ver más»'],
    confirmar: ['Deja activado <b>Abrir como app web</b> y toca <b>Añadir</b>'],
    confirmar18: ['Toca <b>Añadir</b>, arriba a la derecha'],
    menuAndroid: ['En Chrome, toca los <b>tres puntos</b>, arriba a la derecha'],
    opcion: ['Toca <b>Instalar y crear acceso directo</b>', 'En algunos móviles pone «Añadir a pantalla de inicio»'],
    instalar: ['Toca <b>Instalar</b> y confírmalo'],
    abrir: ['Abre la invitación desde el icono <b>A&amp;B</b>']
  },
  eu: {
    titulo: 'Instalatu gonbidapena',
    en: { iphone: 'zure iPhonean', android: 'zure Android mugikorrean' },
    paso: (n, total) => `${n}/${total} urratsa`,
    listo: 'Prest!',
    fin: '2027ko ekainaren 19an<br>elkar ikusiko dugu',
    menu27: ['Safarin, ukitu helbidearen ezkerrean dagoen <b>menua</b>', 'Compartir botoia {compartir} ikusten baduzu, ukitu eta jarraitu'],
    menu26: ['Safarin, ukitu <b>hiru puntuak</b>, behean eskuinean', 'Compartir botoia {compartir} ikusten baduzu, ukitu eta jarraitu'],
    barra18: ['Safarin, ukitu <b>Compartir</b>, geziadun laukia'],
    compartir: ['Ukitu <b>Compartir</b>'],
    anadir: ['Jaitsi eta ukitu <b>Añadir a pantalla de inicio</b>', 'Agertzen ez bada, ukitu lehenago «Ver más»'],
    confirmar: ['Utzi aktibatuta <b>Abrir como app web</b> eta ukitu <b>Añadir</b>'],
    confirmar18: ['Ukitu <b>Añadir</b>, goian eskuinean'],
    menuAndroid: ['Chromen, ukitu <b>hiru puntuak</b>, goian eskuinean'],
    opcion: ['Ukitu <b>Instalar y crear acceso directo</b>', 'Mugikor batzuetan «Añadir a pantalla de inicio» jartzen du'],
    instalar: ['Ukitu <b>Instalar</b> eta baieztatu'],
    abrir: ['Ireki gonbidapena <b>A&amp;B</b> ikonotik']
  }
};
