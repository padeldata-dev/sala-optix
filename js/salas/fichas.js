/* Registro de salas temáticas. Cada sala es una ficha en js/salas/fichas/<tema>.js con todo lo suyo:
   sala (lado y puesto en el pasillo, saga y neón), aspecto (paredes y suelo), tele, objeto escondido,
   interior y vida (decorado hecho a mano y lo que se mueve), montaje (modelos 3D, fotos, mecánicas) y sonido.
   Para añadir una sala: copiar una ficha, cambiar los datos y añadirla a OPTIX_BLOQUES en index.html (ver ESTRUCTURA.md). */
const FICHAS=[],FICHA_DE={};
function FICHA(tema,def){def.tema=tema;FICHAS.push(def);FICHA_DE[tema]=def;return def}
