# Ainhoa eta Borja

Web de la boda: https://www.ainhoaetaborja.es

- `public/`: todo lo que se publica (HTML, CSS, JS, imágenes, vídeos y `_worker.js`).
- Cada cambio que llega a `main` dentro de `public/` se publica solo en Cloudflare Pages
  (proyecto `ainhoa-eta-borja`) mediante `.github/workflows/deploy.yml`.
- La base de datos D1 (`DB`) y los secretos (`ADMIN_KEY`, `RSVP_SECRET`, `RSVP_URL`, `BUS_ROUTES`)
  se configuran en Cloudflare, no en este repositorio.

Secretos necesarios en GitHub (Settings › Secrets and variables › Actions):
`CLOUDFLARE_API_TOKEN` (permiso Cloudflare Pages: Edit) y `CLOUDFLARE_ACCOUNT_ID`.
