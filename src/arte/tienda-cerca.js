// La tienda vista de cerca: género, cajones, cesta, monedas y fondo. Todo en píxeles de la mesa, a la misma escala que los retratos.
const VITRINA={};
const dibujoDe=k=>VITRINA[k]||I[k];
const lleno=(w,h,f)=>mk(w,h,f,0);
// Los iconos de estos tres eran demasiado pequeños para un mostrador
VITRINA.wafel=mk(30,28,o=>{const galleta=(x,y)=>{o.e(x,y,12,9,'#a5642a');o.e(x,y-1.5,12,9,'#e2a552');for(let i=-9;i<=9;i+=4){const a=Math.floor(Math.sqrt(1-(i/12)**2)*8);o.r(x+i,y-1-a,1,a*2,'#b9742f')}for(let i=-6;i<=6;i+=4){const a=Math.floor(Math.sqrt(1-(i/9)**2)*11);o.r(x-a,y-2+i,a*2,1,'#b9742f')}o.r(x-7,y-7,4,1,'#ffe0a0')};galleta(15,18);galleta(14,11)});
VITRINA.aardappel=mk(34,26,o=>{const patata=(x,y,a,b)=>{o.e(x,y,a,b,'#9a6c3a');o.e(x-.6,y-.8,a-1,b-1.2,'#c89b5e');o.e(x-2,y-2.4,a*.5,b*.4,'#e6c68e');o.r(x+2,y+1,2,1,'#7b5229');o.r(x-4,y+2,2,1,'#7b5229')};patata(10,17,8,6.5);patata(24,17,8.5,6.5);patata(17,9,9,6.5)});
VITRINA.erwten=mk(32,28,o=>{for(const[x0,y0,x1,y1]of[[4,9,26,3],[5,23,29,14]]){const n=5;for(let i=0;i<=28;i++){const u=i/28,h=5*Math.sin(Math.PI*Math.min(1,u*.9+.06));o.r(x0+(x1-x0)*u,y0+(y1-y0)*u-h+2,1,h*2,'#3f8a36')}for(let i=0;i<n;i++){const u=.16+i*.17;o.e(x0+(x1-x0)*u+.5,y0+(y1-y0)*u+1.5,2.6,2.6,'#a5dc5a');o.r(x0+(x1-x0)*u-1,y0+(y1-y0)*u,1,1,'#e6ffb0')}}});

// Ropa, bicis y gafas, a la altura de los retratos
const abrigoGrande=k=>mk(34,36,o=>{o.p([[10,4],[24,4],[32,11],[33,27],[28,28],[27,16],[27,35],[7,35],[7,16],[6,28],[1,27],[2,11]],k);o.r(8,16,1,19,osc(k));o.r(25,16,1,19,osc(k));o.p([[11,3],[17,9],[13,13],[9,5]],cla(k,.35));o.p([[23,3],[17,9],[21,13],[25,5]],cla(k,.35));o.r(17,10,1,25,osc(k,.35));for(const y of[15,21,27]){o.r(19,y,2,2,cla(k,.75));o.r(19,y+2,2,1,osc(k,.4))}o.r(9,26,5,1,osc(k));o.r(21,30,4,1,osc(k));o.r(16,0,2,4,'#8594a8')});
for(const k of['#f4f0ea','#2f3a5c','#e4702e'])VITRINA['jas:'+k]=abrigoGrande(k);
VITRINA['jas:#8a55ab']=mk(34,36,o=>{const k='#8a55ab';o.p([[12,3],[22,3],[27,12],[33,34],[1,34],[7,12]],k);for(const[x,d]of[[8,-3],[14,-1],[20,1],[26,3]])o.l(x+1,12,x+d+1,33,osc(k,.25),2);for(const[x,d]of[[11,-2],[23,2]])o.l(x,11,x+d,33,cla(k,.3));o.p([[10,3],[24,3],[22,9],[12,9]],osc(k,.15));o.e(17,8,2.4,2.4,'#ffc62e');o.r(16,7,1,1,'#fff3b8');o.r(2,32,30,2,'#ffc62e')});
VITRINA['gorro:#1c4fa8']=mk(36,24,o=>{const k='#2f6fd0';o.e(16,13,13,11,k);o.r(0,14,36,10,'#00000000');o.g.clearRect(0,15,36,9);o.r(3,13,27,3,osc(k,.2));o.p([[22,14],[33,15],[35,19],[20,18]],osc(k,.35));o.p([[9,4],[14,2],[11,13],[6,13]],cla(k,.3));o.r(15,1,3,2,cla(k,.5))});
VITRINA['gorro:#f0d08a']=mk(42,26,o=>{o.e(21,19,20,6,'#d9ae5c');o.e(21,18,19,5,'#f0d08a');o.e(21,10,11,9,'#f0d08a');o.r(10,10,23,8,'#f0d08a');o.r(10,13,23,4,'#d2402f');o.r(10,13,23,1,'#ff8a6a');for(let i=0;i<22;i++)o.r(5+hsh(i,3)*32,4+hsh(i,4)*18,2,1,hsh(i,5)>.5?'#d9ae5c':'#fff0c0')});
const biciGrande=k=>mk(50,34,o=>{for(const x of[11,39]){o.ring(x,23,9,'#3a3346');o.ring(x,23,8,'#5a5468');for(let a=0;a<6;a++)o.l(x,23,x+Math.cos(a*1.05)*7,23+Math.sin(a*1.05)*7,'#aebccb')}
  for(const[a,b,c,d]of[[11,23,19,10],[19,10,33,10],[33,10,24,23],[24,23,11,23],[19,10,24,23]])o.l(a,b,c,d,k,2);o.l(33,4,39,23,k,2);o.l(33,4,38,3,'#3a3346',2);o.r(15,6,9,3,'#5d3930');o.e(24.5,24,3,3,'#8594a8');o.r(22,28,5,2,'#3a3346')});
