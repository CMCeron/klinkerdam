// Servir en el café: preguntar qué quieren, coger las cosas de la barra y llevarlas a la mesa.
// st.sirve: {n: turno, b: lo que llevas, e: estado de cada cliente, mal: con quién te has equivocado}. Solo existe mientras dura el turno.
const LLEVA_MAX=3,ESPERA=1,DEBE=2,LISTO=3;
const sirviendo=()=>!!st.sirve&&paso()?.t=='sirve';
const clientes=()=>sirviendo()?TURNOS[st.sirve.n]:[];
const servidos=()=>clientes().filter(c=>st.sirve.e[c.q]==LISTO).length;
const cogible=o=>sirviendo()&&mk_=='cafe'&&BARRA.includes(o.w)&&!!st.known[o.w];
const enBandeja=w=>st.sirve.b.findIndex(x=>x.split(':')[0]==w);
const dibujoBandeja=x=>x=='rekening'?S.cuenta:S[x.split(':')[0]];
const nombreBandeja=x=>{const[w,con]=x.split(':');return W[w][2]+(con?' '+TXT.cafe[con]:'')};

// Los clientes se sientan detrás de las mesas. Se llama al cargar cualquier mapa: mientras están en el café no están en la calle.
function sientaClientes(){
  if(!sirviendo())return;const quien=clientes().map(c=>c.q);NP=NP.filter(n=>!quien.includes(n.npc));if(mk_!='cafe')return;
  const mesas=O.filter(o=>o.mesa);
  clientes().forEach((c,i)=>{const m=mesas[i>>1],x=m.x+(i%2?9:-9);NP.push({npc:c.q,cliente:1,x,y:m.y-10,hx:x,hy:m.y-10,dir:0,t:0,esp:99,fw:10,fh:5});if(st.sirve.e[c.q]>ESPERA)ponMesa(c,x,m.y)});
}
const ponMesa=(c,x,y)=>c.l.forEach((w,i,L)=>O.push({w:'',img:dibujoBandeja(w),x:x+(i-(L.length-1)/2)*8,y:y-12+i,fw:0,fh:0,sobre:y+i*.1}));
function empiezaTurno(n){st.sirve={n,b:[],e:{},mal:{}};guarda();carga(mk_,me.x,me.y);hud()}

function coge(o){
  const V=st.sirve,w=o.w,i=enBandeja(w);path=want=null;
  if(i>=0){const[x]=V.b.splice(i,1);beep(300,240);toast(TXT.cafe.dejas(nombreBandeja(x)));guarda();return hud()}
  if(V.b.length>=LLEVA_MAX){bad();return toast(TXT.cafe.llena)}
  const pon=x=>{V.b.push(x);beep(520,660);guarda();hud()};
  if(w!='koffie'||V.n<2){say(full(w));return pon(w)}
  const t=panel(`${habla_('sanne',CAFE.leche[0],CAFE.leche[1])}<div class="opts">${['met','zonder'].map(c=>`<button data-m="${c}" lang="nl">${c} melk</button>`).join('')}</div>`,{cerrar:cierra,bus:'sanne'});
  caras(t);glosa(t);say(CAFE.leche[0]);t.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{cierra();say(b.textContent);pon('koffie:'+b.dataset.m)});
}

// Lo que pide un cliente, con la traducción a medias: las palabras importantes hay que entenderlas
function muestraPedido(k,d,fin=()=>{},boton=TXT.cafe.voy){
  const t=panel(`${habla_(k,d[0],conHuecos(d))}<div class="row"><button id="hear">${TXT.comun.escuchar}</button><button class="go" id="ok">${boton}</button></div>`,{bus:k,ex:gestoDe(d[0])});
  caras(t);tapaPistas(t,conHuecos(d));glosa(t);say(d[0]);$('hear').onclick=()=>say(d[0],1);$('ok').onclick=()=>{cierra();fin()};
}
// Las palabras que faltan en la traducción tampoco se chivan al tocarlas
function tapaPistas(t,hueca){const falta=w=>!hueca.toLowerCase().includes(w.replace(/^(el|la|los|las|un|una) /,'').split(',')[0]);
  t.querySelectorAll('.nl [data-w]').forEach(s=>{if(hueca.includes('___')&&falta(s.dataset.w))s.replaceWith(s.textContent)})}

