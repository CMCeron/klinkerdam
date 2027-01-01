// Dibujos que se ven de cerca y en los que hay que señalar: la foto, la mesa, los trenes, el cuerpo y la agenda.
// Cada uno: {w,h, zonas(pista): {clave:[x,y,ancho,alto]}, pinta(o,pista,hechas)}. hechas: las pistas ya resueltas.
const celdas=(claves,cols,x0,y0,w,h,dx=w,dy=h)=>Object.fromEntries(claves.map((k,i)=>[k,[x0+(i%cols)*dx,y0+(i/cols|0)*dy,w,h]]));
const imagen=(o,s,x,y,w=s.width,h=s.height)=>{o.g.imageSmoothingEnabled=false;o.g.drawImage(s,Math.round(x),Math.round(y),w,h)};
// Letras de verdad, no de píxeles: se leen igual en cualquier tamaño
const letrero_=(o,t,x,y,k=INK,tam=12)=>{o.g.fillStyle=k;o.g.font=`800 ${tam}px Nunito, sans-serif`;o.g.textAlign='center';o.g.fillText(t,x,y)};

// ---------- El dibujo de la clase ----------
// Cada cosa: zona que se toca y, dentro, dónde va el dibujo [x, y, ancho, alto]
const EN_TEKENING={molen:[[6,2,88,92],[10,2,80,91]],school:[[126,4,108,92],[130,8,100,87]],koe:[[84,94,56,42],[88,96,48,36]],schaap:[[142,98,56,38],[152,102,36,28]],boot:[[10,134,84,50],[18,134,66,44]],tulp:[[98,138,40,46],[106,140,24,36]],melk:[[146,136,42,48],[156,138,20,30]],ei:[[190,136,42,48],[200,144,20,24]]};
const TEKENING={w:240,h:190,zonas:()=>Object.fromEntries(Object.entries(EN_TEKENING).map(([k,a])=>[k,a[0]])),
 pinta(o){o.r(0,0,240,190,'#cdeaf6');for(const[x,y]of[[104,16],[112,34],[222,10]]){o.e(x,y,10,4,'#ffffff');o.e(x+7,y-3,7,4,'#ffffff')}
  o.r(0,82,240,108,'#8fd06a');for(let i=0;i<70;i++)o.r(hsh(i,3)*240,84+hsh(i,8)*104,2,1,i%2?'#77bb54':'#a8e082');
  o.e(44,174,64,26,'#8a5433');o.e(44,175,62,25,'#57b4de');for(let i=0;i<9;i++)o.r(6+hsh(i,5)*80,162+hsh(i,6)*24,8,1,'#9ad8f0');
  o.r(144,166,90,6,'#b2733f');o.r(144,166,90,2,'#d99a5c');o.r(150,172,5,18,'#8a5433');o.r(223,172,5,18,'#8a5433');
  for(const k in EN_TEKENING)imagen(o,I[k],...EN_TEKENING[k][1])}};

// ---------- La foto de la familia ----------
const EN_FOTO=['piet','truus','henk','els','daan','lisa'];
const FOTO={w:240,h:184,zonas:()=>celdas(EN_FOTO,3,12,10,72,82),
 pinta(o){o.r(0,0,240,184,'#8a5433');o.r(2,2,236,180,'#dca768');o.r(5,5,230,174,'#6e3f26');o.r(8,8,224,168,'#cfe6d8');
  for(let i=0;i<14;i++)o.e(hsh(i,2)*224+8,18+hsh(i,7)*60,16,12,i%2?'#b2d6bc':'#bfe0c8');o.r(8,94,224,82,'#a9cfae');o.g.save();o.g.beginPath();o.g.rect(8,8,224,168);o.g.clip();
  EN_FOTO.forEach((k,i)=>imagen(o,busto(k,i%2?'feliz':'normal'),12+(i%3)*72,i<3?14:100));o.g.restore()}};

