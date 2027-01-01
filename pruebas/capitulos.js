// Comprueba lo que se juega distinto en cada capítulo y las partidas guardadas a medias: node pruebas/capitulos.js
const s=require('./base.js'),assert=require('assert');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{started=true;st=NUEVA();st.fase=null;st.tolk=1;st.op.voz=st.op.fx=st.op.mus=0;still=1;$('title').hidden=true;
  window.cap_=(c,paso_,mapa_)=>{cierra();st={...NUEVA(),fase:null,tolk:1,foco:'vivir',ch:c,step:paso_,op:{voz:0,fx:0,mus:0,mov:0}};ids.filter(i=>capDe(i)<=c).forEach(i=>st.known[i]={s:1,t:Date.now()});carga(mapa_)};
  window.paso_=(c,t,n=0)=>CH[c].steps.map((x,i)=>x.t==t?i:-1).filter(i=>i>=0)[n];
  window.sigue=(n=1)=>{for(;n--;){const q=$('talk').querySelector('[data-i="0"]:not(:disabled)');if(q)q.click();[...$('talk').querySelectorAll('.go:not(:disabled)')].at(-1).click()}};
  window.hasta_=f=>{for(let i=0;i<60&&!f();i++)sigue()}});

// Partidas de antes del cambio: cada paso viejo lleva a uno nuevo del mismo tipo o posterior, sin perder palabras ni monedas
const plan_=await ev(()=>PLAN);
const DIEZ=['talk','words','lesson','find','lesson','gram','words','focus','lesson','boss','end'],VIEJOS={2:DIEZ,3:DIEZ,4:DIEZ,5:DIEZ,6:DIEZ};
for(const c in VIEJOS){const r=await ev(([c,n])=>Array.from({length:n},(_,i)=>{const o=convierte({v:2,ch:+c,step:i,find:i==3?2:0,mon:7,known:{kat:{s:1,t:1}}});return[o.step,CH[c].steps[o.step]?.t,o.find,o.mon,o.plan,Object.keys(o.known).length]}),[c,VIEJOS[c].length]);
  r.forEach((x,i)=>{assert(x[1],`capítulo ${c}, paso viejo ${i}`);assert(i==0||x[0]>=r[i-1][0],'nunca hacia atrás');assert.deepEqual(x.slice(2),[0,7,plan_,1]);if(['focus','boss','end'].includes(VIEJOS[c][i]))assert.equal(x[1],VIEJOS[c][i])})}
assert.deepEqual(await ev(()=>{const o=convierte({v:2,ch:3,step:5,find:1,plan:PLAN});return[o.step,o.find]}),[5,1]);
assert.deepEqual(await ev(()=>{const o=convierte({v:2,ch:1,step:6,find:0}),s=convierte({v:2,plan:2,ch:7,step:3,foco:'vivir',s7:{colegas:5}});return[o.step,o.gr[1],convierte({v:2,ch:8,step:0}).ch,s.step,s.s7.colegas]}),[8,1,8,4,8]);console.log('partidas a medias bien');

