// Palabras conocidas: qué sabe el jugador y cuándo se le olvida
const ids=Object.keys(W),zone=z=>ids.filter(i=>W[i][6]==z),full=i=>(W[i][0]?W[i][0]+' ':'')+W[i][1],art=i=>(W[i][0]?`<span class="${W[i][0]}">${W[i][0]}</span> `:'')+esc(W[i][1]);
const pinta=(c,k)=>{const s=typeof k=='string'?sprI(k):k;if(!s)return;c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0)};
const conocidas=()=>ids.filter(i=>st.known[i]);
function crece(i,ok){const k=st.known[i]||(st.known[i]={s:0,t:0});k.s=ok?Math.min(5,k.s+1):Math.max(0,k.s-1);k.t=Date.now();k.p=1}
// Palabras que se han visto pero con las que aún no se ha hecho nada: van primero en repasos y combates (p falta en las partidas antiguas)
const sinUsar=i=>!st.known[i].p&&!st.known[i].s
// Las palabras a punto de olvidarse: más tiempo sin verlas que lo que aguanta su nivel
const olvido=i=>(Date.now()-st.known[i].t)/864e5/(2**st.known[i].s*.7),porOlvidar=()=>conocidas().filter(i=>olvido(i)>1);
// Una cosa del mapa cuya palabra se te está olvidando: se apaga y hay que recordarla
const apagada=o=>st.ch>1&&!!o.w&&!!st.known[o.w]&&olvido(o.w)>1;
// Las n que más falta hace repasar: las que no se han usado nunca y las que más tiempo llevan sin verse y peor se saben
const masOlvidadas=(L,n)=>L.map(i=>[i,olvido(i)-st.known[i].s*.01+(sinUsar(i)?1e6:0)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(a=>a[0]);
// Capítulo en el que se aprende una palabra, y las que conoces de capítulos anteriores al actual
const capDe=i=>Math.max(1,parseInt(W[i][6])),deAntes=()=>conocidas().filter(i=>capDe(i)<st.ch);
// Las que se repasan al final de una lección. El último capítulo recoge todas las que queden sin usar, hasta SIN_USAR
const SIN_USAR=8,paraLeccion=L=>{const quedan=conocidas().filter(i=>sinUsar(i)&&!L.includes(i));return st.ch<7||quedan.length<=REPASO?masOlvidadas(deAntes(),REPASO):masOlvidadas(quedan,SIN_USAR)};
