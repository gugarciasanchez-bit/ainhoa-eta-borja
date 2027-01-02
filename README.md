# Ainhoa eta Borja

Web de la boda: https://www.ainhoaetaborja.es

- `public/`: todo lo que se publica (HTML, CSS, JS, imágenes, vídeos y `_worker.js`).
- Cada cambio que llega a `main` dentro de `public/` se publica solo en Cloudflare Pages
  (proyecto `ainhoa-eta-borja`) mediante `.github/workflows/deploy.yml`.
- La base de datos D1 (`DB`) y los secretos (`ADMIN_KEY`, `RSVP_SECRET`, `RSVP_URL`, `BUS_ROUTES`)
  se configuran en Cloudflare, no en este repositorio.

Secreto necesario en GitHub (Settings › Secrets and variables › Actions):
`CLOUDFLARE_API_TOKEN` (permiso de cuenta Cloudflare Pages: Edit).

## Idioma
- La web está solo en castellano. El euskera se quitó el 2 de enero de 2027.

## Instalar la app

- Quien abre la web desde el móvil ve un vídeo que enseña a instalarla (`showInstallVideo` en `public/entry.js`).
  Se elige solo según el móvil: iPhone con iOS 27, con iOS 26 o anterior, y Android.
- Los vídeos están en `public/videos/instalar/` y se generan con `herramientas/videos-instalar`
  (`npm install && npm run generar`; hacen falta Playwright y ffmpeg). Los textos están en `textos.js`.
- Si cambia la duración de algún paso en `escena.js`, hay que actualizar los tiempos de `installVideos`
  en `public/entry.js`, y al regenerarlos subir el `?v=` de los vídeos en ese mismo archivo.

## Páginas ocultas y modo administrador
- `public/modo.js`: la lista `ocultas` son las páginas que los invitados no ven (Historia, Calendario y El ramo). Están ocultas, no borradas:
  su dirección lleva a Inicio o a Extras y no salen en los avisos. Para publicar una, quitarla de la lista y subir las versiones.
- El modo administrador enseña la app entera en ese dispositivo: las `ocultas` y las que están en `proximamente`. Se activa en `/admin` › Resumen
  («Ver la app completa»). A `/admin` se llega desde la app con cinco toques seguidos en el logotipo.
- Con el modo activo sale el botón «Admin» arriba a la izquierda, y un punto dorado marca lo que los invitados no ven.
- El modo se guarda en `localStorage` y solo decide qué se enseña: el código de las páginas ocultas es público, como el del resto de la web.
  Los datos de los invitados siguen pidiendo `ADMIN_KEY`.

## Calendario
- `public/calendario.js`: lista `dates` con las fechas señaladas de 2027. Se muestran de enero a julio (`shownMonths`).

## Privacidad
- `public/privacidad.js`: ventana con el texto de privacidad, que se abre desde un enlace pequeño al final de Contacto y de Confirmar.
- Cuenta lo que guarda `_worker.js`. Si se recoge algo nuevo, hay que añadirlo ahí. El ramo sale solo al publicarlo;
  el quiz (nombre y puntuación) hay que añadirlo cuando se publique.

## Extras y avisos

- `public/avisos.js`: lista `proximamente` con las secciones que aún no están publicadas
  (`quiz`, `galeria`, `autobus`). Una sola activación de avisos apunta al invitado a todas
  y las tres páginas lo recuerdan.
- La primera vez que se abre la app instalada, una ventana invita a activar las notificaciones
  (`inviteToNotify` en `public/avisos.js`). Sale una sola vez por dispositivo y no aparece en el navegador.
- `public/extras.js`: menú de Extras (Fotomatón, Filtros, ¿Cuánto nos conoces?, Galería, El ramo, Cápsula del tiempo).
- Lugar (`app.js`): bajo «El autobús» está el botón de avisos para los horarios.
- Desde `/admin` › Avisos se ve cuántos esperan cada cosa y se envía el aviso.
- Las claves de los avisos se crearon con la Action «Configurar notificaciones» y están en
  Cloudflare como `VAPID_PRIVATE_JWK`.

## Fotomatón
- `public/fotomaton.js`: la cabina (cortina, pantalla, botón y ranura). Las fotos no salen del móvil.
- La tira tiene siempre cuatro fotos. Los filtros están en la lista `filters`: `preview` es lo que se ve en pantalla y `tone` lo que sale en la tira.
- El filtro se calcula píxel a píxel (`develop`): Safari no aplica `ctx.filter` en el canvas.

## Filtros
- `public/reels.js` (`/reels`, en Extras): fotos verticales de 1080×1920; al entrar se abre la cámara. No salen del móvil.
- `designs` son los textos de la boda, dibujados en un canvas: se escriben ahí.
  Van entre y=250 y y=1580, porque Instagram tapa el resto de un reel con sus botones.