// ---------- La mesa de la cena: cuatro tortitas ----------
const PLATOS_CENA=['groot oud','klein nieuw','klein oud','groot nieuw'];
const tortita=(o,x,y,grande,nuevo)=>{
  const[a,b,c]=nuevo?['#ffffff','#cfe0f4','#2f74d0']:['#c9b48c','#a98f62','#8a6f48'];
  o.e(x,y+2,40,16,osc(b,.3));o.e(x,y,40,16,b);o.e(x,y-1,38,14.6,a);o.g.globalAlpha=.9;
  if(nuevo)for(let i=0;i<16;i++)o.r(x+Math.cos(i*.3927)*34-1,y-1+Math.sin(i*.3927)*12-1,3,2,c);else{o.l(x-34,y-6,x-22,y+1,c);o.l(x-22,y+1,x-25,y+8,c);o.l(x+30,y-8,x+24,y-2,c);o.p([[x+30,y+5],[x+41,y+1],[x+36,y+12]],'#c98f58')}
  o.g.globalAlpha=1;const[rx,ry]=grande?[29,10.5]:[13,5];
  for(const[d,k]of[[0,'#a7642a'],[-3,'#eab060']])o.e(x,y+d,rx,ry,k);o.e(x-1,y-4,rx*.8,ry*.7,'#f6c878');for(let i=0;i<(grande?7:2);i++)o.e(x-rx*.5+hsh(i,4)*rx,y-5+hsh(i,9)*ry*.7,2,1,'#c98645')};
const MESA_CENA={w:240,h:150,zonas:()=>celdas(PLATOS_CENA,2,10,8,106,64,114,70),
 pinta(o,p,hechas){o.r(0,0,240,150,'#b97b46');for(let y=0;y<150;y+=18){o.r(0,y,240,1,'#8f5a30');o.r(hsh(y,1)*240,y,1,18,'#8f5a30')}for(let y=6;y<144;y+=8)for(let x=6;x<234;x+=8)o.r(x,y,8,8,((x+y-12)/8)%2?'#f6e8d8':'#e88a7a');
  PLATOS_CENA.forEach((k,i)=>{const x=63+(i%2)*114,y=40+(i/2|0)*70,d=hechas.find(h=>h.r==k);if(d){imagen(o,cabeza(d.q),x-18,y-22,36,38);return}tortita(o,x,y,k.startsWith('groot'),k.endsWith('nieuw'))})}};

// ---------- Los trenes y sus relojes ----------
const reloj_=(o,x,y,r,h,m)=>{o.e(x,y,r+2,r+2,INK);o.e(x,y,r,r,'#fffaf0');for(let i=0;i<12;i++){const a=i*Math.PI/6;o.r(Math.round(x+Math.sin(a)*(r-2.5)-.5),Math.round(y-Math.cos(a)*(r-2.5)-.5),i%3?1:2,i%3?1:2,INK)}
  const a=(h%12+m/60)*Math.PI/6,b=m*Math.PI/30;o.l(x,y,x+Math.sin(b)*(r-5),y-Math.cos(b)*(r-5),'#1c4fa8',2);o.l(x,y,x+Math.sin(a)*(r-10),y-Math.cos(a)*(r-10),'#d2402f',3);o.e(x+.5,y+.5,2,2,INK)};
