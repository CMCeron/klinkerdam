// Palabras conocidas: qué sabe el jugador y cuándo se le olvida
const ids=Object.keys(W),zone=z=>ids.filter(i=>W[i][6]==z),full=i=>(W[i][0]?W[i][0]+' ':'')+W[i][1],art=i=>(W[i][0]?`<span class="${W[i][0]}">${W[i][0]}</span> `:'')+esc(W[i][1]);
const pinta=(c,k)=>{const s=typeof k=='string'?sprI(k):k;if(!s)return;c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0)};
const conocidas=()=>ids.filter(i=>st.known[i]);
function crece(i,ok){const k=st.known[i]||(st.known[i]={s:0,t:0});k.s=ok?Math.min(5,k.s+1):Math.max(0,k.s-1);k.t=Date.now()}
// Las palabras a punto de olvidarse: más tiempo sin verlas que lo que aguanta su nivel
const olvido=i=>(Date.now()-st.known[i].t)/864e5/(2**st.known[i].s*.7),porOlvidar=()=>conocidas().filter(i=>olvido(i)>1);
