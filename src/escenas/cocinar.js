// Cocinar, visto de cerca: lees el paso, eliges lo que pide y haces el gesto. Los gestos están en sistemas/gestos-cocina.js.
// guiso: lo que se está cocinando, o null. fase: 'elige', 'juega', 'nota' o 'plato'.
let guiso=null;
const ESTRELLAS=nota=>nota>=.8?3:nota>=.45?2:1;
const estrellas=n=>`<span class="estr" role="img" aria-label="${TXT.cocina.estrellas(n)}">${[1,2,3].map(i=>ic(i<=n?'ster':'sterLeeg')).join('')}</span>`;
function guisa(r){
  busy=true;path=null;stop();$('talk').hidden=$('sheet').hidden=$('act').hidden=$('tolkBtn').hidden=$('hud').hidden=true;
  const f=$('fogon');f.hidden=false;
  f.innerHTML=`<header><div class="pasos"></div><button id="fsal">${TXT.comun.salir}</button></header><div id="fcarta" aria-live="polite"></div><div id="fmesa"><canvas tabindex="0"></canvas><div id="fops"></div><div id="fnota" role="status"></div></div><footer><p id="fayuda" role="status"></p><div class="bar"><i></i></div></footer>`;
  guiso={r,n:0,notas:[],chispas:[],juego:null,fase:'',c:f.querySelector('canvas'),t:0};
  $('fsal').onclick=dejaGuiso;atras=dejaGuiso;marcaAtras();
  escuchaMesa(guiso.c);eligePaso();encuadra();new ResizeObserver(encuadra).observe($('fmesa'));requestAnimationFrame(pintaGuiso);
}
function dejaGuiso(){guiso=null;calla();$('fogon').hidden=true;$('fogon').innerHTML='';cierra()}

// ---------- Los pasos ----------
function carta(nl,es,traducido){
  $('fcarta').innerHTML=`<div><p class="nl" lang="nl">${nl}</p><p class="${traducido?'es si':'es'}">${es}</p></div><button id="hear" aria-label="${TXT.comun.escuchar}">${ic('oor')}</button>`;
  iconos($('fcarta'));$('hear').onclick=()=>say(nl.replace(/<[^>]+>/g,''),1);
}
const marcaPasos=()=>{const p=REC[guiso.r].p;$('fogon').querySelector('.pasos').innerHTML=p.map((_,i)=>`<i class="${i<guiso.n?'si':i==guiso.n?'ya':''}"></i>`).join('')};
function opcionesPaso(r,bien){
  if(GESTO[bien])return shuf([bien,...shuf(Object.keys(GESTO).filter(v=>v!=bien)).slice(0,3)]).map(v=>({k:v,icono:GESTO[v][1],es:GESTO[v][0]}));
  const otros=shuf([...new Set([...REC[r].ing,...shuf(Object.keys(ING)).slice(0,4)])].filter(i=>i!=bien)).slice(0,3);
  return shuf([bien,...otros]).map(i=>({k:i,icono:i,es:ING[i][2]}));
}
function eligePaso(){
  const G=guiso,[nl,bien]=REC[G.r].p[G.n],verbo=!!GESTO[bien];Object.assign(G,{fase:'elige',juego:null,fallos:0});
  marcaPasos();carta(nl,TXT.cocina.pasos[nl][0]);ayuda(TXT.cocina.queCoges);avanceBarra(0);$('fnota').innerHTML='';
  const c=$('fops');c.hidden=false;c.innerHTML=opcionesPaso(G.r,bien).map(o=>`<button data-k="${o.k}" aria-label="${o.es}">${ic(o.icono)}</button>`).join('');iconos(c);say(nl);
  c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
    if(G!=guiso||G.fase!='elige')return;const k=b.dataset.k;
    if(k!=bien){bad();G.fallos++;b.disabled=true;ayuda(verbo?TXT.cocina.otroVerbo(k,GESTO[k][0]):TXT.cocina.otroIngrediente(ING[k][1],ING[k][2]));return}
    good();juegaPaso();
  });
}
function juegaPaso(){
  const G=guiso,[nl,,gesto,op]=REC[G.r].p[G.n];
  Object.assign(G,{fase:'juega',t:0,tocado:0,juego:GESTOS[gesto](op||{},MESA_),tecla:0});
  $('fops').hidden=true;carta(nl,TXT.cocina.pasos[nl][1],1);ayuda(TXT.cocina.gestos[gesto]);
  G.c.setAttribute('aria-label',TXT.cocina.gestos[gesto]+' '+TXT.cocina.teclado);G.c.focus({preventScroll:true});
}
// Cada fallo al elegir quita una estrella del paso
function acabaPaso(nota){
  const G=guiso,n=Math.max(1,ESTRELLAS(nota)-G.fallos);G.fase='nota';G.notas.push(n);
  $('fnota').innerHTML=`<div class="sello n${n}"><b lang="nl">${NOTAS[n-1]}</b><span>${TXT.cocina.notas[n-1]}</span>${estrellas(n)}</div>`;iconos($('fnota'));
  n>1?good():beep(392,440);say(NOTAS[n-1]);if(n==3)MESA_.chispas(90,60,['#ffc62e','#fff','#ff8a6a'],26);
  setTimeout(()=>{if(G!=guiso)return;G.n++;G.n<REC[G.r].p.length?eligePaso():sirve()},still?900:1500);
}
function sirve(){
  const G=guiso,R=REC[G.r],media=G.notas.reduce((a,b)=>a+b)/G.notas.length,n=media>=2.6?3:media>=1.8?2:1,c=Math.max(1,R.cura-(n==1?1:0)),mejor=n>(st.est[G.r]||0)&&!!st.est[G.r];
  R.ing.forEach(i=>{st.ing[i]--;if(!(st.ing[i]>0))delete st.ing[i]});st.plat.push([G.r,c]);st.est[G.r]=Math.max(n,st.est[G.r]||0);guarda();
  Object.assign(G,{fase:'plato',juego:null,n:R.p.length,final:n});marcaPasos();atras=dejaGuiso;
  carta(`<span class="${R.a}">${R.a}</span> ${R.n}`,`${TXT.cocina.devuelve(cap(R.es),c)}.`,1);$('fsal').hidden=true;
  $('fnota').innerHTML=`<div class="sello fin n${n}">${estrellas(n)}<span>${TXT.cocina.resultado[n-1]}${mejor?' '+TXT.cocina.record:''}</span></div>`;iconos($('fnota'));
  $('fogon').querySelector('footer').innerHTML=`<button class="go" id="ok">${TXT.cocina.aLaMochila}</button>`;$('ok').onclick=dejaGuiso;$('ok').focus({preventScroll:true});
  beep(523,659,784,1047);say(R.a+' '+R.n);MESA_.chispas(90,50,['#ffc62e','#fff','#ff8a6a','#8cf0b0'],12*n);
}
const ayuda=t=>{$('fayuda').textContent=t},avanceBarra=n=>{$('fogon').querySelector('.bar i').style.width=n*100+'%'};