const SALIDAS=['2:30','3:00','3:30','4:00','kluis'],COLOR_MALETA={kees:'#2b4d8c',anna:'#e4643a',lotte:'#f28ab0',mo:'#f0a02c',henk:'#7d9464',sanne:'#6b412d'};
const maletita=(o,x,y,k)=>{o.r(x+4,y-3,6,3,INK);o.r(x+5,y-2,4,2,'#fff');o.r(x,y,14,10,INK);o.r(x+1,y+1,12,8,k);o.r(x+1,y+1,12,1,cla(k,.5));o.r(x+4,y+1,1,8,osc(k,.4));o.r(x+9,y+1,1,8,osc(k,.4))};
const TRENES={w:240,h:216,zonas(){return{...celdas(SALIDAS.slice(0,4),2,6,62,112,74,116,77),kluis:[154,4,80,54]}},
 pinta(o,p,hechas){o.r(0,0,240,216,'#8fb0c8');o.r(0,0,240,58,'#5b7390');for(let x=0;x<240;x+=24){o.r(x,0,2,58,'#4a6080')}o.r(0,56,240,4,'#33475f');
  reloj_(o,76,29,24,2,15);letrero_(o,'Nu',28,35,'#ffffff',20);
  o.r(154,4,80,52,INK);for(let i=0;i<6;i++){const x=156+(i%3)*26,y=6+(i/3|0)*25;o.r(x,y,24,23,'#ffc62e');o.r(x,y,24,2,'#ffe27a');o.r(x+18,y+10,3,4,INK)}o.r(166,20,56,20,INK);o.r(167,21,54,18,'#fffaf0');letrero_(o,'Kluis',194,35,INK,16);
  SALIDAS.slice(0,4).forEach((k,i)=>{const x=6+(i%2)*116,y=62+(i/2|0)*77,[h,m]=k.split(':').map(Number);
   o.r(x,y,112,74,'#dfe7ee');o.r(x,y+60,112,14,'#8a94a8');o.r(x,y+60,112,2,'#ffc62e');
   const c=['#ffc62e','#3f8fd0','#e4572e','#3fae5a'][i];o.r(x+54,y+10,56,48,INK);o.r(x+56,y+12,54,44,c);o.r(x+56,y+12,54,3,cla(c,.5));o.r(x+60,y+19,20,15,'#2b3a58');o.r(x+84,y+19,20,15,'#2b3a58');o.r(x+62,y+21,6,3,'#bfe6f6');o.r(x+86,y+21,6,3,'#bfe6f6');o.r(x+56,y+39,54,4,'#24407a');o.e(x+64,y+49,3,3,'#fff6c8');o.e(x+101,y+49,3,3,'#fff6c8');
   reloj_(o,x+27,y+30,22,h,m)});
  hechas.forEach((d,n)=>{const[x,y,,h]=this.zonas()[d.r],j=hechas.slice(0,n).filter(e=>e.r==d.r).length;maletita(o,x+6+j*18,y+h-15,COLOR_MALETA[d.q])})}};

// ---------- El cuerpo: el paciente de frente y de espaldas ----------
const ZONAS_CUERPO={hoofd:[3,1,10,9],keel:[4,10,8,3],buik:[5,13,6,7],arm:[1,13,4,5],arm2:[11,13,4,5],hand:[1,18,4,4],hand2:[11,18,4,4],been:[4,21,8,9]},AUMENTO=6;
const CUERPO={w:240,h:204,
 zonas(p){const n=P[p.q].nino?4:0,z={};for(const k in ZONAS_CUERPO){const[x,y,w,h]=ZONAS_CUERPO[k],q=k=='been'&&n?[x,y+n,w,h-n]:[x,y+n,w,h];z[k]=[16+q[0]*AUMENTO,6+q[1]*AUMENTO,q[2]*AUMENTO,q[3]*AUMENTO]}const a=12+n;z.rug=[128+4*AUMENTO,6+a*AUMENTO,8*AUMENTO,9*AUMENTO];return z},
 pinta(o,p){o.r(0,0,240,204,'#dff0f4');for(let x=0;x<240;x+=20)o.r(x,0,1,204,'#cbe3ea');for(let y=0;y<180;y+=20)o.r(0,y,240,1,'#cbe3ea');o.r(0,182,240,22,'#a9c0cc');o.r(0,182,240,2,'#8aa4b2');
  const s=S['p_'+p.q];imagen(o,s[0][0],16,6,16*AUMENTO,32*AUMENTO);imagen(o,s[1][0],128,6,16*AUMENTO,32*AUMENTO)}};

// ---------- La semana ----------
const DIAS=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
const AGENDA={w:240,h:150,zonas:()=>Object.fromEntries(DIAS.map((k,i)=>[k,[(i<4?8:36)+(i%4)*56,i<4?24:88,54,60]])),
 pinta(o,p,hechas){o.r(0,0,240,150,'#8f2438');o.r(4,4,232,142,'#fffaf0');for(let x=16;x<232;x+=18){o.r(x,1,4,10,'#cfd8e4');o.r(x,1,1,10,'#ffffff')}
  for(const k in this.zonas()){const[x,y,w,h]=this.zonas()[k],d=hechas.find(e=>e.r==k),cerrado=k=='zondag';o.r(x,y,w,h,INK);o.r(x+1,y+1,w-2,h-2,cerrado?'#d8d0dc':'#ffffff');o.r(x+1,y+1,w-2,16,cerrado?'#8a7f94':'#1c4fa8');letrero_(o,k.slice(0,2),x+w/2,y+13,'#ffffff',13);
   if(d)imagen(o,cabeza(d.q),x+9,y+20,36,38);else if(cerrado)letrero_(o,'dicht',x+w/2,y+42,'#5a4a63',13)}}};
