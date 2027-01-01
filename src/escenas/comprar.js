// Comprar, visto de cerca: pides en neerlandés, metes la compra en la cesta y pagas moneda a moneda.
// venta: la compra en curso, o null. No se gasta ni se recibe nada hasta pagar lo justo.
// fase: 'puesto' (mirar el género), 'pide' (completar la frase), 'entrega' (llevarlo a la cesta), 'paga' (poner las monedas) o 'fin'.
let venta=null;
const TC=TXT.tiendas,CESTA_MAX=6,TOTAL_MAX=20;
const MOSTRADOR_={w:180,h:172};
const sumaCesta=()=>venta.cesta.reduce((n,a)=>n+a[1],0),sumaPlatillo=()=>venta.platillo.reduce((n,m)=>n+m.v,0);
const conArticulo=a=>a[3].replace(/^(de|het) /,(_,x)=>`<span class="${x}">${x}</span> `);

function atiende(k){
  busy=true;path=null;stop();for(const i of['talk','sheet','act','tolkBtn','hud','busto'])$(i).hidden=true;
  const f=$('fogon');f.hidden=false;f.className='tienda';
  f.innerHTML=`<header><h2 lang="nl">${TIENDA[k].nl}</h2><div class="bolsa">${ic('munt')}<b>${st.mon}</b></div><button id="fsal">${TXT.comun.salir}</button></header><div id="fcarta" aria-live="polite"></div><div id="fmesa"><canvas tabindex="0"></canvas><div id="fops" hidden></div><div id="fnota" role="status"></div></div><footer><p id="fayuda" role="status"></p><div class="row"></div></footer>`;
  iconos(f);
  venta={k,E:ESCAPARATE[k],genero:enVenta(k),cesta:[],platillo:[],pagina:0,art:null,fase:'',ex:'feliz',fallos:0,chispas:[],vuela:[],coge:null,foco:-1,tocado:0,t:0,c:f.querySelector('#fmesa canvas')};
  $('fsal').onclick=cierraTienda;atras=cierraTienda;marcaAtras();
  venta.c.setAttribute('aria-label',`${TC.toca} ${TC.teclado}`);
  cargaVoz('comun').then(()=>cargaVoz('tiendas'));escuchaMostrador(venta.c);miraPuesto(MOSTRADOR.hola);encajaTienda();new ResizeObserver(encajaTienda).observe($('fmesa'));venta.c.focus({preventScroll:true});requestAnimationFrame(pintaTienda);
}
function cierraTienda(){const{k}=venta;venta=null;calla();const f=$('fogon');f.hidden=true;f.innerHTML='';f.className='';cierra();trasCompra(k)}
function encajaTienda(){if(venta)encajaLienzo(venta,MOSTRADOR_.w,MOSTRADOR_.h)}

// ---------- La conversación ----------
// Quien habla, lo que dice y su traducción. mudo: no suena solo; callado: ni siquiera se ofrece escucharlo
function dice(quien,nl,es,{callado,mudo,ex}={}){
  venta.ex=ex||venta.ex;venta.turno=quien;
  $('fcarta').innerHTML=`<div><p class="who">${quien=='yo'?TXT.comun.tu:N[quien].n}</p><p class="nl" lang="nl">${nl}</p><p class="es si">${es}</p></div><button id="hear" aria-label="${TXT.comun.escuchar}">${ic('oor')}</button>`;
  const voz=()=>{venta.turno=quien;say($('fcarta').querySelector('.nl').textContent,1,quien)};iconos($('fcarta'));$('hear').onclick=voz;$('hear').hidden=!!callado;
  if(!callado&&!mudo)say($('fcarta').querySelector('.nl').textContent,0,quien);
}
const diceTendero=(nl,ex)=>dice(venta.k,nl,dic(nl),{ex});
const ayudaTienda=h=>{$('fayuda').innerHTML=h};
// Botones de abajo: [texto, qué hace, clase, apagado]
function botones(...L){const r=$('fogon').querySelector('footer .row');r.innerHTML=L.map(([t,,cls,no])=>`<button class="${cls||''}" ${no?'disabled':''}>${t}</button>`).join('');[...r.children].forEach((b,i)=>b.onclick=L[i][1])}
function cambiaFase(f){Object.assign(venta,{fase:f,foco:-1,coge:null,tocado:0,t:0});$('fops').hidden=f!='pide';$('fnota').innerHTML=''}

