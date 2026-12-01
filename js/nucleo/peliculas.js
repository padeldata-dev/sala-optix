/* Datos de los tráilers (FILMS) y los fotogramas del pasillo. Para añadir un tráiler, se edita aquí. */
/* ---------- El universo Optix Studio: tráilers ---------- */
const FILMS=[
  {id:"comitiva-real-1",year:2018,saga:"Comitiva Real",title:"Comitiva Real",sub:"",label:"Tráiler",dur:132,crop:null,accent:"#ff8c68",poster:"media/comitiva-real-1-poster.webp",still:"media/comitiva-real-1-still.webp",video:"media/comitiva-real-1.mp4"},
  {id:"comitiva-real-4",year:2020,saga:"Comitiva Real",title:"Comitiva Real 4",sub:"",label:"Tráiler",dur:130,crop:[0.1194, 0.7611],accent:"#ffd7d6",poster:"media/comitiva-real-4-poster.webp",still:"media/comitiva-real-4-still.webp",video:"media/comitiva-real-4.mp4"},
  {id:"comitiva-real-4-conclusion",year:2020,saga:"Comitiva Real",title:"Comitiva Real 4",sub:"La conclusión de la saga",label:"Tráiler",dur:110,crop:null,accent:"#3b7fff",poster:"media/comitiva-real-4-conclusion-poster.webp",still:"media/comitiva-real-4-conclusion-still.webp",video:"media/comitiva-real-4-conclusion.mp4"},
  {id:"anatolli-trailer",year:2020,saga:"Anatolli",title:"Anatolli",sub:"",label:"Tráiler original",dur:95,crop:null,accent:"#ffbbcb",poster:"media/anatolli-trailer-poster.webp",still:"media/anatolli-trailer-still.webp",video:"media/anatolli-trailer.mp4"},
  {id:"anatolli-remastered",year:2021,saga:"Anatolli",title:"Anatolli",sub:"",label:"Tráiler remasterizado",dur:116,crop:null,accent:"#ff433c",poster:"media/anatolli-remastered-poster.webp",still:"media/anatolli-remastered-still.webp",video:"media/anatolli-remastered.mp4"},
  {id:"anatolli-2",year:2023,saga:"Anatolli",title:"Anatolli 2",sub:"El soldado del mañana",label:"Tráiler",dur:117,crop:[0.1194, 0.7694],accent:"#ff9558",poster:"media/anatolli-2-poster.webp",still:"media/fotos/anatolli-2-still.webp",video:"media/anatolli-2.mp4"},
  {id:"eucaristia-fatal",year:2023,saga:"Eucaristía Fatal",title:"Eucaristía Fatal",sub:"",label:"Tráiler",dur:119,crop:null,accent:"#ffc552",poster:"media/eucaristia-fatal-poster.webp",still:"media/eucaristia-fatal-still.webp",video:"media/eucaristia-fatal.mp4"},
  {id:"eucaristia-fatal-2",year:2021,saga:"Eucaristía Fatal",title:"Eucaristía Fatal 2",sub:"",label:"Tráiler",dur:103,crop:[0.1194, 0.7611],accent:"#ff9883",poster:"media/eucaristia-fatal-2-poster.webp",still:"media/eucaristia-fatal-2-still.webp",video:"media/eucaristia-fatal-2.mp4"},
  {id:"hermanos-hellsing",year:2024,saga:"Hermanos Hellsing",title:"Hermanos Hellsing",sub:"",label:"Tráiler",dur:119,crop:null,accent:"#ff8813",poster:"media/hermanos-hellsing-poster.webp",still:"media/hermanos-hellsing-still.webp",video:"media/hermanos-hellsing.mp4"},
  {id:"triangulo-azul",year:2025,saga:"El Triángulo Azul",title:"El Triángulo Azul",sub:"",label:"Tráiler",dur:81,crop:[0.1194, 0.7611],accent:"#ffbf2b",poster:"media/fotos/triangulo-azul-poster.webp",still:"media/triangulo-azul-still.webp",video:"media/triangulo-azul.mp4"},
  {id:"manolita-en-feria",year:2025,saga:"Manolita en Feria",title:"Manolita en Feria",sub:"",label:"Teaser",dur:42,crop:null,accent:"#ff7652",poster:"media/manolita-en-feria-poster.webp",still:"media/manolita-en-feria-still.webp",video:"media/manolita-en-feria.mp4"},
  {id:"paramnesia",year:2025,saga:"Paramnesia",title:"Paramnesia",sub:"",label:"Cortometraje",dur:200,crop:null,accent:"#5ab4ff",poster:"media/paramnesia-poster.webp",still:"media/paramnesia-still.webp",video:"media/paramnesia.mp4"},
];
FILMS.forEach(f=>{f.full=f.sub?`${f.title}: ${f.sub}`:f.title;f.durTxt=`${Math.floor(f.dur/60)}:${String(f.dur%60).padStart(2,'0')}`});

const hexRgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Cuadros del pasillo: un fotograma de cada tráiler */
const STILLS=FILMS.map(f=>({f,title:f.full,cap:`${f.label} · ${f.year}`}));
