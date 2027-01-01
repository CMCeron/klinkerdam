// Pantalla: lienzo, escala y cámara
const cv=$('world'),g=cv.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let still=quieto;
let dpr=1,Z=3,VW=0,VH=0,entero=false;
function size(){dpr=Math.min(3,window.devicePixelRatio||1);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);ajusta()}
const apaisada=()=>cv.width>cv.height*1.3;
// Píxeles de pantalla por píxel de dibujo. El plano apaisado de un interior tiene que caber entero
function ajusta(){Z=Math.round(Math.min(cv.width/164,cv.height/240));if(entero)Z=Math.min(Z,Math.floor(Math.min(cv.width/mW,cv.height/mH)));Z=Math.max(1,Z);VW=cv.width/Z;VH=cv.height/Z;g.imageSmoothingEnabled=false}
size();addEventListener('resize',size);
function camara(){const ax=(m,V,c)=>m<=V?(m-V)/2:Math.max(0,Math.min(m-V,c));camX=ax(mW,VW,me.x-VW/2);camY=ax(mH,VH,me.y-VH/2-14);if(mapa.in&&mH<=VH&&!entero)camY=Math.max(-Math.max(74*dpr/Z,0),(mH-VH)/2);const T=$('talk'),meta_=!T.hidden&&started&&conv?T.offsetHeight*dpr/Z/2:0;subeC+=(meta_-subeC)*(still?1:.12);if(subeC>.3){const y=me.y-camY,limite=VH-subeC*2-14;if(y>limite)camY+=Math.min(y-limite,subeC*2+20)*Math.min(1,subeC/(meta_||subeC))}}
let subeC=0,conv=0;
const dr=(s,x,y)=>g.drawImage(s,Math.round((x-camX)*Z),Math.round((y-camY)*Z),s.width*Z,s.height*Z);
const SMC=new Map(),sm=(s,x,y)=>{const c=sombra(s);g.globalAlpha=.3;dr(c,x,y-c.height+2);g.globalAlpha=1};
const libre=(x,y)=>!solid(x,y);