- `filters` son los filtros, con aspecto de carrete (grano, halo en las luces, luz que se cuela, negros lavados). Los aplica `createFilm`
  con WebGL, igual en directo que en la foto guardada. No se usa `ctx.filter`, que Safari no aplica.
- La foto ocupa toda la pantalla. Un dedo desliza entre filtros, dos dedos mueven o amplían la foto y un toque esconde los botones.

## Galería
- `public/galeria.js`: subida de fotos, cuadrícula de fotos cuadradas y visor con la foto entera.
- Las fotos de los invitados se publican al subirlas, sin aprobación. En `/admin` › Galería se eliminan y se suben las del fotógrafo.
- Se ordenan solas (`readGaleriaUpload` y `galeriaBoda` en `_worker.js`):
  - «La boda»: hechas entre el 19 de junio de 2027 a las 00:00 y el 20 a las 12:00. Van por horas; las que no traen hora, al final.
  - «Fotos del pasado»: subidas antes de la boda, o hechas antes. Van por persona.
  - La hora sale de la cámara (EXIF). Si la foto no la trae, de la fecha del archivo, salvo que sea posterior a la boda.
- Cada grupo enseña unas pocas fotos, por turnos entre quienes las han subido, y el resto al pulsar «Ver las N fotos».
- Las fotos se guardan en D1, junto a las confirmaciones (500 MB en el plan gratuito). Al llegar a 450 MB (`baseLlena`) no se admiten más.
- La lista se guarda 20 segundos en la caché de Cloudflare.
- Vista previa mientras está sin publicar: el modo administrador o `/galeria?vista-previa`.
- Para publicarla: quitar `'galeria'` de `proximamente` en `public/avisos.js`.

## Cápsula del tiempo
- `public/capsula.js`: cada invitado deja un mensaje privado de hasta 1.500 caracteres. Hace falta haber rellenado
  Confirmar (aunque sea para decir que no viene), porque el mensaje va ligado al teléfono de la confirmación.
- Se puede escribir, cambiar y borrar hasta el 18 de junio de 2027 a las 00:01 (`capsulaCierre` en `_worker.js`).
- `/admin` › Cápsula solo enseña quién ha escrito, sin el texto, hasta el 18 de junio de 2027 a las 20:00 (`capsulaApertura`); después, los mensajes.
- «Reiniciar datos» no borra estos mensajes.
- La animación en 3D al guardar y al editar está en `herramientas/capsula-3d/escena.js` (Three.js, licencia MIT). Se genera
  con `npm install && npm run generar`, que crea `public/capsula-3d.js`; después hay que subir su `?v=` en `capsula.js`.
  Si el móvil no puede con ella, sale la versión plana.

## El ramo
- `public/ramo.js` (`/ramo`, en Extras): pantallas, controles y clasificación del juego.
- La escena en 3D y las reglas están en `herramientas/ramo-3d` (Three.js, licencia MIT). Se genera con `npm install && npm run generar`,
  que crea `public/ramo-3d.js`; después hay que subir su `?v=` en `ramo.js`.
  - `reglas.js`: puntos, ritmo y vidas. Si cambia el ritmo, hay que copiarlo en `ramoMaximo` (`_worker.js`), que descarta puntuaciones imposibles.
  - `texturas.js`: ruido procedural y los mapas que salen de él (color, normales, rugosidad y oclusión), y las cáusticas.
  - `luz.js`: dispersión de luz, luz de borde y reflejo plano; oclusión de la escena, niebla volumétrica, brillo y mapeo de tonos.
  - `figuras.js`: Ainhoa, los invitados, el ramo, la copa y el tacón. `escena.js`: el decorado, la cámara y el movimiento.
- Hay cuatro niveles de calidad (`levels` en `escena.js`). Si el móvil va lento, baja solo y lo recuerda.
- Jugar es libre. Para entrar en la clasificación hace falta haber rellenado Confirmar: una fila por invitado, con su mejor partida.
  La web solo enseña el apodo; el nombre se ve en `/admin` › Ramo, donde se puede quitar a alguien. «Reiniciar datos» vacía la clasificación.

## Avisos programados
- En `/admin` › Avisos se elige «Ahora» o «Programar» con fecha y hora (hora de España).
- `cron/`: Worker de Cloudflare que cada minuto llama a `/api/cron/avisos` para enviar los que tocan.
- Configuración única: Action «Configurar avisos programados» (crea la clave `CRON_SECRET`
  en el Worker y en la web). El token de Cloudflare necesita permiso de Workers Scripts: Edit.