for(const k of['#e4572e','#2f74d0','#3fae5a','#e87fa0'])VITRINA['bici:'+k]=biciGrande(k);
VITRINA.zonnebril=mk(38,18,o=>{o.l(3,7,1,2,'#d2402f',2);o.l(34,7,36,2,'#d2402f',2);for(const x of[10,27]){o.e(x,10,8,7,'#d2402f');o.e(x,10,6,5,'#2b2436');o.l(x-3,11,x,7,'#8fb8d8',2)}o.r(17,7,4,3,'#d2402f')});
// Las recetas son una hoja con el plato dibujado
for(const k of['appeltaart','stamppot','kibbeling'])VITRINA[k]=mk(34,38,o=>{o.r(2,2,30,34,'#fffaf0');o.p([[25,2],[32,2],[32,9]],'#dcc9a8');o.g.imageSmoothingEnabled=false;o.g.drawImage(I[k],4,4,26,20);for(const[y,w]of[[26,22],[29,18],[32,20]])o.r(6,y,w,1,'#a58d76');o.r(14,0,6,4,'#d2402f')});

const TIENDA_={};
// Donde se apoya el género: un cajón de tablas del color de la tienda o, en el café, una peana
const cajon=(k,w=44)=>mk(w,18,o=>{o.r(1,1,w-2,16,osc(k,.45));for(const y of[2,10]){o.r(1,y,w-2,6,k);o.r(1,y,w-2,1,cla(k,.4));o.r(1,y+5,w-2,1,osc(k,.35));for(let i=0;i<5;i++)o.r(3+hsh(i,y)*(w-10),y+2+hsh(i,y+1)*2,4,1,osc(k,.2))}for(const x of[2,w-6]){o.r(x,1,4,16,cla(k,.2));o.r(x+1,4,1,1,'#5d3930');o.r(x+1,12,1,1,'#5d3930')}});
const fondoCajon=(w,paja)=>lleno(w-2,16,o=>{o.r(0,0,w-2,16,'#4a2c22');if(paja)for(let x=0;x<w-2;x+=5)o.l(x,15,x+4,9+hsh(x,1)*3,'#d9b25c')});
const peana=mk(50,16,o=>{o.e(25,5,24,4,'#c4d2e2');o.e(25,4,24,3.6,'#ffffff');o.r(1,5,48,2,'#dfe9f2');o.r(22,8,6,5,'#c4d2e2');o.e(25,13.5,11,2,'#dfe9f2')});
// Cesta: el borde de atrás y las asas van detrás de la compra; el mimbre, delante
TIENDA_.cestaDetras=mk(112,42,o=>{for(const x of[0,98])o.r(x+1,27,12,12,'#a8683f'),o.r(x+4,30,6,6,'#3a2430');o.e(56,34,53,6,'#5d3622');o.e(56,35,50,4,'#4a2818')});
TIENDA_.cestaDelante=mk(112,42,o=>{for(let y=4;y<41;y++){const m=3+Math.floor((y-4)*.2);for(let x=m;x<112-m;x++){const f=Math.floor((y-4)/5),t=(x+f*5)%10,b=(y-4)%5;o.r(x,y,1,1,b==4?'#7c4a26':t<8?(b==0?'#efc48a':t<1?'#9c6436':'#cf985f'):'#8a5630')}}o.r(0,1,112,5,'#a8683f');for(let x=0;x<112;x+=6){o.r(x,1,4,2,'#efc48a');o.r(x+2,3,4,2,'#cf985f')}});
// Bandeja para lo que no cabe en una cesta
TIENDA_.bandejaDetras=mk(112,42,o=>{o.e(56,34,54,7,'#8594a8');o.e(56,33,53,6,'#d3dde6');o.e(56,33,46,4.4,'#aebccb')});
TIENDA_.bandejaDelante=mk(112,42,o=>{for(let x=2;x<110;x++){const u=(x-56)/54,y=Math.round(1+Math.sqrt(1-u*u)*6);o.r(x,y,1,4,'#8594a8');o.r(x,y,1,1,'#f6fafc')}o.r(50,11,12,21,'#5d6b80');o.r(50,11,3,21,'#aebccb');o.r(34,31,44,5,'#5d6b80');o.r(34,31,44,1,'#aebccb')});
// Tarima para las bicis
TIENDA_.tarimaDetras=mk(112,42,o=>{o.p([[10,26],[102,26],[110,36],[2,36]],'#c0854e');for(const x of[28,56,84])o.l(x,26,56+(x-56)*1.16,36,'#a8683f')});
TIENDA_.tarimaDelante=mk(112,42,o=>{o.r(1,2,110,10,'#8a5630');o.r(1,2,110,2,'#e2b47c');for(let x=4;x<108;x+=12)o.p([[x,4],[x+6,4],[x+1,12],[x-5,12]],'#ffc62e');o.r(6,12,10,4,'#3a3346');o.r(96,12,10,4,'#3a3346')});
const bolsa=k=>mk(44,42,o=>{o.p([[3,8],[41,8],[39,41],[5,41]],'#d9b183');o.p([[32,8],[41,8],[39,41],[33,41]],'#b98d5e');for(let x=3;x<41;x+=4)o.p([[x,9],[x+2,5],[x+4,9]],'#e9c89c');o.e(20,25,7,7,k);o.e(20,25,5,5,'#fff6ec');o.r(18,22,4,6,k)});
const moneda=(d,n,[sombra_,cara_,luz])=>mk(d,d,o=>{const c=d/2;o.e(c,c,c-1,c-1,sombra_);o.e(c-.4,c-.5,c-2,c-2,cara_);for(let a=0;a<14;a++)o.r(c-.5+Math.cos(3+a*.12)*(c-3),c-.5+Math.sin(3+a*.12)*(c-3),1,1,luz);
  const an=n.length*8-2;[...n].forEach((ch,i)=>CIFRAS[ch].forEach((f,j)=>[...f].forEach((b,k)=>b=='1'&&o.r(c-an/2+i*8+k*2,c-5+j*2,2,2,'#4a2c16'))))});
