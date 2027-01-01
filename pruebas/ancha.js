// Pantalla ancha. Uso: node pruebas/ancha.js [ancho alto [carpeta]]
// Comprueba que cada interior quepa entero en un ordenador, con la puerta a la vista y todo alcanzable, y que en el móvil siga el plano vertical.
// Con carpeta, guarda una captura de cada mapa.
const{chromium}=require('playwright');const[w=1919,h=870,carpeta]=process.argv.slice(2),MOVIL=[390,780];
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:+w,height:+h}})).newPage(),mal=[];p.on('pageerror',e=>mal.push('ERROR '+e.message));
await p.goto(`http://localhost:${process.env.PUERTO||8125}/index.html`);await p.waitForTimeout(1200);await p.click('#start');await p.click('#listo');await p.click('#salta');
await p.evaluate(()=>{escena=null;guion=[];noche=0;cierra();Object.assign(st,{fase:null,tolk:1,ch:7,foco:'vivir',hecho7:{vivir:1,trabajar:1,colegas:1},own:['vlieger',...TIENDA.mo.l.map(a=>a[0]).filter(i=>i.startsWith('mu:'))]});$('hud').hidden=false;hud()});await p.waitForTimeout(300);
const mapas=await p.evaluate(()=>Object.keys(MAPA)),revisa=(k,ancha)=>p.evaluate(([k,ancha])=>{carga(k);busy=false;camara();const m=[];if(!mapa.in)return m;
  if(ancha&&(camY>0||camX>0||mH-camY>VH+.5||mW-camX>VW+.5))m.push(`no cabe: ${mW}×${mH} en ${VW|0}×${VH|0}`);
  if(!ancha&&mapa!=MAPA[k])m.push('en el móvil no sale el plano vertical');
  const F=flecha();if(F&&![...O,...NP,...RV].includes(F))m.push('la flecha no señala nada de este plano');
  if(solid(me.x,me.y))m.push('se entra dentro de un mueble');
  for(const o of O)if(!o.salida&&!o.agua&&(o.x<4||o.x>mW-4||o.y>mH))m.push(`fuera de la sala: ${o.w||o.uso} ${o.x},${o.y}`);
  for(const o of[...O.filter(o=>o.w||o.uso||o.door),...NP]){const e=O.includes(o),R=route(o.x,o.y,o),z=R.at(-1)||[me.x,me.y],d=e?dist(o,...z):Math.hypot(o.x-z[0],o.y-z[1])-6;if(d>=(e?alcance(o):24))m.push(`no se llega a ${o.w||o.uso||o.npc||o.door}`)}return m},[k,ancha]);
for(const k of mapas){for(const m of await revisa(k,1))mal.push(`${k}: ${m}`);if(carpeta){await p.waitForTimeout(250);await p.screenshot({path:`${carpeta}/${k}.png`})}}
await p.setViewportSize({width:MOVIL[0],height:MOVIL[1]});for(const k of mapas)for(const m of await revisa(k,0))mal.push(`${k} (móvil): ${m}`);
console.log(`${mapas.length} mapas a ${w}×${h}; mal: ${mal.length}`);mal.forEach(m=>console.log('  ',m));await b.close();process.exitCode=mal.length?1:0})();
