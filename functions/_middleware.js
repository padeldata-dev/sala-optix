// Enlaces para compartir un lugar concreto: /?ir=<lugar>. A los robots de las redes sociales
// se les sirve la portada (título, texto e imagen) de ese lugar; la web luego te lleva allí.
const SITE = 'https://sala.franperalta.es';
const SALAS = {
  para: ['Sala Paramnesia', 'Paramnesia'], crime: ['Sala El Triángulo Azul', 'El Triángulo Azul'],
  feria: ['Sala Manolita en Feria', 'Manolita en Feria'], chapel: ['Sala Eucaristía Fatal', 'Eucaristía Fatal'],
  street: ['Sala Hermanos Hellsing', 'Hermanos Hellsing'], pool: ['Sala Comitiva Real', 'Comitiva Real'], bunker: ['Sala Anatolli', 'Anatolli'],
};
const PLACES = {
  sala: ['La sala de cine', 'Siéntate en la sala del Universo Optix y elige tráiler: doce proyecciones de Optix Studio.'],
  vestibulo: ['El vestíbulo', 'Taquilla, palomitas, tragaperras, casetas de feria y las estatuas de El Triángulo Azul.'],
  oficinas: ['Las oficinas de Optix Studio', 'Entra donde se prepara lo próximo: sala de montaje, tablero de rodaje y proyector.'],
  rodaje: ['Detrás de las cámaras', 'Fotos de rodaje y el plató donde se hace el Universo Optix.'],
};
for (const [k, [t, saga]] of Object.entries(SALAS))
  PLACES[k] = [t, `La sala temática de ${saga}: sus tráilers, su ambiente y algún secreto escondido. Un cine interactivo en 3D de Optix Studio.`];

class Attr {
  constructor(v) { this.v = v; }
  element(el) { el.setAttribute('content', this.v); }
}
class Text {
  constructor(v) { this.v = v; }
  element(el) { el.setInnerContent(this.v); }
}

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const key = url.searchParams.get('ir');
  const res = await next();
  if (request.method !== 'GET' || !key || !PLACES[key] || !(url.pathname === '/' || url.pathname === '/index.html')) return res;
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const [title, desc] = PLACES[key];
  const full = `${title} · Universo Optix`, img = `${SITE}/media/og/${key}.jpg`, link = `${SITE}/?ir=${key}`;
  return new HTMLRewriter()
    .on('title', new Text(full))
    .on('meta[property="og:title"]', new Attr(full)).on('meta[name="twitter:title"]', new Attr(full))
    .on('meta[property="og:description"]', new Attr(desc)).on('meta[name="twitter:description"]', new Attr(desc))
    .on('meta[property="og:image"]', new Attr(img)).on('meta[name="twitter:image"]', new Attr(img))
    .on('meta[property="og:url"]', new Attr(link))
    .transform(res);
}
