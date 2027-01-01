// Ayudas pequeñas que usan todas las capas
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},uno=a=>a[Math.random()*a.length|0];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const hoy=()=>{const d=new Date;return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const iconos=r=>r.querySelectorAll('[data-ic]').forEach(c=>pinta(c,c.dataset.ic)),ic=(k,x='')=>`<canvas data-ic="${k}" ${x}></canvas>`;
// Frases para ordenar: las de gramática ya vistas y las de las palabras que conoces
const limpia=s=>s.replace(/[.!?,«»…]/g,'').trim();
function frases(pool){const L=[];for(const c in GR)if(st.gr?.[c])L.push(...GR[c][2]);for(const i of pool||conocidas()){const n=limpia(W[i][4]).split(' ').length;if(n>=3&&n<=6)L.push([W[i][4],W[i][5]])}return L}
