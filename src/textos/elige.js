// Elige el idioma y escribe los textos fijos de la página. Se carga detrás de todos los idiomas.
const IDIOMA=(()=>{try{const i=localStorage.getItem('klinkerdam-idioma');if(TEXTOS[i])return i}catch{}return'es'})();
// Español de base y, encima, lo que tenga el idioma elegido
const encima=(a,b)=>{if(b===undefined)return a;if(!a||typeof a!='object'||Array.isArray(a))return b;const o={...a};for(const k in b)o[k]=encima(a[k],b[k]);return o};
const TXT=IDIOMA=='es'?TEXTOS.es:encima(TEXTOS.es,TEXTOS[IDIOMA]);
// Traducción de una frase neerlandesa
const dic=nl=>{const t=TXT.frases[nl];if(t===undefined)console.warn('Falta la traducción de «'+nl+'»');return t??''};
// En index.html: data-t es el texto de un elemento y data-ta, su etiqueta para el lector de pantalla
document.documentElement.lang=IDIOMA;
for(const[a,pon]of[['t',(e,x)=>e.textContent=x],['ta',(e,x)=>e.setAttribute('aria-label',x)]])for(const e of document.querySelectorAll(`[data-${a}]`))pon(e,e.dataset[a].split('.').reduce((o,k)=>o[k],TXT));
