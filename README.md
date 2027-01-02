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

## App de Android (APK)
- `herramientas/apk`: la web a pantalla completa, para quien no pueda instalarla desde Chrome. No depende de Chrome.
  Carga la web real: los cambios de `public/` llegan solos y no hace falta otra APK, salvo que se toque esa carpeta.
- `public/entry.js` la reconoce por `AinhoaBorjaApp` en el nombre del navegador, y `public/app-android.js` le pide lo que
  una página no puede hacer ahí dentro: guardar y compartir fotos y añadir la boda al calendario.
- No recibe los avisos de `/admin` › Avisos: Android no permite notificaciones web fuera de un navegador.
- Se genera con `CLAVE=… CLAVE_PASS=… ./generar.sh` (al principio del archivo están los paquetes que necesita).
  La clave de firma no está en este repositorio. Sin esa misma clave no se puede actualizar la app ya instalada.

## Páginas ocultas y modo administrador
- `public/modo.js`: la lista `ocultas` son las páginas que los invitados no ven (Historia, Calendario y La carrera). Están ocultas, no borradas:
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
- Cuenta lo que guarda `_worker.js`. Si se recoge algo nuevo, hay que añadirlo ahí.
  El quiz (nombre y puntuación) hay que añadirlo cuando se publique.

## Extras y avisos

- `public/avisos.js`: lista `proximamente` con las secciones que aún no están publicadas
  (`quiz`, `galeria`, `autobus`). Una sola activación de avisos apunta al invitado a todas
  y las tres páginas lo recuerdan.
- La primera vez que se abre la app instalada, una ventana invita a activar las notificaciones
  (`inviteToNotify` en `public/avisos.js`). Sale una sola vez por dispositivo y no aparece en el navegador.
- `public/extras.js`: menú de Extras (Fotomatón, Filtros, ¿Cuánto nos conoces?, Galería, La carrera, Cápsula del tiempo).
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

## La carrera
- `public/carrera.js` (`/carrera`, en Extras): pantallas, controles y récord de puntos, que se guarda solo en el móvil. Oculta a los invitados (`public/modo.js`).
- El juego en 3D está en `herramientas/carrera-3d` (Three.js, licencia MIT). Se genera con `npm install && npm run generar`, que crea
  `public/carrera-3d.js`; después hay que subir su `?v=` en `carrera.js` y el de `carrera.js` en `app.js`.
  - `datos.js`: el recorrido real, con sus curvas, edificios, arbolado y montes. Sale de Overture Maps / OpenStreetMap (licencia ODbL: no quitar
    la mención de la pantalla de inicio) y del relieve de Terrain Tiles. Se rehace con `descargar.py`, `ruta.py` y `datos.py`.
    Los tramos y cuánto se acorta cada uno están en `Z` (`datos.py`); la A-8 es la que más se acorta.
  - `pista.js`: posición y terreno. `mundo.js`: paisaje. `monumentos.js`: ayuntamiento, Social Antzokia, San Pedro, Kafe Basoa, puente de Ariz,
    Bar 5 Estrellas, hospital, Repsol y túnel. `caserio.js`: la llegada. `coches.js`: el tráfico de la A-8.
  - `karts.js`: los diez karts con su piloto; corren los diez a la vez y se elige uno en la salida.
  - `relieve.js`: saca el relieve de cada textura y añade manchas y desgaste. `detalle.js`: hierba, flores, rocas, vallas, bancos y terrazas.
  - `figura.js`: el esqueleto y cómo se mueve. `personas.js`: Ainhoa y Borja, de novios, y Lea. No hay más gente en el recorrido (lo pidió Borja).
  - `objetos.js`: los corazones (100 puntos), los regalos y los ocho objetos que llevan dentro, con su icono. Cómo actúan y qué toca según el puesto
    está en `reglas.js`, junto a la conducción (derrape con acelerón, salida rápida) y la puntuación (`score`): corazones + aciertos + tiempo + puesto.
  - Siempre en apaisado: si el móvil está de pie, `carrera.js` gira toda la pantalla con CSS (clase `girada`). El aviso «Pon el móvil en vertical» (`entry.js`) sale en toda la app menos aquí. Mando a la izquierda y pedales a la derecha;
    en ordenador, flechas, espacio (derrape) y E (objeto).
  - `luz.js`: el acabado (oclusión ambiental, resplandor, bruma, color y desenfoque de velocidad; los karts llevan alfa 0 para salir nítidos), con cuatro niveles (`LEVELS`), del móvil sencillo al ordenador
  - `reglas.js`: conducción, rivales, tráfico y turbo. `escena.js`: cámara, luz y fotogramas. Si el móvil va lento, baja solo la resolución y luego el nivel.

## Cápsula del tiempo
- `public/capsula.js`: cada invitado deja un mensaje privado de hasta 1.500 caracteres. Hace falta haber rellenado
  Confirmar (aunque sea para decir que no viene), porque el mensaje va ligado al teléfono de la confirmación.
- Se puede escribir, cambiar y borrar hasta el 18 de junio de 2027 a las 00:01 (`capsulaCierre` en `_worker.js`).
- `/admin` › Cápsula solo enseña quién ha escrito, sin el texto, hasta el 18 de junio de 2027 a las 20:00 (`capsulaApertura`); después, los mensajes.
- «Reiniciar datos» no borra estos mensajes.
- La animación en 3D al guardar y al editar está en `herramientas/capsula-3d/escena.js` (Three.js, licencia MIT). Se genera
  con `npm install && npm run generar`, que crea `public/capsula-3d.js`; después hay que subir su `?v=` en `capsula.js`.
  Si el móvil no puede con ella, sale la versión plana.

## Avisos programados
- En `/admin` › Avisos se elige «Ahora» o «Programar» con fecha y hora (hora de España).
- `cron/`: Worker de Cloudflare que cada minuto llama a `/api/cron/avisos` para enviar los que tocan.
- Configuración única: Action «Configurar avisos programados» (crea la clave `CRON_SECRET`
  en el Worker y en la web). El token de Cloudflare necesita permiso de Workers Scripts: Edit.
