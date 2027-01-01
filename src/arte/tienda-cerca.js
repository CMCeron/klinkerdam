// La tienda vista de cerca: género, cajones, cesta, monedas y fondo. Todo en píxeles de la mesa, a la misma escala que los retratos.
const VITRINA={};
const dibujoDe=k=>VITRINA[k]||I[k];
// Los iconos de estos tres eran demasiado pequeños para un mostrador
VITRINA.wafel=mk(30,28,o=>{const galleta=(x,y)=>{o.e(x,y,12,9,'#a5642a');o.e(x,y-1.5,12,9,'#e2a552');for(let i=-9;i<=9;i+=4){const a=Math.floor(Math.sqrt(1-(i/12)**2)*8);o.r(x+i,y-1-a,1,a*2,'#b9742f')}for(let i=-6;i<=6;i+=4){const a=Math.floor(Math.sqrt(1-(i/9)**2)*11);o.r(x-a,y-2+i,a*2,1,'#b9742f')}o.r(x-7,y-7,4,1,'#ffe0a0')};galleta(15,18);galleta(14,11)});
VITRINA.aardappel=mk(34,26,o=>{const patata=(x,y,a,b)=>{o.e(x,y,a,b,'#9a6c3a');o.e(x-.6,y-.8,a-1,b-1.2,'#c89b5e');o.e(x-2,y-2.4,a*.5,b*.4,'#e6c68e');o.r(x+2,y+1,2,1,'#7b5229');o.r(x-4,y+2,2,1,'#7b5229')};patata(10,17,8,6.5);patata(24,17,8.5,6.5);patata(17,9,9,6.5)});
VITRINA.erwten=mk(32,28,o=>{for(const[x0,y0,x1,y1]of[[4,9,26,3],[5,23,29,14]]){const n=5;for(let i=0;i<=28;i++){const u=i/28,h=5*Math.sin(Math.PI*Math.min(1,u*.9+.06));o.r(x0+(x1-x0)*u,y0+(y1-y0)*u-h+2,1,h*2,'#3f8a36')}for(let i=0;i<n;i++){const u=.16+i*.17;o.e(x0+(x1-x0)*u+.5,y0+(y1-y0)*u+1.5,2.6,2.6,'#a5dc5a');o.r(x0+(x1-x0)*u-1,y0+(y1-y0)*u,1,1,'#e6ffb0')}}});

const TIENDA_={};
TIENDA_.cajon=mk(44,18,o=>{o.r(1,1,42,16,'#7c4a26');for(const y of[2,10]){o.r(1,y,42,6,'#b97d47');o.r(1,y,42,1,'#e2b47c');o.r(1,y+5,42,1,'#8a5630');for(let i=0;i<5;i++)o.r(3+hsh(i,y)*34,y+2+hsh(i,y+1)*2,4,1,'#9c6436')}for(const x of[2,38]){o.r(x,1,4,16,'#cf985f');o.r(x+1,4,1,1,'#5d3930');o.r(x+1,12,1,1,'#5d3930')}});
TIENDA_.fondoCajon=mk(42,16,o=>{o.r(0,0,42,16,'#4a2c22');for(let x=0;x<42;x+=5)o.l(x,15,x+4,9+hsh(x,1)*3,'#d9b25c')},0);
// Cesta: el borde de atrás y las asas van detrás de la compra; el mimbre, delante
TIENDA_.cestaDetras=mk(112,42,o=>{for(const x of[0,98])o.r(x+1,27,12,12,'#a8683f'),o.r(x+4,30,6,6,'#3a2430');o.e(56,34,53,6,'#5d3622');o.e(56,35,50,4,'#4a2818')});
TIENDA_.cestaDelante=mk(112,42,o=>{for(let y=4;y<41;y++){const m=3+Math.floor((y-4)*.2);for(let x=m;x<112-m;x++){const f=Math.floor((y-4)/5),t=(x+f*5)%10,b=(y-4)%5;o.r(x,y,1,1,b==4?'#7c4a26':t<8?(b==0?'#efc48a':t<1?'#9c6436':'#cf985f'):'#8a5630')}}o.r(0,1,112,5,'#a8683f');for(let x=0;x<112;x+=6){o.r(x,1,4,2,'#efc48a');o.r(x+2,3,4,2,'#cf985f')}});
TIENDA_.bolsa=mk(44,42,o=>{o.p([[3,8],[41,8],[39,41],[5,41]],'#d9b183');o.p([[32,8],[41,8],[39,41],[33,41]],'#b98d5e');for(let x=3;x<41;x+=4)o.p([[x,9],[x+2,5],[x+4,9]],'#e9c89c');o.e(20,25,7,7,'#2f9270');o.e(20,25,5,5,'#fff6ec');o.r(18,22,4,6,'#2f9270')});
const moneda=(d,n,[sombra_,cara_,luz])=>mk(d,d,o=>{const c=d/2;o.e(c,c,c-1,c-1,sombra_);o.e(c-.4,c-.5,c-2,c-2,cara_);for(let a=0;a<14;a++)o.r(c-.5+Math.cos(3+a*.12)*(c-3),c-.5+Math.sin(3+a*.12)*(c-3),1,1,luz);
  const an=n.length*8-2;[...n].forEach((ch,i)=>CIFRAS[ch].forEach((f,j)=>[...f].forEach((b,k)=>b=='1'&&o.r(c-an/2+i*8+k*2,c-5+j*2,2,2,'#4a2c16'))))});