const BRONCE=['#a8591e','#e08a45','#ffd0a0'],PLATA=['#7f8ba0','#cfd8e4','#ffffff'],ORO=['#c07f12','#ffc62e','#fff3b8'];
const MONEDAS={1:moneda(20,'1',BRONCE),5:moneda(24,'5',PLATA),10:moneda(28,'10',ORO)};
// Platillo donde se deja el dinero
TIENDA_.platillo=mk(136,56,o=>{o.e(68,29,67,26,'#1c5f7c');o.e(68,27,66,25,'#f4f8fb');o.e(68,27,58,20,'#4f93b8');o.e(68,28,56,19,'#dcebf3');for(let i=0;i<28;i++){const a=i/28*6.283;o.r(67+Math.cos(a)*62,26+Math.sin(a)*22.5,2,2,'#2f6cb4')}});
TIENDA_.monedero=mk(150,46,o=>{o.r(3,8,144,36,'#7a2436');o.r(5,8,140,33,'#a8364a');o.r(5,8,140,2,'#d8626e');o.r(8,12,134,26,'#4a1626');for(let x=8;x<142;x+=5){o.r(x,40,3,1,'#f0a0a0')}o.r(1,4,148,6,'#d9921a');o.r(1,4,148,2,'#ffe27a');o.e(75,4,5,3.6,'#ffc62e')});
TIENDA_.flecha=mk(28,26,o=>{o.r(1,1,26,24,'#fff6ec');o.r(1,21,26,4,'#d9b183');o.p([[9,12],[18,5],[18,19]],'#2b1d33')});

