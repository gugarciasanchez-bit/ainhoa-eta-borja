# Ainhoa eta Borja

Web de la boda: https://www.ainhoaetaborja.es

- `public/`: todo lo que se publica (HTML, CSS, JS, imágenes, vídeos y `_worker.js`).
- Cada cambio que llega a `main` dentro de `public/` se publica solo en Cloudflare Pages
  (proyecto `ainhoa-eta-borja`) mediante `.github/workflows/deploy.yml`.
- La base de datos D1 (`DB`) y los secretos (`ADMIN_KEY`, `RSVP_SECRET`, `RSVP_URL`, `BUS_ROUTES`)
  se configuran en Cloudflare, no en este repositorio.

Secreto necesario en GitHub (Settings › Secrets and variables › Actions):
`CLOUDFLARE_API_TOKEN` (permiso de cuenta Cloudflare Pages: Edit).

## Extras y avisos

- `public/avisos.js`: lista `proximamente` con las secciones que aún no están publicadas
  (`quiz`, `galeria`, `autobus`). Una sola activación de avisos apunta al invitado a todas
  y las tres páginas lo recuerdan.
- `public/extras.js`: menú de Extras (Fotomatón, ¿Cuánto nos conoces?, Galería).
- Lugar (`app.js`): bajo «El autobús» está el botón de avisos para los horarios.
- Desde `/admin` › Avisos se ve cuántos esperan cada cosa y se envía el aviso.
- Las claves de los avisos se crearon con la Action «Configurar notificaciones» y están en
  Cloudflare como `VAPID_PRIVATE_JWK`.
