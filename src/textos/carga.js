// Trae el idioma elegido, y solo ese. El español se carga siempre porque cubre lo que falte en los demás.
const IDIOMA_GUARDADO='klinkerdam-idioma';
{let k;try{k=localStorage.getItem(IDIOMA_GUARDADO)}catch{}
// document.write, para que los archivos lleguen antes que elige.js
if(k!='es'&&Object.hasOwn(IDIOMAS,k))for(const f of PARTES_IDIOMA)document.write(`<script src="src/textos/${k}/${f}.js"><\/script>`)}