function miraPuesto(frase,ex='feliz'){
  cambiaFase('puesto');venta.art=null;if(frase)diceTendero(frase,ex);
  ayudaTienda(venta.cesta.length?TC.devuelve(venta.E.lugar):TC.toca);botones([TC.pagar,empiezaPago,'go',!venta.cesta.length]);
}
// Dos palabras más para elegir, del mismo tipo que la buena: colores con colores y cosas con cosas
function otrasPalabras(tienda,k){const color=x=>/\*/.test(PEDIR[x]||''),L=TIENDA[tienda].l.map(a=>a[2]).filter(x=>x!=k&&color(x)==color(k));if(!color(k))L.push(...OTRAS[tienda]||[]);return shuf(L).slice(0,2)}
function pideArticulo(a){
  const V=venta,no=pega(a,V.cesta)||(V.cesta.length>=CESTA_MAX?TC.cestaLlena:'');if(no)return bad(),ayudaTienda(no);
  if(sumaCesta()+a[1]>st.mon){bad();diceTendero(MOSTRADOR.falta,'triste');return ayudaTienda(TC.tienes(st.mon))}
  if(sumaCesta()+a[1]>TOTAL_MAX)return bad(),ayudaTienda(TC.mucho20(N[V.k].n));
  V.art=a;
  if(V.cesta.includes(a))return entrega(MOSTRADOR.otro,dic(MOSTRADOR.otro));
  const k=a[2],es=TC.meDa(TC.pides[k]),otras=otrasPalabras(V.k,k);
  cambiaFase('pide');dice('yo',pideNl(k,'<i class="hueco_"></i>'),es,{callado:1});
  ayudaTienda(TC.completa(`<b lang="nl">${CIF[a[1]]} ${a[1]==1?'munt':'munten'}</b>`));botones([TC.mejorNo,()=>miraPuesto()]);
  const c=$('fops');c.innerHTML=shuf([k,...otras]).map(x=>`<button data-k="${x}" lang="nl">${palabraDe(x)}</button>`).join('');
  c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
    const x=b.dataset.k;if(x!=k){bad();b.disabled=true;return ayudaTienda(TC.esOtra(palabraDe(x),TC.palabras[x]||TC.pides[x]))}
    good();entrega(pideNl(k),es)});
}
// Lo pides, te lo ponen delante y lo llevas a la cesta
function entrega(nl,es){
  const V=venta,a=V.art;cambiaFase('entrega');dice('yo',nl,es);
  ayudaTienda(TC.aLaCesta(`<b lang="nl">${conArticulo(a)}</b>`,V.E.lugar));botones([TC.mejorNo,()=>miraPuesto()]);V.c.focus({preventScroll:true});
}
function aLaCesta(){
  const V=venta;V.cesta.push(V.art);beep(330,440);miraPuesto(V.cesta.length<CESTA_MAX?MOSTRADOR.mas:'');
}
function devuelve(i){const[a]=venta.cesta.splice(i,1);beep(300,240);miraPuesto();ayudaTienda(TC.devuelto(TC.pides[a[2]]))}

