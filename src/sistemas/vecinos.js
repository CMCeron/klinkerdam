// Qué ofrece cada vecino cuando no hay misión
const opcion=(id,nl,es)=>`<button data-o="${id}"><b>${nl}</b>${es?`<span>${es}</span>`:''}</button>`;
function menuVecino(k){const L=[],s=SMALL[k]||T('Hallo!');if(TIENDA[k]&&(k!='noor'||st.ch>1||st.step>=8))L.push(['tienda',TXT.vecinos.comprar,k=='noor'?TXT.vecinos.deNoor:'']);if(k=='noor'&&(st.ch>1||st.step>=11))L.push(['mercado',...TXT.vecinos.mercado]);if(k=='anna'&&conocidas().length>3)L.push(['repaso',...TXT.vecinos.repaso]);if(k=='sem')L.push(['foco',TXT.vecinos.enfoque,'']);
  if(!L.length)return dialog(k,[s]);
  const t=panel(`${habla_(k,s[0],s[1])}<div class="lista">${L.map(o=>opcion(...o)).join('')}</div><div class="row"><button id="no">${TXT.vecinos.adios}</button></div>`,{cerrar:cierra,bus:k,ex:gestoDe(s[0])});caras(t);glosa(t);say(s[0]);$('no').onclick=()=>{say('Dag!');cierra()};
  t.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>({tienda:()=>atiende(k),mercado,repaso:()=>repaso(),foco:()=>elegirFoco(cierra,1)})[b.dataset.o]())}