const BRONCE=['#a8591e','#e08a45','#ffd0a0'],PLATA=['#7f8ba0','#cfd8e4','#ffffff'],ORO=['#c07f12','#ffc62e','#fff3b8'];
const MONEDAS={1:moneda(20,'1',BRONCE),5:moneda(24,'5',PLATA),10:moneda(28,'10',ORO)};
// Platillo donde se deja el dinero
TIENDA_.platillo=mk(136,56,o=>{o.e(68,29,67,26,'#1c5f7c');o.e(68,27,66,25,'#f4f8fb');o.e(68,27,58,20,'#4f93b8');o.e(68,28,56,19,'#dcebf3');for(let i=0;i<28;i++){const a=i/28*6.283;o.r(67+Math.cos(a)*62,26+Math.sin(a)*22.5,2,2,'#2f6cb4')}});
TIENDA_.monedero=mk(150,46,o=>{o.r(3,8,144,36,'#7a2436');o.r(5,8,140,33,'#a8364a');o.r(5,8,140,2,'#d8626e');o.r(8,12,134,26,'#4a1626');for(let x=8;x<142;x+=5){o.r(x,40,3,1,'#f0a0a0')}o.r(1,4,148,6,'#d9921a');o.r(1,4,148,2,'#ffe27a');o.e(75,4,5,3.6,'#ffc62e')});
TIENDA_.flecha=mk(28,26,o=>{o.r(1,1,26,24,'#fff6ec');o.r(1,21,26,4,'#d9b183');o.p([[9,12],[18,5],[18,19]],'#2b1d33')});

// Fondo de cada tienda, a la medida de la pantalla. y: altura a la que empieza el mostrador
const FONDO_TIENDA={
noor:(w,h,y)=>mk(w,h,o=>{
  for(let j=0;j<y;j++)o.r(0,j,w,1,j<y*.45?'#8fd3ee':'#b4e2f2');
  for(let i=0;i*58<w+58;i++){const x=i*58-((58-w/2%58)),k=['#b4553f','#8a4a5c','#c98645','#6d7f9c','#a8683f'][i%5],a=y-58+hsh(i,4)*12;
    o.r(x,a+18,56,y,k);o.p([[x,a+18],[x+28,a-8],[x+56,a+18]],osc(k,.15));for(let j=a+22;j<y;j+=6)o.r(x+(j%12?3:9),j,7,1,osc(k,.14));for(const q of[10,34]){o.r(x+q,a+26,13,16,'#fff8ec');o.r(x+q+2,a+28,9,12,'#4f7ba0');o.r(x+q+6,a+28,1,12,'#fff8ec')}}
  for(let j=y-16;j<y;j++)o.r(0,j,w,1,'#3f974a');for(let x=0;x<w;x+=5)o.e(x+2,y-16+hsh(x,2)*4,4,4,hsh(x,1)>.5?'#4ba04c':'#3f8a42');
  // toldo
  const t=y<70?9:19;for(let x=-(12-w/2%24),i=0;x<w;x+=12,i++){const k=i%2?'#fff6ec':'#2f9270';o.r(x,0,12,t,k);o.r(x,t-4,12,4,osc(k,.12));o.e(x+6,t,6,4,osc(k,.05))}
  // mostrador de tablas
  o.r(0,y,w,h-y,'#8a5630');for(let x=-(15-w/2%30),i=0;x<w;x+=30,i++){const k=['#b97d47','#b3763f','#c0854e'][((i%3)+3)%3];o.r(x,y,29,h-y,k);o.r(x,y,1,h-y,cla(k,.25));for(let j=0;j<7;j++)o.r(x+4+hsh(i,j)*20,y+hsh(j,i+3)*(h-y),1,9,osc(k,.14))}
  o.r(0,y,w,5,'#e2b47c');o.r(0,y,w,1,'#ffe3b8');o.r(0,y+5,w,2,'#6b3d1e')},0)};