// ---------- Pagar ----------
function empiezaPago(){
  const V=venta;cambiaFase('paga');V.platillo=[];V.fallos=0;dicePrecio({ex:'normal'});
  ayudaTienda(TC.monedas);botones([TC.volver,()=>miraPuesto(MOSTRADOR.mas)],[TC.yaEsta,cobra,'go',1]);V.c.focus({preventScroll:true});
}
const cabeMoneda=v=>sumaPlatillo()+v<=Math.min(st.mon,TOTAL_MAX);
const dicePrecio=op=>dice(venta.k,totalNl(sumaCesta()),TC.sonMonedas(sumaCesta()),op);
function cambiaPlatillo(){const n=sumaPlatillo();if(venta.fallos)dicePrecio({mudo:1,ex:'normal'});ayudaTienda(n?TC.hasPuesto(CIF[n]):TC.monedas);$('fogon').querySelector('footer .go').disabled=!n;venta.turno='';if(n)say(CIF[n]);else calla()}
// Ocho huecos a la vista; los siguientes montan encima
const huecoPlatillo=i=>[([1,2,0,3][i%4]-1.5)*25+(i>>3)*6,((i>>2)%2-.5)*18-2+(i>>3)*4];
function ponMoneda(v,x,y){
  const V=venta;if(!cabeMoneda(v)){bad();return ayudaTienda(TC.faltaDinero)}
  // Sin sitio elegido, en el primer hueco del platillo
  let hueco=-1;if(x==null){hueco=0;while(V.platillo.some(m=>m.hueco==hueco))hueco++;const P=plano_(V),[a,b]=huecoPlatillo(hueco);x=P.platillo.x+a;y=P.platillo.y+b}
  V.platillo.push({v,x,y,hueco});beep(880,1180);cambiaPlatillo();
}
function cobra(){
  const V=venta,p=sumaCesta(),n=sumaPlatillo();
  if(n!=p){bad();V.fallos++;diceTendero(n<p?MOSTRADOR.poco:MOSTRADOR.mucho,'triste');
    if(V.fallos>1)ayudaTienda(TC.cifra(CIF[p],p));else ayudaTienda(`<b lang="nl">${totalNl(p)}</b>`);return}
  pagar(-p);V.cesta.forEach(a=>da(a[0]));{const q=paso();if(q?.t=='compra'&&V.cesta.some(a=>q.ids.includes(a[0])))st.find=1}guarda();good();
  cambiaFase('fin');diceTendero(MOSTRADOR.justo,'risa');$('fsal').style.visibility='hidden';$('fogon').querySelector('.bolsa b').textContent=st.mon;
  const grupos=[...new Set(V.cesta)].map(a=>{const n=V.cesta.filter(b=>b==a).length;return`<li>${conArticulo(a)}${n>1?' × '+n:''}</li>`}).join('');
  ayudaTienda(V.cesta.some(a=>/^(vlieger$|mu:)/.test(a[0]))?TC.enCasa:TC.gracias);$('fnota').innerHTML=`<div class="sello n3 recibo"><span>${TC.llevas}</span><ul lang="nl">${grupos}</ul></div>`;
  botones([TC.mochila,cierraTienda,'go']);$('fogon').querySelector('footer .go').focus({preventScroll:true});
  echaChispas(V,V.c.width/2,V.c.height*.45,FIESTA,30);
}

// ---------- Dónde está cada cosa ----------
// Dos filas de cajones, o una si hay poco género; en una pantalla ancha caben más por fila y en el móvil se pasan páginas
function plano_(V){
  const w=V.c.width,h=V.c.height,{w:cajaW,h:cajaH}=V.E,n=V.genero.length,filas=n>3?2:1,altoCajas=filas*cajaH;
  // En una pantalla ancha, la cesta y el monedero van al lado; en el móvil, debajo
  const ancha=w>=430,hueco=Math.max(72,altoCajas),bajo=ancha?Math.round(limita(h*.08,8,40)):Math.round(limita(h*.28,50,76)),y=h-bajo-hueco,cols=Math.min(Math.ceil(n/filas),Math.floor((w-(ancha?236:4))/cajaW)),porPagina=cols*filas,paginas=Math.ceil(n/porPagina);
  const mon=ancha?{x:(w>>1)+84,y:y+41}:{x:w>>1,y:h-(h-y>140?34:25)};
  return{w,h,y,yCajas:y+(filas>1?0:Math.round((hueco-altoCajas)/2)+2),cols,ancha,porPagina,paginas,x0:Math.round((w-cols*cajaW)/2),cx:w>>1,cesta:ancha?{x:Math.round((w+cols*cajaW)/2)+64,y:h-54}:{x:w>>1,y:h-Math.round(bajo/2)-26},platillo:{x:(w>>1)-(ancha?80:0),y:y+39},monedero:mon,
    monedas:[1,5,10].map((v,i)=>({v,x:mon.x-44+i*44,y:mon.y}))}}
