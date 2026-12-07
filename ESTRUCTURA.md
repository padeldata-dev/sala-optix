# Estructura del código · Universo Optix

La web está repartida en **bloques**: cada zona del cine tiene su carpeta y cada sala temática, su ficha. Se puede tocar una parte sin abrir el resto.

```
index.html            solo el HTML (paneles, botones, pantalla de carga) y el cargador de bloques
css/                  estilos
  base.css            general, cabecera, cartelera, paneles, guía, monedero
  mapa-tour.css       palomitas, mapa y tour
  paneles-zombis.css  modo zombis, tablón y demás paneles
  movil.css           ajustes para móvil en horizontal
js/
  nucleo/             lo que usa todo: datos de tráilers, motor 3D, cargas, estadísticas, luces, presencia, bucle
  cine/               la sala de cine: butacas, pantalla, telón, proyector, postprocesado
  pasillo/            pasillo de las salas temáticas, puertas, cuadros
  vestibulo/          vestíbulo, taquilla, palomitas, tragaperras, tablón, casetas de feria, cromos
  making-of/          «Detrás de las cámaras»
  salas/              motor de las salas temáticas
    fichas.js         registro de fichas (FICHA, FICHAS)
    fichas/<tema>.js  UNA SALA POR ARCHIVO: todo lo suyo está ahí
    interiores.js     construye paredes, suelo y puerta de cada sala y llama a su ficha
    montaje.js        ejecuta el «montaje» de cada ficha
  oficinas/           oficinas de Optix Studio
  sotano-zombis/      el sótano, el modo zombis, armas, laboratorio, Sala 0 y arsenal
  tren-bruja/         el tren de la bruja: entrada en el hueco libre del pasillo y el recorrido
  sonido/             sonido sintetizado, música, motor del ambiente de las salas y sonidos grabados (muestras.js → media/sonidos, CC0)
  interfaz/           mapa, tour, paneles, cámara, explorar, guía, interacción y controles táctiles
media/models/armas/   modelos de las armas (con CREDITOS.txt)
```

Cada archivo empieza con una línea que explica qué contiene.

## Las salas temáticas: una ficha por sala

Cada sala es un archivo en `js/salas/fichas/` con todo lo que la hace única:

| Parte de la ficha | Qué es |
|---|---|
| `sala` | lado del pasillo (`-1` izquierda, `1` derecha), puesto (`0` junto a la sala de cine … `3` junto al vestíbulo), saga y colores del neón de la puerta |
| `aspecto` | cómo se pintan las paredes, el suelo y el techo (la luz va dibujada en la textura) |
| `tele` | dónde va la tele de tubo con el tráiler de la saga |
| `objeto` | el objeto escondido del pasaporte: posición, nombre y `dibujar()` |
| `interior(k)` | muebles y decorado hechos a mano. `k` trae las herramientas: `add`, `std`, `block`, `shadow`, `hit`, `glowSpr`… |
| `vida(k)` | lo que se mueve (lluvia, burbujas, rotativo…). Cada `addFX` solo se ejecuta si estás cerca |
| `montaje()` | modelos 3D (`RM`), fotos (`wallPhoto`) y mecánicas propias. Puede devolver `{update(t,dt)}` para animarse cada fotograma |
| `sonido(a)` | ambiente sonoro sintetizado de la sala |

Todas las partes son opcionales menos `sala` y `aspecto`.

Coordenadas dentro de una sala: `u` son los metros desde la pared de la puerta (0 a 6) y `v` la posición a lo largo (0 a 7,5). La misma ficha sirve en los dos lados del pasillo: se refleja sola.

### Añadir una sala nueva

1. Copia la ficha más parecida, por ejemplo `fichas/feria.js`, como `fichas/<nuevo>.js`.
2. Sustituye el nombre del tema en todo el archivo (`'feria'` por `'<nuevo>'`). Aparece en `FICHA(...)`, `RM(...)` y `Rf(...)`.
3. Cambia `sala`: `saga` (la misma que en `js/nucleo/peliculas.js`, para que la tele y los carteles encuentren su tráiler), el neón y el hueco.
4. Añade `'salas/fichas/<nuevo>.js'` a `OPTIX_BLOQUES` en `index.html`, junto a las demás fichas.

Lo demás se ajusta solo: puerta y neón en el pasillo, el mapa, ocultar por zonas, el pasaporte (un sello más), el sonido y la tele.

**Huecos del pasillo:** hay 8 (2 lados × 4 puestos) y hoy hay 7 salas. El libre (lado derecho, puesto 0) lo ocupa el tren de la bruja, que se coloca solo en el primer hueco libre (`SOON_DOOR`). Si una sala nueva lo ocupara, el tren desaparecería: habría que alargar el pasillo. Para más de 8 salas habría que alargar el pasillo, con `BACK` y `LZ0` en `js/nucleo/motor.js`.

