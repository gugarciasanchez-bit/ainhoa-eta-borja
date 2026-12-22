# Ainhoa eta Borja

Web de la boda: https://www.ainhoaetaborja.es

- `public/`: todo lo que se publica (HTML, CSS, JS, imágenes, vídeos y `_worker.js`).
- Cada cambio que llega a `main` dentro de `public/` se publica solo en Cloudflare Pages
  (proyecto `ainhoa-eta-borja`) mediante `.github/workflows/deploy.yml`.
- La base de datos D1 (`DB`) y los secretos (`ADMIN_KEY`, `RSVP_SECRET`, `RSVP_URL`, `BUS_ROUTES`)
  se configuran en Cloudflare, no en este repositorio.

Secreto necesario en GitHub (Settings › Secrets and variables › Actions):
`CLOUDFLARE_API_TOKEN` (permiso de cuenta Cloudflare Pages: Edit).

## Extras

- `public/extras.js`: menú de Extras. En `disponible` se activan el quiz y la galería
  (mientras estén en `false` muestran «Próximamente» con el botón de avisos).
- Avisos (notificaciones push): los invitados se apuntan desde «Próximamente».
  Desde `/admin` › Avisos se ve cuántos esperan cada sección y se envía el aviso.
- Las claves de los avisos se crean una vez con la Action «Configurar notificaciones»
  (Actions › Configurar notificaciones › Run workflow) y quedan guardadas en Cloudflare
  como `VAPID_PRIVATE_JWK`.
