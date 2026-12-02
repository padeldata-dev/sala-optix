// Sugerencias para Optix Studio (el corcho grande del making of): leer, enviar y (con la clave de Fran) ocultar.
// Misma base de datos y mismas protecciones que el tablón de los fans; tabla «sugerencias».
// Base de datos: Cloudflare D1, enlazada como DB (ver wrangler.toml).

const ADMIN_HASH = '7a86805e941f45799d681013a48074bc18cf2b4d11b52a82c2c65550def34a5e';
const SALT = 'universo-optix-sugerencias';
const LIMIT = 60;

// palabras que no se publican (insultos fuertes, odio, spam típico)
const BLOCK = [
  'hijo de puta', 'hijoputa', 'puta madre', 'gilipollas', 'subnormal', 'maricon', 'maricón', 'retrasado',
  'mongolo', 'sudaca', 'negrata', 'moro de mierda', 'zorra', 'cabron', 'cabrón', 'polla', 'coño',
  'follar', 'porno', 'casino', 'viagra', 'crypto', 'bitcoin', 'nazi', 'heil',
];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

const clean = s =>
  String(s || '')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zñ0-9 ]/g, ' ').replace(/\s+/g, ' ');

function badText(s) {
  const f = ' ' + fold(s) + ' ';
  return BLOCK.some(w => f.includes(' ' + fold(w) + ' ') || (w.includes(' ') && f.includes(fold(w))));
}

async function list(env) {
  const { results } = await env.DB.prepare(
    'SELECT id, name, body, created FROM sugerencias WHERE hidden = 0 ORDER BY created DESC LIMIT ?'
  ).bind(LIMIT).all();
  return results || [];
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  return json({ comments: await list(env) });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  let data;
  try { data = await request.json(); } catch { return json({ error: 'Mensaje no válido.' }, 400); }
  if (data.web) return json({ ok: true, comments: await list(env) }); // trampa para robots

  const name = clean(data.name).replace(/\s+/g, ' ').slice(0, 40);
  const body = clean(data.body).slice(0, 500);
  if (name.length < 2) return json({ error: 'Escribe tu nombre (mínimo 2 letras).' }, 400);
  if (body.length < 3) return json({ error: 'El mensaje es demasiado corto.' }, 400);
  if (/(https?:\/\/|www\.|\.com\b|\.es\b|\.net\b)/i.test(body + ' ' + name))
    return json({ error: 'Por ahora no se pueden poner enlaces en las sugerencias.' }, 400);
  if (badText(name) || badText(body))
    return json({ error: 'Tu mensaje tiene palabras que no se publican. Cámbialas y vuelve a intentarlo.' }, 400);

  const ip = request.headers.get('cf-connecting-ip') || 'x';
  const ipHash = (await sha256(SALT + ip)).slice(0, 32);
  const now = Date.now();
  const recent = await env.DB.prepare(
    'SELECT SUM(created > ?) AS min, COUNT(*) AS day FROM sugerencias WHERE ip_hash = ? AND created > ?'
  ).bind(now - 60_000, ipHash, now - 86_400_000).first();
  if (recent && recent.min > 0) return json({ error: 'Espera un minuto antes de enviar otra sugerencia.' }, 429);
  if (recent && recent.day >= 10) return json({ error: 'Has llegado al máximo de sugerencias por hoy. ¡Gracias por participar!' }, 429);
  const dup = await env.DB.prepare('SELECT id FROM sugerencias WHERE body = ? AND created > ? LIMIT 1')
    .bind(body, now - 86_400_000).first();
  if (dup) return json({ error: 'Esa sugerencia ya está en el corcho.' }, 409);

  await env.DB.prepare('INSERT INTO sugerencias (name, body, created, ip_hash) VALUES (?, ?, ?, ?)')
    .bind(name, body, now, ipHash).run();
  return json({ ok: true, comments: await list(env) }, 201);
}

// Ocultar una sugerencia: DELETE /api/sugerencias?id=123 con la cabecera x-admin-key
export async function onRequestDelete({ request, env }) {
  if (!env.DB) return json({ error: 'sin base de datos' }, 503);
  const key = request.headers.get('x-admin-key') || '';
  if (!key || (await sha256(key)) !== ADMIN_HASH) return json({ error: 'No autorizado.' }, 401);
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!Number.isInteger(id) || id < 1) return json({ error: 'Falta el mensaje.' }, 400);
  await env.DB.prepare('UPDATE sugerencias SET hidden = 1 WHERE id = ?').bind(id).run();
  return json({ ok: true, comments: await list(env) });
}