// Capítulo 3: el café
let r=await ev(()=>{const R={},T_=$('talk'),da_=(k,...que)=>{habla(k);T_.querySelectorAll('[data-b]').forEach(b=>que.includes(st.sirve.b[b.dataset.b])&&b.click());$('ok').click();sigue()};
  cap_(3,paso_(3,'sirve',1),'cafe');st.known.soep=st.known.soep||{s:1,t:1};habla('sanne');hasta_(()=>st.sirve);R.sentados=NP.filter(n=>n.cliente).length;
  const obj=w=>O.find(o=>o.w==w);coge(obj('soep'));coge(obj('taart'));coge(obj('sap'));coge(obj('bier'));R.tope=st.sirve.b.length;coge(obj('sap'));R.deja=[...st.sirve.b];
  // Volver a oír un pedido con algo en la bandeja no es un fallo
  habla('kees');sigue();R.pide=st.sirve.e.kees;habla('kees');cierra();R.oir=st.sirve.mal.kees;
  // Dar cosas de más sí: pide tortita y dice que sopa no
  coge(obj('pannenkoek'));da_('kees','pannenkoek','soep');R.mal=st.sirve.mal.kees;cierra();R.sigue=[...st.sirve.b];da_('kees','pannenkoek');R.propinaMala=st.mon;coge(obj('taart'));
  // Salir y volver a cargar la partida no pierde el turno, y quien está en el café no está en la calle
  carga('klinkerdam');R.calle=NP.some(n=>n.npc=='truus'||n.npc=='kees');st=convierte(JSON.parse(JSON.stringify(st)));carga('cafe');R.vuelve=[NP.filter(n=>n.cliente).length,st.sirve.e.kees,O.filter(o=>o.img==S.pannenkoek).length];
  // Café con leche no vale por café sin leche
  const cafe=x=>{coge(obj('koffie'));if($('talk').querySelector('[data-m]'))$('talk').querySelector(`[data-m=${x}]`).click()};
  habla('anna');sigue();cafe('met');da_('anna','koffie:met','soep');R.leche=st.sirve.mal.anna;cierra();coge(obj('koffie'));cafe('zonder');da_('anna','koffie:zonder','soep');
  habla('truus');sigue();cafe('met');da_('truus','koffie:met');sigue();R.debe=st.sirve.e.truus;habla('sanne');sigue();R.cuenta=[...st.sirve.b];habla('truus');sigue();
  habla('henk');sigue();coge(obj('bier'));const m=st.mon;da_('henk','bier');R.propina=st.mon-m;
  // Si se cierra el juego justo al final del turno, Sanne lo da por hecho
  cierra();st=convierte(JSON.parse(JSON.stringify(st)));carga('cafe');habla('sanne');hasta_(()=>!st.sirve);R.fin=[paso().t,NP.filter(n=>n.cliente).length];return R});
assert.deepEqual(r,{sentados:4,tope:3,deja:['soep','taart'],pide:1,oir:undefined,mal:1,sigue:['soep','taart','pannenkoek'],propinaMala:1,calle:false,vuelve:[4,3,1],leche:1,debe:2,cuenta:['rekening'],propina:2,fin:['dish',0]});console.log('café bien');
// Capítulo 3: la tarta con tres platos en la mochila, la compra de Mo y el maniquí
r=await ev(()=>{const R={};cap_(3,paso_(3,'dish'),'cafe');habla('sanne');hasta_(()=>st.find);R.receta=st.rec.appeltaart;R.meta=meta();st.ing={appel:1,bloem2:1,suiker:1,boter:1};st.plat=[['tosti',2],['tosti',2],['tosti',2]];R.cocina=meta()[0];carga('micasa');cocina();R.guisa=guiso?.r;dejaGuiso();st.plat.push(['appeltaart',3]);carga('cafe');habla('sanne');R.aMedias=[st.plat.length,st.mon];cierra();habla('sanne');hasta_(()=>paso().t!='dish');R.platos=st.plat.length;return R});
assert.deepEqual(r,{receta:2,meta:['klinkerdam',{npc:'noor'}],cocina:'micasa',guisa:'appeltaart',aMedias:[4,0],platos:3});
r=await ev(()=>{const R=[];cap_(3,paso_(3,'recado'),'momo');const q=s=>$('talk').querySelector(s),pon=i=>{q(`[data-c="${i}"]`).click();q('[data-si]').click()};comprasSanne(()=>R.push('fin'));R.push(q('[data-paga]').disabled);for(const i of[0,3,4])pon(i);q('[data-paga]').click();R.push(q('.nl.med').textContent);pon(1);pon(5);q('[data-paga]').click();R.push(q('.nl.med').textContent);pon(4);q('[data-paga]').click();sigue();return R});
assert.deepEqual(r,[true,'Dat is samen te duur. Je hebt maar honderd euro!','Die klok is wel klein, hoor. Wil Sanne dat?','fin']);
// Los pedidos solo nombran lo que se puede coger, y hay una única compra posible
assert.deepEqual(await ev(()=>{const C=ENCARGO.cosas,de=w=>C.map((c,i)=>c[0]==w?i:-1).filter(i=>i>=0),B=[];for(const a of de('lamp'))for(const b of de('stoel'))for(const c of de('klok'))if(C[c][1]!=ENCARGO.no&&C[a][2]+C[b][2]+C[c][2]<=ENCARGO.dinero)B.push([a,b,c]);return[B,Object.values(TURNOS).flat().every(c=>c.l.every(x=>BARRA.includes(x.split(':')[0])))]}),[[[1,3,4]],true]);console.log('tarta, compra y escaparate bien');
// Encargos en el mapa: cada cosa tiene sitio, se ve, se puede alcanzar y solo vale donde toca
r=await ev(()=>{const R=[];for(let c=2;c<7;c++)CH[c].steps.forEach((p,i)=>{if(p.t!='lleva')return;const E=LLEVA[p.k];cap_(c,i,E.mapa);st.lleva={c:null,h:[],mal:0};carga(E.mapa);
   if(E.modo=='trae')E.cosas.forEach(x=>{if(!O.some(o=>o.w==x.w)||!E.cogibles.includes(x.w))R.push('falta '+x.w)});
   else E.cosas.forEach((x,n)=>{if(E.modo=='coloca'){const o=O.find(o=>o.cosa==n);if(!o||!o.img?.width)R.push('no se ve '+x.w);else{const e=route(o.x,o.y,o).at(-1);if(!e||dist(o,...e)>alcance(o))R.push('lejos '+x.w)}}
     const L=O.filter(o=>o.w==x.a&&o.cosa==null&&(!x.ax||Math.abs(o.x-x.ax)<20));if(L.length!=1)R.push(`${x.a}: ${L.length} sitios`)})});return R});assert.deepEqual(r,[]);
