// Dibuja los planos numerados del documento de niveles: node pruebas/planos.js carpeta [mapa…]. Sin mapas, los 17
const s=require('./base.js'),fs=require('fs');
const[,,D,...PIDE]=process.argv;if(!D){console.error('Uso: node pruebas/planos.js carpeta [mapa…]');process.exit(1)}
fs.mkdirSync(D,{recursive:true});
(async()=>{const{b,c,p}=await s(1000,1000);
await p.evaluate(()=>{started=true;$('title').hidden=true;escena=null;noche=0;still=1;st=NUEVA();Object.assign(st,{ch:8,step:0,fase:null,tolk:1,foco:'vivir',hecho7:{vivir:1,trabajar:1,colegas:1},own:['vlieger','mu:klok','mu:televisie','mu:lamp','mu:plant']})});
await p.addStyleTag({content:'#hud,#act,#tolkBtn,#toast,#talk,#sheet{display:none!important}'});
const mapas=PIDE.length?PIDE:await p.evaluate(()=>Object.keys(MAPA)),hoja=await c.newPage();
for(const k of mapas){
  // Una captura del mapa entero, sin recortar
  const[w,h,z]=await p.evaluate(k=>{busy=true;carga(k);return[mW,mH,mapa.in?3:2]},k);
  await p.setViewportSize({width:Math.ceil(w*z/2),height:Math.ceil(h*z/2)});
  await p.evaluate(z=>{size();Z=z;VW=cv.width/Z;VH=cv.height/Z;camX=camY=0},z);await p.waitForTimeout(250);
  const foto=(await p.screenshot()).toString('base64');
  // Las marcas salen de los datos del mapa, no de la captura
  const m=await p.evaluate(k=>{const M=MAPA[k],marcas=[],ley=[],num={},cap=(a,f)=>a>1||f?` (cap. ${a||7}${f?', '+f:''})`:'';let n=0,l=0,v=0;
    const pon=(t,x,y,c)=>marcas.push({t,x,y,c}),dice=(t,c,d)=>ley.push({t,c,d});
    for(const o of M.objs){if(!o.w)continue;const casa_=o.si?.startsWith('mu:');if(!num[o.w]){num[o.w]=++n;dice(n,'pal',o.w+(casa_?' (se compra)':''))}pon(num[o.w],o.x,o.area?o.y-o.fh/2:o.y-5,'pal')}
    for(const o of M.objs)if(o.door){const t='ABCDEFG'[l++];pon(t,o.x,o.y-4,'pue');dice(t,'pue',o.salida?'Salida':`Puerta: ${TXT.lugares[o.door]||MAPA[o.door].n}${cap(o.ch,o.foco)}`)}
    for(const[q,a]of Object.entries(M.npc||{})){const t='abcdefghij'[v++];pon(t,a[0]+(a[1]>M.y-4&&Math.abs(a[0]-M.x)<14?10:0),a[1]-12,'vec');dice(t,'vec',N[q].n+(a[2]>7?" (tras el final)":a[2]?cap(a[2]):""))}
    for(const[e,a]of Object.entries(M.riv||{})){pon('!',a[0],a[1]-10,'riv');dice('!','riv','Rival: '+FOE[e][0])}
    if(k=='klinkerdam'){WAF.forEach(([x,y],i)=>pon(i+1,x,y-3,'waf'));dice('n','waf','Stroopwafel escondido')}
    return{n:M.n,marcas,ley}},k);
  const W=w*z,H=h*z,bola=q=>`<i class="${q.c}">${q.t}</i>`;
  await hoja.setViewportSize({width:(W+380)/2,height:H/2});
  await hoja.setContent(`<meta name="viewport" content="width=device-width,minimum-scale=1"><style>body{margin:0;overflow:hidden;background:#fff;font:600 7.5px DejaVu Sans,sans-serif;color:#2B1D33}#m{position:absolute;left:0;top:0;width:${W/2}px;height:${H/2}px;background:url(data:image/png;base64,${foto}) 0 0/100% 100%}#m i{position:absolute;transform:translate(-50%,-50%)}i{display:inline-block;box-sizing:border-box;width:12px;height:12px;line-height:10px;border:1px solid #2B1D33;border-radius:50%;text-align:center;font:700 6.5px/10px DejaVu Sans,sans-serif;color:#fff}.pal{background:#1C4FA8}.pue{background:#FFC62E;color:#2B1D33}.vec{background:#1D7A3F}.riv{background:#D2322E}.waf{background:#6B412D}#l{position:absolute;left:${W/2+10}px;top:6px}#l b{font-size:10px}#l div{margin-top:${m.ley.length*13+24>H/2?0:1}px;height:12px;white-space:nowrap}#l i{margin-right:4px}</style><div id="m">${m.marcas.map(q=>bola(q).replace('<i','<i style="left:'+q.x*z/2+'px;top:'+q.y*z/2+'px"')).join('')}</div><div id="l"><b>${m.n}</b>${m.ley.map(q=>`<div>${bola(q)}${q.d}</div>`).join('')}</div>`);
  await hoja.screenshot({path:`${D}/${k}.png`});console.log(k,m.ley.length)}
await b.close()})();
