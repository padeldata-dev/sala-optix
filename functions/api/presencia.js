// Puente hacia el servidor de presencia (Worker optix-presencia), enlazado como PRESENCIA en wrangler.toml.
// Así la web conecta su WebSocket a su propio dominio: /api/presencia
export async function onRequest({ request, env }) {
  if (!env.PRESENCIA) return new Response('Presencia no disponible', { status: 503 });
  return env.PRESENCIA.fetch(request);
}
