// Ambiente: viento en árboles y flores, hojas, humo, pájaros, mariposas y sombras de nubes. Solo al aire libre.
const AMB={hojas:[],aves:[],prox:1500,mapa:null,t:0};
// De 0 a 1: el viento sube y baja, y la racha cruza el mapa de izquierda a derecha
const viento=(t,x=0)=>{const u=t/1000-x/170;return Math.max(0,Math.min(1,.42+.34*Math.sin(u*.62)+.26*Math.sin(u*1.37+1)))};
// Fotogramas mecidos: cada fila se desplaza según su altura, y el tronco no se mueve
const MECE={boom:{pie:55,a:2.2,o:.9,n:8},pino:{pie:66,a:2.4,o:.35,n:8},bloem:{pie:13,a:1.6,o:.5,n:6},riet:{pie:99,a:2,o:.3,n:6}},MECIDO=new Map();
function mecido(k,s){let L=MECIDO.get(s);if(L)return L;const m=MECE[k],pie=Math.min(m.pie,s.height-1);L=[];for(const fu of[.45,1])for(let f=0;f<m.n;f++){const c=document.createElement('canvas');c.width=s.width+6;c.height=s.height;const q=c.getContext('2d'),ph=f/m.n*6.283;for(let y=0;y<s.height;y++){const al=Math.max(0,1-y/pie),d=y<pie?Math.round(fu*(m.a*al*(.45+.55*Math.sin(ph))+m.o*Math.sin(ph*2+y*.42)*Math.min(1,al*4))):0;q.drawImage(s,0,y,s.width,1,3+d,y,s.width,1)}L.push(c)}MECIDO.set(s,L);return L}
function mece(k,s,x,t){const L=mecido(k,s),n=MECE[k].n,f=Math.floor(t/(k=='bloem'?210:190)-x/23);return L[(viento(t,x)>.5?n:0)+((f%n)+n)%n]}
// Dibujos pequeños a partir de texto: un carácter por píxel
const mini=(L,p)=>{const c=document.createElement('canvas');c.width=L[0].length;c.height=L.length;const q=c.getContext('2d');L.forEach((l,y)=>[...l].forEach((a,x)=>{if(p[a]){q.fillStyle=p[a];q.fillRect(x,y,1,1)}}));return c};
const HOJITA=[['#ffb52e','#c8641c'],['#f0642e','#a03018'],['#ffe06a','#d09a2a'],['#c6ec62','#5f9a34'],['#ff8a3c','#b04a1c']].map(([a,b])=>[['..aa.','.aaab','aaab.','bb...'],['.....','aaaaa','.bbb.','.....'],['.aa..','baaa.','.baaa','...bb'],['..a..','..ab.','..ab.','..b..']].map(l=>mini(l,{a,b})));
const MARIPOSA=[['#fffdf4','#8cc8ff'],['#ffd23e','#f0782e'],['#ff9ac0','#c8407a']].map(([a,b])=>[['aa.aa','abkba','.bkb.','b.k.b'],['.a.a.','.bkb.','.bkb.','..k..'],['..a..','..ak.','..bk.','..k..']].map(l=>mini(l,{a,b,k:'#2b1d33'})));
const AVE=['#fffdf4','#3a3150'].map((a,i)=>[['k.......k','.kk...kk.','...aaa...','....a....'],['.........','kkkkakkkk','...aaa...','....a....'],['.........','...aaa...','.kk.a.kk.','k.......k']].map(l=>mini(l,{a,k:i?'#3a3150':'#8a94b0'})));
const disco=(d,k)=>{const c=document.createElement('canvas');c.width=c.height=d;const q=c.getContext('2d');q.fillStyle=k;for(let y=0;y<d;y++)for(let x=0;x<d;x++)if((x-d/2+.5)**2+(y-d/2+.5)**2<=d*d/4)q.fillRect(x,y,1,1);return c};
const HUMO=[3,4,6,7,9].map(d=>disco(d,'#f4f0f4'));
const NUBE=[0,1,2].map(n=>{const c=document.createElement('canvas');c.width=190;c.height=96;const q=c.getContext('2d');q.fillStyle='#0c2448';for(let y=0;y<96;y++)for(let x=0;x<190;x++){let v=-1;for(let i=0;i<5;i++)v=Math.max(v,1-((x-(38+i*28+hsh(i,n)*10))/(34+hsh(i,n,1)*20))**2-((y-(44+hsh(i,n,2)*16))/(20+hsh(i,n,3)*18))**2);if(v>.16||v>0&&(x+y)%2)q.fillRect(x,y,1,1)}return c});
const cae=()=>({k:Math.random()*HOJITA.length|0,f:Math.random()*4,ph:Math.random()*6.3,vz:5+Math.random()*7,z:0,s:0});
function nace(h,repartida){const A=O.filter(o=>o.sp=='boom'&&o.x>camX-90&&o.x<camX+VW+20&&o.y>camY&&o.y<camY+VH+70);Object.assign(h,cae());
  if(A.length&&Math.random()<.6){const a=A[Math.random()*A.length|0];h.x=a.x+(Math.random()-.5)*44;h.y=a.y+2+Math.random()*16;h.z=30+Math.random()*34}
  else{h.x=camX+(Math.random()*1.1-.35)*VW;h.y=camY+Math.random()*(VH+50);h.z=30+Math.random()*50}
  if(repartida)h.z*=Math.random();return h}
