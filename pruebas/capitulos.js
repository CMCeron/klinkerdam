// Comprueba lo que se juega distinto en cada capítulo y las partidas guardadas a medias: node pruebas/capitulos.js
const s=require('./base.js'),assert=require('assert');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{started=true;st=NUEVA();st.fase=null;st.tolk=1;st.op.voz=st.op.fx=st.op.mus=0;still=1;$('title').hidden=true;
  window.cap_=(c,paso_,mapa_)=>{cierra();st={...NUEVA(),fase:null,tolk:1,foco:'vivir',ch:c,step:paso_,op:{voz:0,fx:0,mus:0,mov:0}};ids.filter(i=>capDe(i)<=c).forEach(i=>st.known[i]={s:1,t:Date.now()});carga(mapa_)};
  window.paso_=(c,t,n=0)=>CH[c].steps.map((x,i)=>x.t==t?i:-1).filter(i=>i>=0)[n];
  window.sigue=(n=1)=>{for(;n--;){const q=$('talk').querySelector('[data-i="0"]:not(:disabled)');if(q)q.click();[...$('talk').querySelectorAll('.go:not(:disabled)')].at(-1).click()}};
  window.hasta_=f=>{for(let i=0;i<60&&!f();i++)sigue()}});

// Partidas de antes del cambio: cada paso viejo lleva a uno nuevo del mismo tipo o posterior, sin perder palabras ni monedas
const plan_=await ev(()=>PLAN);
const VIEJOS={3:['talk','words','lesson','find','lesson','gram','words','focus','lesson','boss','end']};
for(const c in VIEJOS){const r=await ev(([c,n])=>Array.from({length:n},(_,i)=>{const o=convierte({v:2,ch:+c,step:i,find:i==3?2:0,mon:7,known:{kat:{s:1,t:1}}});return[o.step,CH[c].steps[o.step]?.t,o.find,o.mon,o.plan,Object.keys(o.known).length]}),[c,VIEJOS[c].length]);
  r.forEach((x,i)=>{assert(x[1],`capítulo ${c}, paso viejo ${i}`);assert(i==0||x[0]>=r[i-1][0],'nunca hacia atrás');assert.deepEqual(x.slice(2),[0,7,plan_,1]);if(['focus','boss','end'].includes(VIEJOS[c][i]))assert.equal(x[1],VIEJOS[c][i])})}
assert.deepEqual(await ev(()=>{const o=convierte({v:2,ch:3,step:5,find:1,plan:PLAN});return[o.step,o.find]}),[5,1]);
assert.deepEqual(await ev(()=>{const o=convierte({v:2,ch:1,step:6,find:0});return[o.step,convierte({v:2,ch:8,step:0}).ch]}),[6,8]);console.log('partidas a medias bien');

// Capítulo 3: el café
let r=await ev(()=>{const R={};cap_(3,paso_(3,'sirve',1),'cafe');st.known.soep=st.known.soep||{s:1,t:1};habla('sanne');hasta_(()=>st.sirve);R.sentados=NP.filter(n=>n.cliente).length;
  const obj=w=>O.find(o=>o.w==w);coge(obj('soep'));coge(obj('taart'));coge(obj('sap'));coge(obj('bier'));R.tope=st.sirve.b.length;coge(obj('sap'));R.deja=[...st.sirve.b];
  habla('kees');sigue();R.pide=st.sirve.e.kees;habla('kees');R.mal=st.sirve.mal.kees;sigue(2);coge(obj('taart'));coge(obj('soep'));coge(obj('pannenkoek'));habla('kees');sigue();R.propinaMala=st.mon;
  // Salir y volver a cargar la partida no pierde el turno, y quien está en el café no está en la calle
  carga('klinkerdam');R.calle=NP.some(n=>n.npc=='truus'||n.npc=='kees');st=convierte(JSON.parse(JSON.stringify(st)));carga('cafe');R.vuelve=[NP.filter(n=>n.cliente).length,st.sirve.e.kees,O.filter(o=>o.img==S.pannenkoek).length];
  // Café con leche no vale por café sin leche
  habla('anna');sigue();coge(obj('koffie'));$('talk').querySelector('[data-m=met]').click();coge(obj('soep'));habla('anna');R.leche=st.sirve.mal.anna;sigue(2);coge(obj('koffie'));coge(obj('koffie'));$('talk').querySelector('[data-m=zonder]').click();habla('anna');sigue();
  habla('truus');sigue();coge(obj('koffie'));$('talk').querySelector('[data-m=met]').click();habla('truus');sigue(2);R.debe=st.sirve.e.truus;habla('sanne');sigue();R.cuenta=[...st.sirve.b];habla('truus');sigue();
  habla('henk');sigue();coge(obj('bier'));const m=st.mon;habla('henk');R.propina=st.mon-m;sigue();hasta_(()=>!st.sirve);R.fin=[paso().t,NP.filter(n=>n.cliente).length];return R});
assert.deepEqual(r,{sentados:4,tope:3,deja:['soep','taart'],pide:1,mal:1,propinaMala:1,calle:false,vuelve:[4,3,1],leche:1,debe:2,cuenta:['rekening'],propina:3,fin:['dish',0]});console.log('café bien');
// Capítulo 3: la tarta con tres platos en la mochila, la compra de Mo y el maniquí
r=await ev(()=>{const R={};cap_(3,paso_(3,'dish'),'cafe');habla('sanne');hasta_(()=>st.find);R.receta=st.rec.appeltaart;R.meta=meta();st.ing={appel:1,bloem2:1,suiker:1,boter:1};st.plat=[['tosti',2],['tosti',2],['tosti',2]];R.cocina=meta()[0];carga('micasa');cocina();R.guisa=guiso?.r;dejaGuiso();st.plat.push(['appeltaart',3]);carga('cafe');habla('sanne');hasta_(()=>paso().t!='dish');R.platos=st.plat.length;return R});
assert.deepEqual(r,{receta:2,meta:['klinkerdam',{npc:'noor'}],cocina:'micasa',guisa:'appeltaart',platos:3});
r=await ev(()=>{const R=[];cap_(3,paso_(3,'recado'),'momo');const q=s=>$('talk').querySelector(s),pon=i=>{q(`[data-c="${i}"]`).click();q('[data-si]').click()};comprasSanne(()=>R.push('fin'));R.push(q('[data-paga]').disabled);for(const i of[0,3,4])pon(i);q('[data-paga]').click();R.push(q('.nl.med').textContent);pon(1);pon(5);q('[data-paga]').click();R.push(q('.nl.med').textContent);pon(4);q('[data-paga]').click();sigue();return R});
assert.deepEqual(r,[true,'Dat is samen te duur. Je hebt maar honderd euro!','Die klok is wel klein, hoor. Wil Sanne dat?','fin']);
// Los pedidos solo nombran lo que se puede coger, y hay una única compra posible
assert.deepEqual(await ev(()=>{const C=ENCARGO.cosas,de=w=>C.map((c,i)=>c[0]==w?i:-1).filter(i=>i>=0),B=[];for(const a of de('lamp'))for(const b of de('stoel'))for(const c of de('klok'))if(C[c][1]!=ENCARGO.no&&C[a][2]+C[b][2]+C[c][2]<=ENCARGO.dinero)B.push([a,b,c]);return[B,Object.values(TURNOS).flat().every(c=>c.l.every(x=>BARRA.includes(x.split(':')[0])))]}),[[[1,3,4]],true]);console.log('tarta, compra y escaparate bien');
//FIN
assert.equal(p.errs.length,0);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
