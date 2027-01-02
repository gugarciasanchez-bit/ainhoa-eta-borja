// Qué está oculto a los invitados y el modo administrador, que lo enseña todo en este dispositivo.
// Para publicar una página, quítala de `ocultas` y sube las versiones.
(() => {
  const ocultas = [
    {ruta: '/historia', nombre: 'Historia'},
    {ruta: '/calendario', nombre: 'Calendario'},
    {ruta: '/carrera', nombre: 'La carrera'},
  ];
  // 'si': se ve todo. 'pausa': se ve como un invitado, sin tener que volver a escribir la clave.
  // Solo decide qué se enseña. Los datos de los invitados siguen pidiendo la clave de administración.
  const clave = 'ab-modo-admin';
  const leer = () => { try { return localStorage.getItem(clave); } catch { return null; } };
  const activo = leer() === 'si';
  window.modo = {
    ocultas,
    activo,
    estado: leer,
    poner(valor) {
      try { if (valor) localStorage.setItem(clave, valor); else localStorage.removeItem(clave); } catch {}
    },
    // Oculta para los invitados, esté o no activo el modo administrador.
    oculta: ruta => ocultas.some(pagina => pagina.ruta === ruta),
    visible: ruta => activo || !ocultas.some(pagina => pagina.ruta === ruta),
  };
})();
