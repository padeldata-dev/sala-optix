# Universo Optix · sala.franperalta.es

Cine 3D interactivo de Optix Studio (la productora de Fran). Three.js r128, sin compilador: HTML, CSS y JS a pelo.
Publicado en Cloudflare Pages desde GitHub (`padeldata-dev/sala-optix`).

## Antes de tocar nada
- Lee `ESTRUCTURA.md`: dice qué archivo hace qué. Abre solo los archivos de la zona que toca.
- `index.html` lleva la lista `OPTIX_BLOQUES`: todos los `js/` se concatenan en una sola función, en ese orden.
  Las `function` se pueden usar desde cualquier bloque; las `const` de nivel superior solo después de cargarse.
  Para añadir un bloque nuevo: crea el archivo y mételo en esa lista en su sitio.
- Para cambiar el comportamiento de otro bloque sin tocarlo se envuelve la función (`const _f=f; f=function(){...}`).

## Probar
- Servidor local: `python -m http.server 8768` en esta carpeta y abrir `http://localhost:8768/?debug` en Chrome.
- Las pruebas visuales las hace Fran en su navegador: arranca el servidor y dile qué mirar.
  No hagas capturas automáticas salvo que él lo pida.
- `?debug` expone `window.__sala.ev("código")` para inspeccionar el estado desde la consola.

## Publicar
- Rama de trabajo: `fase-2-salas`. Se publica subiendo a la vez a `main`:
  `git push origin fase-2-salas fase-2-salas:main`
- Publica cuando Fran lo apruebe o cuando el cambio sea un arreglo que él ha pedido explícitamente.
- Para cambios grandes (modelos nuevos, zonas nuevas), trabaja en una rama propia y no publiques hasta que Fran lo vea.

## Recursos
- Los zips y archivos originales están en `../recursos/sala-optix/` (los que comparte con el juego de zombis, en
  `../recursos/compartidos/`), fuera de Git; lista en `../recursos/INVENTARIO.md`. Al proyecto solo entra lo optimizado.
- Modelos en `media/models/` (créditos en `media/models/CREDITOS.md` y `media/models/armas/CREDITOS.txt`).
  Sonidos en `media/sonidos/` (créditos en `media/sonidos/CREDITOS.md`). Usa preferiblemente CC0; si es CC BY, añade el crédito.
- Que todo vaya bien en móvil: modelos ligeros (pocos miles de triángulos), texturas pequeñas.

## Al terminar
- Actualiza `ESTRUCTURA.md` si has añadido o movido algo.
- Mensaje de commit en español, explicando qué cambia para el visitante.