Se probó creando una sala copiada de la feria: apareció su puerta con neón, se montó por dentro y el pasaporte pasó a 7 sellos, sin errores.

## Cómo se cargan los bloques

La lista de bloques, **en orden**, está en `index.html` (`window.OPTIX_BLOQUES`). El navegador los pide todos a la vez y, cuando han llegado, los ejecuta juntos y en ese orden, como si fueran un solo programa:

- Una función (`function nombre(){}`) se puede llamar desde cualquier bloque y en cualquier momento.
- Una constante (`const` / `let`) solo existe a partir del punto en que se crea. Al arrancar, un bloque solo puede usar las de los bloques anteriores; dentro de funciones que se ejecutan más tarde se pueden usar todas.
- En las herramientas del navegador, los errores salen con su archivo y su línea reales (`js/…`).
- `nucleo/bucle.js` va siempre el último, porque arranca el dibujo.
- `js/` y `css/` se piden siempre frescos (`_headers` y `sw.js`): al publicar no hace falta cambiar nombres ni números de versión.

## Rendimiento

- **Lo pesado se carga al acercarse.** Unos 100 modelos 3D, las fotos y los vídeos se piden solo cuando estás cerca (`model(...,{near})`). En móvil, las texturas se reducen a 512 px.
- **Solo se dibuja lo que se ve.** Si estás en una zona, las demás (sótano, oficinas, salas cerradas) no se dibujan: `zcScan` / `zcUpdate` en `js/nucleo/bucle.js`.
- **Arranque.** Todo el código se ejecuta en unos 0,35 s en escritorio. En móvil lento simulado, ya en la primera ronda de mejoras bajó de 2,9 a 1,5 s, y la segunda lo dejó en torno a 1,4 s; estas medidas varían bastante de una vez a otra. Lo que más costaba era:
  - el grano de las texturas de las salas, que ahora es un patrón precalculado;
  - el resplandor de los neones, que en móvil se dibuja más pequeño;
  - las cáusticas de la piscina, que ahora se calculan después de arrancar;
  - las imágenes de los carteles del sótano, que ahora se crean solo al mirarlas.
- **Medir:** abre la web con `?perf`. `performance.getEntriesByType('measure')` en la consola da los milisegundos de cada bloque.
- **Sótano:** sus texturas pintadas se generan la primera vez que se ve; paredes, humedad, peldaños y columnas van fusionados; sus muebles 3D se fusionan por material al cargar (`merge:true` en `model`), y cada zombi junta sus piezas por articulación.
- **Oficinas y plató del making-of:** sus texturas pintadas y rótulos de neón se dibujan la primera vez que entras (`zoneTex('of'|'mk',…)` y `NEON_ZONA`, en `js/nucleo/motor.js`); sus piezas fijas se juntan por material (`userData.fusion=1` + `fuseTagged`, en `js/nucleo/cargas.js`) y sus muebles 3D se fusionan al cargar. Las 4 luces de las oficinas solo se encienden estando dentro, así el resto del cine no las calcula.
- **Para una zona nueva:** usa `zoneTex('zona',…)` en vez de `canvasTex`, pon `NEON_ZONA='zona'` mientras creas sus rótulos, marca las piezas fijas con `userData.fusion=1`, llama a `fuseTagged(grupo)` al final y a `zoneRun('zona')` al entrar.

## Hacia un ejecutable o un minijuego

- **Ejecutable (Windows/Mac):** la web es estática y no necesita compilar nada, así que se puede envolver tal cual con Tauri (más ligero) o Electron. Solo funcionarían conectados el tablón, la presencia y las estadísticas, que usan `/api` de Cloudflare: o se apuntan a `sala.franperalta.es/api` o se desactivan sin conexión.
- **Minijuego (el sótano y los zombis por separado):** `js/sotano-zombis/` ya está aislado. Una página propia que cargue `nucleo/` + `sotano-zombis/` + los avisos de la interfaz, y entre directamente al sótano, sería la base. Habría que darle su propio arranque, sin vestíbulo ni pasillo.
- **Móvil como app:** ya es instalable (`manifest.webmanifest` + `sw.js`).

## Dónde está cada cosa (lo más buscado)