// ---------- La mesa: escala, dedo y dibujo ----------
// Lo que los minijuegos piden a la mesa
let ultRoce=0;
const MESA_={
  chispas(x,y,colores,n){if(still||!guiso)return;for(let i=0;i<n;i++)guiso.chispas.push({x,y,vx:(Math.random()-.5)*90,vy:-30-Math.random()*70,c:uno(colores),v:.5+Math.random()*.4})},
  golpe(){beep(180,130)},
  roce(){const t=performance.now();if(t-ultRoce<150||!st.op.fx)return;ultRoce=t;try{audio();nota(300+Math.random()*90,ac.currentTime,.05,.018,'triangle')}catch{}}
};
// Píxeles enteros de pantalla por píxel de dibujo, con la mesa de 180 × 172 siempre a la vista
function encuadra(){if(!guiso)return;const G=guiso,b=G.c.parentElement.getBoundingClientRect(),d=Math.min(3,window.devicePixelRatio||1);
  const z=Math.max(1,Math.floor(Math.min(b.width*d/MESA.w,b.height*d/MESA.h)*100)/100),e=z>=2?Math.floor(z):z;
  G.z=e/d;G.c.width=Math.ceil(b.width/G.z);G.c.height=Math.ceil(b.height/G.z);G.c.style.width=G.c.width*G.z+'px';G.c.style.height=G.c.height*G.z+'px';
  G.ox=Math.round((b.width/G.z-MESA.w)/2);G.oy=Math.round((b.height/G.z-MESA.h)/2);G.fondo=null}
const enMesa=e=>{const G=guiso,b=G.c.getBoundingClientRect();return[(e.clientX-b.left)/G.z-G.ox,(e.clientY-b.top)/G.z-G.oy]};
function escuchaMesa(c){let id=null;const juego=()=>guiso?.fase=='juega'?guiso.juego:null;
  c.onpointerdown=e=>{if(id!=null&&e.pointerId!=id)return;id=e.pointerId;try{c.setPointerCapture(id)}catch{}try{audio()}catch{}if(!juego())return;guiso.tocado=1;juego().abajo(...enMesa(e))};
  c.onpointermove=e=>{if(e.pointerId==id)for(const p of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])juego()?.mueve(...enMesa(p))};
  c.onpointerup=c.onpointercancel=e=>{if(e.pointerId!=id)return;id=null;juego()?.arriba(...enMesa(e))};
}
// Con el teclado, espacio hace el gesto solo; en los minijuegos de tiempo, cuenta cuándo se pulsa
addEventListener('keydown',e=>{const G=guiso;if(!G||G.fase!='juega'||e.key!=' '||e.target.tagName=='BUTTON')return;e.preventDefault();if(e.repeat)return;G.tecla=1;G.tocado=1;if(G.juego.tecla)G.juego.tecla();else if(G.juego.pulso)G.juego.abajo(...G.juego.mano(G.t))});
addEventListener('keyup',e=>{const G=guiso;if(!G?.tecla||e.key!=' ')return;G.tecla=0;G.sigue=0;G.juego?.arriba(...G.juego.mano(G.t))});
function gestoConTecla(G){const J=G.juego;if(!G.tecla||J.pulso||J.tecla)return;const[x,y,p]=J.mano(G.t);if(p&&!G.sigue)J.abajo(x,y);else if(p)J.mueve(x,y);else if(G.sigue)J.arriba(x,y);G.sigue=p}

