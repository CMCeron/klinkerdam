// Encargos en el mapa: llevar cosas de un sitio a otro. Los datos están en datos/encargos.js.
// st.lleva: {c: lo que llevas (número de cosa, o la palabra en el modo «trae»), h: cosas ya entregadas, mal: fallos con la actual}. Solo existe mientras dura el encargo.
const encargoDe=()=>{const p=paso();return p?.t=='lleva'&&st.lleva?LLEVA[p.k]:null};
const pendiente=E=>E.modo=='coloca'?E.cosas[st.lleva.c]:E.cosas[st.lleva.h.length];
const acabado_=E=>st.lleva.h.length>=E.cosas.length;
const dibujoCarga=w=>w=='caja'?S.doos:M[w]||S[w];   // en el mapa, la comida de S es el puesto del mercado entero

// Se llama al cargar cualquier mapa: pone cada cosa donde está ahora
function colocaEncargo(){
  invitados();if(mk_=='klinkerdam')st.borden.forEach(([x,y])=>O.push({w:'',img:S.bordje,x,y,fw:0,fh:0}));const E=encargoDe();if(!E||mk_!=E.mapa)return;const V=st.lleva;
  if(E.modo=='trae'){const s=NP.find(n=>n.npc==paso().n);O=O.filter(o=>o.w!=V.c&&!V.h.some(i=>E.cosas[i].w==o.w));if(!s.fijo)V.h.forEach((i,j)=>O.push({w:'',img:dibujoCarga(E.cosas[i].w),x:s.hx-44+j*22,y:s.hy-16,fw:0,fh:0}));return}
  if(E.modo!='coloca')return;O=O.filter(o=>!E.cosas.some(c=>c.w==o.w));
  const sitio=w=>O.find(o=>o.w==w&&o.cosa==null);
  E.cosas.forEach((c,i)=>{if(V.h.includes(i)){if(c.pon){const a=sitio(c.a);O.push({w:'',img:dibujoCarga(c.w),x:a.x+c.pon[0],y:a.y+c.pon[1],fw:0,fh:0,sobre:a.y+.6})}}
    else if(V.c!==i){const a=sitio(c.en);O.push({w:c.w,cosa:i,img:dibujoCarga(c.w),x:a.x,y:a.y-c.dy,fw:0,fh:0,sobre:a.y+.6})}});
}
// En la cena del capítulo 2, los abuelos están en casa de Els
function invitados(){if(paso()?.t!='mesa')return;const quien=['henk','truus'];NP=NP.filter(n=>!quien.includes(n.npc));if(mk_!='els')return;const m=O.find(o=>o.w=='tafel');quien.forEach((k,i)=>{const x=m.x+(i?14:-14);NP.push({npc:k,x,y:m.y-12,hx:x,hy:m.y-12,fijo:1,dir:0,t:0,esp:99,fw:10,fh:5})})}

