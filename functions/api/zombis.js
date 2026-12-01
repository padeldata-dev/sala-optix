// Ranking compartido del modo zombis del sótano. Base de datos: Cloudflare D1 (DB), tabla «zombis».
const SALT = 'universo-optix-zombis';
const BLOCK = ['hijo de puta', 'hijoputa', 'puta', 'gilipollas', 'subnormal', 'maricon', 'retrasado', 'mongolo',
  'sudaca', 'negrata', 'zorra', 'cabron', 'polla', 'coño', 'porno', 'nazi', 'heil', 'casino', 'viagra'];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
async function sha256(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9 ]/g, ' ');
const bad = s => { const f = ' ' + fold(s) + ' '; return BLOCK.some(w => f.replace(/\s+/g, ' ').includes(' ' + fold(w) + ' ')); };

async function top(env) {
  const { results } = await env.DB.prepare(
    'SELECT name, MAX(rounds) AS rounds, MAX(pts) AS pts FROM zombis GROUP BY lower(name) ORDER BY rounds DESC, pts DESC LIMIT 10'
  ).all();
  return results || [];
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  return json({ top: await top(env) });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  let d;
  try { d = await request.json(); } catch { return json({ error: 'Datos no válidos.' }, 400); }
  const name = String(d.name || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
  const rounds = Math.floor(+d.rounds), pts = Math.floor(+d.pts);
  if (name.length < 2) return json({ error: 'Escribe tu nombre (mínimo 2 letras).' }, 400);
  if (bad(name)) return json({ error: 'Ese nombre no se puede publicar.' }, 400);
  /* límites razonables: nadie supera estas cifras jugando de verdad */
  if (!(rounds >= 1 && rounds <= 80) || !(pts >= 0 && pts <= 60000 + rounds * 4000)) return json({ error: 'Puntuación no válida.' }, 400);
  const ip = (await sha256(SALT + (request.headers.get('cf-connecting-ip') || 'x'))).slice(0, 32);
  const now = Date.now();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM zombis WHERE ip = ? AND created > ?').bind(ip, now - 30000).first();
  if (recent && recent.n > 0) return json({ error: 'Espera unos segundos antes de volver a enviar.' }, 429);
  await env.DB.prepare('INSERT INTO zombis (name, rounds, pts, created, ip) VALUES (?, ?, ?, ?, ?)').bind(name, rounds, pts, now, ip).run();
  return json({ ok: true, top: await top(env) });
}
