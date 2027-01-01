// comprobación de sistemas
const s=require('./base.js');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t);
await p.evaluate(require('./cocinero.js'));await p.click('#start');await p.click('#listo');await p.click('#salta');
const ini=(ch,foco='vivir')=>ev(([ch,foco])=>{escena=null;noche=0;st.fase=null;st.foco=foco;st.tolk=1;st.ch=ch;st.step=2;if(ch==8)st.hecho7[foco]=1;st.mon=200;for(const i of ids.slice(0,170))st.known[i]={s:2,t:Date.now()-3e8};st.gr={2:1,3:1};cierra();carga('klinkerdam')},[ch,foco]);await ini(8);
await ev(()=>{window.B={};const o=plantea;plantea=(el,q,cb,x)=>{B.q=q;B.el=el;return o(el,q,cb,x)};B.paso=()=>{const el=!$('talk').hidden?$('talk'):!$('arena').hidden?$('arena'):null;if(!el)return 0;
 if(el.id=='arena'&&$('q1')){(Math.random()<.5?$('q1'):$('q2')).click();return 1}
 const go=[...el.querySelectorAll('.row .go')].find(b=>!b.disabled&&!b.hasAttribute('data-ok')&&b.id!='ok'||b.id=='ok'&&!/Más retos/.test(b.textContent)&&!b.disabled);const f=el.querySelectorAll('[data-f]');
 if(el.querySelector('.memo')){const L=[...el.querySelectorAll('[data-j]:not(.v)')];if(L.length&&el.querySelectorAll('.v:not(.good)').length<2)L[Math.random()*L.length|0].click();return 1}
 if(f.length&&!el.querySelector('.hueco.good,.hueco.bad')){for(const c of B.q.orden)[...el.querySelectorAll('[data-f]:not(:disabled)')].find(b=>b.textContent==c)?.click();el.querySelector('[data-ok]').click();return 1}
 for(const a of['i','k','n']){const L=[...el.querySelectorAll(`[data-${a}]:not(:disabled)`)];if(L.length&&!el.querySelector('.good')){let x=a=='i'?L.find(b=>b.dataset.i=='0'):a=='k'&&B.q&&B.el?.isConnected?L.find(b=>b.dataset.k==B.q.bien):null;(x||L[Math.random()*L.length|0]).click();return 1}}
 if(go){go.click();return 1}return 1};});