// ---------- Fondos ----------
// La calle, detrás del puesto de Noor. y: altura a la que empieza el mostrador
const calleNoor=(w,h,y)=>lleno(w,h,o=>{
  for(let j=0;j<y;j++)o.r(0,j,w,1,j<y*.45?'#8fd3ee':'#b4e2f2');
  for(let i=0;i*58<w+58;i++){const x=i*58-((58-w/2%58)),k=['#b4553f','#8a4a5c','#c98645','#6d7f9c','#a8683f'][i%5],a=y-58+hsh(i,4)*12;
    o.r(x,a+18,56,y,k);o.p([[x,a+18],[x+28,a-8],[x+56,a+18]],osc(k,.15));for(let j=a+22;j<y;j+=6)o.r(x+(j%12?3:9),j,7,1,osc(k,.14));for(const q of[10,34]){o.r(x+q,a+26,13,16,'#fff8ec');o.r(x+q+2,a+28,9,12,'#4f7ba0');o.r(x+q+6,a+28,1,12,'#fff8ec')}}
  for(let j=y-16;j<y;j++)o.r(0,j,w,1,'#3f974a');for(let x=0;x<w;x+=5)o.e(x+2,y-16+hsh(x,2)*4,4,4,hsh(x,1)>.5?'#4ba04c':'#3f8a42');
  // toldo
  const t=y<70?9:19;for(let x=-(12-w/2%24),i=0;x<w;x+=12,i++){const k=i%2?'#fff6ec':'#2f9270';o.r(x,0,12,t,k);o.r(x,t-4,12,4,osc(k,.12));o.e(x+6,t,6,4,osc(k,.05))}
  // mostrador de tablas
  o.r(0,y,w,h-y,'#8a5630');for(let x=-(15-w/2%30),i=0;x<w;x+=30,i++){const k=['#b97d47','#b3763f','#c0854e'][((i%3)+3)%3];o.r(x,y,29,h-y,k);o.r(x,y,1,h-y,cla(k,.25));for(let j=0;j<7;j++)o.r(x+4+hsh(i,j)*20,y+hsh(j,i+3)*(h-y),1,9,osc(k,.14))}
  o.r(0,y,w,5,'#e2b47c');o.r(0,y,w,1,'#ffe3b8');o.r(0,y+5,w,2,'#6b3d1e')});
