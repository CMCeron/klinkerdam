// Motor: partida, voz, mapas, movimiento, misiones y dibujo
const cv=$('world'),g=cv.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let still=quieto;

/* ---------- Partida guardada ---------- */
const KEY='klinkerdam1',NUEVA=()=>({v:2,known:{},ch:1,step:0,find:0,waf:[],mon:0,inv:{wafel:0,koffie:0,paraplu:0,hint:0},ing:{},plat:[],rec:{},own:[],letras:[],hecho7:{},s7:{},gr:{},rc:{},mk:{},foco:'',look:{...YO0},nom:'',fase:'crea',tolk:0,map:'micasa',x:100,y:200,bici:0,op:{voz:1,fx:1,mus:1,zur:0}});
let st=NUEVA();
function convierte(o){if(!o||typeof o!='object')return NUEVA();if(o.v==2)return{...NUEVA(),...o,inv:{...NUEVA().inv,...o.inv},op:{...NUEVA().op,...o.op}};
  const n=NUEVA();n.known=o.known||{};n.waf=o.waf||[];n.inv.wafel=n.waf.length;n.step=Math.min(o.step>9?11:o.step||0,11);n.find=o.find||0;if(n.step>0){n.tolk=1;n.vieja=1}if(o.mute)n.op={...n.op,voz:0,fx:0,mus:0};return n}
try{st=convierte(JSON.parse(localStorage.getItem(KEY)))}catch{}
const avance=o=>o.ch*100+o.step;let cloud=null,timer;
function guarda(){if(started){st.x=me.x;st.y=me.y}try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}
  if(cloud){clearTimeout(timer);timer=setTimeout(()=>cloud.set(JSON.parse(JSON.stringify(st))).catch(()=>{}),2500)}}
async function linkCloud(){try{const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!u)return;const d=db.doc('data/users/'+await u.id()+'/klinkerdam'),s=await d.get();if(s.metadata?.fromCache)return;
  if(s.exists){const raw=JSON.parse(JSON.stringify(s.data())),o=convierte(raw),k=st.known;if(!started&&avance(o)+(o.fase?0:1)>avance(st)+(st.fase?0:1))st=o;for(const src of[k,o.known])for(const i in src)if(W[i]&&(!st.known[i]||src[i].s>st.known[i].s))st.known[i]={...src[i]};portada()}
  cloud=d;if(started)guarda()}catch{}}