r=await ev(()=>{const R={};cap_(2,paso_(2,'lleva'),'els');habla('els');hasta_(()=>st.lleva);const de=i=>O.find(o=>o.cosa==i),sitio=w=>O.find(o=>o.w==w&&o.cosa==null);R.boton=aMano(de(0))[0]==TXT.accion.coger;delete st.known.kast;recoge(de(0));cierra();R.nueva=aMano(sitio('kast'));st.known.kast={s:1,t:1};
   suelta(sitio('koelkast'));R.mal=st.lleva.mal;st=convierte(JSON.parse(JSON.stringify(st)));carga('els');R.sigue=[st.lleva.c,O.some(o=>o.cosa==0)];suelta(sitio('koelkast'));R.pista=meta()[1].w;suelta(sitio('kast'));R.h=[...st.lleva.h];
   for(let i=1;i<5;i++){recoge(de(i));cierra();suelta(sitio(LLEVA.orden.cosas[i].a))}R.antes=!!st.lleva;sigue();R.fin=[paso().t,!!st.lleva];return R});
assert.deepEqual(r,{boton:true,nueva:null,mal:1,sigue:[0,false],pista:'kast',h:[0],antes:true,fin:['lesson',false]});console.log('encargos bien');
// Señalar: cada respuesta existe y no está ya gastada; los formularios tienen la buena una sola vez; hay una única forma de repartir lo de ayer
r=await ev(()=>{const R=[];for(const k in PISTAS){const u=new Set();for(const p of PISTAS[k]){const Z=ESCENAS[k].dibujo.zonas(p);if(!Z[p.r]||ESCENAS[k].gasta&&u.has(p.r))R.push(k+' '+p.r);u.add(p.r);if(!conHuecos(p.d).includes('___'))R.push('sin huecos: '+p.d[0]);p.v.forEach(w=>W[w]||R.push('no existe '+w))}}
  for(const F of Object.values(FORMULARIOS).flatMap(P=>P.hojas))for(const[c,...o]of F.campos)if(new Set(o).size!=3)R.push(c);for(const k in LLEVA)LLEVA[k].cosas.forEach(x=>x.v.forEach(w=>W[w]||R.push('no existe '+w)));
  for(const{zona:z,versos}of Object.values(CANCIONES))versos.flat().forEach(([nl])=>[...nl.matchAll(/\[(\w+)\]/g)].forEach(m=>W[m[1]]?.[6]==z||R.push('canción '+m[1])));return R});assert.deepEqual(r,[]);
// Un fallo no avanza, y con dos manos vale cualquiera
r=await ev(()=>{const R=[],q=s=>$('talk').querySelector(s);cap_(5,paso_(5,'cura'),'consulta');senala('cura',()=>R.push('fin'),2);q('[data-z=hand2]').click();R.push(!!q('.bien'));q('[data-u=pil]').click();q('[data-z=hand2]').click();R.push(!!q('.bien'));q('[data-u=pleister]').click();q('[data-z=hand2]').click();R.push(!!q('.bien'));
  cap_(4,paso_(4,'trenes'),'spoordrecht');senala('trenes',()=>{},1);q('[data-z="3:30"]').click();R.push(!!q('.bien'));q('[data-z="2:30"]').click();R.push(!!q('.bien'));return R});assert.deepEqual(r,[false,false,true,false,true]);
