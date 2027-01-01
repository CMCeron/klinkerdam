// Mapa actual: qué hay, por dónde se pasa y cómo se llega
let mapa=null,mk_='',O=[],NP=[],RV=[],fondo=null,mW=480,mH=704,camX=0,camY=0;const FON={};
const me={x:100,y:200,dir:0,t:0};let path=null,want=null,nW=null,nA=null,started=false,busy=true,fallos=0,scan=null;
const abierto=()=>st.ch>1||st.step>=7,entre=(a,b)=>st.ch>=(a||0)&&st.ch<=(b||99);
const abierta=d=>{if(d.salida)return 1;if(d.door=='winkelbeek'&&st.ch<3)return 0;if(d.ch&&st.ch<d.ch)return 0;if(d.foco&&d.foco!=st.foco&&!st.hecho7[d.foco])return 0;return 1};
// Los interiores tienen dos planos: el vertical y, si la pantalla es ancha, el apaisado
const plano=k=>apaisada()&&MAPA[k].ancho||MAPA[k];
function carga(k,x,y){guion=[];mapa=plano(k);mk_=k;if(started)st.map=k;path=want=nW=nA=scan=null;
  if(!mapa.in){fondo=FON[k]||(FON[k]=ground(k));mW=TER[k].w;mH=TER[k].h;TE=TER[k];MW=mW;MH=mH}else{fondo=mapa.fondo||(mapa.fondo=mapa.bg());mW=mapa.w;mH=mapa.h}
  entero=mapa==MAPA[k].ancho;ajusta();
  O=mapa.objs.filter(o=>!o.si||st.own.includes(o.si));
  NP=Object.entries(mapa.npc||{}).filter(([,a])=>entre(a[2],a[3])).map(([n,a])=>({npc:n,x:a[0],y:a[1],hx:a[0],hy:a[1],fijo:a[4],dir:0,t:0,esp:2+Math.random()*4,fw:10,fh:5}));
  RV=Object.entries(mapa.riv||{}).filter(([e,a])=>rivalActivo(e,a)).map(([e,a])=>({riv:e,x:a[0],y:a[1],hx:a[0],hy:a[1],dir:1,t:0,esp:1,fw:12,fh:5}));
  sientaClientes();colocaEncargo();me.x=x??mapa.x;me.y=y??mapa.y;if(solid(me.x,me.y)){me.x=mapa.x;me.y=mapa.y}camara();musica(mapa.musica)}
const rivalActivo=(e,a)=>{if((st.rv?.[e]||0)>Date.now()-9e4&&!(e=='gans'&&st.ganso))return 0;if(e=='gans')return st.ch>1||st.step>=11;if(e=='spin')return st.ch>=2;return entre(a[2],a[3])};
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
const PUEBLOS=['klinkerdam','winkelbeek','spoordrecht','duinzand'],CAP={klinkerdam:1,winkelbeek:3,spoordrecht:4,duinzand:6},visible=k=>st.ch>=CAP[k];
function salidaHacia(k){if(k==mk_)return null;const v=new Map([[mk_,null]]),q=[mk_];while(q.length){const a=q.shift();for(const o of(a==mk_?mapa:MAPA[a]).objs){const ds=o.door&&abierta(o)?[o.door]:o.tren&&st.ch>=4?PUEBLOS.filter(p=>p!=a&&visible(p)):[];for(const b of ds)if(!v.has(b)){v.set(b,a==mk_?o:v.get(a));if(b==k)return v.get(b);q.push(b)}}}return null}
const donde=n=>{const ok=k=>{const a=MAPA[k].npc?.[n];return a&&entre(a[2],a[3])};return ok(mk_)?mk_:Object.keys(MAPA).find(ok)};
// Lo que te has comprado (si) no cuenta: lo que piden está siempre en el pueblo
const hayW=(k,w)=>MAPA[k].objs.some(o=>o.w==w&&!o.si),dondeW=w=>hayW(mk_,w)?mk_:Object.keys(MAPA).find(k=>hayW(k,w));