// Lo que puedes hacer con las manos con una cosa del mapa: [texto del botón, qué hacer], o nada. Lo que aún no conoces se traduce primero.
function aMano(o){
  if(cogible(o))return[enBandeja(o.w)<0?TXT.accion.coger:TXT.accion.dejar,coge];
  const E=encargoDe();if(!E||mk_!=E.mapa||!o.w||acabado_(E)||!st.known[o.w])return null;const V=st.lleva;
  if(o.cosa!=null)return[TXT.accion.coger,recoge];
  if(E.modo=='trae')return E.cogibles.includes(o.w)?[TXT.accion.coger,recoge]:null;
  return V.c==null?null:[TXT.accion.dejar,suelta];
}
const recarga=()=>{guarda();const[x,y]=[me.x,me.y];carga(mk_,x,y);hud()};
function recoge(o){
  const E=encargoDe(),V=st.lleva;path=want=null;
  if(E.modo=='trae'){V.c=o.w;beep(520,660);say(full(o.w));return recarga()}
  if(V.c!=null){bad();return toast(TXT.llevar.manosLlenas)}
  V.c=o.cosa;V.mal=0;beep(520,660);recarga();muestraPedido(paso().n,E.cosas[V.c].d,hud,TXT.comun.seguir);
}
// Dejar lo que llevas en un sitio
function suelta(o){
  const E=encargoDe(),V=st.lleva,c=pendiente(E);path=want=null;
  if(o.w!=c.a||c.ax&&Math.abs(o.x-c.ax)>20){V.mal++;bad();say('Dat is '+full(o.w));toast(TXT.llevar.noAqui(W[o.w][2]));return hud()}
  if(E.queda)st.borden.push([Math.round(me.x),Math.round(me.y)-2]);
  entregaCosa(E,c);recarga();toast(acabado_(E)&&E.modo=='reparte'?TXT.llevar.vuelve(N[paso().n].n):TXT.llevar.entregado);
  if(E.modo=='coloca'&&acabado_(E))return terminaEncargo();
  if(E.modo=='reparte'&&!acabado_(E))muestraPedido(paso().n,pendiente(E).d,hud,TXT.comun.seguir);
}
function entregaCosa(E,c){const V=st.lleva;c.v.forEach(w=>crece(w,!V.mal));V.h.push(E.cosas.indexOf(c));V.c=E.modo=='reparte'&&!acabado_(E)?V.h.length:null;V.mal=0;good()}
function terminaEncargo(){const p=paso();dialog(p.n,p.after,()=>{delete st.lleva;carga(mk_,me.x,me.y);pagar(PAGA);sig()})}
// Hablar con quien te ha hecho el encargo
function hablaEncargo(p){
  const E=LLEVA[p.k];if(!st.lleva)return dialog(p.n,p.d,()=>{st.lleva={c:E.modo=='reparte'?0:null,h:[],mal:0};recarga();if(E.modo!='coloca')muestraPedido(p.n,E.cosas[0].d,hud,TXT.comun.seguir)});
  if(acabado_(E))return terminaEncargo();const c=pendiente(E),V=st.lleva;
  if(E.modo!='trae'||V.c==null)return c?muestraPedido(p.n,c.d,hud,TXT.comun.seguir):dialog(p.n,p.d.slice(-1),hud);
  if(V.c!=c.w){V.mal++;V.c=null;bad();recarga();return dialog(p.n,[E.no],()=>muestraPedido(p.n,c.d,hud,TXT.comun.seguir))}
  entregaCosa(E,c);recarga();dialog(p.n,[E.si],()=>acabado_(E)?terminaEncargo():muestraPedido(p.n,pendiente(E).d,hud,TXT.comun.seguir));
}
// La flecha solo ayuda a volver con quien espera, o después de dos fallos
function metaEncargo(p){
  const E=encargoDe();if(!E)return[donde(p.n),{npc:p.n}];if(mk_!=E.mapa)return[E.mapa,null];const V=st.lleva,c=pendiente(E);
  if(acabado_(E)||E.modo=='trae'&&V.c!=null)return[donde(p.n),{npc:p.n}];
  if(V.mal<2||!c)return null;return[E.mapa,{w:E.modo=='trae'?c.w:c.a,ax:c.ax}]}
function objetivoEncargo(p){
  const E=encargoDe(),V=st.lleva,c=pendiente(E),f=c&&[c.d[0],conHuecos(c.d).replace(/___/g,'…')];
  if(acabado_(E))return[E.nl,TXT.llevar.vuelve(N[p.n].n)+lugar(p.n)];
  if(E.modo=='coloca')return f||[E.nl,TXT.llevar.faltan(E.cosas.length-V.h.length)];
  return E.modo=='trae'&&V.c!=null?[E.nl,TXT.llevar.llevas(W[V.c][2],N[p.n].n)]:f}
// Encima del mapa: lo que llevas, sobre tu cabeza
function pintaEncargo(){const E=encargoDe();if(!E||st.lleva.c==null)return;const s=dibujoCarga(E.modo=='trae'?st.lleva.c:E.modo=='reparte'?E.carga||'caja':E.cosas[st.lleva.c].w);dr(s,Math.round(me.x-s.width/2),me.y-33-s.height)}
