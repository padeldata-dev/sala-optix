# Estructura del código · Universo Optix

La web ya no es un único `index.html` de 5.000 líneas. Ahora está repartida en **bloques**: cada zona del cine tiene su carpeta y sus archivos, y se puede tocar una parte sin abrir el resto.

```
index.html            solo el HTML (paneles, botones, pantalla de carga) y el cargador de bloques
css/                  estilos
  base.css            general, cabecera, cartelera, paneles, guía
  mapa-tour.css       palomitas, mapa y tour
  paneles-zombis.css  modo zombis, tablón y demás paneles
  movil.css           ajustes para móvil en horizontal
js/
  nucleo/             lo que usa todo: datos de tráilers, motor 3D, cargas, estadísticas, luces, presencia, bucle
  cine/               la sala de cine: butacas, pantalla, proyector, postprocesado
  pasillo/            pasillo de las salas temáticas, puertas, cuadros, telón
  vestibulo/          vestíbulo, taquilla, palomitas, tragaperras, tablón, casetas de feria, cromos
  making-of/          «Detrás de las cámaras»
  salas/              las siete salas temáticas (interiores, modelos, teles, objetos escondidos)
  oficinas/           oficinas de Optix Studio
  sotano-zombis/      el sótano, el modo zombis, armas, laboratorio, Sala 0 y arsenal
  sonido/             sonido sintetizado, música y ambiente de cada sala
  interfaz/           mapa, tour, paneles, cámara, explorar, guía, interacción y controles táctiles
```

Cada archivo empieza con una línea que explica qué contiene.

## Cómo se cargan

La lista de bloques, **en orden**, está en `index.html` (`window.OPTIX_BLOQUES`). El navegador los pide todos a la vez al abrir la página y, cuando han llegado, los ejecuta juntos y en ese orden, como si fueran un solo programa:

- Una función o constante de un bloque se puede usar desde cualquier otro.
- Las funciones (`function nombre(){}`) se pueden llamar desde cualquier bloque y en cualquier momento.
- Las constantes (`const` / `let`) solo existen a partir del punto en que se crean. Al arrancar, un bloque solo puede usar las de los bloques anteriores. Dentro de funciones que se ejecutan más tarde (al pulsar, en cada fotograma…) se pueden usar todas.
- En las herramientas de desarrollador del navegador, los errores salen con su archivo y su línea reales (`js/…`) gracias a un mapa de código.

## Añadir o mover cosas

- **Añadir un archivo:** se crea en su carpeta y se añade a `OPTIX_BLOQUES` en `index.html`, en el sitio que le toque. Si usa constantes de otro bloque al arrancar, tiene que ir detrás de ese bloque.
- **Bloque `nucleo/bucle.js`:** va siempre el último, porque arranca el dibujo.
- **Caché:** `js/` y `css/` se piden siempre frescos (`_headers` y `sw.js`). Así, al publicar, nadie mezcla archivos de versiones distintas. No hace falta cambiar nombres ni números de versión.

## Dónde está cada cosa (lo más buscado)

| Quiero cambiar… | Archivo |
|---|---|
| tráilers, pósters, créditos | `js/nucleo/peliculas.js` |
| calidad gráfica, texturas en móvil | `js/nucleo/motor.js` |
| cómo se cargan los modelos 3D (`model`, `RM`, `glbMerge`) | `js/nucleo/cargas.js` |
| altar, velas y bancos de la capilla y demás interiores | `js/salas/interiores.js` |
| maletín de Paramnesia | `js/salas/modelos-paramnesia.js` |
| sótano (compuerta, escalera, esqueleto) | `js/sotano-zombis/sotano.js` |
| zombis, rondas, tipos, jefe | `js/sotano-zombis/zombis.js` |
| armas, daño de cada una (distancia, atravesar, empujar, frenar), precios, caja misteriosa | `js/sotano-zombis/armas-almacen.js` |
| modelos de las armas (archivos en `media/models/armas/`, créditos en `CREDITOS.txt`) | `js/sotano-zombis/arsenal.js` |
| oficinas y lista de proyectos en marcha | `js/oficinas/oficinas.js` |
| mapa y viaje rápido | `js/interfaz/mapa.js` |
| tour guiado (planos) | `js/interfaz/tour.js` |
| guía de inicio | `js/interfaz/guia.js` |
| ocultar por zonas y bucle de dibujo | `js/nucleo/bucle.js` |

## Probar en local

```
python3 -m http.server 8000
```

Abre `http://localhost:8000/?debug`. Con `?debug`, `window.__sala` da acceso a las piezas internas. Hace falta servidor: abriendo el archivo directamente, el navegador no deja cargar los bloques.