/* ---------- Voz, efectos y música ---------- */
// Voz: grabaciones propias en voz/*.json ({frase: mp3 en base64}). Se cargan por capítulos. Si falta una frase, voz neerlandesa del sistema.
const syn=window.speechSynthesis;let nlv=null;
const voices=()=>{try{nlv=syn?.getVoices().filter(v=>/^nl/i.test(v.lang)).sort((a,b)=>/NL$/i.test(b.lang)-/NL$/i.test(a.lang))[0]||null}catch{}};voices();try{syn?.addEventListener('voiceschanged',voices)}catch{}
const CLIP={},PAQ={},cargaVoz=n=>PAQ[n]||(PAQ[n]=fetch(`voz/${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{Object.assign(CLIP,d)}).catch(()=>{delete PAQ[n]}));
const cargaVoces=async()=>{if(!st.op.voz)return;await cargaVoz('comun');for(const c of[st.ch,st.ch+1,...Array.from({length:7},(_,i)=>st.ch-1-i)])if(c>0&&c<8)await cargaVoz('c'+c)};
const hayVoz=()=>!!st.op.voz&&(!!CLIP.hallo||!!nlv);let warned=0,turnoV=0,suena=null;
// Las claves no llevan mayúsculas ni signos. f| y m|: lo que dice el protagonista
const nk=t=>t.toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g,'').replace(/ +/g,' ').trim(),clip=t=>CLIP[(st.look.g=='chica'?'f|':'m|')+nk(t)]||CLIP[nk(t)];
// Una frase que no está grabada entera se dice por partes
const partes=t=>{if(clip(t))return[t];const L=t.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)?.map(x=>x.trim()).filter(Boolean)||[];if(L.length>1)return L.flatMap(partes);const m=t.match(/^(Dat is|Ik ben) (.+)$/);return m&&clip(m[1])&&(clip(m[2])||m[1]=='Ik ben')?[m[1],...(clip(m[2])?[m[2]]:[])]:[t]};
const calla=()=>{turnoV++;try{suena?.stop()}catch{}suena=null;try{syn?.cancel()}catch{}};
async function say(t,force){if(!st.op.voz&&!force)return;calla();const yo_=turnoV;try{audio()}catch{}
  if(!clip(t)&&(force||!CLIP.hallo)){const c=cargaVoz('comun');await c;if(!clip(t))await Promise.all([1,2,3,4,5,6,7].filter(n=>n<=st.ch).map(n=>cargaVoz('c'+n)))}
  let falta=0;for(const x of partes(t)){if(yo_!=turnoV)return;const b=clip(x);if(b)await toca(b,yo_);else{voices();if(nlv)try{const u=new SpeechSynthesisUtterance(x);u.voice=nlv;u.lang=nlv.lang;u.rate=.85;syn.speak(u);continue}catch{}falta=1}}
  if(falta&&force&&!warned++)toast('No se ha podido cargar esta voz. Comprueba la conexión y prueba otra vez.')}
async function toca(b,yo_){try{if(ac.state!='running')await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,250))]);if(ac.state!='running')throw 0;const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);const buf=await ac.decodeAudioData(u.buffer);if(yo_!=turnoV)return;await new Promise(fin=>{const n=ac.createBufferSource(),v=ac.createGain();v.gain.value=1.6;n.buffer=buf;n.connect(v).connect(ac.destination);n.onended=fin;suena=n;n.start();hablando=performance.now()+buf.duration*1000;setTimeout(fin,buf.duration*1000+400)})}
  catch{await new Promise(fin=>{const a=new Audio('data:audio/mpeg;base64,'+b);suena={stop:()=>{a.pause();fin()}};a.onended=a.onerror=fin;a.play().catch(fin)})}}
let hablando=0;
let ac;const audio=()=>{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state=='suspended')ac.resume();return ac};
const nota=(f,t,d,v,ty)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
const beep=(...n)=>{if(!st.op.fx)return;try{audio();n.forEach((f,i)=>nota(f,ac.currentTime+i*.08,.16,.08,'triangle'))}catch{}};
const good=()=>beep(523,659,784),bad=()=>beep(220,175);
// Melodías cortas y suaves, una por ambiente. Números: grados de la escala; - es silencio.
const MUS=[['C',108,'0 - 2 4 5 - 4 2 1 - 2 1 0 - - - 0 - 2 4 7 - 5 4 2 - 1 2 0 - - -'],['F',116,'0 2 4 - 2 4 5 - 4 2 0 - 1 2 1 - 0 2 4 - 5 7 5 - 4 2 1 - 0 - - -'],['D',122,'0 0 4 - 5 4 2 - 0 0 4 - 2 1 0 - 5 5 7 - 5 4 2 - 4 2 1 1 0 - - -'],['G',100,'4 - 5 7 5 - 4 - 2 - 4 5 4 - - - 1 - 2 4 2 - 1 - 0 - 2 1 0 - - -'],['C',84,'4 - - 2 - - 0 - 1 - - 2 - - - - 4 - - 5 - - 4 - 2 - - 0 - - - -'],['F',96,'0 - 4 - 2 - 4 - 1 - 5 - 4 - - - 0 - 4 - 5 - 7 - 4 - 1 - 0 - - -'],['A',128,'0 - 0 4 - 4 5 - 4 - 2 0 - 2 1 - 0 - 0 4 - 4 7 - 5 - 4 2 - 1 0 -'],['A',138,'0 0 - 0 3 - 0 - 5 4 3 - 1 - - - 0 0 - 0 3 - 5 - 7 5 4 3 1 - 0 -']];
const TON={C:261.6,D:293.7,F:174.6*2,G:196*2,A:220},ESC=[0,2,4,5,7,9,11,12],MEN=[0,2,3,5,7,8,10,12];let mus=-1,mp=0,mt=0;
setInterval(()=>{if(mus<0||!st.op.mus||!ac||ac.state!='running'||document.hidden)return;const[k,bpm,tx]=MUS[mus],n=tx.split(' '),d=30/bpm,E=mus==7?MEN:ESC;if(mt<ac.currentTime)mt=ac.currentTime+.05;while(mt<ac.currentTime+.35){const x=n[mp%n.length],b=TON[k]/2;if(x!='-')nota(TON[k]*2**(E[+x]/12),mt,d*1.7,.022,'triangle');if(mp%8==0)nota(b,mt,d*5,.03,'sine');if(mp%8==4)nota(b*1.5,mt,d*4,.022,'sine');mp++;mt+=d}},120);
const musica=n=>{if(mus!=n){mus=n;mp=0}};

/* ---------- Mapa actual ---------- */
let mapa=null,mk_='',O=[],NP=[],RV=[],fondo=null,mW=480,mH=704,camX=0,camY=0;const FON={};
const me={x:100,y:200,dir:0,t:0};let path=null,want=null,nW=null,nA=null,started=false,busy=true,fallos=0,scan=null;
const abierto=()=>st.ch>1||st.step>=5,entre=(a,b)=>st.ch>=(a||0)&&st.ch<=(b||99);
const abierta=d=>{if(d.salida)return 1;if(d.door=='winkelbeek'&&st.ch<3)return 0;if(d.ch&&st.ch<d.ch)return 0;if(d.foco&&d.foco!=st.foco&&!st.hecho7[d.foco])return 0;return 1};
const paso=()=>pasos()[st.step],pasos=()=>st.ch<7?CH[st.ch].steps:st.ch==7?CH7[st.foco||'vivir'].steps:[];
const buscando=()=>{const p=paso();return p?.t=='find'&&!st.fase?p.l[st.find]:st.ganso?null:null};
function carga(k,x,y){guion=[];mapa=MAPA[k];mk_=k;if(started)st.map=k;path=want=nW=nA=scan=null;
  if(!mapa.in){fondo=FON[k]||(FON[k]=ground(k));mW=TER[k].w;mH=TER[k].h;TE=TER[k];MW=mW;MH=mH}else{fondo=FON[k]||(FON[k]=mapa.bg());mW=mapa.w;mH=mapa.h}
  O=mapa.objs.filter(o=>!o.si||st.own.includes(o.si));
  NP=Object.entries(mapa.npc||{}).filter(([,a])=>entre(a[2],a[3])).map(([n,a])=>({npc:n,x:a[0],y:a[1],hx:a[0],hy:a[1],fijo:a[4],dir:0,t:0,esp:2+Math.random()*4,fw:10,fh:5}));
  RV=Object.entries(mapa.riv||{}).filter(([e,a])=>rivalActivo(e,a)).map(([e,a])=>({riv:e,x:a[0],y:a[1],hx:a[0],hy:a[1],dir:1,t:0,esp:1,fw:12,fh:5}));
  me.x=x??mapa.x;me.y=y??mapa.y;if(solid(me.x,me.y)){me.x=mapa.x;me.y=mapa.y}camara();musica(mapa.musica)}
const rivalActivo=(e,a)=>{if((st.rv?.[e]||0)>Date.now()-9e4&&!(e=='gans'&&st.ganso))return 0;if(e=='gans')return st.ch>1||st.step>=9;if(e=='spin')return st.ch>=2;return entre(a[2],a[3])};
const rect=o=>[o.x-o.fw/2,(o.sobre||o.y)-o.fh,o.x+o.fw/2,o.sobre||o.y];
function solid(x,y){for(const dx of[-4,4])for(const dy of[-3,0]){const X=x+dx,Y=y+dy;
    if(mapa.in){if(X<7||X>mW-7||Y<65||Y>mH-1)return 1;continue}
    if(X<6||X>mW-6||Y<44||Y>mH-6||inPond(X,Y,3))return 1;if(TE.mar&&Y<orilla(X)+3)return 1;if(TE.via&&Y<TE.via+9)return 1;
    if(TE.canal&&Y>300&&Y<372&&!(abierto()&&X>218&&X<262))return 1}
  for(const o of O){if(o.area||o.agua||o.suelta||o.alto||o.pared||(o.sobre&&!o.fh))continue;const r=rect(o);if(x+4>r[0]&&x-4<r[2]&&y>r[1]&&y-3<r[3])return 1}return 0}
const dist=(o,x,y)=>{const r=rect(o);return Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]))};
const alcance=o=>o.agua?34:o.pared?40:o.sobre||o.uso=='retos'?30:o.area?26:20;
function route(tx,ty,o,de=me){const C=6,w=Math.ceil(mW/C),h=Math.ceil(mH/C),from=new Int32Array(w*h).fill(-1);let s=(de.y/C|0)*w+(de.x/C|0);const q=[s];from[s]=s;let best=s,bd=1e9;
  for(let i=0;i<q.length;i++){const c=q[i],cx=(c%w)*C+3,cy=(c/w|0)*C+3,d=o?o.suelta?Math.hypot(cx-o.x,cy-o.y):Math.max(0,dist(o,cx,cy)-9):Math.hypot(cx-tx,cy-ty);if(d<bd-.01){bd=d;best=c;if(d<(o&&!o.suelta?.5:4))break}
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=c%w+a,Y=(c/w|0)+b,n=Y*w+X;if(X<0||Y<0||X>=w||Y>=h||from[n]>=0||solid(X*C+3,Y*C+3))continue;from[n]=c;q.push(n)}}
  const p=[];for(let c=best;c!=s;c=from[c])p.unshift([(c%w)*C+3,(c/w|0)*C+3]);return p}
// Escenas: personajes que caminan solos hasta un punto. a puede ser me o un vecino.
let guion=[];
const camina=(a,x,y,v=62,espera=0)=>new Promise(fin=>{const p=route(x,y,null,a);if(still||!p.length){if(p.length){[a.x,a.y]=p.at(-1)}return fin()}guion=guion.filter(m=>m.a!=a);guion.push({a,p,v,espera,fin})});
const encara=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y;a.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:3:dy>0?0:1;a.t=0};
function escenas(dt){for(const m of[...guion]){if(m.espera>0){m.espera-=dt;continue}let q=m.v*dt;const a=m.a;while(q>0&&m.p.length){const[x,y]=m.p[0],dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy);if(d<=q){a.x=x;a.y=y;q-=d;m.p.shift()}else{a.x+=dx/d*q;a.y+=dy/d*q;q=0}if(d>.3)a.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:3:dy>0?0:1}a.t=(a.t||0)+m.v*dt;if(!m.p.length){a.t=0;guion.splice(guion.indexOf(m),1);m.fin()}}}
// Sitio libre junto a ti para quien viene a hablarte
const junto=(d=20)=>{for(const[a,b]of[[d,0],[-d,0],[0,-d],[0,d],[d,-10],[-d,-10],[d,10],[-d,10]]){const x=me.x+a,y=me.y+b;if(!solid(x,y)&&NP.every(n=>Math.hypot(n.x-x,n.y-y)>12))return[x,y]}return[me.x+d,me.y]};
// El vecino se acerca antes de hablar. Si estaba lejos, aparece por el borde de la pantalla.
async function viene(k,fn){const n=NP.find(a=>a.npc==k);busy=true;path=null;stop();$('act').hidden=$('tolkBtn').hidden=true;if(n&&!n.fijo&&!tras){const lejos=Math.hypot(n.x-me.x,n.y-me.y);if(lejos>26){const[x,y]=junto(),p=route(x,y,null,n);if(p.length&&Math.hypot(p.at(-1)[0]-x,p.at(-1)[1]-y)<12){const max=Math.ceil((Math.hypot(VW,VH)/2+10)/6);if(p.length>max){[n.x,n.y]=p[p.length-max]}else if(!p.length)[n.x,n.y]=[x,y];await camina(n,x,y,84)}else[n.x,n.y]=[x,y]}n.esp=9;encara(n,me);encara(me,n)}busy=false;fn()}
let velo=0,tras=null;function irA(k,x,y,fn){if(tras)return;busy=true;path=null;tras={k,x,y,fn,p:0}}

/* ---------- Dónde está cada cosa y por dónde se llega ---------- */
const donde=n=>{const ok=k=>{const a=MAPA[k].npc?.[n];return a&&entre(a[2],a[3])};return ok(mk_)?mk_:Object.keys(MAPA).find(ok)};
const dondeW=w=>MAPA[mk_].objs.some(o=>o.w==w)?mk_:Object.keys(MAPA).find(k=>MAPA[k].objs.some(o=>o.w==w));
const PUEBLOS=['klinkerdam','winkelbeek','spoordrecht','duinzand'],CAP={klinkerdam:1,winkelbeek:3,spoordrecht:4,duinzand:6},visible=k=>st.ch>=CAP[k];
function salidaHacia(k){if(k==mk_)return null;const v=new Map([[mk_,null]]),q=[mk_];while(q.length){const a=q.shift();for(const o of MAPA[a].objs){const ds=o.door&&abierta(o)?[o.door]:o.tren&&st.ch>=4?PUEBLOS.filter(p=>p!=a&&visible(p)):[];for(const b of ds)if(!v.has(b)){v.set(b,a==mk_?o:v.get(a));if(b==k)return v.get(b);q.push(b)}}}return null}
function meta(){const p=paso();if(st.fase=='casa')return['klinkerdam',null];if(st.fase)return null;if(st.ganso)return['klinkerdam',RV.find(r=>r.riv=='gans')];
  if(!p){return null}
  if(p.t=='words'){if(st.ch==1&&!kn(0))return['klinkerdam',{w:'fiets'}];const f=zone(p.z).filter(i=>!st.known[i]);const aqui=f.some(i=>MAPA[mk_].objs.some(o=>o.w==i));return aqui||!f.length?null:[dondeW(f[0]),null]}
  if(p.t=='find'){const w=p.l[st.find][0],k=dondeW(w);return fallos>1?[k,{w}]:k!=mk_&&!MAPA[mk_].in==!MAPA[k].in&&PUEBLOS.includes(k)?[k,null]:null}
  if(p.t=='quiz'&&faltan(p).length){const f=faltan(p);return fallos>=0&&f.length<=3?[dondeW(f[0]),{w:f[0]}]:null}
  if(p.t=='dish'){const r=st.rec[p.r];if(r==1&&!st.plat.some(a=>a[0]==p.r))return['micasa',{uso:'cocina'}];return[donde(p.n),{npc:p.n}]}
  return p.n?[donde(p.n),{npc:p.n}]:null}
function flecha(){const m=meta();if(!m)return null;const[k,q]=m;if(k&&k!=mk_)return salidaHacia(k);if(!q)return null;if(q.npc)return NP.find(n=>n.npc==q.npc);if(q.riv)return q;return O.filter(o=>q.w?o.w==q.w:o.uso==q.uso).sort((a,b)=>dist(a,me.x,me.y)-dist(b,me.x,me.y))[0]}

/* ---------- Misiones ---------- */
const kn=z=>zone(z).filter(i=>st.known[i]).length,faltan=p=>p.z.flatMap(z=>zone(z)).filter(i=>!st.known[i]);
const lugar=n=>{const k=donde(n);return k&&k!=mk_?` (${MAPA[k].n})`:''};
function goal(){if(st.fase=='casa')return['Ga naar buiten','Sal a la calle por la puerta de abajo'];if(st.ganso)return['Waar is de gans?','Busca al ganso entre los puestos del mercado'];
  const p=paso();if(!p||p.t=='end')return['Goed gedaan!',st.hecho7[st.foco]?'Has terminado la historia. Quedan retos, recetas y otros enfoques':'¡Muy bien!'];const nn=p.n&&N[p.n].n,hab_=[`Praat met ${nn}`,`Habla con ${nn}${p.n?lugar(p.n):''}`];
  if(p.t=='words')return st.ch==1&&!kn(0)&&p.z==0?['Vertaal de fiets','Acércate a la bicicleta y pulsa Traducir']:[`${Math.min(kn(p.z),p.k)} / ${p.k} woorden`,st.ch==1?p.z==0?'Traduce cosas del pueblo':'Traduce cosas de este lado del canal':'Traduce cosas nuevas'+(PISTA[p.z]?': '+PISTA[p.z]:'')];
  if(p.t=='find'){const f=p.l[st.find];return[f[1],fallos>1?`Busca: ${W[f[0]][2]}`:f[2].replace('___','…')]}
  if(p.t=='quiz'&&faltan(p).length){const n=p.z.flatMap(z=>zone(z)).length;return[`${n-faltan(p).length} / ${n} woorden`,`Traduce las que te faltan y ve a hablar con ${nn}`]}
  if(p.t=='dish'){const r=REC[p.r];if(!st.rec[p.r])return hab_;if(st.plat.some(a=>a[0]==p.r))return[`Breng de ${r.n} naar ${nn}`,`Lleva la comida a ${nn}`+lugar(p.n)];return[`Maak de ${r.n}`,'Cocínala en tu casa'+(r.ing.every(i=>st.ing[i])?'':'. Te falta: '+r.ing.filter(i=>!st.ing[i]).map(i=>ING[i][2]).join(', '))]}
  return hab_}
const PISTA={2:'en casa de Els',3:'en la calle y en las tiendas de Winkelbeek',4:'por las calles de Spoordrecht',5:'en el ayuntamiento y la consulta',6:'en la playa','7vivir':'en tu piso','7trabajar':'en la oficina','7colegas':'en la fiesta'};
function hud(){if(!started)return;const[a,b]=goal();$('goalNl').textContent=a;$('goalEs').textContent=b;$('mon').textContent=st.mon;$('hud').hidden=noche>0||busy&&!$('talk').hidden&&innerHeight<620;$('tolkBtn').hidden=!st.tolk||busy;$('menuBtn').classList.toggle('aviso',st.ch>=3&&porOlvidar().length>7);document.body.classList.toggle('zurdo',!!st.op.zur)}
const pagar=n=>{st.mon=Math.max(0,st.mon+n);hud()};
function sig(){st.step++;st.find=0;fallos=0;guarda();hud();setTimeout(entrada,60)}
function entrada(){const p=paso();if(!p||busy&&p.t!='end')return;if(p.t=='words'&&kn(p.z)>=p.k)return sig();if(p.t=='find')say(p.l[st.find][1]);if(p.t=='end')finCapitulo()}
function trasPalabra(){const p=paso();if(p?.t=='words'&&kn(p.z)>=p.k){toast(`¡${p.k} palabras! Sigue con ${N[p.n].n}.`);sig()}else if(p?.t=='quiz'&&!faltan(p).length)toast(`Ya las conoces todas. Habla con ${N[p.n].n}.`);hud();guarda()}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3400)}

/* ---------- Paneles ---------- */
let atras=null;
function panel(h,{cls='',cerrar,bus,ex}={}){conv=!!bus;busy=true;path=null;stop();const t=$('talk');$('act').hidden=$('tolkBtn').hidden=true;t.className='panel '+cls;t.hidden=false;t.innerHTML=h;t.scrollTop=0;iconos(t);atras=cerrar||null;if(cerrar)marcaAtras();t.querySelector('.go')?.focus({preventScroll:true});hud();hablando=0;retrato(bus,ex);return t}
let vuelta=0;
function cierra(){vuelta++;conv=0;bk=null;$('busto').hidden=true;$('talk').hidden=true;$('sheet').hidden=true;busy=false;atras=null;hud();$('hud').hidden=noche>0}
let marca=0;const marcaAtras=()=>{if(marca)return;try{history.pushState({k:1},'');marca=1}catch{}};addEventListener('popstate',()=>{marca=0;const f=atras;if(f){atras=null;f()}});
const cabeza=k=>{const z=k=='yo'?S.p_yo[0][0]:S['p_'+k]?.[0]?.[0];const c=document.createElement('canvas');c.width=18;c.height=19;if(z)c.getContext('2d').drawImage(z,1,1);return c};
const cara=k=>`<canvas class="pic" data-cara="${k}"></canvas>`,caras=r=>r.querySelectorAll('[data-cara]').forEach(c=>{const s=c.dataset.cara=='tolk'?I.tolk:c.dataset.cara=='mis'?S.dief[0]:cabeza(c.dataset.cara);c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0)});
const gen=s=>s.replace(/\{a\}/g,st.look.g=='chica'?'a':'o').replace(/\{el\}/g,st.look.g=='chica'?'la':'el').replace('{n}',st.nom||(st.look.g=='chica'?'la nueva vecina':'el nuevo vecino')),genNl=s=>s.replace('{n}',st.nom||(st.look.g=='chica'?'de nieuwe buurvrouw':'de nieuwe buurman'));
// Traducción de De Tolk, siempre debajo de lo que dice el vecino. Los vecinos no hablan español.
const trad=es=>es&&st.tolk?`<div class="trad"><span>${ic('tolk')}De Tolk</span><p class="es">${esc(gen(es)).replace(/___/g,'<i class="hueco_" aria-label="palabra que falta"></i>')}</p></div>`:'';
let bk=null;
function retrato(k,ex){bk=k&&k!='tolk'&&k!='mis'?{k,ex,t:performance.now()}:null;const b=$('busto');b.hidden=!bk;if(bk){coloca();pintaBusto(1)}}
function coloca(){const b=$('busto'),t=$('talk');if(!bk)return;const alto=innerHeight-t.offsetHeight-14-(innerHeight<700?64:120),h=Math.min(innerWidth<340?130:172,alto);b.hidden=h<78||t.hidden;t.classList.toggle('conbusto',!b.hidden);if(b.hidden)return;const z=h/78;b.style.width=72*z+'px';b.style.height=78*z+'px';const R=t.getBoundingClientRect();const px=(me.x-camX)*Z/dpr;b.style.left=(px<R.left+72*z+22&&px>0?R.right-72*z-10:R.left+10)+'px';b.style.top=R.top-78*z+3+'px'}
let ultB='';function pintaBusto(ya){if(!bk||$('busto').hidden)return;const t=performance.now(),boca=t<hablando?Math.floor(t/130)%2:0,ojos=!still&&(t-bk.t)%3400>3260?1:0,id=bk.k+bk.ex+boca+ojos;if(!ya&&id==ultB)return;ultB=id;const c=$('busto').getContext('2d');c.clearRect(0,0,72,78);c.drawImage(busto(bk.k,bk.ex,boca,ojos),0,0)}
addEventListener('resize',()=>setTimeout(coloca,50));
const habla_=(k,nl,es,quien)=>`<div class="top say">${cara(k)}<div><p class="who">${quien||N[k].n}</p><p class="nl" lang="nl">${tocable(nl)}</p><p class="pron gl"></p></div></div>${trad(es)}`;
const glosa=t=>t.querySelectorAll('[data-w]').forEach(s=>s.onclick=()=>{const q=t.querySelector('.gl');if(q)q.innerHTML=`<b lang="nl">${esc(s.textContent)}</b>: ${esc(s.dataset.w)}`;say(s.textContent)});
// Diccionario de palabras sueltas para los diálogos (desde el capítulo 2)
const EXTRA={ik:'yo',je:'tú, tu',jij:'tú',u:'usted',is:'es, está',ben:'soy, estoy',bent:'eres, estás',het:'el, la, lo',de:'el, la, los, las',een:'un, una',en:'y',niet:'no',geen:'ningún',dit:'esto, este',dat:'eso, ese',mijn:'mi',jouw:'tu',uw:'su (de usted)',wat:'qué',waar:'dónde',wie:'quién',hoe:'cómo',met:'con',in:'en',op:'sobre, en',naar:'a, hacia',van:'de',voor:'para',goed:'bien',hier:'aquí',wil:'quiere, quiero',kun:'puedes',kan:'puede',heb:'tengo, tienes',heeft:'tiene',zijn:'su, ser, son',nog:'todavía',we:'nosotros',wij:'nosotros',mij:'me, mí',even:'un momento',eerst:'primero',alles:'todo',om:'a (hora), para',te:'para, demasiado',er:'hay, allí',moet:'tiene que',eens:'una vez',daar:'allí',nieuw:'nuevo',nieuwe:'nuevo',maar:'pero, venga',ze:'ellos',hij:'él',ga:'voy, vas',iets:'algo',over:'sobre',kijk:'mira',maak:'haz',pak:'coge'};
const busca=t=>{const w=t.toLowerCase().replace(/[^a-zà-ÿ]/g,'');return EXTRA[w]||W[w]?.[2]||W[w.replace(/(en|s|e|t)$/,'')]?.[2]||null};
const tocable=t=>st.ch<2||!st.tolk?esc(t):t.split(' ').map(w=>busca(w)?`<span class="w" data-w="${esc(busca(w))}">${esc(w)}</span>`:esc(w)).join(' ');
function dialog(k,L,done,n=0){if(n>=L.length){cierra();return done?.()}
  const l=L[n],sigue=()=>dialog(k,L,done,n+1);if(l.tolk){if(st.tolk)return sigue();st.tolk=1;guarda();return tolkNuevo(sigue)}
  if(l.q){const O_=l.o.map(o=>[genNl(o[0]),gen(o[1]),o[2]]),t=panel(`<p class="ask">${l.q}</p><div class="opts one">${shuf(O_.map((o,i)=>`<button data-i="${i}" lang="nl">${esc(o[0])}</button>`)).join('')}</div><div class="fb" role="status"></div>`,{bus:k});
    t.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=O_[b.dataset.i];say(o[0]);const fb=t.querySelector('.fb'),bien=b.dataset.i=='0';fb.innerHTML=trad(bien?o[1]:`«${o[1]}» ${o[2]}`);iconos(fb);if(bk)bk.ex=bien?'feliz':'duda';if(bien){good();b.classList.add('good');t.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);seguir(t,sigue);coloca()}else{coloca();bad();b.classList.add('bad');b.disabled=true}});return}
  const t=panel(`${l[0]?habla_(k,l[0],l[1],k=='mis'?'???':k=='tolk'?'De Tolk':'')+(!st.tolk&&l[2]?`<p class="gesto">${l[2]}</p>`:''):`<p class="es gr">${esc(gen(l[1]))}</p>`}<div class="row">${l[0]?'<button id="hear">Escuchar</button>':''}<button class="go" id="ok">Seguir</button></div>`,{bus:l[0]?k:null,ex:gestoDe(l[0],l[1])});
  caras(t);glosa(t);if(l[0]){say(l[0]);$('hear').onclick=()=>say(l[0],1)}$('ok').onclick=sigue}

/* ---------- De Tolk ---------- */
const aciegas=o=>buscando()&&st.known[o.w];   // en las búsquedas De Tolk solo traduce lo que nunca has visto
function traduce(o){if(!o||aciegas(o))return;path=null;if(still)return ficha(o.w);busy=true;scan={o,t:performance.now()};beep(880,1175);setTimeout(()=>{scan=null;busy=false;ficha(o.w)},420)}
function ficha(i,vuelta){const nueva=!st.known[i];if(nueva){st.known[i]={s:0,t:Date.now()};beep(659,880)}else if(!vuelta)st.known[i].t=Date.now();const w=W[i],z=zone(w[6]),fin=()=>{cierra();if(vuelta)vuelta();else if(nueva)trasPalabra()};
  panel(`<div class="tolk"><div class="tt"><span>De Tolk</span><span>${nueva?'¡Palabra nueva!':'Ya la conoces'} ${kn(w[6])} de ${z.length}</span></div><div class="pt"><div class="top">${I[i]?`<canvas class="pic" data-ic="${i}"></canvas>`:''}<div><p class="nl" lang="nl">${art(i)}</p><p class="es">${esc(w[2])}</p><p class="pron">Suena «${esc(w[3])}»</p></div></div><div class="ex"><b lang="nl">${esc(w[4])}</b>${esc(w[5])}</div></div></div><div class="row"><button id="hear">Escuchar</button><button id="hear2">Oír la frase</button><button class="go" id="ok">${nueva?'Guardar':'Listo'}</button></div>`,{cls:'dev',cerrar:fin});
  say(full(i));$('hear').onclick=()=>say(full(i),1);$('hear2').onclick=()=>say(w[4],1);$('ok').onclick=fin;guarda()}
function responde(o){const p=paso(),f=buscando();if(!f)return;path=null;
  if(o.w==f[0]){good();say(full(o.w));fallos=0;crece(o.w,1);const end=st.find>=p.l.length-1;if(!end)st.find++;
    panel(`<div class="top"><canvas class="pic" data-ic="${o.w}"></canvas><div><p class="who">¡Eso es!</p><p class="nl" lang="nl">${art(o.w)}</p><p class="es">${W[o.w][2]}</p></div></div><div class="row"><button class="go" id="ok">${end?'Seguir':'Siguiente'}</button></div>`);
    guarda();$('ok').onclick=()=>{cierra();if(!end){say(buscando()[1]);return hud()}if(p.da)p.da.forEach(i=>st.ing[i]=(st.ing[i]||0)+1);pagar(3);if(p.end)viene(p.end[0],()=>dialog(p.end[0],p.end.slice(1),()=>sig()));else sig()}}
  else{bad();fallos++;say('Dat is '+full(o.w));toast(`Dat is ${full(o.w)}. Eso es ${W[o.w][2]}.`);hud()}}

/* ---------- Hablar ---------- */
function habla(k){const n=NP.find(a=>a.npc==k);if(n&&!n.fijo){encara(n,me);n.esp=6}if(n)encara(me,n);
  const p=paso();if(!st.tolk&&k!='truus')return dialog(k,[T('Eh… eh…','','Abre la boca, pero no le salen las palabras. Truus te hace señas desde su casa.')]);
  if(p&&p.n==k&&p.t!='words'&&p.t!='find'&&!st.ganso)return mision(p,k);
  if(buscando())return dialog(k,[T('Heb je het al gevonden?','¿Ya lo has encontrado?')],()=>{hud();toast('Busca lo que te han pedido. Mira arriba si no te acuerdas.')});
  const r=Object.keys(REC).find(r=>REC[r].q==k&&st.rec[r]!=2&&recetaLista(r));if(r&&!(p?.t=='dish'&&p.r==r))return encargo(r,()=>hud());
  menuVecino(k)}
const recetaLista=r=>REC[r].cap==8?!!Object.keys(st.hecho7).length:st.ch>REC[r].cap||st.ch==REC[r].cap&&(r!='tosti'?st.step>=2:paso()?.t=='dish'||st.step>9);
function mision(p,k){
  if(p.t=='talk')return dialog(k,p.d,()=>sig());
  if(p.t=='quiz'){if(faltan(p).length)return dialog(k,p.early);const L=p.z.length>1?[...shuf(zone(0)).slice(0,p.k-7),...shuf(zone(1)).slice(0,7)]:shuf(zone(p.z[0])).slice(0,p.k);return dialog(k,p.d,()=>prueba(mezcla(shuf(L)),()=>{pagar(5);beep(196,262,330,392,523);dialog(k,p.after,()=>sig())}))}
  if(p.t=='lesson')return dialog(k,p.d,()=>leccion(zone(p.z),()=>{pagar(3);sig()},N[k].n));
  if(p.t=='gram')return dialog(k,p.d,()=>gramatica(p.k,()=>{pagar(3);sig()}));
  if(p.t=='focus')return dialog(k,SEM[st.foco||'vivir'][st.ch],()=>leccion(zone(st.ch+(st.foco||'vivir')),()=>{pagar(3);sig()},FOC[st.foco||'vivir'][0]));
  if(p.t=='dish')return encargo(p.r,()=>{if(p.end)dialog('kees',[p.end],()=>sig());else sig()});
  if(p.t=='boss')return dialog(k,p.d,()=>combate(p.e,{jefe:1,z:p.z,gana:()=>{st.letras[st.ch-1]=1;if(p.e=='dief'){const[x,y]=junto(24),w={npc:'willem',x,y,hx:x,hy:y,dir:0,t:0,esp:99,fw:10,fh:5};NP=NP.filter(n=>n.npc!='willem').concat(w);encara(w,me);encara(me,w);return dialog('willem',FINAL,()=>sig())}sig()}}))}
function tolkNuevo(fn){good();panel(`<div class="top"><canvas class="pic" data-ic="tolk"></canvas><div><p class="who">Objeto nuevo</p><p class="nl">De Tolk</p><p class="es">«El intérprete». Traduce lo que dice la gente y las cosas que ves. Acércate a algo y pulsa «Traducir».</p></div></div><div class="row"><button class="go" id="ok">Encenderlo</button></div>`);$('ok').onclick=()=>{cierra();fn()}}
const opcion=(id,nl,es)=>`<button data-o="${id}"><b>${nl}</b>${es?`<span>${es}</span>`:''}</button>`;
function menuVecino(k){const L=[],s=SMALL[k]||['Hallo!','¡Hola!'];if(TIENDA[k]&&(k!='noor'||st.ch>1||st.step>=6))L.push(['tienda','Comprar',k=='noor'?'Stroopwafels, café e ingredientes':'']);if(k=='noor'&&(st.ch>1||st.step>=9))L.push(['mercado','Ayudar en el mercado','Misiones con premio']);if(k=='anna'&&conocidas().length>3)L.push(['repaso','Repasar 8 palabras','Las que llevas más tiempo sin ver']);if(k=='sem')L.push(['foco','Cambiar de enfoque','']);
  if(!L.length)return dialog(k,[s]);
  const t=panel(`${habla_(k,s[0],s[1])}<div class="lista">${L.map(o=>opcion(...o)).join('')}</div><div class="row"><button id="no">Adiós</button></div>`,{cerrar:cierra,bus:k,ex:gestoDe(s[0],s[1])});caras(t);glosa(t);say(s[0]);$('no').onclick=()=>{say('Dag!');cierra()};
  t.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>({tienda:()=>tienda_(k),mercado,repaso:()=>repaso(),foco:()=>elegirFoco(cierra,1)})[b.dataset.o]())}

/* ---------- Usar puertas, trenes y muebles ---------- */
function usa_(o){path=want=null;if(o.npc)return habla(o.npc);if(o.n)return habla(o.n);if(o.riv)return retar(o);if(o.tren)return estacion();if(o.door)return cruza(o);if(o.uso)return({cocina:cocina,nevera:nevera,recetas:recetario,espejo:()=>crear(()=>{cierra()},1),retos:retos})[o.uso]()}
function cruza(o){if(!abierta(o)){toast(o.door=='winkelbeek'?'El camino a Winkelbeek se abre en el capítulo 3.':o.foco?'Esta puerta es de otro enfoque o de más adelante.':'Todavía no puedes entrar aquí.');return}
  if(o.borde||o.salida||o.door)beep(330,262);irA(o.door,o.px,o.py,()=>{if(st.fase=='casa'&&mk_=='klinkerdam'){st.fase=null;guarda();hud();if(!st.tolk&&st.ch==1)return viene('truus',()=>habla('truus'))}if(!mapa.in&&st.visto?.[mk_]!=1){st.visto={...st.visto,[mk_]:1};toast(mapa.n)}entrada()})}
function estacion(){if(st.ch<4)return toast('Los trenes no circulan todavía: los carteles están en blanco.');viajar()}
function viajar(){const L=PUEBLOS.filter(visible);if(st.ch<4){toast('Podrás viajar en tren a partir del capítulo 4.');return}
  const t=panel(`<p class="nl" lang="nl">Een kaartje, alsjeblieft.</p>${trad('Un billete, por favor.')}<p class="ask">¿Adónde quieres ir?</p><div class="lista">${L.map(k=>opcion(k,'Naar '+MAPA[k].n,k==mk_?'Estás aquí':k=='klinkerdam'?'El canal, el mercado y tu casa':k=='winkelbeek'?'Las tiendas':k=='spoordrecht'?'La ciudad':'La playa')).join('')}</div>${st.ch<6?'<p class="quiet">El tren a Duinzand no sale todavía.</p>':''}<div class="row"><button id="no">Cancelar</button></div>`,{cerrar:cierra});$('no').onclick=cierra;
  t.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;if(k==mk_)return cierra();say(`Een kaartje naar ${MAPA[k].n}, alsjeblieft.`);cierra();toast(`Een kaartje naar ${MAPA[k].n}, alsjeblieft.`);const a={klinkerdam:[62,512],winkelbeek:[462,228],spoordrecht:[100,214],duinzand:[40,450]}[k];irA(k,...a,()=>entrada())})}

/* ---------- Controles ---------- */
const keys={};let ptr=null,joy=[0,0];const stop=()=>{ptr=null;joy=[0,0];$('stick').hidden=true;for(const k in keys)keys[k]=0};
addEventListener('keydown',e=>{if(e.key=='Escape'&&atras){const f=atras;atras=null;return f()}if(busy)return;if(/^Arrow|^[wasd]$/i.test(e.key)){keys[e.key.toLowerCase()]=1;path=null;e.preventDefault()}if((e.key==' '||e.key=='Enter')&&!e.repeat&&e.target.tagName!='BUTTON'){e.preventDefault();if(nA)usa_(nA);else if(nW)$('tolkBtn').click()}if(e.key=='t'&&nW)$('tolkBtn').click()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);addEventListener('blur',stop);
cv.addEventListener('pointerdown',e=>{if(st.op.mus||st.op.fx)try{audio()}catch{}if(busy||ptr)return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,drag:0};try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(!ptr||e.pointerId!=ptr.id)return;let dx=e.clientX-ptr.x,dy=e.clientY-ptr.y,d=Math.hypot(dx,dy);if(!ptr.drag&&d<14)return;ptr.drag=1;path=want=null;const k=Math.min(1,d/42)/(d||1);joy=[dx*k,dy*k];const s=$('stick');s.hidden=false;s.style.left=ptr.x+'px';s.style.top=ptr.y+'px';s.firstElementChild.style.transform=`translate(${joy[0]*36}px,${joy[1]*36}px)`});
const up=e=>{if(!ptr||e.pointerId!=ptr.id)return;const tap=!ptr.drag&&e.type=='pointerup';stop();if(tap&&!busy)tapAt(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// Fotograma según la distancia recorrida: apoyo, paso, apoyo contrario, paso. L = píxeles por fotograma
const pisa=(d,L)=>d?[1,3,2,4][Math.floor(d/L)%4]:0;
const sprite=(o,t)=>{if(o.npc){const n=o;return S['p_'+o.npc][n.dir][pisa(n.t,7)]}if(o.riv)return RM[o.riv][still?0:Math.floor(t/260)%2];const s=o.img||S[o.sp];if(!still&&!o.img&&MECE[o.sp]&&!mapa.in)return mece(o.sp,s,o.x,t);return Array.isArray(s)?s[still?0:Math.floor(t/(o.w=='eend'||o.w=='boot'?700:o.w=='vuur'?180:480)+o.x)%s.length]:s};
const caja_=o=>{if(o.w=='brug')return[214,abierto()?304:324,266,378];if(o.w=='zee')return[0,0,560,116];if(o.caja)return o.caja;if(o.area)return rect(o);if(o.door&&!o.salida)return o.borde?[o.x-12,o.y-30,o.x+12,o.y+12]:[o.x-13,o.y-40,o.x+13,o.y+4];if(o.salida)return[o.x-14,o.y-12,o.x+14,o.y+4];const s=sprite(o,0);if(!s)return[o.x-(o.fw||30)/2,o.y-30,o.x+(o.fw||30)/2,o.y+6];return[o.x-s.width/2-3,o.y-s.height,o.x+s.width/2+3,o.y+4]};
const activa=o=>o.npc||o.riv||o.uso||o.n||o.tren||(o.door&&(abierta(o)||o.borde||o.ch));
function tapAt(X,Y){const x=camX+X*dpr/Z,y=camY+Y*dpr/Z;let hit=null,hp=-1;const f=buscando();for(const o of[...O,...NP,...RV]){const a=activa(o);if(!o.w&&!a)continue;if(f&&!o.w&&!o.door)continue;const b=caja_(o);if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]){const pr=(o.area?0:o.door&&!o.salida?3000:o.sobre?2500:1000)+(o.sobre||o.y);if(pr>hp){hit=o;hp=pr}}}
  if(hit?.w=='brug'&&abierto()&&st.known.brug&&!f)hit=null;if(hit?.w=='zebrapad'&&st.known.zebrapad&&!f)hit=null;
  if(hit&&!hit.suelta&&dist(hit,me.x,me.y)<alcance(hit))return llega(hit);want=hit;path=route(x,y,hit)}
function llega(o){path=want=null;if(activa(o)&&!(buscando()&&o.w))return usa_(o);if(!o.w)return;if(aciegas(o))return responde(o);if(!st.tolk)return toast('No sabes cómo se llama esto. Todavía no tienes traductor.');traduce(o)}
$('act').onclick=()=>nA&&!busy&&usa_(nA);$('tolkBtn').onclick=()=>{if(busy)return;if(!nW&&buscando())return toast('Acércate a lo que buscas.');nW?aciegas(nW)?responde(nW):traduce(nW):toast('Acércate más a algo para traducirlo.')};
$('menuBtn').onclick=()=>!busy&&menu();$('goal').onclick=()=>{const m=goal()[0].match(/^(\d+) \/ (\d+) woorden$/),n=m?m[2]-m[1]:0;say(m?n==1?'Nog één woord.':`Nog ${CIF[n]||''} woorden.`:goal()[0],1)};$('monBtn').onclick=()=>!busy&&mochila(cierra);

/* ---------- Dibujo ---------- */
let dpr=1,Z=3,VW=0,VH=0;
function size(){dpr=Math.min(3,window.devicePixelRatio||1);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);Z=Math.max(1,Math.round(Math.min(cv.width/164,cv.height/240)));VW=cv.width/Z;VH=cv.height/Z;g.imageSmoothingEnabled=false}
size();addEventListener('resize',size);
function camara(){const ax=(m,V,c)=>m<=V?(m-V)/2:Math.max(0,Math.min(m-V,c));camX=ax(mW,VW,me.x-VW/2);camY=ax(mH,VH,me.y-VH/2-14);if(mapa.in&&mH<=VH)camY=Math.max(-Math.max(74*dpr/Z,0),(mH-VH)/2);const T=$('talk'),meta_=!T.hidden&&started&&conv?T.offsetHeight*dpr/Z/2:0;subeC+=(meta_-subeC)*(still?1:.12);if(subeC>.3){const y=me.y-camY,limite=VH-subeC*2-14;if(y>limite)camY+=Math.min(y-limite,subeC*2+20)*Math.min(1,subeC/(meta_||subeC))}}
let subeC=0,conv=0;
const dr=(s,x,y)=>g.drawImage(s,Math.round((x-camX)*Z),Math.round((y-camY)*Z),s.width*Z,s.height*Z);
const SMC=new Map(),sm=(s,x,y)=>{const c=sombra(s);g.globalAlpha=.3;dr(c,x,y-c.height+2);g.globalAlpha=1};
const libre=(x,y)=>!solid(x,y);
function pasea(n,dt,v=16,r=14){if(n.npc&&Math.hypot(n.x-n.hx,n.y-n.hy)>r+6){if(n.esp>0){n.esp-=dt;n.t=0;return}if(!guion.some(m=>m.a==n))camina(n,n.hx,n.hy,46).then(()=>{n.esp=2});return}if(n.esp>0){n.esp-=dt;n.t=0;if(n.esp<=0){const a=Math.random()*4|0,L=6+Math.random()*r;n.d=[[0,1],[0,-1],[1,0],[-1,0]][a];n.dir=a;n.q=L}return}const x=n.x+n.d[0]*v*dt,y=n.y+n.d[1]*v*dt;n.q-=v*dt;if(n.q<=0||!libre(x,y)||Math.hypot(x-n.hx,y-n.hy)>r+4||Math.hypot(x-me.x,y-me.y)<14){n.esp=1.5+Math.random()*4;n.t=0;return}n.x=x;n.y=y;n.t+=v*dt}
let last=0,bici_=null,bicol='';
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!mapa)return;still=st.op.mov==null?quieto:!st.op.mov;
  if(tras){const T0=tras;T0.p+=dt*4;velo=Math.min(1,T0.p);if(T0.p>=1){tras=null;carga(T0.k,T0.x,T0.y);busy=false;guarda();hud();T0.fn?.()}}else if(velo>0)velo=Math.max(0,velo-dt*4);
  const enBici=st.bici&&!mapa.in&&st.own.includes('bici')&&st.montada!==0;
  let vx=0,vy=0;if(!busy){vx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0)+joy[0];vy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0)+joy[1];
    if(path){while(path.length&&Math.hypot(path[0][0]-me.x,path[0][1]-me.y)<2.6)path.shift();if(path.length){const[px,py]=path[0],d=Math.hypot(px-me.x,py-me.y);vx=(px-me.x)/d;vy=(py-me.y)/d}else{path=null;const w=want;want=null;if(w&&(w.suelta?Math.hypot(w.x-me.x,w.y-me.y)<26:dist(w,me.x,me.y)<alcance(w)+6))llega(w)}}}
  const m=Math.hypot(vx,vy);if(m>.12&&!busy){const v=(enBici?128:70)*Math.min(1,m)*dt/m;const x=me.x+vx*v,y=me.y+vy*v;let mov=0;if(path){me.x=x;me.y=y;mov=1}else{if(vx&&!solid(x,me.y)){me.x=x;mov=1}if(vy&&!solid(me.x,y)){me.y=y;mov=1}}if(!mov&&path){path=null}{const f=me.t?Math.min(1,dt*14):1;me.sx=(me.sx||0)*(1-f)+vx*f;me.sy=(me.sy||0)*(1-f)+vy*f;const ax=Math.abs(me.sx),ay=Math.abs(me.sy),k=me.dir>1?.8:1.25;me.dir=ax>ay*k?me.sx>0?2:3:me.sy>0?0:1}me.q=0;me.t+=mov?v:0;if(!mov)me.t=0;
    if(!path){const d=O.find(o=>o.door&&(o.salida||o.borde)&&abierta(o)&&Math.abs(me.x-o.x)<o.fw/2+2&&Math.abs(me.y-(o.y-o.fh/2))<o.fh/2+2);if(d&&(d.salida?me.y>mH-9:d.x<20?me.x<14:me.x>mW-14))cruza(d)}}else if(me.t&&!guion.some(m=>m.a==me)&&(me.q=(me.q||0)+dt)>.07){me.t=0;me.q=0}
  escenas(dt);if(!busy||!$('title').hidden){for(const n of NP)if(!n.fijo)pasea(n,dt);for(const r of RV)pasea(r,dt,r.riv=='spin'?14:22,26)}
  camara();pintaBusto();g.imageSmoothingEnabled=false;g.fillStyle=mapa.in?INK:'#2c6b45';g.fillRect(0,0,cv.width,cv.height);
  g.drawImage(fondo,Math.round(-camX*Z),Math.round(-camY*Z),mW*Z,mH*Z);
  if(!mapa.in){g.fillStyle='#ffffff66';if(TE.canal||TE.pond)for(let i=0;i<16;i++){const p=(t/2600+hsh(i,3))%1,u=(still?.4:p),en=TE.canal&&i%2,x=en?hsh(i,5+Math.floor(t/2600+hsh(i,3)))*mW:TE.pond?TE.pond[0]+(hsh(i,5)-.5)*TE.pond[2]*1.3:0,y=en?322+hsh(i,7)*36:TE.pond?TE.pond[1]+(hsh(i,7)-.5)*TE.pond[3]*1.1:0,l=Math.round(Math.sin(u*3.14)*6);g.fillRect(Math.round((x-l/2-camX)*Z),Math.round((y-camY)*Z),l*Z,Z)}
    if(TE.mar)for(let i=0;i<20;i++){const u=still?.4:(t/3200+hsh(i,3))%1,l=Math.round(Math.sin(u*3.14)*12);g.fillRect(Math.round((hsh(i,5)*mW-l/2-camX)*Z),Math.round((14+hsh(i,7)*92+u*6-camY)*Z),l*Z,Z)}}
  ambienteSuelo(t,dt);
  if(TE.canal&&!mapa.in&&abierto())dr(S.deck,214,297);
  if(mk_=='klinkerdam')WAF.forEach(([x,y],i)=>{if(st.waf.includes(i))return;const b=still?0:Math.sin(t/300+i)*1.5;dr(S.wafel,x-4,y-9+b);if(!busy&&started&&Math.hypot(x-me.x,y-me.y)<12){st.waf.push(i);st.inv.wafel++;const n=NUM[st.waf.length-1];beep(784,988);say(n[0]);toast(`${st.waf.length} ${n[0]}: ${n[1]}. Suena «${n[2]}». Te guardas el stroopwafel.`);guarda()}});
  nW=nA=null;let dW=1e9,dA=1e9;if(!busy){for(const o of O){const d=o.suelta?Math.max(0,Math.hypot(o.x-me.x,o.y-me.y)-8):dist(o,me.x,me.y);if(o.w&&d<alcance(o)&&d+(o.area?8:0)<dW&&!(o.w=='brug'&&abierto()&&st.known.brug&&!buscando())){dW=d+(o.area?8:0);nW=o}if(!o.salida&&activa(o)&&d<(o.n?24:18)&&d<dA){dA=d;nA=o}}for(const o of[...NP,...RV]){const d=Math.hypot(o.x-me.x,o.y-me.y)-6;if(d<22&&d-6<dA&&!(o.fijo)){dA=d-6;nA=o}}}
  const A=$('act');if(A.hidden!==!nA)A.hidden=!nA;if(nA){const s=nA.npc||nA.n?'Hablar':nA.riv?'Retar':nA.tren?'Viajar':nA.door?'Entrar':({cocina:'Cocinar',nevera:'Abrir',recetas:'Recetas',espejo:'Mirarte',retos:'Retos'})[nA.uso];if(A.textContent!=s)A.textContent=s}
  if(!busy&&st.tolk){const B=$('tolkBtn');if(B.hidden)B.hidden=false;const f=nW?aciegas(nW):buscando(),c=(f?'busca ':'')+(nW?'luz':'');if(B.className!=c)B.className=c;const s=f?'¡Es esto!':'Traducir';if($('tolkTx').textContent!=s)$('tolkTx').textContent=s}
  const L=[...O.filter(o=>!o.area&&!o.door&&(o.sp||o.img)),...NP,...RV];if(TE.canal&&!mapa.in)L.push({gate:1,y:371});if(!oculto)L.push({me:1,y:me.y});const prof=o=>o.alto||o.pared?-1:o.sobre?o.sobre+.1:o.y;L.sort((a,b)=>prof(a)-prof(b));
  for(const o of L){if(o.me){if(oculto)continue;const s=S.p_yo[me.dir][pisa(me.t,13)];sm(S.p_yo[0][0],me.x-8,me.y);if(enBici){if(bicol!=st.bici){bicol=st.bici;bici_=S.bici(bicol)}if(me.dir>1){dr(S.p_yo[me.dir][0],me.x-8,me.y-37);const b=bici_[0];if(me.dir==3){g.save();g.translate(Math.round((me.x-camX)*Z)*2,0);g.scale(-1,1)}dr(b,me.x-17,me.y-22);if(me.dir==3)g.restore()}else if(me.dir==0){dr(S.p_yo[0][0],me.x-8,me.y-37);dr(bici_[1],me.x-8,me.y-20)}else{dr(bici_[1],me.x-8,me.y-20);dr(S.p_yo[1][0],me.x-8,me.y-37)}}else dr(s,me.x-8,me.y-31);continue}
    if(o.gate){if(!abierto())dr(S.raised,214,322);dr(S.gate,208,316);continue}
    const s=sprite(o,t);if(!s||!s.width)continue;const h=s.height;if(o.y-h>camY+VH||o.y<camY-10||o.x+s.width<camX||o.x-s.width>camX+VW)continue;const X=Math.round(o.x-s.width/2);if(!o.agua&&!o.alto&&!o.pared&&!o.sobre&&!['tulp','school','trein'].includes(o.w))if(!mapa.in||o.npc||o.riv)sm(o.npc?S['p_'+o.npc][0][0]:s,X,o.y);
    dr(s,X+(o.w=='eend'&&!still?Math.round(Math.sin(t/2400+o.x)*6):0),Math.round(o.y)-h+1);if(o.w=='molen')dr(S.aspas[still?4:Math.floor(t/110)%12],o.x-70,o.y-h-36)}
  ambienteAire(t,dt);
  if(scan){const b=caja_(scan.o),u=Math.min(1,(t-scan.t)/400),y=b[1]+(b[3]-b[1])*u;g.fillStyle='#8cf0b055';g.fillRect((b[0]-camX)*Z,(b[1]-camY)*Z,(b[2]-b[0])*Z,(y-b[1])*Z);g.fillStyle='#e8fff2';g.fillRect((b[0]-camX)*Z,(y-camY)*Z,(b[2]-b[0])*Z,2*Z)}
  else if(!busy&&st.tolk&&nW&&!nW.area){const b=caja_(nW);marcaCaja(b,aciegas(nW)?'#fff':'#8cf0b0')}
  if(noche>0){g.fillStyle=`rgba(18,16,64,${.62*noche})`;g.fillRect(0,0,cv.width,cv.height);if(escena)escena(t)}
  if(started&&!busy){const to=flecha(),tg=meta();if(to){const h=to.npc?36:to.door?46:to.riv?24:to.tren?40:Math.min(60,(sprite(to,0)?.height||24)+4);const tx=to.x,ty=(to.sobre?to.y:to.y)-(to.salida?14:h),dx=to.x-me.x,dy=to.y-me.y,d=Math.hypot(dx,dy),sx=(tx-camX),sy=ty-camY;
      if(sx>4&&sx<VW-4&&sy>26&&sy<VH-6){const b=still?0:Math.sin(t/200)*3;const x=sx*Z,y=(sy+b)*Z;g.fillStyle=INK;g.beginPath();g.moveTo(x,y+4*Z);g.lineTo(x-8*Z,y-7*Z);g.lineTo(x+8*Z,y-7*Z);g.fill();g.fillStyle='#ffc62e';g.beginPath();g.moveTo(x,y+1.4*Z);g.lineTo(x-5*Z,y-5.4*Z);g.lineTo(x+5*Z,y-5.4*Z);g.fill()}
      else{const a=Math.atan2(dy,dx),r=32;g.save();g.translate((me.x-camX+Math.cos(a)*r)*Z,(me.y-14-camY+Math.sin(a)*r)*Z);g.rotate(a);g.fillStyle=INK;g.beginPath();g.moveTo(9*Z,0);g.lineTo(-5*Z,-7*Z);g.lineTo(-5*Z,7*Z);g.fill();g.fillStyle='#ffc62e';g.beginPath();g.moveTo(6*Z,0);g.lineTo(-3*Z,-4.4*Z);g.lineTo(-3*Z,4.4*Z);g.fill();g.restore()}}}
  if(velo>0){g.fillStyle=`rgba(43,29,51,${velo})`;g.fillRect(0,0,cv.width,cv.height)}}
const marcaCaja=(b,k)=>{const x=(b[0]-camX)*Z,y=(b[1]-camY)*Z,w=(b[2]-b[0])*Z,h=(b[3]-b[1])*Z,l=5*Z,q=(X,Y,W_,H)=>{g.fillStyle=INK;g.fillRect(X-dpr,Y-dpr,W_+2*dpr,H+2*dpr);g.fillStyle=k;g.fillRect(X,Y,W_,H)};const r=1.4*Z;for(const[a,c]of[[0,0],[1,0],[0,1],[1,1]]){q(a?x+w-l:x,c?y+h-r:y,l,r);q(a?x+w-r:x,c?y+h-l:y,r,l)}};
let noche=0,escena=null,oculto=0;
const WAF=[[40,512],[178,566],[452,530],[300,650],[352,392],[36,214],[448,216],[150,206],[310,120],[240,276]];

/* ---------- Arranque ---------- */
function portada(){if(started)return;vestir(st.look);$('start').textContent=st.fase=='crea'&&!st.vieja?'Jugar':'Continuar';$('nueva').hidden=st.fase=='crea'&&!st.vieja}
function empieza(){$('title').hidden=true;try{audio()}catch{}vestir(st.look);oculto=0;
  if(st.fase=='crea')return crear(()=>{if(st.vieja){delete st.vieja;st.fase=null;$('hud').hidden=false;elegirFoco(()=>{started=true;cierra();carga('klinkerdam');guarda();entrada();toast('¡El juego ha crecido! Tus palabras siguen contigo.')});return}st.fase='noche';guarda();llegada()});
  if(st.fase=='noche')return llegada();$('hud').hidden=false;busy=false;const mm=st.map,mx=st.x,my=st.y;started=true;carga(MAPA[mm]?mm:'klinkerdam',mx,my);beep(392,523,659);hud();setTimeout(entrada,300)}
$('start').onclick=()=>{cargaVoces();empieza()};$('nueva').onclick=()=>{panel('<p class="nl">¿Empezar de cero?</p><p class="es">Se borran las palabras, las monedas y los capítulos de esta partida.</p><div class="row"><button id="ok1">Borrar y empezar</button><button class="go" id="no">Seguir con la mía</button></div>');$('no').onclick=()=>$('talk').hidden=true;$('ok1').onclick=()=>{$('talk').hidden=true;st=NUEVA();try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}if(cloud)cloud.set(JSON.parse(JSON.stringify(st))).catch(()=>{});portada();empieza()}};
pinta($('monIco'),'munt');pinta($('tolkIco'),'tolk');vestir(st.look);carga('klinkerdam',104,250);oculto=1;portada();requestAnimationFrame(frame);
addEventListener('pagehide',guarda);document.addEventListener('visibilitychange',()=>document.hidden&&guarda());
if(window.claude?.use)linkCloud()
