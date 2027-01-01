// Movimiento de los personajes: escenas, paseos y cambios de mapa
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
function pasea(n,dt,v=16,r=14){if(n.npc&&Math.hypot(n.x-n.hx,n.y-n.hy)>r+6){if(n.esp>0){n.esp-=dt;n.t=0;return}if(!guion.some(m=>m.a==n))camina(n,n.hx,n.hy,46).then(()=>{n.esp=2});return}if(n.esp>0){n.esp-=dt;n.t=0;if(n.esp<=0){const a=Math.random()*4|0,L=6+Math.random()*r;n.d=[[0,1],[0,-1],[1,0],[-1,0]][a];n.dir=a;n.q=L}return}const x=n.x+n.d[0]*v*dt,y=n.y+n.d[1]*v*dt;n.q-=v*dt;if(n.q<=0||!libre(x,y)||Math.hypot(x-n.hx,y-n.hy)>r+4||Math.hypot(x-me.x,y-me.y)<14){n.esp=1.5+Math.random()*4;n.t=0;return}n.x=x;n.y=y;n.t+=v*dt}
