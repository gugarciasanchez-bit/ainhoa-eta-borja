// Cada minuto: pide a la web que envíe los avisos programados vencidos.
// Repite mientras queden envíos (cada llamada manda un lote).
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(run(env));
  },
};

async function run(env) {
  if (!env.CRON_SECRET) return;
  for (let i = 0; i < 20; i++) {
    const response = await fetch(env.SITE + '/api/cron/avisos', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.CRON_SECRET },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.more) return;
  }
}