function atiendeMesa(k){
  const V=st.sirve,c=clientes().find(c=>c.q==k),e=V.e[k];
  if(e==LISTO)return dialog(k,[CAFE.contento]);
  if(e==DEBE){const i=V.b.indexOf('rekening');if(i<0)return muestraPedido(k,CAFE.cuenta);V.b.splice(i,1);crece('rekening',1);return terminaCliente(k,CAFE.adios)}
  if(!e||!V.b.length){V.e[k]=ESPERA;guarda();return muestraPedido(k,c.d,hud)}
  ofrece(k,c);
}
// Con algo en la bandeja, vuelves a oír el pedido y eliges qué le das. Solo cuenta como fallo servir algo que no es.
function ofrece(k,c){
  const V=st.sirve,das=new Set(),hueca=conHuecos(c.d),X=TXT.cafe,t=panel(`${habla_(k,c.d[0],hueca)}<p class="ask">${X.que}</p><div class="opts tres">${V.b.map((x,i)=>`<button data-b="${i}" aria-pressed="false" aria-label="${nombreBandeja(x)}">${ic(x.split(':')[0])}${x.includes(':')?`<span lang="nl">${x.split(':')[1]} melk</span>`:''}</button>`).join('')}</div><div class="row"><button id="hear">${TXT.comun.escuchar}</button><button class="go" id="ok" disabled>${X.servir}</button></div>`,{cerrar:cierra});
  caras(t);tapaPistas(t,hueca);glosa(t);say(c.d[0]);$('hear').onclick=()=>say(c.d[0],1);
  t.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b;das.has(i)?das.delete(i):das.add(i);b.setAttribute('aria-pressed',das.has(i));beep(520);$('ok').disabled=!das.size});
  $('ok').onclick=()=>{const L=[...das].map(i=>V.b[i]);cierra();
    if(L.some(x=>!c.l.includes(x))||L.length<c.l.length){V.mal[k]=1;bad();guarda();return dialog(k,[L.every(x=>c.l.includes(x))?CAFE.falta:CAFE.otro],()=>muestraPedido(k,c.d,hud))}
    sirveA(k,c)};
}
function sirveA(k,c){
  const V=st.sirve;
  c.l.forEach(x=>V.b.splice(V.b.indexOf(x),1));
  const bien=!V.mal[k];[...c.l.map(x=>x.split(':')[0]),...c.v||[]].forEach(w=>crece(w,bien));
  const n=NP.find(n=>n.npc==k);ponMesa(c,n.x,n.y+10);
  if(c.cuenta){V.e[k]=DEBE;guarda();good();return dialog(k,[CAFE.gracias],()=>muestraPedido(k,CAFE.cuenta,hud))}
  terminaCliente(k,CAFE.gracias);
}
function terminaCliente(k,frase){
  const V=st.sirve,n=V.mal[k]?1:2;V.e[k]=LISTO;good();pagar(n);guarda();
  dialog(k,[frase],()=>{hud();if(servidos()<clientes().length)return toast(TXT.cafe.propina(n));const p=paso();acabaTurno(p)});
}
const acabaTurno=p=>dialog('sanne',p.after,()=>{delete st.sirve;carga(mk_,me.x,me.y);sig()});
// Hablar con Sanne: empezar el turno, recoger la cuenta o que te anime
function hablaSanne(p){
  if(!st.sirve)return dialog('sanne',p.d,()=>empiezaTurno(p.turno));
  if(servidos()==clientes().length)return acabaTurno(p);
  const V=st.sirve;if(clientes().some(c=>V.e[c.q]==DEBE)&&!V.b.includes('rekening')){if(V.b.length>=LLEVA_MAX){bad();return toast(TXT.cafe.llena)}return dialog('sanne',[CAFE.toma],()=>{V.b.push('rekening');guarda();hud()})}
  dialog('sanne',[CAFE.animo],hud);
}
// Flecha: quien todavía no ha pedido y, si todos han pedido y alguien espera la cuenta, Sanne
function metaCafe(){
  if(!st.sirve||mk_!='cafe')return['cafe',{npc:'sanne'}];const e=st.sirve.e,c=clientes().find(c=>!e[c.q]);if(c)return['cafe',{npc:c.q}];
  if(clientes().every(c=>e[c.q]>=DEBE))return['cafe',{npc:servidos()<clientes().length&&st.sirve.b.includes('rekening')?clientes().find(c=>e[c.q]==DEBE)?.q:'sanne'}];return null}
function objetivoCafe(){const b=st.sirve.b;return['Bedien de gasten',TXT.cafe.objetivo(servidos(),clientes().length,b.map(nombreBandeja))]}

// Encima del mapa: bocadillos de quien quiere pedir y la bandeja sobre tu cabeza
function pintaCafe(t){
  if(!sirviendo())return;const sube=still?0:Math.round(Math.sin(t/260)*1.5);
  if(mk_=='cafe')for(const n of NP)if(n.cliente&&!st.sirve.e[n.npc]&&n.npc!=metaCafe()?.[1].npc)dr(BOCADILLO,n.x-8,n.y-47+sube);
  const b=st.sirve.b;if(!b.length)return;const s=BANDEJAS[b.length-1],y=me.y-38;
  b.forEach((x,i)=>{const d=dibujoBandeja(x);dr(d,Math.round(me.x+(i-(b.length-1)/2)*13-d.width/2),y-d.height+3)});dr(s,Math.round(me.x-s.width/2),y);
}
