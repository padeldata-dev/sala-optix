// Estadísticas de visitas sin cookies: solo se cuentan eventos por día (nada personal).
// POST {ev} suma uno al contador del día. GET ?key=… (clave de Fran) devuelve los totales.
const ADMIN_HASH = '7a86805e941f45799d681013a48074bc18cf2b4d11b52a82c2c65550def34a5e';
const OK = /^(visita|tour|explorar|sala|oficinas|rodaje|sotano|zombis|mapa|cromos|tablon|fotomaton|trailer:[a-z0-9-]{2,40}|room:[a-z]{2,10})$/;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
async function sha256(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return new Response(null, { status: 204 });
  let d;
  try { d = await request.json(); } catch { return new Response(null, { status: 204 }); }
  const ev = String(d.ev || '');
  if (!OK.test(ev)) return new Response(null, { status: 204 });
  const day = new Date().toISOString().slice(0, 10);
  await env.DB.prepare('INSERT INTO visitas (day, ev, n) VALUES (?, ?, 1) ON CONFLICT(day, ev) DO UPDATE SET n = n + 1').bind(day, ev).run();
  return new Response(null, { status: 204 });
}

export async function onRequestGet({ request, env }) {
  const key = new URL(request.url).searchParams.get('key');
  if (!key || (await sha256(key)) !== ADMIN_HASH) return json({ error: 'No autorizado.' }, 401);
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  const { results: total } = await env.DB.prepare('SELECT ev, SUM(n) AS n FROM visitas GROUP BY ev ORDER BY n DESC').all();
  const { results: days } = await env.DB.prepare("SELECT day, SUM(n) AS n FROM visitas WHERE ev = 'visita' GROUP BY day ORDER BY day DESC LIMIT 60").all();
  return json({ total, days });
}
