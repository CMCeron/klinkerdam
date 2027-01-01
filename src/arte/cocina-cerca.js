// La cocina vista de cerca: comida, cacharros y herramientas de los minijuegos.
// modela() da volumen: pregunta a luz(x,y) cuánta luz recibe cada píxel (0 a 1, o null si queda fuera) y elige color en la rampa.
const CERCA={};
const modela=(ancho,alto,rampa,luz,{grano=.06,contorno=1,encima}={})=>mk(ancho,alto,o=>{
  for(let y=0;y<alto;y++)for(let x=0;x<ancho;x++){
    const l=luz(x+.5,y+.5);if(l==null)continue;
    const nivel=Math.max(0,Math.min(.999,l+(hsh(x,y,7)-.5)*grano))*rampa.length-.5;
    o.r(x,y,1,1,rampa[Math.max(0,Math.min(rampa.length-1,Math.floor(nivel)+(nivel-Math.floor(nivel)>bay(x,y)?1:0)))]);
  }
  encima?.(o);
},contorno);
// Luz de una bola aplastada, con el foco arriba a la izquierda
const luzBola=(cx,cy,rx,ry)=>(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;return d>1?null:.16+.8*Math.max(0,-.42*u-.56*v+.7*Math.sqrt(1-d))};
// Luz de algo alargado y tumbado: alto(x) da la mitad de su grosor en cada punto
const luzRollo=(cy,alto)=>(x,y)=>{const h=alto(x);if(!(h>0))return null;const v=(y-cy)/h;return Math.abs(v)>1?null:.18+.78*Math.max(0,-.5*v+.72*Math.sqrt(1-v*v))};
const luzPlana=(dentro,l=.72)=>(x,y)=>dentro(x,y)?l:null;
const enElipse=(cx,cy,rx,ry)=>(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;

const RAMPA={
  corteza:['#6b3517','#935123','#b97434','#dc9f52','#f3c980'],miga:['#dcb67f','#efd5a5','#f9e9c6','#fff6e0'],
  queso:['#c07d14','#e6a524','#fac337','#ffdb62','#fff0a4'],mantequilla:['#dba630','#f6cd4d','#ffe27c','#fff3b8'],
  zanahoria:['#a33f0c','#cf5c17','#ef7d2a','#ff9f4c','#ffc98a'],zanahoriaPelada:['#d9661c','#f58634','#ffa655','#ffc283','#ffe0b8'],
  manzana:['#74121f','#a91f2c','#d83a3a','#ef6652','#ffb39c'],manzanaPelada:['#cfae62','#e8cd84','#f6e4a9','#fff4cf'],
  patata:['#664123','#8c6034','#b1824b','#cea56d','#e9cb9b'],patataPelada:['#cf9f3c','#e9c15c','#f8da82','#fff0b5'],
  cebolla:['#7c3a1a','#a9581f','#d2812f','#eaa854','#f9d596'],salchicha:['#5e1f17','#8a3220','#b14a2c','#d06c40','#efa573'],
  pez:['#3c5876','#577b9c','#86a9c2','#bcd4e0','#eef7fa'],pollo:['#8c4a1c','#b9692a','#da9043','#efb66b','#ffdda6'],
  madera:['#7c4a26','#9c6436','#b97d47','#cf985f','#e2b47c'],hierro:['#1d1926','#2c2738','#3f394f','#5a536d','#817a96'],
  acero:['#5d6b80','#8594a8','#aebccb','#d3dde6','#f6fafc'],huevo:['#c98c5e','#e2ac7e','#f2cba3','#fde6cc','#fff8ec'],
  masa:['#cfa35a','#e6c380','#f4dca4','#fdf0cb'],harina:['#cfc6bd','#e6dfd6','#f6f2ec','#ffffff'],azulejo:['#dfe9f2','#eef4f9','#ffffff']};
// De crudo a quemado: 0 crudo, 1 dorado, 2 negro
const CRUDO=['#cf9f58','#e4bf7c','#f2d9a2','#fbedc8'],DORADO=['#8f4a1a','#b96a26','#dd953c','#f4bf63'],QUEMADO=['#1f1414','#32201b','#4a2e22','#644131'];
const tostado=n=>CRUDO.map((c,i)=>hex(n<=1?mix(rgb3(c),rgb3(DORADO[i]),n):mix(rgb3(DORADO[i]),rgb3(QUEMADO[i]),Math.min(1,n-1))));
const NIVELES=9,porTostado=dibuja=>Array.from({length:NIVELES},(_,i)=>dibuja(tostado(i/4),i/4)),segunTostado=(L,n)=>L[Math.max(0,Math.min(NIVELES-1,Math.round(n*4)))];

// ---------- Para cortar y pelar ----------
const altoPan=x=>x<4||x>118?0:x<22?14+12*Math.sqrt(1-((22-x)/18)**2):x>100?14+12*Math.sqrt(1-((x-100)/18)**2):26;
CERCA.brood=modela(122,58,RAMPA.corteza,luzRollo(30,altoPan),{encima:o=>{for(const x of[26,48,70,92]){o.l(x+5,11,x-3,24,'#8a4a20',3);o.l(x+5,10,x-3,23,'#fbe2b0',2)}for(let i=0;i<26;i++)o.r(14+hsh(i,1)*94,9+hsh(i,2)*16,2,1,'#fff1cf')}});
CERCA.kaas=modela(116,54,RAMPA.queso,(x,y)=>{if(x<3||x>113||y<4||y>50)return null;if((x<8||x>108)&&(y<8||y>46)&&Math.hypot(x<8?8-x:x-108,y<8?8-y:y-46)>5)return null;return y<17?.93-.01*x/10:.66-(y-17)*.007},{grano:.04,encima:o=>{o.r(4,17,109,1,'#fff6c8');for(const[x,y,a,b]of[[20,30,6,4],[44,40,4,3],[61,26,5,3.5],[84,37,7,5],[101,24,3,2.5],[33,23,2.5,2]]){o.e(x,y,a,b,'#b06f10');o.e(x+.7,y+1,a-1.2,b-1.2,'#d99420')}for(const[x,y]of[[30,10],[70,11],[92,8]]){o.e(x,y,4,1.6,'#e6a524')}o.r(3,47,111,4,'#d8402f');o.r(3,47,111,1,'#ff8a6a')}});
const altoZan=x=>x<14||x>126?0:x<22?13*Math.sqrt(1-((22-x)/8)**2):13-(x-22)*.085;
const zanahoria=(rampa,piel)=>modela(132,40,rampa,luzRollo(20,altoZan),{encima:o=>{for(let i=0;i<9;i++){const x=30+i*10+hsh(i,3)*5;o.l(x,piel?12+hsh(i,4)*4:14,x+1,piel?17+hsh(i,4)*5:16,piel?'#b54c11':'#ffcf9c')}for(const[a,b,c]of[[2,8,'#2f8a45'],[0,18,'#3f974a'],[3,29,'#267648'],[6,13,'#6dba4d'],[5,24,'#6dba4d']])o.l(16,20,a,b,c,3)}});
CERCA.wortel=zanahoria(RAMPA.zanahoria,1);CERCA.wortelPelada=zanahoria(RAMPA.zanahoriaPelada,0);
const manzana=(rampa,piel)=>modela(84,78,rampa,(x,y)=>{const a=luzBola(28,44,25,31)(x,y),b=luzBola(56,44,25,31)(x,y),c=luzBola(42,45,36,30)(x,y);if(y<19&&Math.abs(x-42)<(20-y)*.9)return null;return a==null&&b==null&&c==null?null:c??Math.max(a??0,b??0)*.55},{encima:o=>{if(piel){for(let i=0;i<24;i++)o.r(14+hsh(i,1)*54,24+hsh(i,2)*40,1,2,'#ffc9a8');o.e(25,31,6,8,'#ffd6c6');o.e(24,29,3,4,'#fff')}else for(let i=0;i<7;i++)o.l(18+i*8,26+hsh(i,2)*6,16+i*8,60,'#ecd28c');o.e(42,19,9,3,piel?'#74121f':'#b8924a');o.l(42,19,46,6,'#6b3d1e',3);o.p([[47,10],[58,2],[67,5],[58,13]],'#4ba04c');o.l(49,10,62,5,'#a9dc62')}});
CERCA.appel=manzana(RAMPA.manzana,1);CERCA.appelPelada=manzana(RAMPA.manzanaPelada,0);
const patata=(rampa,piel)=>modela(104,68,rampa,(x,y)=>{const a=luzBola(40,35,35,28)(x,y),b=luzBola(66,33,33,26)(x,y),c=luzBola(52,34,47,29)(x,y);return a==null&&b==null?null:c??Math.max(a??0,b??0)*.6},{encima:o=>{for(const[x,y]of[[26,30],[48,48],[70,26],[84,42],[40,18]]){o.e(x,y,piel?4:2.5,piel?2:1.2,piel?'#5b381c':'#d8ac4c');if(piel)o.r(x-3,y+2,6,1,'#e9cb9b')}if(piel)for(let i=0;i<30;i++)o.r(14+hsh(i,1)*76,14+hsh(i,2)*42,1,1,'#7b5229')}});
CERCA.aardappel=patata(RAMPA.patata,1);CERCA.aardappelPelada=patata(RAMPA.patataPelada,0);
CERCA.ui=modela(98,74,RAMPA.cebolla,(x,y)=>{const c=luzBola(48,37,33,31)(x,y);if(c!=null)return c;if(x>76&&x<92&&Math.abs(y-37)<9-(x-76)*.45)return .5;return null},{encima:o=>{for(const k of[-.72,-.38,0,.38,.72])for(let x=18;x<80;x++){const u=(x-48)/33,h=Math.sqrt(Math.max(0,1-u*u))*31*k;o.r(x,37+h,1,1,k<0?'#f9d596':'#a9581f')}for(let i=0;i<7;i++)o.l(16,37,5+hsh(i,2)*4,24+i*4,'#d8c39a')}});
const altoSal=x=>x<5||x>119?0:x<17?13*Math.sqrt(1-((17-x)/12)**2):x>107?13*Math.sqrt(1-((x-107)/12)**2):13;
CERCA.worst=modela(124,42,RAMPA.salchicha,(x,y)=>{const cy=24-10*Math.sin((x-5)/114*Math.PI)*.8;return luzRollo(cy+3,altoSal)(x,y)},{encima:o=>{for(let x=22;x<104;x+=3)o.r(x,11-6*Math.sin((x-5)/114*Math.PI)*.9+6,2,1,'#ffd2ab');o.r(2,24,4,5,'#d8c39a');o.r(118,24,4,5,'#d8c39a')}});
CERCA.vis=modela(136,58,RAMPA.pez,(x,y)=>{if(x>108){const u=(x-108)/24;return x<133&&Math.abs(y-29)<5+u*20&&!(u>.6&&Math.abs(y-29)<(u-.6)*26)?.48-.2*(y-29)/22:null}const c=luzBola(58,29,54,24)(x,y);return c==null?(x>90&&Math.abs(y-29)<9?.5:null):c*.9+.06},{encima:o=>{o.p([[50,7],[66,1],[84,5],[78,12]],'#577b9c');for(let r=0;r<4;r++)for(let i=0;i<10;i++){const x=38+i*7+(r%2)*3,y=17+r*7;o.r(x,y,1,3,'#577b9c');o.r(x+1,y+3,2,1,'#577b9c')}for(let y=14;y<44;y++)o.r(29-((y-29)/15)**2*5,y,2,1,'#3c5876');o.e(18,23,4,4,'#fff');o.e(18,23,2.4,2.4,INK);o.r(17,21,1,1,'#fff');o.l(6,33,13,34,'#3c5876')}});
// ---------- Tosti ----------
const formaPan=(x,y,w=92,h=84)=>{const cx=w/2;if(y<h*.42)return enElipse(cx*.62,h*.27,cx*.56,h*.22)(x,y)||enElipse(w-cx*.62,h*.27,cx*.56,h*.22)(x,y)||(Math.abs(x-cx)<cx*.72&&y>h*.1);return Math.abs(x-cx)<cx*.84&&y<h-4&&!(y>h-9&&Math.abs(x-cx)>cx*.84-(y-h+9))};
const rebanada=(rampa,borde,mas)=>modela(92,84,rampa,(x,y)=>!formaPan(x,y)?null:.82-(x+y)/520,{encima:o=>{for(let y=0;y<84;y++)for(let x=0;x<92;x++)if(formaPan(x+.5,y+.5)&&![[4,0],[-4,0],[0,4],[0,-4],[3,3],[-3,-3],[3,-3],[-3,3]].every(([a,b])=>formaPan(x+.5+a,y+.5+b)))o.r(x,y,1,1,x+y<84?borde[1]:borde[0]);mas?.(o)}});
const poros=(c,n=46)=>o=>{for(let i=0;i<n;i++)o.r(16+hsh(i,11)*58,14+hsh(i,12)*58,1+(hsh(i,3)>.6),1,c)};
CERCA.rebanada=rebanada(RAMPA.miga,['#a8642b','#d3924a'],poros('#dcb67f'));
CERCA.untada=modela(92,84,RAMPA.mantequilla,(x,y)=>formaPan((x-46)*1.13+46,(y-42)*1.13+42)?.7+.16*Math.sin(x*.16+y*.31+2*Math.sin(y*.07)):null,{contorno:0});
CERCA.loncha=modela(74,64,RAMPA.queso,(x,y)=>x<3||x>71||y<3||y>61?null:.86-(x+y)/700,{grano:.03,encima:o=>{for(const[x,y,a]of[[18,18,5],[48,14,3.5],[56,42,6],[28,46,4],[38,30,2.5]]){o.e(x,y,a,a*.85,'#d08d18');o.e(x+.6,y+.8,a-1.3,a*.85-1.3,'#e8b23a')}}});
CERCA.tosti=porTostado((rampa,n)=>rebanada(rampa,n>1.4?['#1a1010','#3a2419']:['#7c431a','#b9742f'],o=>{poros(n>1.4?'#140d0d':'#8a5222',30)(o);const k=n<.5?null:n>1.4?'#120b0b':'#7a3f17';if(k)for(const x of[24,38,52,66])o.l(x-6,68,x+6,18,k,2);o.r(9,72,74,5,'#ffcf3e');o.r(9,72,74,1,'#fff0a4');for(const[x,h]of[[16,5],[36,7],[61,4],[72,8]])o.r(x,76,5,h,'#fac337')}));
// ---------- Para echar, verter y espolvorear ----------
CERCA.boter=modela(46,34,RAMPA.mantequilla,(x,y)=>x<2||x>44||y<4||y>32?null:y<12?.96:.6-(x>36?.3:0),{grano:.03});
CERCA.kip=modela(66,46,RAMPA.pollo,(x,y)=>{const c=luzBola(26,23,23,19)(x,y);if(c!=null)return c;if(x>40&&x<58&&Math.abs(y-25)<8-(x-40)*.28)return .55;return null},{encima:o=>{o.r(56,21,7,7,'#fff6e0');o.e(62,20,3,3,'#fff6e0');o.e(62,28,3,3,'#fff6e0')}});
CERCA.erwten=modela(44,34,['#3f6f22','#5d9a30','#86c044','#b7e070','#e2f7ac'],(x,y)=>{let m=null;for(const[a,b]of[[11,24],[22,26],[33,24],[16,15],[27,15],[22,8]]){const l=luzBola(a,b,6.5,6.5)(x,y);if(l!=null)m=l}return m});
CERCA.rodaja=modela(30,24,RAMPA.salchicha,(x,y)=>enElipse(15,12,13,9.5)(x,y)?(enElipse(15,11,10.5,7)(x,y)?.8:.42):null,{encima:o=>{for(const[x,y]of[[10,9],[17,12],[20,8],[13,14]])o.r(x,y,2,1,'#ffe0c0')}});
const saco=(cuerpo,sombra_,franja,dibujo)=>mk(54,70,o=>{o.p([[6,12],[46,12],[49,66],[4,66]],cuerpo);o.p([[38,12],[46,12],[49,66],[40,66]],sombra_);o.r(5,5,42,9,cuerpo);o.r(5,5,42,2,'#fff');o.r(5,11,42,2,sombra_);o.r(5,30,43,24,franja);dibujo(o)});
CERCA.bloem2=saco('#f4ead8','#d6c6ae','#1c4fa8',o=>{for(let i=0;i<6;i++){o.l(26,50,12+i*6,35,'#ffc62e');o.e(12+i*6,35,2.4,3,'#ffe27a')}});
CERCA.melk=mk(46,72,o=>{o.r(5,22,26,46,'#ffffff');o.r(31,22,10,46,'#c6d8e8');o.p([[5,22],[12,8],[36,8],[41,22]],'#e8f1fb');o.p([[31,22],[30,8],[36,8],[41,22]],'#b3c9dc');o.r(12,3,24,6,'#1c4fa8');o.r(5,38,26,18,'#4f93dd');o.r(31,38,10,18,'#2f6cb4');o.e(18,47,8,6,'#fff');o.e(14,45,2.5,2.5,INK);o.e(22,49,3,2.5,INK)});
CERCA.suiker=mk(40,56,o=>{o.r(5,16,30,36,'#cfe6f0');o.r(8,20,24,30,'#ffffff');o.r(28,18,5,32,'#a9c8d8');o.r(3,6,34,11,'#aebccb');o.r(3,6,34,3,'#f6fafc');for(const x of[8,15,22,29])o.r(x,11,3,2,'#5d6b80');for(let i=0;i<16;i++)o.r(9+hsh(i,2)*20,22+hsh(i,5)*26,1,1,'#b9cfdd')});
CERCA.huevo=modela(40,50,RAMPA.huevo,(x,y)=>luzBola(20,28,16.5,y<28?25:19.5)(x,y));
CERCA.grieta=mk(40,50,o=>{const P=[[3,26],[9,21],[13,29],[19,22],[24,30],[30,22],[37,27]];P.forEach((a,i)=>i&&o.l(...P[i-1],...a,'#6b3d1e',2));o.l(19,22,17,14,'#6b3d1e');o.l(24,30,27,37,'#6b3d1e')},0);
const mitad=arriba=>mk(40,50,o=>{o.g.drawImage(CERCA.huevo,0,0);for(let x=0;x<40;x++){const d=25+(x%8<4?x%4:4-x%4)*1.6;arriba?o.g.clearRect(x,d,1,50):o.g.clearRect(x,0,1,d);if(!arriba)o.r(x,d,1,3,Math.abs(x-20)<16?'#fffdf6':'#00000000')}},0);
CERCA.cascaras=[mitad(1),mitad(0)];
CERCA.yema=modela(34,18,['#d97a12','#f59c1c','#ffbe34','#ffe07a'],luzBola(17,9,10,7),{contorno:0});
// ---------- Herramientas ----------
const mango=(o,x,y,w,h)=>{o.r(x,y,w,h,'#8a4a28');o.r(x,y,2,h,'#c07a48');o.r(x+w-2,y,2,h,'#5e2f18');for(let i=7;i<h-5;i+=11)o.r(x+w/2-1,y+i,2,2,'#f6fafc')};
CERCA.cuchillo=mk(24,96,o=>{o.p([[7,58],[7,14],[10,5],[15,1],[17,6],[17,58]],'#d3dde6');o.p([[7,58],[7,14],[10,5],[11,5],[11,58]],'#ffffff');o.r(15,10,2,48,'#8594a8');o.r(5,57,14,5,'#5d6b80');mango(o,7,62,11,32)});
CERCA.pelador=mk(30,70,o=>{o.r(3,4,24,4,'#aebccb');o.r(3,4,4,18,'#aebccb');o.r(23,4,4,18,'#8594a8');o.r(6,12,18,5,'#f6fafc');o.r(6,15,18,1,'#5d6b80');o.r(11,20,8,8,'#aebccb');mango(o,10,27,10,40)});
CERCA.untador=mk(24,84,o=>{o.p([[6,46],[5,10],[9,2],[17,4],[18,46]],'#d3dde6');o.r(6,10,3,36,'#ffffff');o.e(11,12,6,8,'#ffe27c');o.e(10,10,3,4,'#fff3b8');o.r(8,45,8,4,'#5d6b80');mango(o,7,49,10,33)});
CERCA.cuchara=mk(26,92,o=>{o.e(13,15,11,14,'#b97d47');o.e(12,14,8,11,'#e2b47c');o.e(13,17,6.5,8,'#cf985f');o.r(10,28,6,62,'#b97d47');o.r(10,28,2,62,'#e2b47c');o.r(14,28,2,62,'#7c4a26')});
CERCA.pasapures=mk(52,86,o=>{o.r(21,0,11,34,'#8a4a28');o.r(21,0,3,34,'#c07a48');o.r(25,34,3,18,'#aebccb');o.l(26,50,8,66,'#aebccb',4);o.l(26,50,42,66,'#8594a8',4);for(let i=0;i<5;i++)o.r(5+i*9,64,6,15,i<3?'#d3dde6':'#aebccb');o.r(3,76,46,6,'#f6fafc');o.r(3,80,46,2,'#8594a8')});
CERCA.espatula=mk(40,92,o=>{o.p([[4,2],[36,2],[33,36],[7,36]],'#3f394f');o.p([[4,2],[9,2],[11,36],[7,36]],'#817a96');for(const x of[14,20,26])o.r(x,8,2,20,'#1d1926');o.r(17,35,6,12,'#817a96');mango(o,15,46,10,44)});
CERCA.mano=mk(26,32,o=>{o.r(8,2,6,20,'#fff');o.e(10.5,4,3,3,'#fff');o.r(8,13,15,11,'#fff');o.r(3,15,7,7,'#fff');o.r(6,20,15,8,'#fff');o.r(14,13,1,6,'#b9c4d4');o.r(18,14,1,5,'#b9c4d4');o.r(6,27,15,4,'#e4332e')});
// ---------- Cacharros ----------
// Centros de los huecos de la plancha
const HOYOS=[[35,36],[86,36],[137,36],[35,86],[86,86],[137,86]];
CERCA.tabla=modela(168,98,RAMPA.madera,(x,y)=>{const dx=Math.max(8-x,x-160,0),dy=Math.max(8-y,y-88,0);if(Math.hypot(dx,dy)>7||enElipse(155,13,4,4)(x,y))return null;return y>87?.2:.66+.16*Math.sin(y*.42+Math.sin(x*.05)*2.4)+.05*Math.sin(x*.11+y)},{grano:.1});
CERCA.sarten=mk(178,150,o=>{o.r(81,112,16,38,'#2c2738');o.r(81,112,4,38,'#5a536d');o.r(85,134,8,10,'#1d1926');o.e(89,60,80,56,'#2c2738');o.e(89,57,80,55,'#5a536d');o.e(89,57,77,52,'#3f394f');o.e(89,60,70,46,'#1d1926');o.e(89,62,68,44,'#2c2738');for(let i=0;i<40;i++)o.r(40+hsh(i,1)*96,30+hsh(i,2)*62,3,1,'#3f394f')});
CERCA.cazo=mk(178,116,o=>{o.r(0,34,24,11,'#5d6b80');o.r(154,34,24,11,'#5d6b80');o.r(2,36,20,4,'#aebccb');o.r(156,36,20,4,'#aebccb');o.r(17,34,144,50,'#d2402f');o.e(89,84,72,28,'#d2402f');o.r(17,34,12,56,'#ff8a6a');o.r(141,34,20,54,'#8f2c30');o.e(89,34,72,30,'#f6fafc');o.e(89,35,67,26,'#8594a8');o.e(89,38,65,24,'#5d6b80');for(const x of[52,89,126]){o.e(x,84,6,5,'#fff');o.e(x,79,3,5,'#fff');o.e(x,85,2.5,2,'#ffc62e')}});
CERCA.cuenco=mk(160,108,o=>{o.p([[8,30],[152,30],[138,78],[112,102],[48,102],[22,78]],'#4f93dd');o.p([[8,30],[24,30],[40,80],[58,102],[48,102],[22,78]],'#a9d2f5');o.p([[128,30],[152,30],[138,78],[112,102],[98,102],[122,76]],'#1c4fa8');o.r(52,98,56,6,'#173f88');for(let i=0;i<6;i++){const x=36+i*18;o.l(x,64,x+6,58,'#fff',2);o.l(x+6,58,x+12,64,'#fff',2);o.r(x+5,68,3,3,'#fff')}o.e(80,30,73,27,'#eaf3fb');o.e(80,31,68,23,'#9fc4e6');o.e(80,34,66,20,'#7aa9d6')});
// Cuenco de cristal, para ver hasta dónde llega lo que se echa. anchoCristal: mitad de su hueco a cada altura, desde el fondo
const anchoCristal=h=>Math.round(30+34*Math.sqrt(Math.min(1,h/84)));
CERCA.cristal=mk(150,104,o=>{for(let h=-5;h<90;h++){const w=anchoCristal(Math.max(0,h))+5;o.r(75-w,94-h,w*2,1,'#b9dcea');if(h>=0)o.r(75-w+5,94-h,w*2-10,1,'#e8f5fa')}o.r(75-34,98,68,4,'#9cc7dd');o.r(4,3,142,4,'#ffffff');o.r(4,6,142,2,'#9cc7dd')});
CERCA.horno=mk(178,150,o=>{o.r(3,3,172,144,'#e9eef3');o.r(3,3,172,22,'#cfd9e3');o.r(3,140,172,7,'#9fb0c2');for(const x of[20,42,136,158]){o.e(x,14,7,7,'#5d6b80');o.e(x-1,13,5,5,'#aebccb');o.r(x-1,8,2,6,'#2b1d33')}o.r(64,8,50,12,'#2b1d33');o.r(12,40,154,94,'#5d6b80');o.r(17,45,144,84,'#3a1a16');o.r(26,31,126,5,'#8594a8');o.r(26,31,126,2,'#fff')});
CERCA.bandeja=mk(172,126,o=>{o.r(3,6,166,112,'#2c2738');o.r(3,6,166,4,'#817a96');o.r(3,6,4,112,'#5a536d');o.r(8,11,156,102,'#3f394f');for(const[x,y]of HOYOS){o.e(x,y+1,21,17,'#1d1926');o.e(x,y+2,19,15,'#2c2738');o.r(x-8,y+13,16,1,'#5a536d')}});
// ---------- Lo que se fríe o se hornea ----------
CERCA.pannenkoek=porTostado((rampa,n)=>modela(128,84,rampa,(x,y)=>{const d=Math.hypot((x-64)/61,(y-42)/39)+(hsh(Math.round(Math.atan2(y-42,x-64)*5),4)-.5)*.03;return d>1?null:d>.9?.42:.8-.12*d},{grano:.2,encima:o=>{if(n<.4||n>1.6)return;for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*.8;o.e(64+Math.cos(a)*r*58,42+Math.sin(a)*r*36,3+hsh(i,1)*4,2+hsh(i,2)*2,rampa[1])}}}));
CERCA.poffertje=porTostado(rampa=>modela(42,34,rampa,luzBola(21,17,18,14),{grano:.14}));
CERCA.oliebol=porTostado((rampa,n)=>modela(46,40,rampa,(x,y)=>{const a=Math.atan2(y-20,x-23);return luzBola(23,20,19+1.6*Math.sin(a*5),17+1.4*Math.cos(a*4))(x,y)},{grano:.16,encima:o=>{if(n<1.6)for(const[x,y]of[[16,16],[27,12],[31,24],[19,27],[25,20]])o.r(x,y,3,2,'#4a2416')}}));
CERCA.kibbeling=porTostado(rampa=>modela(48,36,rampa,(x,y)=>{const a=Math.atan2(y-18,x-24);return luzBola(24,18,20+1.2*Math.sin(a*3+1),14.5+1*Math.sin(a*4))(x,y)},{grano:.4}));
CERCA.appeltaart=porTostado(rampa=>mk(124,62,o=>{const r=rampa;o.p([[6,26],[118,26],[106,56],[18,56]],'#8594a8');o.p([[6,26],[20,26],[30,56],[18,56]],'#d3dde6');for(let i=0;i<12;i++)o.l(14+i*9,30,20+i*7.6,55,'#5d6b80');o.e(62,26,58,20,r[1]);o.e(62,24,55,18,r[3]);o.e(62,25,48,14,'#e0a23c');for(let i=-3;i<4;i++){o.l(62+i*15-11,12+Math.abs(i)*1.5,62+i*15+11,38-Math.abs(i)*1.5,r[1],5);o.l(62+i*15-11,11+Math.abs(i)*1.5,62+i*15+11,37-Math.abs(i)*1.5,r[3],3)}for(let i=-3;i<4;i++){o.l(62+i*15+11,12+Math.abs(i)*1.5,62+i*15-11,38-Math.abs(i)*1.5,r[1],5);o.l(62+i*15+11,11+Math.abs(i)*1.5,62+i*15-11,37-Math.abs(i)*1.5,r[2],3)}for(let i=0;i<22;i++){const a=i/22*6.283;o.e(62+Math.cos(a)*55,24+Math.sin(a)*17,4.5,3.5,r[1]);o.e(62+Math.cos(a)*55,23+Math.sin(a)*17,3.5,2.5,r[3])}}));
CERCA.harinaMonte=modela(104,28,RAMPA.harina,(x,y)=>{const u=(x-52)/51,t=14-11*Math.sqrt(Math.max(0,1-u*u))*(1-.25*Math.abs(Math.sin(u*5)));const b=14+12*Math.sqrt(Math.max(0,1-u*u));return Math.abs(u)>1||y<t||y>b?null:.95-.3*(y-t)/(b-t)-(u>.3?(u-.3)*.35:0)},{contorno:0});
CERCA.cubos=[['#cf9f3c','#f8da82','#fff0b5'],['#d9661c','#ffa655','#ffe0b8']].map(([a,b,c])=>mk(20,18,o=>{o.r(3,3,14,12,b);o.r(3,3,14,4,c);o.r(13,7,4,8,a)}));
// ---------- Platos terminados ----------
const loza=(o,w=150,y=58)=>{o.e(w/2,y+4,w/2-3,24,'#9fb0c2');o.e(w/2,y,w/2-3,25,'#ffffff');o.e(w/2,y,w/2-9,20.5,'#4f93dd');o.e(w/2,y,w/2-11,19,'#ffffff');o.e(w/2,y+1,w/2-24,13,'#dfe9f2')};
const pon=(o,s,x,y,w=s.width,h=s.height)=>o.g.drawImage(s,0,0,s.width,s.height,Math.round(x-w/2),Math.round(y-h/2),w,h);
const sopero=(o,caldo,que)=>{o.e(75,84,40,8,'#9fb0c2');o.p([[10,46],[140,46],[112,88],[38,88]],'#ffffff');o.p([[118,46],[140,46],[112,88],[98,88]],'#c4d2e2');for(let i=0;i<9;i++)o.e(36+i*10,70,3,3,'#4f93dd');o.e(75,46,66,20,'#eef4f9');o.e(75,47,60,16,caldo[0]);o.e(75,48,57,14,caldo[1]);que.forEach(f=>f(o))};
const PLATOS={
tosti:n=>mk(150,92,o=>{loza(o,150,62);const s=segunTostado(CERCA.tosti,n);o.g.save();o.g.translate(56,42);o.g.rotate(-.12);o.g.drawImage(s,-42,-38);o.g.restore();o.g.save();o.g.translate(92,46);o.g.rotate(.14);o.g.drawImage(s,-42,-38);o.g.restore()}),
pannenkoek:n=>mk(150,92,o=>{loza(o);for(let i=0;i<4;i++)pon(o,segunTostado(CERCA.pannenkoek,n+(i%2?.1:-.12)),75+(i%2?2:-2),58-i*6,112,40);o.r(66,26,18,10,'#ffe27c');o.r(66,26,18,4,'#fff3b8');o.r(82,28,3,9,'#dba630');}),
erwtensoep:()=>mk(150,96,o=>sopero(o,['#4f7d2a','#6fa03f'],[o=>{for(let i=0;i<16;i++){const x=28+hsh(i,1)*94,y=39+hsh(i,2)*15;o.e(x,y,3,2.4,'#a9d45f');o.r(x-1,y-2,1,1,'#fff')}for(const[x,y]of[[50,46],[78,42],[102,49],[72,54]])pon(o,CERCA.rodaja,x,y,24,15);for(const[x,y]of[[36,48],[92,40],[90,56]])o.r(x,y,8,4,'#ff9f4c')}])),
appeltaart:n=>mk(150,92,o=>{loza(o);pon(o,segunTostado(CERCA.appeltaart,n),75,42)}),
pure:()=>mk(150,92,o=>{loza(o);const m=modela(104,46,RAMPA.patataPelada,(x,y)=>{const c=luzBola(52,30,50,27)(x,y);return c==null||y>42?null:c+.1*Math.sin(x*.4)*Math.cos(y*.5)},{grano:.2,encima:o=>{for(let i=0;i<22;i++)o.r(14+hsh(i,1)*74,12+hsh(i,2)*26,4,2,i%3?'#ff9f4c':'#6fa03f')}});pon(o,m,75,46)}),
stamppot:()=>mk(150,96,o=>{pon(o,platoDe('pure'),75,50);pon(o,CERCA.worst,75,34,104,36)}),
poffertjes:n=>mk(150,92,o=>{loza(o);for(const[x,y]of[[48,46],[76,42],[104,47],[36,58],[63,58],[91,59],[116,60],[62,32],[90,31],[76,22]])pon(o,segunTostado(CERCA.poffertje,n+(x%3-1)*.14),x,y,36,28)}),
kippensoep:()=>mk(150,96,o=>sopero(o,['#c8862a','#e9b550'],[o=>{for(let i=0;i<14;i++){const x=28+hsh(i,1)*94,y=40+hsh(i,2)*14;o.e(x,y,2,1.4,'#fbe2a0')}for(const[x,y]of[[44,46],[104,44],[80,55]]){o.r(x,y,9,5,'#f28630');o.r(x,y,9,2,'#ffc283')}pon(o,CERCA.kip,74,42,54,36);for(const[x,y]of[[58,54],[96,52],[120,48]])o.r(x,y,4,1,'#4ba04c')}])),
kibbeling:n=>mk(150,92,o=>{loza(o);for(const[x,y]of[[46,54],[78,58],[106,52],[60,38],[92,38],[76,26]])pon(o,segunTostado(CERCA.kibbeling,n),x,y);o.p([[118,40],[138,46],[124,62]],'#ffd95a');o.p([[120,44],[134,48],[124,58]],'#fff3a8')}),
oliebol:n=>mk(150,92,o=>{loza(o);for(const[x,y]of[[46,54],[78,58],[108,53],[60,36],[94,36],[77,22]])pon(o,segunTostado(CERCA.oliebol,n),x,y)})};
// n: tostado. Se guarda lo ya dibujado
const PLATO_={},platoDe=(r,n=1)=>PLATO_[r+n]??=PLATOS[r](n);
// El plato en la mesa, con azúcar por encima los que la llevan
const CON_AZUCAR=['appeltaart','poffertjes','oliebol'];
const platoServido=r=>PLATO_[r+'servido']??=CON_AZUCAR.includes(r)?mk(150,92,o=>{const s=platoDe(r),d=s.getContext('2d').getImageData(0,0,150,92).data;o.g.drawImage(s,0,0);for(let i=0;i<520;i++){const x=Math.floor(hsh(i,1)*150),y=Math.floor(hsh(i,2)*hsh(i,3)*62),k=(y*150+x)*4;if(d[k+3]>128&&d[k+2]<150)o.r(x,y,1+(i%3==0),1,'#ffffff')}},0):platoDe(r);