// La compra: llegar sin monedas, quedarse sin ellas en la tienda o salir sin comprar no corta la historia
assert.deepEqual(await ev(()=>['lotte','fatima','kiki'].map((k,i)=>{const c=[3,4,6][i],m=donde(k),R=[];for(const caso of['sin monedas','sale sin comprar']){cap_(c,paso_(c,'compra'),m);st.mon=caso=='sin monedas'?0:20;habla(k);sigue();if(venta)cierraTienda();if(caso!='sin monedas')sigue();R.push(paso().t!='compra')}return R.join()})),['true,true','true,true','true,true']);
// Si se compra, el paso acaba igual. La carrera: llegar tarde no castiga
r=await ev(()=>{const R=[];cap_(3,paso_(3,'compra'),'modas');st.mon=3;entrada();R.push(paso().t);cap_(3,paso_(3,'compra'),'modas');st.mon=20;entrada();R.push(paso().t);habla('lotte');sigue();venta.art=TIENDA.lotte.l[3];aLaCesta();empiezaPago();ponMoneda(5);ponMoneda(1);cobra();cierraTienda();sigue();R.push(paso().t,st.mon,st.own.length);
  for(const s of[40,0]){const i=CH[4].steps.findIndex(x=>x.reloj);cap_(4,i,'spoordrecht');entrada();st.find=3;quedan=s;responde(O.find(o=>o.w=='trein'));$('ok').click();R.push(st.mon,$('talk').querySelector('.say .nl').textContent);sigue();R.push(paso().t)}return R});
assert.deepEqual(r,['boss','compra','boss',14,1,8,'Mooi op tijd! Stap maar in.','boss',3,'Je bent te laat, maar de trein ook. Wat een geluk!','boss']);console.log('escuchar, comprar y correr bien');
// Capítulo 1: los letreros se quedan puestos, y el dibujo de la clase
r=await ev(()=>{const R=[];cap_(1,CH[1].steps.findIndex(x=>x.t=='lleva'),'klinkerdam');habla('kees');for(let i=0;i<9&&!st.lleva;i++)sigue();cierra();
  suelta(O.find(o=>o.w=='hond'));R.push(st.lleva.h.length,st.borden.length);for(const c of LLEVA.borden.cosas){suelta(O.find(o=>o.w==c.a));cierra()}
  R.push(st.borden.length,O.filter(o=>o.img==S.bordje).length);habla('kees');for(let i=0;i<9&&paso().t=='lleva';i++)sigue();R.push(paso().t,abierto(),O.filter(o=>o.img==S.bordje).length,convierte(JSON.parse(JSON.stringify(st))).borden.length);
  cap_(1,CH[1].steps.findIndex(x=>x.t=='tekening'),'klinkerdam');let fin=0;JUEGOS.tekening(()=>fin++);const t=$('talk'),carta=()=>t.querySelector('[data-tj][aria-pressed=true]').dataset.tj,toca=k=>t.querySelector(`[data-s="${k}"]`).click();
  const k=carta(),otra=Object.keys(EN_TEKENING).find(x=>x!=k);toca(otra);R.push(t.querySelector('.fb').textContent==TXT.tekening.no);for(let i=0;i<8;i++)toca(carta());t.querySelector('.go').click();R.push(fin,st.known[k].s);return R});
assert.deepEqual(r,[0,0,7,7,'talk',true,7,7,true,1,0]);console.log('capítulo 1 bien');
// Capítulo 7: contestar (con un fallo), pagar lo justo, seguir aunque no llegue el dinero, y que la última lección recoja lo que no se ha usado
r=await ev(()=>{const R=[],clic=q=>$('talk').querySelector(q).click(),fb=()=>$('talk').querySelector('.fb').textContent;
  const en=(f,t,m)=>{cap_(7,CH7[f].steps.findIndex(x=>x.t==t),m);st.foco=f};
  for(const[f,k,m]of[['trabajar','correo','kantoor'],['colegas','gasten','feest']]){en(f,k,m);let fin=0;JUEGOS[k](()=>fin++);clic(`[data-r="${CONTESTA[k][0].r?0:1}"]`);R.push(fb().startsWith(TXT.contestar.no));for(const c of CONTESTA[k]){clic(`[data-r="${c.r}"]`);clic('.go')}R.push(fin)}
  en('vivir','paga','piso');st.mon=60;habla('ria');sigue();clic('[data-v="20"]');$('ok').click();R.push(fb().startsWith(TXT.pagar.poco),st.mon);clic('[data-v="20"]');clic('[data-v="20"]');R.push($('talk').querySelector('[data-v="1"]').disabled);$('ok').click();R.push(fb().startsWith(TXT.pagar.mucho));$('borra').click();clic('[data-v="10"]');$('ok').click();R.push(st.mon);sigue();R.push(paso().t);
  en('vivir','paga','piso');st.mon=12;habla('ria');sigue(2);R.push(st.mon,paso().t);
  en('vivir','lesson','piso');['zee','bal','tas'].forEach(i=>st.known[i]={s:0,t:Date.now()});R.push(paraLeccion([]).sort().join());return R});