const sitioCesta=(P,i,n)=>[P.cesta.x+(i-(n-1)/2)*Math.min(26,84/Math.max(1,n)),P.cesta.y+8+(i%2)*3-(venta.E.sube||0)];
// Zonas que se pueden tocar. toca(): tocar o pulsar espacio; s: dibujo que se arrastra y suelta(x,y): dónde cae
function zonas(V){
  const P=plano_(V),{w:cajaW,h:cajaH}=V.E,L=[];
  if(V.fase=='puesto'){
    V.genero.slice(V.pagina*P.porPagina,(V.pagina+1)*P.porPagina).forEach((a,i)=>L.push({x:P.x0+(i%P.cols)*cajaW,y:P.yCajas+(i/P.cols|0)*cajaH,w:cajaW,h:cajaH,es:TC.pides[a[2]],a,toca:()=>pideArticulo(a)}));
    if(P.paginas>1)[[-1,8],[1,P.w-36]].forEach(([d,x])=>L.push({x:x-4,y:P.y-36,w:36,h:34,es:TC.mas,flecha:d,toca(){V.pagina=(V.pagina+d+P.paginas)%P.paginas;V.foco=-1;beep(500)}}));
    V.cesta.forEach((a,i)=>{const[x,y]=sitioCesta(P,i,V.cesta.length);L.push({x:x-13,y:y-14,w:26,h:34,es:TC.pides[a[2]],toca:()=>devuelve(i)})});
  }
  if(V.fase=='entrega'){const s=dibujoDe(V.art[2]);L.push({x:P.cx-26,y:P.y-22,w:52,h:44,es:TC.pides[V.art[2]],s,toca(){V.vuela.push({s,x0:P.cx,y0:P.y,x1:P.cesta.x,y1:P.cesta.y,t:0,fin:aLaCesta})},suelta(x,y){if(y>P.cesta.y-30&&Math.abs(x-P.cesta.x)<90)aLaCesta()}})}
  if(V.fase=='paga'){
    const enPlatillo=(x,y)=>((x-P.platillo.x)/74)**2+((y-P.platillo.y)/34)**2<1;
    P.monedas.forEach(({v,x,y})=>L.push({x:x-20,y:y-20,w:40,h:40,es:TC.moneda(v),s:MONEDAS[v],apagada:!cabeMoneda(v),toca:()=>ponMoneda(v),suelta(a,b){if(enPlatillo(a,b))ponMoneda(v,a,b)}}));
    V.platillo.forEach((m,i)=>{const quita=()=>{V.platillo.splice(i,1);beep(700,520);cambiaPlatillo()},d=MONEDAS[m.v].width/2;L.push({x:m.x-d,y:m.y-d,w:d*2,h:d*2,es:TC.enPlatillo(m.v),s:MONEDAS[m.v],m,toca:quita,suelta(a,b){if(enPlatillo(a,b))Object.assign(m,{x:a,y:b,hueco:-1});else quita()}})});
  }
  return L}

// ---------- Dedo, ratón y teclado ----------
function escuchaMostrador(c){
  const en=(z,x,y)=>x>=z.x&&x<z.x+z.w&&y>=z.y&&y<z.y+z.h;let id=null;
  c.onpointerdown=e=>{const V=venta;if(id!=null||V.vuela.length)return;try{audio()}catch{}const[x,y]=enLienzo(V,e),z=zonas(V).filter(z=>en(z,x,y)).pop();V.tocado=1;V.foco=-1;if(!z)return;id=e.pointerId;try{c.setPointerCapture(id)}catch{}V.coge={z,x,y,x0:x,y0:y,lejos:0}};
  c.onpointermove=e=>{const V=venta;if(!V)return;const[x,y]=enLienzo(V,e);if(e.pointerId==id&&V.coge){Object.assign(V.coge,{x,y});if(Math.hypot(x-V.coge.x0,y-V.coge.y0)>5)V.coge.lejos=1}else if(e.pointerType=='mouse')c.style.cursor=zonas(V).some(z=>en(z,x,y))?'pointer':'default'};
  c.onpointerup=e=>{if(e.pointerId!=id)return;id=null;const d=venta?.coge;if(!d)return;venta.coge=null;const[x,y]=enLienzo(venta,e);if(!d.lejos||!d.z.suelta&&en(d.z,x,y))d.z.toca();else d.z.suelta?.(x,y)};
  c.onpointercancel=()=>{id=null;if(venta)venta.coge=null};
  c.onkeydown=e=>{const V=venta,L=zonas(V),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!L.length||V.vuela.length)return;
    if(d){e.preventDefault();V.tocado=1;V.foco=V.foco<0?(d>0?0:L.length-1):(V.foco+d+L.length)%L.length;ayudaTienda(cap(L[V.foco].es))}
    else if(e.key==' '||e.key=='Enter'){e.preventDefault();if(e.repeat)return;const i=V.foco,fase=V.fase;L[i]?.toca();if(venta&&V.fase==fase)V.foco=i}};
}