const corre=async(max=900)=>{for(let i=0;i<max;i++){const r=await ev(()=>B.paso());if(!r)return i;await w(14);if(await ev(()=>/Más retos/.test($('talk').textContent))){await ev(()=>$('no').click());return i}}return'NO TERMINA: '+await ev(()=>($('talk').innerText||$('arena').innerText).slice(0,150))};
const est=()=>ev(()=>JSON.stringify({mon:st.mon,inv:st.inv,own:st.own,rec:st.rec,mk:st.mk,plat:st.plat,rc:st.rc}));
// comprar todo
// El recorrido entero de cada tienda está en tienda.js; aquí, que todo lo comprado se reciba
for(const t of['sanne','mo','lotte','fatima','kiki'])for(const id of await ev(t=>TIENDA[t].l.map(a=>a[0]),t)){const ok=await ev(([t,id])=>{st.mon=99;const a=TIENDA[t].l.find(a=>a[0]==id);atiende(t);if(pega(a,[]))return 0;venta.art=a;aLaCesta();empiezaPago();while(sumaPlatillo()<a[1])ponMoneda(1);cobra();const fin=venta.fase=='fin';cierraTienda();return fin},[t,id]);if(!ok)console.log('no se compra',id)}
console.log('tiendas',await est());
await ev(()=>{st.mon=1;atiende('mo');pideArticulo(venta.genero[0])});console.log('sin dinero:',await ev(()=>$('fogon').innerText.replace(/\n+/g,' ')));await ev(()=>{cierraTienda();st.mon=50});
// recetas: encargo, cocinar y entregar
for(const r of await ev(()=>Object.keys(REC))){const q=await ev(r=>REC[r].q,r);if(q){await ev(r=>encargo(r),r);const a=await corre();if(typeof a=='string')console.log(r,'encargo',a)}const c=await ev(r=>{REC[r].ing.forEach(i=>st.ing[i]=1);st.plat=[];guisa(r);return st.rec[r]},r);for(let i=0;i<300&&await ev(()=>cocina_());i++)await w(100);if(await ev(()=>!!guiso))console.log(r,'NO TERMINA');const pl=await ev(()=>JSON.stringify(st.plat));if(q){await ev(r=>encargo(r),r);await corre()}console.log('receta',r,c,pl,await ev(r=>st.rec[r],r))}
for(const m of['carteles','puesto','cuenta']){await ev(m=>({carteles,puesto,cuenta})[m](),m);console.log('mercado',m,await corre(),await ev(()=>st.mon))}
await ev(()=>{carga('klinkerdam');st.ganso=1;st.rv={};carga('klinkerdam');});console.log('ganso',await ev(()=>{const r=RV[0];const f=flecha();retar(r);return[r?.riv,f?.riv,goal()[0]]}),await corre(),await ev(()=>[st.ganso,st.mk.ganso,$('arena').hidden]));
for(const[m,e]of[['els','spin'],['winkelbeek','wesp'],['spoordrecht','duif'],['spoordrecht','mug'],['duinzand','kwal']]){const x=await ev(([m,e])=>{busy=false;carga(m);const r=RV.find(r=>r.riv==e);if(!r)return'NO ESTÁ';const R=route(r.x,r.y,r),z=R[R.length-1]||[me.x,me.y];const d=Math.hypot(z[0]-r.x,z[1]-r.y);retar(r);return'd'+(d|0)},[m,e]);console.log(e,x,await corre(),await ev(()=>[$('arena').hidden,RV.length]))}
for(const r of['memoria','dehet','rFrases','dia','reloj']){await ev(r=>({memoria,dehet,rFrases,dia,reloj})[r](),r);if(r=='dehet')await ev(()=>setTimeout(()=>{B.q=null},500));let a;if(r=='reloj'){for(let i=0;i<700;i++){await ev(()=>B.paso());await w(90);if(await ev(()=>/Más retos/.test($('talk').textContent))){a='ok';break}}}else a=await corre(r=='memoria'?6000:900);console.log('reto',r,a,await ev(()=>JSON.stringify(st.rc)));await ev(()=>cierra())}
// cambiar enfoque
for(const f of['trabajar','colegas','vivir']){await ev(f=>{elegirFoco(cierra,1);document.querySelector('[data-o='+f+']').click()},f);console.log('foco',f,await ev(()=>[st.ch,st.step,st.foco,goal()[0]]))}
// recarga
await ev(()=>{carga('cafe',100,200);guarda()});const a=await est();await p.reload();await w(1200);console.log('portada',await p.innerText('#start'));await p.click('#start');await w(500);console.log('recarga igual',a==await est(),await ev(()=>[mk_,me.x|0,me.y|0]));
// partida vieja: se escribe al cargar la página, porque al salir el juego guarda la partida en curso
await p.context().addInitScript(()=>localStorage.setItem('klinkerdam1',JSON.stringify({known:{kat:{s:2,t:1},huis:{s:1,t:1}},step:5,find:0,waf:[1,2],x:240,y:556,mute:false})));await p.reload();await w(1200);await p.click('#start');await p.click('#listo');await w(300);await p.click('[data-o=colegas]');await w(500);console.log('vieja',await ev(()=>[st.v,st.ch,st.step,st.foco,mk_,st.inv.wafel,Object.keys(st.known).length,goal()[0]]));
console.log('errores',p.errs.length);await b.close()})()
