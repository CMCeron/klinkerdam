// Comprueba la tienda vista de cerca con ratón y teclado de verdad: node pruebas/tienda.js
//  1. Se compra todo el género, arrastrando y tocando.  2. Devolver, salir a medias y pagar mal no gastan nada.
//  3. Sin dinero, con la cesta llena o por encima de veinte no deja pedir.  4. Entera con el teclado.  5. Todo lo que se dice tiene voz.
const s=require('./base.js'),assert=require('assert');(async()=>{const{b,p}=await s();const ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t);
const abre=(mon=60,ch=8,tienda='noor')=>ev(([mon,ch,tienda])=>{if(venta)cierraTienda();started=true;st=NUEVA();st.fase=null;st.foco='vivir';st.tolk=1;st.ch=ch;st.mon=mon;st.op.voz=0;st.op.fx=0;st.op.mus=0;escena=null;noche=0;$('title').hidden=true;carga('klinkerdam',296,280);atiende(tienda)},[mon,ch,tienda]).then(()=>w(120));
const fase=()=>ev(()=>venta?.fase),estado=()=>ev(()=>({mon:st.mon,ing:st.ing,inv:st.inv}));
// Centro de una zona, en la página. donde: cómo encontrarla
const punto=f=>ev(f=>{const V=venta,z=zonas(V).find(eval(f)),c=V.c.getBoundingClientRect();return[c.left+(z.x+z.w/2)*V.z,c.top+(z.y+z.h/2)*V.z]},f);
const clic=async f=>p.mouse.click(...await punto(f));
const arrastra=async(f,a)=>{const[x,y]=await punto(f),[u,v]=await ev(a=>{const V=venta,q=plano_(V)[a],c=V.c.getBoundingClientRect();return[c.left+q.x*V.z,c.top+(q.y+6)*V.z]},a);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move((x+u)/2,(y+v)/2);await p.mouse.move(u,v);await p.mouse.up()};
// Tocar un artículo, pasando páginas hasta verlo
const tocaEste=async k=>{for(let i=0;i<4&&!await ev(k=>zonas(venta).some(z=>z.a?.[2]==k),k);i++)await clic('z=>z.flecha==1');await clic(`z=>z.a?.[2]=="${k}"`)};
const pideEste=async k=>{await tocaEste(k);if(await fase()=='pide')await p.click(`#fops [data-k="${k}"]`)};
const paga=async()=>{await p.click('footer .go');for(let i=0;i<20;i++){const f=await ev(()=>sumaCesta()-sumaPlatillo());if(!f)break;await arrastra(`z=>!z.m&&z.s==MONEDAS[${f>=10?10:f>=5?5:1}]`,'platillo')}await p.click('footer .go')};
const llega=()=>p.waitForFunction(()=>venta.fase=='puesto');

// Las otras cinco: todo el género, de una en una, con su palabra equivocada y su tendero cobrando
let n=0;for(const t of['sanne','mo','lotte','fatima','kiki'])for(const[i,[id,precio,k]]of(await ev(t=>TIENDA[t].l,t)).entries()){
  await abre(60,8,t);if(id.startsWith('col:'))await ev(()=>{st.own.push('bici');st.bici='#e4572e'});await tocaEste(k);assert.equal(await fase(),'pide',k);
  await p.click(`#fops button:not([data-k="${k}"])`);assert.equal(await fase(),'pide',k);assert.equal(await ev(()=>$('fops').children.length),3);await p.click(`#fops [data-k="${k}"]`);assert.equal(await fase(),'entrega',k);
  if(i%2)await clic('z=>1');else await arrastra('z=>1','cesta');await llega();
  if(await ev(id=>!seRepite(id),id)){await tocaEste(k);assert.equal(await fase(),'puesto','único: '+k)}
  await paga();assert.equal(await fase(),'fin',k);assert(await ev(([id,m])=>st.mon==m&&(id in st.inv?st.inv[id]==1:!!yaTiene(id)),[id,60-precio]),k);await p.click('footer .go');
  if(await ev(id=>!seRepite(id),id)){await ev(t=>atiende(t),t);await tocaEste(k);assert.equal(await fase(),'puesto','ya lo tienes: '+k);await p.click('#fsal')}n++}
await abre(60,8,'fatima');await clic('z=>z.a?.[0].startsWith("col:")');assert.equal(await fase(),'puesto','color sin bici');console.log('las otras tiendas bien:',n,'artículos');

await abre();const todo=await ev(()=>venta.genero.map(a=>a[2]));assert.equal(todo.length,17);
for(const[i,k]of todo.entries()){await abre();await pideEste(k);assert.equal(await fase(),'entrega',k);if(i%2)await clic('z=>1');else await arrastra('z=>1','cesta');await llega();await paga();assert.equal(await fase(),'fin',k);
  const e=await estado();assert.deepEqual([e.mon,e.ing[k]||e.inv[k]],[60-await ev(k=>TIENDA.noor.l.find(a=>a[2]==k)[1],k),1],k);await p.click('footer .go');assert(await ev(()=>!venta&&!busy&&$('fogon').hidden&&!$('hud').hidden))}
console.log('los 17 artículos bien');

await abre();await pideEste('kaas');await clic('z=>1');await llega();await pideEste('kaas');assert.equal(await fase(),'entrega','el segundo no pregunta');await clic('z=>1');await llega();await clic('z=>!z.a&&!z.flecha');assert.equal(await ev(()=>venta.cesta.length),1);
await p.click('footer .go');await clic('z=>z.s==MONEDAS[1]');await p.click('footer .go');assert.equal(await fase(),'paga');await clic('z=>z.m');assert.equal(await ev(()=>venta.platillo.length),0);await clic('z=>z.s==MONEDAS[10]');await p.click('footer .go');assert.equal(await fase(),'paga');assert.equal((await estado()).mon,60);await p.click('#fsal');assert.deepEqual((await estado()).ing,{});assert.equal((await estado()).mon,60);
await abre();await p.keyboard.press('Escape');assert(await ev(()=>!venta&&!busy));console.log('devolver, pagar mal y salir bien');

await abre(1);await clic('z=>z.a?.[2]=="kaas"');assert.equal(await fase(),'puesto');
await abre();await ev(()=>{const a=venta.genero.find(a=>a[2]=='ei');for(let i=0;i<6;i++){venta.art=a;aLaCesta()}pideArticulo(a)});assert.deepEqual(await ev(()=>[venta.fase,venta.cesta.length]),['puesto',6]);
await abre();await ev(()=>{const a=venta.genero.find(a=>a[2]=='koffie');for(let i=0;i<4;i++){venta.art=a;aLaCesta()}pideArticulo(a)});assert.equal(await ev(()=>sumaCesta()),20);console.log('límites bien');
await abre(20,1);assert(await ev(()=>venta.genero.length<8&&venta.genero.length>2));

await abre();await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowRight');await p.keyboard.press(' ');const k=await ev(()=>venta.art[2]);await p.focus(`#fops [data-k="${k}"]`);await p.keyboard.press('Enter');await w(50);await p.keyboard.press('ArrowRight');await p.keyboard.press(' ');await llega();await p.focus('footer .go');await p.keyboard.press('Enter');await w(50);await p.keyboard.press('ArrowRight');const precio=await ev(()=>sumaCesta());for(let i=0;i<precio;i++)await p.keyboard.press(' ');await p.focus('footer .go');await p.keyboard.press('Enter');assert.equal(await fase(),'fin');console.log('teclado bien');

const mudas=await ev(async()=>{await cargaVoz('comun');await cargaVoz('tiendas');const F=[...Object.keys(PEDIR).map(k=>pideNl(k)),...Object.values(MOSTRADOR),...CIF.slice(1),...CIF.slice(1).map((_,i)=>totalNl(i+1))];return['chica','chico'].flatMap(g=>{st.look.g=g;return F.filter(f=>!clip(f))})});assert.deepEqual(mudas,[]);const ajenas=await ev(()=>Object.keys(TIENDA).filter(t=>t!='noor').flatMap(t=>[...Object.entries(MOSTRADOR).filter(([k])=>k!='otro').map(x=>x[1]),...TIENDA[t].l.map(a=>totalNl(a[1]))].map(f=>t+'|'+nk(f))).filter(k=>!CLIP[k]));assert.deepEqual(ajenas,[]);console.log('voces bien');
assert.equal(p.errs.length,0);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
