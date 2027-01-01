// comprobación de sistemas
const s=require('./base.js');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t);
await p.click('#start');await p.click('#listo');await p.click('#salta');
const ini=(ch,foco='vivir')=>ev(([ch,foco])=>{escena=null;noche=0;st.fase=null;st.foco=foco;st.tolk=1;st.ch=ch;st.step=2;if(ch==8)st.hecho7[foco]=1;st.mon=200;for(const i of ids.slice(0,170))st.known[i]={s:2,t:Date.now()-3e8};st.gr={2:1,3:1};cierra();carga('klinkerdam')},[ch,foco]);await ini(8);
await ev(()=>{window.B={};const o=plantea;plantea=(el,q,cb,x)=>{B.q=q;B.el=el;return o(el,q,cb,x)};B.paso=()=>{const el=!$('talk').hidden?$('talk'):!$('arena').hidden?$('arena'):null;if(!el)return 0;
 if(el.id=='arena'&&$('q1')){(Math.random()<.5?$('q1'):$('q2')).click();return 1}
 const go=[...el.querySelectorAll('.row .go')].find(b=>!b.disabled&&!b.hasAttribute('data-ok')&&b.id!='ok'||b.id=='ok'&&!/Más retos/.test(b.textContent)&&!b.disabled);const f=el.querySelectorAll('[data-f]');
 if(el.querySelector('.memo')){const L=[...el.querySelectorAll('[data-j]:not(.v)')];if(L.length&&el.querySelectorAll('.v:not(.good)').length<2)L[Math.random()*L.length|0].click();return 1}
 if(f.length&&!el.querySelector('.hueco.good,.hueco.bad')){for(const c of B.q.orden)[...el.querySelectorAll('[data-f]:not(:disabled)')].find(b=>b.textContent==c)?.click();el.querySelector('[data-ok]').click();return 1}
 for(const a of['i','k','n']){const L=[...el.querySelectorAll(`[data-${a}]:not(:disabled)`)];if(L.length&&!el.querySelector('.good')){let x=a=='i'?L.find(b=>b.dataset.i=='0'):a=='k'&&B.q&&B.el?.isConnected?(B.mal&&Math.random()<.2?L.find(b=>b.dataset.k!=B.q.bien):L.find(b=>b.dataset.k==B.q.bien)):null;(x||L[Math.random()*L.length|0]).click();return 1}}
 if(go){go.click();return 1}return 1};});
const corre=async(max=900)=>{for(let i=0;i<max;i++){const r=await ev(()=>B.paso());if(!r)return i;await w(40);if(await ev(()=>/Más retos/.test($('talk').textContent))){await ev(()=>$('no').click());return i}}return'NO TERMINA: '+await ev(()=>($('talk').innerText||$('arena').innerText).slice(0,150))};
const est=()=>ev(()=>JSON.stringify({mon:st.mon,inv:st.inv,own:st.own,rec:st.rec,mk:st.mk,plat:st.plat,rc:st.rc}));
for(const r of['memoria','dehet','rFrases','dia','reloj']){await ev(r=>({memoria,dehet,rFrases,dia,reloj})[r](),r);await ev(m=>{B.mal=m},r=='dehet');let a;if(r=='reloj'){for(let i=0;i<700;i++){await ev(()=>B.paso());await w(90);if(await ev(()=>/Más retos/.test($('talk').textContent))){a='ok';break}}}else a=await corre(r=='memoria'?6000:900);await ev(()=>{B.mal=0});console.log('reto',r,a,await ev(()=>JSON.stringify(st.rc)));await ev(()=>cierra())}
// cambiar enfoque
for(const f of['trabajar','colegas','vivir']){await ev(f=>{elegirFoco(cierra,1);document.querySelector('[data-o='+f+']').click()},f);console.log('foco',f,await ev(()=>[st.ch,st.step,st.foco,goal()[0]]))}
// recarga
await ev(()=>{carga('cafe',100,200);guarda()});const a=await est();await p.reload();await w(1200);console.log('portada',await p.innerText('#start'));await p.click('#start');await w(500);console.log('recarga igual',a==await est(),await ev(()=>[mk_,me.x|0,me.y|0]));
// partida vieja: se escribe al cargar la página, porque al salir el juego guarda la partida en curso
await p.context().addInitScript(()=>localStorage.setItem('klinkerdam1',JSON.stringify({known:{kat:{s:2,t:1},huis:{s:1,t:1}},step:5,find:0,waf:[1,2],x:240,y:556,mute:false})));await p.reload();await w(1200);await p.click('#start');await p.click('#listo');await w(300);await p.click('[data-o=colegas]');await w(500);console.log('vieja',await ev(()=>[st.v,st.ch,st.step,st.foco,mk_,st.inv.wafel,Object.keys(st.known).length,goal()[0]]));
console.log('errores',p.errs.length);await b.close()})()