| Quiero cambiar… | Archivo |
|---|---|
| tráilers, pósters, créditos | `js/nucleo/peliculas.js` |
| una sala temática (decorado, muebles, fotos, sonido, objeto escondido) | `js/salas/fichas/<tema>.js` |
| altar y capilla | `js/salas/fichas/chapel.js` |
| maletín de Paramnesia | `js/salas/fichas/para.js` |
| calidad gráfica, texturas en móvil | `js/nucleo/motor.js` |
| cómo se cargan los modelos 3D (`model`, `RM`, `glbMerge`) | `js/nucleo/cargas.js`, `js/salas/modelos-paramnesia.js` |
| telón y secuencia de proyección | `js/cine/pantalla-proyector.js`, `js/nucleo/bucle.js` |
| bienvenida y monedero | `index.html`, `js/interfaz/paneles.js` |
| sótano (compuerta, escalera, esqueleto) | `js/sotano-zombis/sotano.js` |
| zombis, rondas, tipos, jefe, zonas de impacto (cabeza, cuerpo, piernas), los que te siguen al vestíbulo y al pasillo (`ZM.sube`, máx. 3), pausa fuera de esas zonas, apuntar con la mira (`ZM.ads`), humo del rayo (`HUMO`) | `js/sotano-zombis/zombis.js` |
| sangre, desmembramientos de brazos, cabeza y piernas (umbrales en `GORE`) | `js/sotano-zombis/gore.js` |
| zombis especiales: personajes de los vídeos (Anatolli, Manolita, la pitonisa, el cura, el policía), su disfraz, habilidad y desde qué ronda salen. Para añadir uno: una entrada en `PERSONAJES` y su función de disfraz | `js/sotano-zombis/personajes.js` |
| aspecto PSX de los zombis normales, corredores, brutos y jefe: el modelo «Mobile Ready Zombie» (Lucian Pavel, CC0, `media/models/zombi-psx.glb`) cortado en piezas y montado en el esqueleto de `zombis.js`; los personajes conservan su disfraz | `js/sotano-zombis/zombi-psx.js` |
| piezas fijas del sótano fusionadas para rendir más (`userData.fusion=1`) | `js/sotano-zombis/fusion.js` |
| armas, daño de cada una (distancia, atravesar, empujar, frenar), precios, munición (`MUNICION`), armas dobles desde la ronda 10 (`dual`, `base`, `gun2`), caja misteriosa | `js/sotano-zombis/armas-almacen.js` |
| modelos de las armas (archivos en `media/models/armas/`, créditos en `CREDITOS.txt`) | `js/sotano-zombis/arsenal.js` |
| oficinas y lista de proyectos en marcha | `js/oficinas/oficinas.js` |
| sonidos grabados (disparos, recargas, voces de zombi, pasos, puertas): lista, carga y `sndPlay` | `js/sonido/muestras.js`, archivos y créditos en `media/sonidos/` |
| sesiones de la sala de cine cada 20 min (`SES`, `sesFilm`, `sesUpdate`), recuadro de la cartelera y marquesina | `js/cine/sesiones.js` |
| cartela de cambio de sitio (`mkFade(cb,título)`, `fadeCard`) | `js/making-of/making-of.js` |
| corcho «Sugerencias para Optix Studio» del making of (panel, corcho y envío) | `js/making-of/sugerencias.js`, `functions/api/sugerencias.js` (tabla D1 `sugerencias`) |
| sótano ampliado: archivo de bobinas y sala de calderas (zonas que se compran), ventajas café y chaleco, rutas por las puertas (`zRuta`, `bsRoom`), reja que te encierra (`REJA`) y golpes tras el logo (`zmLlamada`) | `js/sotano-zombis/ampliacion.js` |
| tren de la bruja: escenas (`TR_ESC`, `trEscenas`), trazado (`TR_PTS`), velocidad (`trVel`), paradas, sonidos y foto final | `js/tren-bruja/tren.js` |
| casetas de feria del vestíbulo (globos, latas, grúa de cápsulas) | `js/vestibulo/casetas-feria.js` |
| mapa y viaje rápido | `js/interfaz/mapa.js` |
| tour guiado (planos) | `js/interfaz/tour.js` |
| guía de inicio | `js/interfaz/guia.js` |
| ocultar por zonas y bucle de dibujo | `js/nucleo/bucle.js` |
| moverse en modo explorar, salto y dash de la partida de zombis (`zmSalto`, `zmDash`) | `js/interfaz/interaccion.js` |

## Probar en local

```
python3 -m http.server 8000
```

Abre `http://localhost:8000/?debug`. Con `?debug`, `window.__sala` da acceso a las piezas internas, y `__sala.ev('código')` ejecuta código dentro del programa. Con `?perf` se mide el arranque. Hace falta servidor: abriendo el archivo directamente, el navegador no deja cargar los bloques.
