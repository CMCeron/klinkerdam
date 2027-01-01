// uso: node bot.js foco acierto [hastaCap]
const s=require('./base.js'),fs=require('fs');const FOCO=process.argv[2]||'vivir',AC=+(process.argv[3]||.85),HASTA=+(process.argv[4]||9),TOMA=process.argv[5];
(async()=>{const{b,p}=await s();let nf=0;const sh=n=>TOMA&&p.screenshot({path:`/tmp/f/${TOMA}_${String(nf++).padStart(3,'0')}_${n}.png`});
await p.evaluate(([AC])=>{window.B={q:null,log:[],vistos:{}};const o=plantea;plantea=(el,q,cb,x)=>{B.q=q;B.el=el;return o(el,q,cb,x)};
B.resuelve=()=>{ // un paso en el panel abierto; devuelve descripción
 const vis=e=>e&&!e.hidden;const el=vis($('talk'))?$('talk'):!$('arena').hidden?$('arena'):vis($('sheet'))?$('sheet'):null;if(!el)return null;
 const go=[...el.querySelectorAll('.row .go')].find(b=>!b.disabled&&!b.hasAttribute('data-ok'));const ok=Math.random()<AC;
 if(el.id=='arena'){const w=el.querySelector('[data-w]:not(:disabled)');if(w&&!el.querySelector('.good')){const L=[...el.querySelectorAll('[data-w]:not(:disabled)')];L[Math.random()*L.length|0].click();return'final'}
  if($('q1')){B.t=(B.t||0)+1;const inv=st.inv;if(duelo.c<=2&&!$('q3').disabled&&(inv.wafel||st.plat.length)){$('q3').click();const u=[...el.querySelectorAll('[data-u]')].find(x=>/wafel|^p\d/.test(x.dataset.u));u?u.click():$('no').click();return'saco'}(Math.random()<.5?$('q1'):$('q2')).click();return'turno'}}
 const i0=el.querySelectorAll('[data-i]:not(:disabled)');if(i0.length&&el.id=='talk'&&!el.querySelector('.good')){(ok?[...i0].find(b=>b.dataset.i=='0'):i0[Math.random()*i0.length|0]).click();return'q'}
 const f=el.querySelectorAll('[data-f]');if(f.length&&el.querySelector('[data-ok]')&&!el.querySelector('.hueco.good,.hueco.bad')){const q=B.q;if(ok){for(const c of q.orden){const x=[...el.querySelectorAll('[data-f]:not(:disabled)')].find(b=>b.textContent==c);x.click()}}else for(;;){const x=el.querySelector('[data-f]:not(:disabled)');if(!x)break;x.click()}el.querySelector('[data-ok]').click();return'ordena'}
 const K=[...el.querySelectorAll('[data-k]:not(:disabled)')];if(K.length&&!el.querySelector('.good')){let c;if(B.q&&B.el?.isConnected&&ok)c=K.find(b=>b.dataset.k==B.q.bien);(c||K[Math.random()*K.length|0]).click();return'k'}
 const n=el.querySelectorAll('[data-n]:not(:disabled)');if(n.length&&!el.querySelector('.good')){n[Math.random()*n.length|0].click();return'n'}
 if(go){go.click();return'go'}if(el.querySelector('#shut')){el.querySelector('#shut').click();return'shut'}return el.querySelector('.good')?'espera':'atascado: '+el.innerText.slice(0,200)};
B.va=(o)=>{const r=route(o.x,o.y,o);const e=r.length?r[r.length-1]:[me.x,me.y];if(solid(...e)&&r.length)return'solido';me.x=e[0];me.y=e[1];const d=o.suelta?Math.hypot(o.x-me.x,o.y-me.y):dist(o,me.x,me.y);if(d>(o.suelta?26:alcance(o)))return`INALCANZABLE ${o.w||o.npc||o.door||o.uso||'tren'} en ${mk_} d=${d|0} desde ${me.x|0},${me.y|0}`;llega(o);return''};
B.haz=()=>{const p=paso();if(st.fase=='casa'){return B.va(salidaHacia('klinkerdam'))}if(!p)return'FIN';if(p.t=='end')return'espera';
 let k,w;if(p.t=='words'||(p.t=='quiz'&&faltan(p).length)){const F=p.t=='words'?zone(p.z).filter(i=>!st.known[i]):faltan(p);w=F.find(i=>MAPA[mk_].objs.some(o=>o.w==i))||F[0];k=dondeW(w)}else if(p.t=='find'){w=p.l[st.find][0];k=dondeW(w);if(Math.random()>AC){const x=O.find(o=>o.w&&o.w!=w);if(x){const r=B.va(x);if(r)return r;return''}}}
 if(w&&!k)return'SIN SITIO '+w;
 if(w){if(k!=mk_)return B.sal(k);return B.va(O.find(o=>o.w==w))}
 if(p.t=='dish'&&st.rec[p.r]==1&&!st.plat.some(a=>a[0]==p.r)){if(mk_!='micasa')return B.sal('micasa');const f=REC[p.r].ing.filter(i=>!st.ing[i]);if(f.length&&f[0]!='boter')return'FALTA '+f;return B.va(O.find(o=>o.uso==(f.length?'nevera':'cocina')))}
 k=donde(p.n);if(!k)return'SIN VECINO '+p.n;if(k!=mk_)return B.sal(k);const n=NP.find(n=>n.npc==p.n);if(n.fijo){const c=O.find(o=>o.n==p.n);if(!c)return'SIN MOSTRADOR '+p.n;return B.va(c)}return B.va(n)};
B.sal=k=>{const o=salidaHacia(k);if(!o)return`SIN CAMINO ${mk_} a ${k}`;if(o.tren){const r=route(o.x,o.y,o),e=r[r.length-1]||[me.x,me.y];if(Math.hypot(e[0]-o.x,e[1]-o.y)>26&&dist(o,...e)>20)return'INALCANZABLE tren '+mk_;me.x=e[0];me.y=e[1];viajar();document.querySelector(`[data-o=${PUEBLOS.includes(k)?k:Object.keys(MAPA).find(a=>MAPA[a].objs.some(x=>x.door==k&&!x.salida))}]`)?.click();return''}return B.va(o)}},[AC]);
await p.click('#start');await p.waitForTimeout(150);if(await p.isVisible('#listo'))await p.click('#listo');
let last='',igual=0,ult='';const t0=Date.now();
for(let n=0;n<20000;n++){const r=await p.evaluate(F=>{if(tras)return{e:'viaje'};if(!$('talk').hidden&&document.querySelector('#talk [data-o='+F+']')){document.querySelector('#talk [data-o='+F+']').click();return{e:'foco'}}if(!$('talk').hidden||!$('arena').hidden||!$('sheet').hidden)return{e:B.resuelve(),k:`${st.ch}.${st.step}.${st.find}.${Object.keys(st.known).length}.${duelo?.v}.${duelo?.c}`};if(busy)return{e:'ocupado'};return{e:'h:'+B.haz(),k:`${st.ch}.${st.step}.${st.find}.${Object.keys(st.known).length}`,s:`cap ${st.ch} paso ${st.step} ${paso()?.t||''} | ${goal().join(' | ')} | ${mk_} | mon ${st.mon} pal ${Object.keys(st.known).length}`,ch:st.ch}},FOCO);
 if(r.s&&r.s!=ult){ult=r.s;console.log(r.s)}if(r.e=='h:FIN'||r.ch>=HASTA){console.log('FIN');break}if(/[A-Z]{4}|atascado/.test(r.e||'')){console.log('!!',r.e);await p.screenshot({path:'/tmp/fallo.png'});break}
 const c=r.k||last;if(c==last)igual++;else{igual=0;last=c}if(igual>400){console.log('!! sin avance',r.e,last);await p.screenshot({path:'/tmp/fallo.png'});break}
 await p.waitForTimeout(r.e=='viaje'||r.e=='ocupado'||(r.e||'').endsWith('espera')?120:r.e=='k'?30:12)}
console.log('errores',p.errs.length,'tiempo',(Date.now()-t0)/1000|0);fs.writeFileSync(`/tmp/partida-${FOCO}.json`,await p.evaluate(()=>JSON.stringify(st)));await b.close()})()