// Debajo de las personas y las casas: hojas ya caídas
const hojaEn=h=>dr(HOJITA[h.k][Math.floor(h.f)%4],Math.round(h.x)-2,Math.round(h.y-h.z)-3);
// En pantallas más anchas que el mapa nada vuela por fuera
const recorta=()=>{g.save();g.beginPath();g.rect(Math.round(-camX*Z),Math.round(-camY*Z),mW*Z,mH*Z);g.clip()};
function ambienteSuelo(t,dt){if(mapa.in||still)return;recorta();suelo_(t,dt);g.restore()}
function ambienteAire(t,dt){if(mapa.in||still)return;recorta();aire_(t,dt);g.restore()}
function suelo_(t,dt){const A=AMB;if(A.mapa!=mk_){A.mapa=mk_;A.hojas=[];A.aves=[];A.prox=t+1200}
  const arena=mk_=='duinzand',n=Math.round(Math.max(9,Math.min(44,VW*VH/1700))*(arena?.45:1));while(A.hojas.length<n)A.hojas.push(nace({},1));A.hojas.length=n;
  for(const h of A.hojas){if(h.s>0){h.s-=dt;if(h.s<=0)nace(h);continue}const w=viento(t,h.x);h.ph+=dt*(2+w*2);h.f+=dt*(3+w*5);h.x+=(8+w*44+Math.sin(h.ph)*12)*dt;h.z+=(-h.vz+Math.sin(h.ph*.9)*9+(w>.75?7:0))*dt;if(h.z<=0){h.z=0;h.s=1.5+Math.random()*3}if(h.x>camX+VW+30||h.x<camX-VW*.5-60||h.y-h.z>camY+VH+90||h.y<camY-60)nace(h)}
  for(const h of A.hojas)if(!h.z){g.globalAlpha=Math.min(1,h.s*1.6);hojaEn(h)}else if(h.z<34){g.globalAlpha=.2;g.fillStyle='#10203a';g.fillRect(Math.round((h.x-1-camX)*Z),Math.round((h.y-camY)*Z),3*Z,Z)}g.globalAlpha=1}
// Por encima de todo
function aire_(t,dt){const A=AMB;
  for(const o of O)if(/^huis\d$/.test(o.sp)&&o.y-125<camY+VH&&o.y-150>camY-60)for(let i=0;i<6;i++){const p=(t/5200+i/6+hsh(o.x,3))%1,d=HUMO[Math.min(4,p*5.5|0)];g.globalAlpha=.62*(1-p)*Math.min(1,p*8);dr(d,Math.round(o.x+17+p*p*26*(.4+viento(t,o.x))+Math.sin(p*7+i)*1.5-d.width/2),Math.round(o.y-118-p*34-d.height/2))}
  g.globalAlpha=.13*(1-noche);if(noche<1)for(let i=0;i<5;i++){const W_=mW+400,x=(hsh(i,11)*W_+t/1000*(9+i*1.5))%W_-200,y=((i+.5)/5+hsh(i,13)*.12-.1)*mH-40;if(x<camX+VW&&x+190>camX&&y<camY+VH&&y+96>camY)dr(NUBE[i%3],x,y)}g.globalAlpha=1;
  if(noche<.3){const F=O.filter(o=>o.sp=='bloem'||o.sp=='tulp');F.slice(0,7).forEach((o,i)=>{const u=t/1000+i*7.3,R=o.sp=='tulp'?50:20,x=o.x+Math.sin(u*.5)*R+Math.sin(u*1.7)*7,y=o.y-16+Math.sin(u*.8+i)*9+Math.sin(u*3.1)*2,posa=Math.sin(u*.27)>.86;const s=MARIPOSA[i%3][posa?1:[0,1,2,1][Math.floor(t/85+i)%4]];dr(s,Math.round(posa?o.x-3:x),Math.round(posa?o.y-17:y))})}
  for(const h of A.hojas)if(h.z)hojaEn(h);
  if(t>A.prox&&noche<.3){const n=2+(Math.random()*4|0),iz=Math.random()<.5,y=camY+VH*(.25+Math.random()*.6);A.prox=t+7000+Math.random()*9000;for(let i=0;i<n;i++)A.aves.push({x:iz?camX-20-i*13:camX+VW+20+i*13,y:y+(i%2?-1:1)*Math.ceil(i/2)*10,v:(iz?1:-1)*(52+Math.random()*5),ph:i*.37})}
  if(A.aves.length){const q=AVE[mk_=='duinzand'||mk_=='spoordrecht'?0:1];for(const a of A.aves){a.x+=a.v*dt;const pl=((t/1000+a.ph)%2.6)>1.5,f=pl?1:[0,1,2,1][Math.floor(t/95+a.ph*9)%4],x=Math.round(a.x),y=Math.round(a.y-46+Math.sin(t/600+a.ph)*3);g.globalAlpha=.16;g.fillStyle='#10203a';g.fillRect(Math.round((x+1-camX)*Z),Math.round((a.y-camY)*Z),7*Z,2*Z);g.globalAlpha=1;dr(q[f],x,y)}A.aves=A.aves.filter(a=>a.v>0?a.x<camX+VW+80:a.x>camX-80)}
  // Racha: una línea de aire que cruza y se riza
  const u=(t%6400)/2100;if(u<1.25){const k=Math.floor(t/6400);g.fillStyle='#ffffff';for(let j=0;j<2;j++){const y0=camY+VH*(.2+.6*hsh(k,j+1)),x0=camX-30+(VW+60)*hsh(k,j+5)*.5;for(let i=0;i<46;i++){const p=u*1.3-j*.18-i/95;if(p<0||p>1)continue;let x=p*120,y=Math.sin(p*5)*5;if(p>.72){const a=(p-.72)/.28*5.2;x=86+Math.sin(a)*9;y=Math.sin(3.6)*5+(Math.cos(a)-1)*7}g.globalAlpha=.55*(1-i/46)*Math.min(1,(1.25-u)*4);g.fillRect(Math.round((x0+x-camX)*Z),Math.round((y0+y-camY)*Z),Z,Z)}}g.globalAlpha=1}}