// Cosas de las paredes
const ventanaGrande=k=>mk(58,50,o=>{o.r(7,1,44,44,'#fff8ec');o.r(10,4,38,38,'#8fd3ee');o.e(20,13,6,2.4,'#fff');o.e(24,11,4,2.4,'#fff');o.p([[10,42],[10,31],[24,26],[48,33],[48,42]],'#5fb04c');o.r(37,22,3,13,'#8a5433');for(const[a,b]of[[30,15],[47,15],[30,30],[47,30]])o.l(38,23,a,b,'#fff8ec',2);o.r(28,4,2,38,'#fff8ec');o.r(4,44,50,4,'#dca768');for(const[x,d]of[[1,1],[47,-1]])for(let i=0;i<5;i++)o.r(x+i*2,1,2,42-(d>0?i:4-i)*3,i%2?k:cla(k,.3))});
const estanteria=(w,h,cosas)=>mk(w,h,o=>{o.r(0,0,w,h,'#8a5433');o.r(2,2,w-4,h-4,'#5d3930');const n=Math.round(h/24),d=(h-2)/n;for(let f=0;f<n;f++){const y=Math.round((f+1)*d);o.r(1,y-2,w-2,3,'#d99a5c');cosas(o,y-2,f)}});
const botes=lleno=>(o,y,f)=>{for(let i=0;i<5;i++){const k=lleno[(i+f*2)%lleno.length],h=11+(i*7+f*5)%5;o.r(4+i*10,y-h,8,h,k);o.r(4+i*10,y-h,8,2,'#fff6ec');o.r(4+i*10,y-h+2,1,h-2,cla(k,.5));o.r(5+i*10,y-6,6,2,'#fff6ec')}};
const tazas=(o,y,f)=>{for(let i=0;i<4;i++){const x=5+i*12;if(f%2){o.e(x+4,y-7,4,6.5,['#b9742f','#d2402f','#8a4a5c','#c98645'][i]);o.r(x+2,y-13,4,3,'#fff6ec')}else{o.r(x,y-9,8,9,'#fff');o.r(x+8,y-7,2,4,'#dfe9f2');o.r(x,y-5,8,2,'#5b8be0')}}};
const pizarraGrande=mk(58,46,o=>{o.r(0,0,58,46,'#a8683f');o.r(3,3,52,40,'#2f3a38');o.e(14,16,6,5,'#fff6ec');o.r(8,11,12,5,'#fff6ec');o.r(20,13,3,4,'#fff6ec');o.r(11,5,1,4,'#9fb3ae');o.r(15,6,1,3,'#9fb3ae');for(const[y,w]of[[10,22],[16,18],[28,40],[34,34]])o.r(y<20?27:9,y,w,2,y%4?'#ffe27a':'#dfe9e6')});
const ropero=mk(64,56,o=>{o.r(0,4,64,3,'#8a5433');o.r(2,0,3,56,'#8a5433');o.r(59,0,3,56,'#8a5433');['#d2402f','#3fae5a','#ffc62e','#5b8be0'].forEach((k,i)=>{const s=abrigoGrande(k);o.g.drawImage(s,i*9+4,8)})});
const sombreros=mk(62,46,o=>{for(const y of[20,44]){o.r(0,y,62,2,'#d99a5c')}[['#6a4a9a',10,20],['#2f8f8a',31,20],['#e4572e',52,20]].forEach(([k,x,y])=>{o.e(x,y-5,8,8,k);o.g.clearRect(x-10,y,20,4);o.r(x-9,y-3,18,2,osc(k,.25))});for(const[x,k]of[[6,'#8a5433'],[18,'#8a5433'],[36,'#d2402f'],[48,'#d2402f']]){o.r(x,32,6,12,k);o.r(x,40,10,4,k)}o.r(0,20,62,2,'#d99a5c')});
const herramientas=mk(62,46,o=>{o.r(0,0,62,46,'#a8683f');o.r(2,2,58,42,'#b97d47');for(let y=6;y<44;y+=6)for(let x=6;x<60;x+=6)o.r(x,y,1,1,'#7c4a26');for(const[x,a]of[[8,26],[20,20]]){o.r(x,10,4,a,'#d3dde6');o.e(x+2,9,4,4,'#aebccb');o.r(x+1,5,2,4,'#a8683f')}o.r(31,8,10,6,'#5d6b80');o.r(34,14,4,20,'#d2402f');o.ring(50,16,7,'#3a3346');o.ring(50,16,6,'#5a5468');o.r(46,28,3,12,'#ffc62e');o.r(47,24,1,5,'#d3dde6');o.r(53,28,3,12,'#2f74d0');o.r(54,24,1,5,'#d3dde6')});
const ruedas=mk(58,46,o=>{for(const[x,y,r]of[[20,22,19],[42,28,15]])for(let d=0;d<3;d++)o.ring(x,y,r-d,d?'#5a5468':'#2b2436');for(let a=0;a<8;a++){o.l(20,22,20+Math.cos(a*.785)*16,22+Math.sin(a*.785)*16,'#aebccb');o.l(42,28,42+Math.cos(a*.785)*12,28+Math.sin(a*.785)*12,'#aebccb')}o.e(20,22,2,2,'#5d6b80');o.e(42,28,2,2,'#5d6b80')});
const toallas=mk(60,44,o=>{o.r(0,2,60,3,'#8a5433');for(const[x,a]of[[4,'#ff6a8c'],[23,'#ffc62e'],[42,'#3fae5a']]){o.r(x,3,15,38,a);o.r(x+6,3,3,38,'#fff6ec');for(let i=0;i<15;i+=2)o.r(x+i,41,1,2,a);o.r(x,3,15,2,osc(a,.2))}});
const tablas=mk(54,58,o=>{for(const[x,a,b]of[[13,'#2f8fcb','#ffe27a'],[39,'#ff8a6a','#fff6ec']]){o.e(x,29,11,28,a);o.e(x-1,28,8,25,cla(a,.25));o.r(x-1,3,2,52,b);o.r(x-10,26,20,5,b)}});
const flotador=mk(44,44,o=>{o.e(22,22,20,20,'#fff6ec');for(let y=0;y<44;y++)for(let x=0;x<44;x++){const a=Math.atan2(y-22,x-22)+3.1416,r=Math.hypot(x-22,y-22);if(r<20&&Math.floor(a/.7854)%2)o.r(x,y,1,1,'#d2402f')}for(let y=12;y<32;y++){const w=Math.floor(Math.sqrt(100-(y-21.5)**2));o.g.clearRect(22-w,y,w*2,1)}});
// Interior: pared de rayas, lo que cuelga de ella (alternando izquierda y derecha desde el centro) y mostrador de paneles
const interior=({pared:[a,b],cosas,mueble})=>(w,h,y)=>lleno(w,h,o=>{
  for(let x=-(12-(w>>1)%24),i=0;x<w;x+=12,i++)o.r(x,0,12,y,i%2?a:b);
  o.r(0,0,w,3,osc(b,.3));o.r(0,y-9,w,9,'#fff8ec');o.r(0,y-9,w,1,osc(b,.25));
  for(let i=0;;i++){const d=68+Math.floor(i/2)*74;if(d>w/2+30)break;const s=cosas[i%cosas.length],x=(w>>1)+(i%2?d:-d)-(s.width>>1),u=Math.max(4,Math.round((y-12-s.height)/2));o.g.globalAlpha=.18;o.g.drawImage(siluetaDe(s),x+3,u+3);o.g.globalAlpha=1;o.g.drawImage(s,x,u)}
  o.r(0,y,w,h-y,mueble);for(let x=-(23-(w>>1)%46);x<w;x+=46){o.r(x+3,y+11,40,h-y,cla(mueble,.16));o.r(x+3,y+11,40,1,cla(mueble,.5));o.r(x+3,y+11,1,h-y,cla(mueble,.35));o.r(x+42,y+11,1,h-y,osc(mueble,.3))}
  o.r(0,y,w,6,'#e9b878');o.r(0,y,w,1,'#ffe3b8');o.r(0,y+5,w,1,'#b97d47');o.r(0,y+6,w,2,osc(mueble,.5))});