assert.deepEqual(r,[true,1,true,1,true,60,true,true,10,'gram',12,'gram','bal,tas,zee']);console.log('capítulo 7 bien');
// Unir parejas: todas salen una vez, y la que se falla baja de nivel
r=await ev(()=>{const R=[],t=$('talk'),b=(l,i)=>t.querySelector(`[data-${l}="${i}"]`),L=zone('5a');cap_(5,0,'gemeente');let fin=0;L.forEach(i=>st.known[i]={s:1,t:1});R.push(tableros(L).every(x=>x.length>2&&x.length<=PAREJAS),tableros(L).flat().length==L.length);empareja(L,()=>fin++,'Prueba');
  const unidas=[...t.querySelectorAll('[data-pn]')].map(x=>x.dataset.pn),[u,v]=unidas;b('pn',u).click();b('pe',v).click();R.push(b('pn',u).disabled);b('pe',u).click();b('pn',u).click();R.push(b('pn',u).disabled,st.known[u].s);for(const i of unidas.slice(1)){b('pn',i).click();b('pe',i).click()}R.push(st.known[v].s);t.querySelector('.go').click();R.push(fin);
  [...t.querySelectorAll('[data-pn]')].map(x=>x.dataset.pn).forEach(i=>{b('pn',i).click();b('pe',i).click()});t.querySelector('.go').click();R.push(fin);return R});
assert.deepEqual(r,[true,true,false,true,0,2,0,1]);
// Palabras que se apagan: desde el capítulo 2, al recordarlas dan una moneda y se encienden; al fallar, no. Y el repaso de «zijn» vuelve en cada truco
r=await ev(()=>{const R=[],t=$('talk'),viejo=()=>st.known.fiets={s:1,t:Date.now()-5*864e5,p:1},f=O.find(o=>o.w=='fiets')||{w:'fiets'};cap_(1,0,'klinkerdam');viejo();R.push(apagada(f));cap_(2,0,'klinkerdam');st.mon=0;viejo();R.push(apagada(f));
  recuerda('fiets');t.querySelector('[data-k=fiets]').click();R.push(apagada(f),st.mon,st.known.fiets.s);cierra();viejo();recuerda('fiets');t.querySelector('[data-k]:not([data-k=fiets])').click();R.push(apagada(f),st.mon,st.known.fiets.s);cierra();
  R.push(gramaticaDeAntes(1).length,[2,3,4,5,6,'7vivir','7trabajar','7colegas'].every(k=>gramaticaDeAntes(k)[0].bien),[...Object.values(GR).flatMap(g=>g[2]).map(f=>preFrase(f)),...Object.values(ZIJN).map(preVerbo)].some(q=>/[{}]/.test(q.cab)));return R});
assert.deepEqual(r,[false,true,false,1,2,false,1,0,0,true,false]);
// Los muebles: se compran a Mo, se ven en casa y no desvían lo que piden
r=await ev(()=>{cap_(3,0,'micasa');const antes=O.filter(o=>o.si).length;TIENDA.mo.l.filter(a=>a[0].startsWith('mu:')).forEach(a=>da(a[0]));carga('micasa');return[antes,O.filter(o=>o.si).map(o=>o.w).sort().join(),yaTiene('mu:lamp'),dondeW('lamp')]});
assert.deepEqual(r,[0,'klok,lamp,plant,televisie',true,'els']);console.log('parejas, olvidos y muebles bien');
//FIN
assert.equal(p.errs.length,0);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
