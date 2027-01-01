// Qué ofrece cada vecino cuando no hay misión
const opcion=(id,nl,es)=>`<button data-o="${id}"><b>${nl}</b>${es?`<span>${es}</span>`:''}</button>`;
function menuVecino(k){const L=[],s=SMALL[k]||['Hallo!','¡Hola!'];if(TIENDA[k]&&(k!='noor'||st.ch>1||st.step>=6))L.push(['tienda','Comprar',k=='noor'?'Stroopwafels, café e ingredientes':'']);if(k=='noor'&&(st.ch>1||st.step>=9))L.push(['mercado','Ayudar en el mercado','Misiones con premio']);if(k=='anna'&&conocidas().length>3)L.push(['repaso','Repasar 8 palabras','Las que llevas más tiempo sin ver']);if(k=='sem')L.push(['foco','Cambiar de enfoque','']);
  if(!L.length)return dialog(k,[s]);
  const t=panel(`${habla_(k,s[0],s[1])}<div class="lista">${L.map(o=>opcion(...o)).join('')}</div><div class="row"><button id="no">Adiós</button></div>`,{cerrar:cierra,bus:k,ex:gestoDe(s[0],s[1])});caras(t);glosa(t);say(s[0]);$('no').onclick=()=>{say('Dag!');cierra()};
  t.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>({tienda:()=>tienda_(k),mercado,repaso:()=>repaso(),foco:()=>elegirFoco(cierra,1)})[b.dataset.o]())}
