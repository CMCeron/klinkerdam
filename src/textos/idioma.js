// Idiomas de quien juega. El juego enseña siempre neerlandés; aquí solo cambia el idioma de las explicaciones y los menús.
//
// Para añadir un idioma (por ejemplo, inglés):
//   1. Copia la carpeta src/textos/es como src/textos/en y cambia idioma('es', …) por idioma('en', …) en sus archivos.
//   2. Traduce lo que está a la derecha de cada frase. Lo neerlandés de la izquierda no se toca.
//   3. Añade esos archivos a index.html, detrás de los de es, y el idioma a IDIOMAS.
// Lo que falte por traducir sale en español. pruebas/textos.js avisa de lo que falta.
const IDIOMAS={es:'Español'};
const TEXTOS={};
// Cada archivo de un idioma añade sus partes
const idioma=(k,partes)=>{TEXTOS[k]={...TEXTOS[k],...partes}};
// Convierte las líneas «clave|a|b|c» en {clave:[a,b,c]}
const filas=t=>Object.fromEntries(t.trim().split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]}));
