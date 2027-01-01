// Comprueba la cocina con ratón y teclado de verdad: node pruebas/cocina.js
//  1. Las nueve recetas se terminan, dan plato y gastan lo justo.  2. Cortar con el ratón y con el teclado.
//  3. Salir a medias no gasta nada.  4. Cocinar mal también da plato, con una estrella y un corazón menos.  5. Una partida anterior a las estrellas.
const s=require('./base.js'),assert=require('assert');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t);
await p.evaluate(require('./cocinero.js'));
const empieza=(r,n=1)=>ev(([r,n])=>{if(guiso)dejaGuiso();started=true;st=NUEVA();st.fase=null;st.tolk=1;st.ch=8;st.op.voz=0;$('title').hidden=true;carga('micasa');REC[r].ing.forEach(i=>st.ing[i]=n);st.rec[r]=1;guisa(r)},[r,n]);
const elige=()=>ev(()=>cocina_());
for(const r of await ev(()=>Object.keys(REC))){await empieza(r,2);for(let i=0;i<300&&await ev(()=>cocina_());i++)await w(60);const e=await ev(r=>({plat:st.plat,est:st.est[r],quedan:REC[r].ing.map(i=>st.ing[i]),cura:REC[r].cura,fuera:guiso===null&&!busy&&$('fogon').hidden&&!$('hud').hidden}),r);assert.deepEqual(e.plat,[[r,e.cura]],r);assert(e.est==3&&e.fuera&&e.quedan.every(n=>n==1),r+JSON.stringify(e))}
console.log('recetas bien',await ev(()=>JSON.stringify(NOTA_.reduce((a,x)=>({...a,[x[1]]:Math.min(a[x[1]]??1,x[2])}),{}))));
const aPagina=()=>ev(()=>{const G=guiso,[x,y,q]=G.juego.mano(G.t),c=G.c.getBoundingClientRect();return{x:c.left+(x+G.ox)*G.z,y:c.top+(y+G.oy)*G.z,q,fin:G.juego.nota!=null||G.fase!='juega',n:G.notas[0]}});
// ratón: seguir la mano de ejemplo
await empieza('tosti');await elige();let baja=0;for(let i=0;i<500;i++){const m=await aPagina().catch(()=>({fin:1}));if(m.fin)break;await p.mouse.move(m.x,m.y);if(m.q&&!baja)await p.mouse.down();if(!m.q&&baja)await p.mouse.up();baja=m.q}await p.mouse.up();await w(100);assert(await ev(()=>guiso.notas[0]>=2),'ratón');console.log('ratón bien');
// teclado
await empieza('tosti');await elige();await p.keyboard.down(' ');await p.waitForFunction(()=>guiso.notas.length==1,null,{timeout:15000});await p.keyboard.up(' ');console.log('teclado bien',await ev(()=>guiso.notas[0]));
// salir a medias
await p.click('#fsal');assert.deepEqual(await ev(()=>[st.ing,st.plat,guiso,busy,$('fogon').hidden]),[{brood:1,kaas:1,boter:1},[],null,false,true]);await empieza('tosti');await p.keyboard.press('Escape');assert(await ev(()=>!guiso&&!busy));console.log('salir bien');
// mal cocinado
await empieza('tosti');await ev(()=>{const N=REC.tosti.p.length;for(let i=0;i<N;i++){guiso.fallos=0;acabaPaso(0);guiso.n++}sirve()});assert.deepEqual(await ev(()=>[st.plat,st.est]),[[['tosti',1]],{tosti:1}]);console.log('mal cocinado bien');
// partida de antes: sin est
assert.deepEqual(await ev(()=>{const o=NUEVA();delete o.est;o.rec={tosti:2};dejaGuiso();st=convierte(o);recetario();return[st.est,document.querySelectorAll('#sheet [data-r]').length]}),[{},1]);console.log('partida antigua bien');
assert.equal(p.errs.length,0);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
