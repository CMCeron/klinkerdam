// Idiomas de quien juega. El juego enseña siempre neerlandés; aquí solo cambia el idioma de las explicaciones y los menús.
//
// Cada idioma es un paquete aparte: una carpeta de src/textos con cuatro archivos y sin nada de lógica. Para añadir uno:
//   1. Copia la carpeta src/textos/en con el código del idioma, por ejemplo fr, y cambia idioma('en', …) por idioma('fr', …) en sus archivos.
//   2. Traduce lo que está a la derecha de cada frase. Lo neerlandés de la izquierda no se toca.
//   3. Añade el idioma a IDIOMAS, escrito como lo llaman quienes lo hablan.
// No hay que tocar nada más: carga.js trae sus archivos y los botones para elegirlo salen de IDIOMAS.
// Lo que falte por traducir sale en español. pruebas/textos.js avisa de lo que falta.
const IDIOMAS={es:'Español',en:'English',de:'Deutsch',pl:'Polski',pt:'Português'};
const PARTES_IDIOMA=['interfaz','palabras','dialogos','mundo'];
const TEXTOS={};
// Cada archivo de un idioma añade sus partes
const idioma=(k,partes)=>{TEXTOS[k]={...TEXTOS[k],...partes}};
// Convierte las líneas «clave|a|b|c» en {clave:[a,b,c]}
const filas=t=>Object.fromEntries(t.trim().split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]}));
// Texto que cambia con el personaje: {chica/chico} elige una de las dos formas y {n} es su nombre
const segunPersonaje=(s,chica,nombre)=>s.replace(/\{([^{}\/]*)\/([^{}]*)\}/g,(_,ella,el)=>chica?ella:el).replace('{n}',nombre);