// Pared de azulejos y encimera de madera, a la medida de la pantalla
function fondoCocina(G){const w=G.c.width,h=G.c.height,pared=Math.max(10,G.oy+18);return mk(w,h,o=>{
  const d=26,x0=(G.ox%d)-d;
  for(let y=pared-d*Math.ceil(pared/d),f=0;y<pared;y+=d,f++)for(let x=x0,i=0;x<w;x+=d,i++){o.r(x,y,d,d,'#b9cbdb');o.r(x,y,d-1,d-1,hsh(i,f)>.5?'#f4f8fb':'#e9f0f6');o.r(x,y,d-1,1,'#fff');if((i+f)%3==0){const a=x+12,b=y+12;o.r(a,b-2,1,11,'#4f93dd');o.p([[a-4,b-8],[a-1,b-5],[a+.5,b-9],[a+2,b-5],[a+5,b-8],[a+4,b-2],[a+1,b],[a-3,b-2]],'#2f6cb4');o.r(a-2,b-5,1,3,'#a9d2f5');o.p([[a,b+9],[a-6,b],[a-3,b+1],[a,b+6]],'#6ea8e0');o.p([[a+1,b+9],[a+7,b-1],[a+4,b+1],[a+1,b+6]],'#6ea8e0')}else if((i+f)%3==1)for(const[a,b]of[[2,2],[d-5,2],[2,d-5],[d-5,d-5]])o.r(x+a,y+b,2,2,'#a9c6e2')}
  o.r(0,pared,w,3,'#6b3d1e');o.r(0,pared+3,w,2,'#f0c68c');
  for(let y=pared+5,f=0;y<h;f++){const a=22;o.r(0,y,w,a,['#c98f58','#c2874f','#cf9661'][f%3]);o.r(0,y,w,1,'#dfae78');o.r(0,y+a-1,w,1,'#9c6436');for(let i=0;i<w/9;i++)o.r(hsh(i,f)*w,y+3+hsh(i,f+9)*(a-6),8+hsh(i,f+3)*26,1,hsh(i,f+5)>.5?'#b47a44':'#d9a56e');const c=hsh(f,77)*w;o.r(c,y,1,a,'#9c6436');y+=a}
  o.g.globalAlpha=.16;o.r(0,pared+5,w,5,'#2a1420')},0)}
// Tu personaje celebra el plato si queda sitio a un lado o debajo
function asoma(G,g){const s=busto('yo',G.final>1?'risa':'normal',0,0),lado=G.ox>=70;if(!lado&&G.oy<30)return;g.drawImage(s,lado?-70:-G.ox,G.c.height-G.oy-s.height)}
const mantel=(g,cx,cy)=>{for(let y=-52;y<60;y+=8)for(let x=-88;x<88;x+=8){const a=(x+88)/8%2,b=(y+52)/8%2;g.fillStyle=a&&b?'#d2402f':a||b?'#ef8a78':'#fff6ec';g.fillRect(cx+x,cy+y,8,8)}g.fillStyle='#2a142033';g.fillRect(cx-88,cy+60,176,2)};
function pintaGuiso(t){const G=guiso;if(!G)return;requestAnimationFrame(pintaGuiso);const dt=Math.min(.05,(t-(G.ult||t))/1000);G.ult=t;G.t+=dt;
  const g=G.c.getContext('2d'),J=G.juego;if(J&&G.fase=='juega'){gestoConTecla(G);J.tic(dt)}
  G.fondo??=fondoCocina(G);g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(G.fondo,0,0);g.translate(G.ox,G.oy);
  if(J)J.pinta(g,still?0:t);
  if(G.fase=='plato'){mantel(g,90,92);const s=platoServido(G.r);conSombra(g,s,90,84,4);humo(g,t,70,48,1);humo(g,t+600,108,48,1);asoma(G,g)}
  for(const c of G.chispas){c.v-=dt;c.vy+=220*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;g.fillStyle=c.c;g.fillRect(Math.round(c.x),Math.round(c.y),2,2)}G.chispas=G.chispas.filter(c=>c.v>0);
  if(J&&G.fase=='juega'){if(!G.tocado&&G.t>.7){const[x,y,p]=J.mano(G.t-.7);g.drawImage(CERCA.mano,Math.round(x-9),Math.round(y-2-(p?0:6)))}
    avanceBarra(J.progreso());if(J.nota!=null)acabaPaso(J.nota)}
}