// Lo que cambia de una tienda a otra. w y h: hueco de cada artículo; lugar: dónde se pone la compra y sube: cuánto más alta queda; bolsa: su color, si la hay
const ESCAPARATE={
noor:{w:44,h:36,cajon:cajon('#b97d47'),paja:1,lugar:'cesta',bolsa:bolsa('#2f9270'),fondo:calleNoor},
sanne:{w:58,h:50,peana,lugar:'bandeja',bolsa:bolsa('#a8683f'),fondo:interior({pared:['#f6e6c0','#efdcae'],cosas:[pizarraGrande,ventanaGrande('#b9735a'),estanteria(56,50,tazas)],mueble:'#a8684a'})},
mo:{w:58,h:48,cajon:cajon('#6fae7c',54),lugar:'cesta',bolsa:bolsa('#2f8a55'),fondo:interior({pared:['#cfe8c8','#bfdcb9'],cosas:[estanteria(56,50,botes(['#e4572e','#5b8be0','#ffc62e','#3fae5a'])),ventanaGrande('#3fae5a'),estanteria(56,50,botes(['#ffc62e','#d2402f','#5b8be0']))],mueble:'#2f7a50'})},
lotte:{w:48,h:42,cajon:cajon('#c98fc0',46),lugar:'cesta',bolsa:bolsa('#c8508a'),fondo:interior({pared:['#f7c6d2','#f0b4c4'],cosas:[ropero,sombreros,ventanaGrande('#d8475a')],mueble:'#8a5590'})},
fatima:{w:58,h:38,cajon:cajon('#8594a8',56),lugar:'tarima',sube:11,bolsa:null,fondo:interior({pared:['#d6dbe6','#c9cfdc'],cosas:[herramientas,ruedas,ventanaGrande('#4a6a9a')],mueble:'#3f5878'})},
kiki:{w:58,h:48,cajon:cajon('#6fb4dc',54),lugar:'cesta',bolsa:bolsa('#2f8fcb'),fondo:interior({pared:['#cfe6f4','#bfdcee'],cosas:[toallas,tablas,flotador],mueble:'#2f86b8'})}};
for(const k in ESCAPARATE){const E=ESCAPARATE[k];if(E.cajon)E.detras=fondoCajon(E.cajon.width,E.paja)}
