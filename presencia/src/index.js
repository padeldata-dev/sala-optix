// Presencia en tiempo real para Universo Optix (sala.franperalta.es).
// Un único Durable Object «cine» mantiene los WebSockets de los visitantes y reenvía
// sus posiciones a los demás. No guarda nada salvo un contador para numerar espectadores.
import { DurableObject } from 'cloudflare:workers';

const MAX = 80;
const ORIGIN_OK = /^https:\/\/([a-z0-9-]+\.)?(sala\.franperalta\.es|sala-optix\.pages\.dev)$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const num = v => (Number.isFinite(+v) ? Math.round(+v * 100) / 100 : 0);

export class Sala extends DurableObject {
  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket')
      return new Response('Presencia de Universo Optix', { status: 200 });
    const socks = this.ctx.getWebSockets();
    if (socks.length >= MAX) return new Response('Sala llena', { status: 503 });

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const id = crypto.randomUUID().slice(0, 8);
    let n = ((await this.ctx.storage.get('n')) || 0) % 999 + 1;
    await this.ctx.storage.put('n', n);

    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id, n, s: null });
    const peers = socks
      .map(w => { try { return w.deserializeAttachment(); } catch { return null; } })
      .filter(a => a && a.s)
      .map(a => ({ id: a.id, n: a.n, ...a.s }));
    server.send(JSON.stringify({ t: 'hi', id, n, peers, count: socks.length + 1 }));
    this.broadcast({ t: 'join', id, n, count: socks.length + 1 }, server);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 300) return;
    let d;
    try { d = JSON.parse(msg); } catch { return; }
    const a = ws.deserializeAttachment() || {};
    if (d.t === 'p') {
      a.s = { x: num(d.x), y: num(d.y), z: num(d.z), r: num(d.r), m: String(d.m || '').slice(0, 8) };
      ws.serializeAttachment(a);
      this.broadcast({ t: 'p', id: a.id, n: a.n, ...a.s }, ws);
    } else if (d.t === 'e' && typeof d.e === 'string') {
      this.broadcast({ t: 'e', id: a.id, e: d.e.slice(0, 8) }, ws);
    }
  }

  webSocketClose(ws) { this.leave(ws); }
  webSocketError(ws) { this.leave(ws); }

  leave(ws) {
    let a = null;
    try { a = ws.deserializeAttachment(); } catch {}
    try { ws.close(1000, 'adiós'); } catch {}
    if (a) this.broadcast({ t: 'bye', id: a.id, count: Math.max(0, this.ctx.getWebSockets().length - 1) }, ws);
  }

  broadcast(obj, except) {
    const s = JSON.stringify(obj);
    for (const w of this.ctx.getWebSockets()) {
      if (w === except) continue;
      try { w.send(s); } catch {}
    }
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (origin && !ORIGIN_OK.test(origin)) return new Response('Origen no permitido', { status: 403 });
    const stub = env.SALA.get(env.SALA.idFromName('cine'));
    return stub.fetch(request);
  },
};
