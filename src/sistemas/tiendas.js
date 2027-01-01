// Tiendas: qué se vende, qué se puede pedir y recibir lo comprado. Comprar está en escenas/comprar.js
const yaTiene=k=>k.startsWith('rec:')?st.rec[k.slice(4)]:k=='bici'||k=='vlieger'?st.own.includes(k):k.startsWith('ab:')||k.startsWith('ex:')?st.own.includes(k):k.startsWith('col:')?st.bici==k.slice(4):0;
// Los ingredientes se venden cuando ya hay una receta que los use
const enVenta=k=>TIENDA[k].l.filter(a=>!(a[0].startsWith('ing:')&&!Object.values(REC).some(r=>r.cap<=st.ch&&r.ing.includes(a[0].slice(4)))));
// Lo que se gasta se puede repetir; lo demás se compra una vez
const seRepite=id=>id in st.inv||id.startsWith('ing:');
// Por qué no se puede pedir algo, o '' si se puede. cesta: lo que ya llevas
function pega(a,cesta){const T_=TXT.tiendas,color=x=>x[0].startsWith('col:');
  if(yaTiene(a[0]))return T_.yaTienes;if(color(a)&&!st.own.includes('bici'))return T_.sinBici;
  if(!seRepite(a[0])&&cesta.includes(a))return T_.yaEnCesta;if(color(a)&&cesta.some(color))return T_.unColor;return''}
function da(id){const[t,k]=id.split(/:(.+)/);if(id in st.inv)st.inv[id]++;else if(t=='ing')st.ing[k]=(st.ing[k]||0)+1;else if(t=='rec')st.rec[k]=2;else if(t=='col')st.bici=k;else{st.own.push(id);if(id=='bici'){st.bici='#e4572e';st.montada=1}if(t=='ab')st.look.abrigo=+k;if(t=='ex')st.look.extra=k;vestir(st.look)}}
// Paso «compra»: gastar lo ganado en algo para ti. Si ya lo tienes todo o no te llega, no se abre la tienda
const puedeComprar=p=>TIENDA[p.n].l.filter(a=>p.ids.includes(a[0])&&!yaTiene(a[0])&&a[1]<=st.mon);
// Al salir de la tienda se sigue con la historia, se haya comprado algo o no
const trasCompra=k=>{const p=paso();if(p?.t!='compra'||p.n!=k)return;dialog(k,st.find?p.after:p.luego,()=>sig())};