// ---------- Dibujo ----------
// El género, en su cajón o en su peana. Lo que no se puede pedir se ve apagado
function pintaCajon(V,g,z,alto){const E=V.E,s=dibujoDe(z.a[2]),base=E.cajon||E.peana,x=Math.round(z.x+(z.w-base.width)/2),y=z.y+z.h-base.height+2;
  if(E.cajon)g.drawImage(E.detras,x+1,y-12);else g.drawImage(base,x,y);
  g.globalAlpha=pega(z.a,V.cesta)?.35:1;const cy=(E.cajon?y+7:y+5)-s.height/2-(alto?3:0);if(g.globalAlpha<1)centrado(g,s,z.x+z.w/2,cy);else conSombra(g,s,z.x+z.w/2,cy,2);g.globalAlpha=1;
  if(E.cajon)g.drawImage(base,x,y)}
function pintaMano(g,x,y,pulsa){g.drawImage(CERCA.mano,Math.round(x-9),Math.round(y-2-(pulsa?0:6)))}
function marcaFoco(g,z){g.fillStyle=INK;g.fillRect(z.x-1,z.y-1,z.w+2,z.h+2);g.fillStyle='#ffc62e';g.fillRect(z.x,z.y,z.w,z.h)}
function pintaGenteYFondo(V,g,P,t){
  if(!V.fondo)V.fondo=V.E.fondo(P.w,P.h,P.y);g.drawImage(V.fondo,0,0);
  const boca=performance.now()<hablando&&V.turno==V.k?Math.floor(t/130)%2:0,ojos=!still&&t%3400>3260?1:0,s=busto(V.k,V.ex,boca,ojos);
  // Se recorta a la altura del mostrador
  g.drawImage(s,Math.round(P.cx-s.width/2),P.y-s.height+1);
  if(P.ancha){const yo=busto('yo',V.fase=='fin'?'risa':'normal',0,0);g.drawImage(yo,Math.max(4,Math.min(P.x0-84,P.platillo.x-74-yo.width)),P.h-yo.height)}
}
function pintaCesta(V,g,P){const{x,y}=P.cesta;g.drawImage(TIENDA_[V.E.lugar+'Detras'],x-56,y-24);V.cesta.forEach((a,i)=>{const[u,v]=sitioCesta(P,i,V.cesta.length);centrado(g,dibujoDe(a[2]),u,v-2)});g.drawImage(TIENDA_[V.E.lugar+'Delante'],x-56,y+10)}
function pintaPuesto(V,g,P,L,t){
  for(const z of L)if(z.a){const suyo=V.art==z.a;if(V.foco>=0&&L[V.foco]==z)marcaFoco(g,z);pintaCajon(V,g,z,suyo||V.coge?.z.a==z.a||V.foco>=0&&L[V.foco]==z)}
    else if(z.flecha){const s=TIENDA_.flecha,x=z.x+4,y=z.y+4;if(L[V.foco]==z)marcaFoco(g,z);if(z.flecha>0){g.save();g.translate(x+28,y);g.scale(-1,1);g.drawImage(s,0,0);g.restore()}else g.drawImage(s,x,y)}
  pintaCesta(V,g,P);const z=L[V.foco];if(z&&!z.a&&!z.flecha)pintaMano(g,z.x+z.w/2,z.y+z.h/2,1);
  if(V.fase=='puesto'&&!V.tocado&&!V.cesta.length&&V.t>1.2)pintaMano(g,L[1].x+24,L[1].y+18,(V.t%1.2)<.5);
}
// El mostrador en penumbra, para que se vea solo lo que has pedido
function tapaPuesto(g,P){g.globalAlpha=.5;g.fillStyle='#2b1d33';g.fillRect(0,P.y+6,P.w,P.h-P.y);g.globalAlpha=1}
function pintaPedido(V,g,P){tapaPuesto(g,P);conSombra(g,dibujoDe(V.art[2]),P.cx,P.y-4,3)}
function pintaEntrega(V,g,P,L){
  tapaPuesto(g,P);pintaCesta(V,g,P);if(V.vuela.length)return;const z=L[0];const d=V.coge?.lejos?V.coge:null,sube=still?0:Math.abs(Math.sin(V.t*3.2))*3,x=d?d.x:P.cx,y=d?d.y:P.y-4-sube;
  conSombra(g,z.s,x,y,d?8:3);if(!V.tocado&&V.t>.8){const u=Math.min(1,(V.t-.8)%1.6);pintaMano(g,P.cx+(P.cesta.x-P.cx)*u,P.y+(P.cesta.y-P.y)*u,(V.t-.8)%1.6<1.2)}else if(V.foco>=0)pintaMano(g,x,y,1);
}
function pintaPago(V,g,P,L){
  const bx=P.cx-84;if(V.E.bolsa){V.cesta.slice(0,3).forEach((b,i)=>centrado(g,dibujoDe(b[2]),bx+12+i*10,P.y-26-(i%2)*3));g.drawImage(V.E.bolsa,bx,P.y-34)}else V.cesta.slice(0,3).forEach((b,i)=>conSombra(g,dibujoDe(b[2]),bx+20+i*6,P.y-12+i*3,2));
  const{platillo:p,monedero:m}=P;conSombra(g,TIENDA_.platillo,p.x,p.y,4);
  const arrastra=V.coge?.lejos?V.coge:null;for(const c of V.platillo)if(arrastra?.z.m!=c)conSombra(g,MONEDAS[c.v],c.x,c.y,2);
  centrado(g,TIENDA_.monedero,m.x,m.y);
  for(const z of L)if(!z.m){g.globalAlpha=z.apagada?.35:1;centrado(g,z.s,z.x+20,z.y+17);centrado(g,z.s,z.x+20,z.y+20);g.globalAlpha=1}
  if(arrastra)conSombra(g,arrastra.z.s,arrastra.x,arrastra.y,6);const f=L[V.foco];if(f)pintaMano(g,f.x+f.w/2,f.y+f.h/2,1);
  if(!V.tocado&&V.t>1){const u=(V.t-1)%1.8,k=Math.min(1,u),c=P.monedas[0];pintaMano(g,c.x+(p.x-c.x)*k,c.y+(p.y-c.y)*k,u<1.3)}
}
function pintaFin(V,g,P,t){
  const a=V.E.bolsa,y=P.y+18,sube=still?0:Math.round(Math.abs(Math.sin(t/300))*3);
  V.cesta.slice(0,5).forEach((b,i,L)=>(a?centrado:conSombra)(g,dibujoDe(b[2]),P.cx+(i-(L.length-1)/2)*(a?9:20),y-sube-(a?10:0)-(i%2)*4));if(a)g.drawImage(a,P.cx-22,y-sube-16);
}
function pintaTienda(t){
  const V=venta;if(!V)return;requestAnimationFrame(pintaTienda);const dt=Math.min(.05,(t-(V.ult||t))/1000);V.ult=t;V.t+=dt;
  const g=V.c.getContext('2d'),P=plano_(V);V.pagina=Math.min(V.pagina,P.paginas-1);g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;pintaGenteYFondo(V,g,P,t);
  const fase=V.fase,L=zonas(V);
  if(fase=='paga')pintaPago(V,g,P,L);else if(fase=='fin')pintaFin(V,g,P,t);else{pintaPuesto(V,g,P,fase=='puesto'?L:zonas({...V,fase:'puesto'}),t);if(fase=='entrega')pintaEntrega(V,g,P,L);if(fase=='pide')pintaPedido(V,g,P)}
  for(const v of V.vuela){v.t=still?1:Math.min(1,v.t+dt*3);conSombra(g,v.s,v.x0+(v.x1-v.x0)*v.t,v.y0+(v.y1-v.y0)*v.t-Math.sin(v.t*Math.PI)*16,6)}
  const llegan=V.vuela.filter(v=>v.t>=1);V.vuela=V.vuela.filter(v=>v.t<1);llegan.forEach(v=>v.fin());
  pintaChispas(V,g,dt);
}
