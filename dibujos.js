// Todos los gráficos se dibujan aquí, píxel a píxel. Luz desde arriba a la izquierda.
const INK='#2b1d33';
const hsh=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const rgb3=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const osc=(k,t=.3)=>hex(mix(rgb3(k),[40,20,86],t)),cla=(k,t=.3)=>hex(mix(rgb3(k),[255,244,205],t));
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
// Da a cada dibujo una arista iluminada arriba a la izquierda, sombra fría abajo a la derecha y un contorno teñido de su propio color
function acabado(g,w,h,ol){const im=g.getImageData(0,0,w,h),d=im.data,s=new Uint8ClampedArray(d),A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[(y*w+x)*4+3]>128,put=(x,y,c)=>{const i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255},get=(x,y)=>{const i=(y*w+x)*4;return[s[i],s[i+1],s[i+2]]};
  const sol=[255,246,205],noche=[38,24,78],tinta=[34,20,44];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(A(x,y)){if(ol===2)continue;let c=get(x,y);if(c[0]+c[1]+c[2]<150)continue;if(!A(x+1,y)||!A(x,y+1))c=mix(c,noche,.26);else if(!A(x+2,y+1)||!A(x+1,y+2))c=mix(c,noche,.11);else if(!A(x-1,y)||!A(x,y-1))c=mix(c,sol,.3);put(x,y,c)}
    else{let n=null,luz=0;if(A(x+1,y)){n=get(x+1,y);luz=1}if(A(x,y+1)){n=get(x,y+1);luz=1}if(A(x-1,y)){n=get(x-1,y);luz=0}if(A(x,y-1)){n=get(x,y-1);luz=0}if(n)put(x,y,mix(mix(n,noche,.55),tinta,luz?.45:.72))}}
  g.putImageData(im,0,0)}
// Sombra proyectada en el suelo, con la forma del dibujo
const SOM=new Map();function sombra(c){let r=SOM.get(c);if(r)return r;const w=c.width,h=c.height,k=.5,q=.3,W=Math.ceil(w+h*k)+2,H=Math.ceil(h*q)+3,o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d'),d=c.getContext('2d').getImageData(0,0,w,h).data;g.fillStyle='#14284a';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=(H-1-y)/q,u=x-v*k,yy=Math.round(h-2-v),xx=Math.round(u);if(yy>=0&&yy<h&&xx>=0&&xx<w&&d[(yy*w+xx)*4+3]>128)g.fillRect(x,y,1,1)}SOM.set(c,o);return o}
function mk(w,h,f,ol=1){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});
  const r=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x|0,y|0,w|0,h|0)};
  const e=(cx,cy,rx,ry,k)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1)r(x,y,1,1,k)};
  const p=(pt,k)=>{const ys=pt.map(a=>a[1]);for(let y=Math.floor(Math.min(...ys));y<Math.max(...ys);y++){const xs=[];for(let i=0;i<pt.length;i++){const[a,b]=pt[i],[c2,d]=pt[(i+1)%pt.length],m=y+.5;if((b<=m)!==(d<=m))xs.push(a+(m-b)/(d-b)*(c2-a))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const s=Math.round(xs[i]);r(s,y,Math.round(xs[i+1])-s,1,k)}}};
  const l=(x0,y0,x1,y1,k,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)r(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,k)};
  const ring=(cx,cy,R,k)=>{for(let a=0;a<64;a++)r(Math.round(cx+Math.cos(a/32*Math.PI)*R),Math.round(cy+Math.sin(a/32*Math.PI)*R),1,1,k)};
  f({r,e,p,l,ring,g});
  if(ol)acabado(g,w,h,ol);
  return c}
const on=(c,w,h,x,y,f)=>mk(w,h,o=>{f(o);o.g.drawImage(c,x,y)},0);
const HOJA=['#123f3d','#1a5a45','#267648','#3f974a','#6dba4d','#a9dc62','#dcf28a'];
function follaje(o,cx,cy,rx,ry,n=46,R=HOJA,sd=1){o.e(cx,cy,rx-1,ry-1,R[0]);const L=[];for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt((i+.5)/n);L.push([cx+Math.cos(a)*r*(rx-3),cy+Math.sin(a)*r*(ry-3),3.1+hsh(i,sd)*1.7])}L.sort((p,q)=>q[1]-p[1]);
  for(const[x,y,r]of L){const l=.5-((x-cx)/rx*.38+(y-cy)/ry*.62),t=Math.max(1,Math.min(4,Math.round(1+l*3.3)));o.e(x,y+1,r,r*.8,R[t-1]);o.e(x-.3,y-.3,r-.8,r*.62,R[t]);o.r(x-r*.45,y-r*.45,2,1,R[t+1]);o.r(x-r*.45+1,y-r*.45-1,2,1,R[t+1]);if(l>.62)o.r(x-r*.2,y-r*.5,1,1,R[6])}}
const I={},S={};   // I: icono de cada palabra; S: sprites del mapa

S.boom=mk(48,60,o=>{o.p([[20,40],[28,40],[29,54],[34,58],[14,58],[19,54]],'#6e4330');o.r(20,40,3,15,'#a06a40');o.r(23,40,2,16,'#87543a');o.r(26,42,2,13,'#4f2d2c');o.r(21,46,1,5,'#c08a52');o.r(20,38,9,5,'#3a2430');follaje(o,24,23,21,19,62)},2);
S.pino=mk(34,54,o=>{o.r(15,45,5,8,'#5d3930');o.r(15,45,2,8,'#8a5a3e');for(const[y,w]of[[47,15],[38,13],[29,10],[20,8],[12,5]]){for(let x=-w;x<=w;x++){const h=Math.round((1-Math.abs(x)/w)*11)+(x&1);o.r(17+x,y-h,1,h+(Math.abs(x)%4<2?2:0),x<-w*.35?'#2d7d57':x<w*.25?'#216650':'#174e48');if(h>3&&x<w*.3&&hsh(x,y)<.6)o.r(17+x,y-h,1,2,x<0?'#7cc268':'#469a5c')}o.r(17-w+2,y+2,w*2-4,1,'#10383d')}},2);
const LAD={rojo:['#a8483c','#b9543f','#c8644a','#9a3e38'],ocre:['#d69a48','#e0a954','#ecbb68','#c88a3f'],azul:['#566690','#616fa0','#6d7dae','#4b5a82'],rosa:['#cf755e','#dc866a','#e59a7c','#bf6654']};
function muro(o,x,y,w,h,k,en=()=>1){const[a,b,c,d]=LAD[k],m=hex(mix(rgb3(d),[40,24,70],.28));for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(!en(x+i,y+j))continue;const r=(j/4)|0,off=(r&1)*4,bx=((i+off)/8)|0,l=(i+off)%8,q=j%4;o.r(x+i,y+j,1,1,q==3||l==7?m:q==0?hex(mix(rgb3([a,b,c][hsh(bx,r,3)*3|0]),[255,240,200],.16)):[a,a,b,b,c,d][hsh(bx,r,5)*6|0])}}
function tejas(o,pt,R=['#7c2a35','#a53a37','#c9503b','#e4704a','#f5a06a']){const c=mk(140,70,q=>q.p(pt,'#fff'),0).getContext('2d').getImageData(0,0,140,70).data;let y0=1e9,y1=0;for(const p of pt){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}for(let y=y0;y<y1;y++)for(let x=0;x<140;x++)if(c[(y*140+x)*4+3]>128){const f=((y-y0)/5)|0,q=(y-y0)%5,l=(x+(f&1)*3)%6,u=1-(y-y0)/(y1-y0),t=hsh((x+(f&1)*3)/6|0,f,8);let k=q==4||(q==3&&(l==0||l==5))?0:q==0?3:l==5?1:2;if(k==2&&t<.22)k=1;if(k==2&&t>.86)k=3;if(q==0&&u>.62&&t>.4)k=4;o.r(x,y,1,1,R[k])}}
const ventana=(o,x,y,w,h,{sh,luz=1,flor}={})=>{if(sh){for(const X of[x-5,x+w+1]){o.r(X,y,4,h,sh);o.r(X,y,1,h,hex(mix(rgb3(sh),[255,255,255],.35)));for(let j=2;j<h-1;j+=3)o.r(X+1,y+j,2,1,hex(mix(rgb3(sh),[20,10,50],.35)))}}o.r(x-1,y-2,w+2,2,'#f6e3c0');o.r(x-1,y-1,w+2,1,'#c9a98a');o.r(x,y,w,h,'#fff8e8');o.r(x+1,y+1,w-2,h-2,'#27496f');o.r(x+1,y+1,w-2,2,'#1b3557');o.p([[x+1,y+h-2],[x+w*.6,y+1],[x+w-1,y+1],[x+w*.45,y+h-1],[x+1,y+h-1]],'#3f78a8');o.p([[x+1,y+h*.55],[x+w*.4,y+1],[x+w*.6,y+1],[x+1,y+h*.8]],'#8fd0ea');if(luz){o.r(x+1,y+1,2,h-3,'#fbe3c4');o.r(x+w-3,y+1,2,h-3,'#e2b99a')}o.r(x+(w>>1),y,1,h,'#fff8e8');o.r(x,y+(h>>1),w,1,'#fff8e8');o.r(x-2,y+h,w+4,2,'#f6e3c0');o.r(x-2,y+h+1,w+4,1,'#b08a74');if(flor){o.r(x-2,y+h,w+4,4,'#8a5433');o.r(x-2,y+h,w+4,1,'#c0834f');for(let i=0;i<w+3;i+=2){o.r(x-2+i,y+h-3+(i%4?1:0),2,3,i%4?'#2f8f45':'#5cbb4a');o.r(x-2+i,y+h-3-(i%3?0:1),2,2,['#ff6b7d','#fff','#ffd24a'][i%3])}}};
function house(k,trim,door,sh,ivy){return mk(80,120,o=>{
  o.r(54,6,10,22,'#8d4a44');o.r(54,6,3,22,'#b0655a');o.r(52,4,14,3,'#d8c3ae');o.r(52,6,14,1,'#8f7a78');
  const top=y=>y>=48?0:Math.ceil((48-y)/8),en=(x,y)=>{const i=top(y);return x>=5+i*6&&x<75-i*6&&y>6};
  muro(o,5,7,70,111,k,en);for(let y=7;y<118;y++)for(let x=64;x<75;x++)if(en(x,y)&&y>48&&(x>68||bay(x,y)<.5))o.r(x,y,1,1,'#1e143c30');
  for(let i=0;i<6;i++){const X=4+i*6,Y=46-i*8+(i==5?1:0),W=i==5?20:8;for(const q of i==5?[30]:[X,80-X-W]){o.r(q,Y,W,4,trim);o.r(q,Y,W,1,'#fffdf4');o.r(q,Y+3,W,1,'#b99f92')}}
  o.r(5,76,70,2,trim);o.r(5,78,70,1,'#1e143c40');o.r(37,13,6,2,'#5d3930');o.r(39,15,2,3,'#3a2430');
  ventana(o,34,24,12,14,{luz:0});ventana(o,15,53,14,18,{sh});ventana(o,51,53,14,18,{sh});
  o.r(12,80,24,38,trim);o.r(12,80,24,2,'#fffdf4');o.r(14,82,20,4,'#27496f');o.p([[15,86],[20,82],[27,82],[22,86]],'#5fa2c8');o.r(14,87,20,31,osc(door,.35));o.r(15,88,18,30,door);o.r(15,88,2,30,cla(door,.35));o.r(18,91,12,8,'#ffe9a8');o.r(18,91,12,1,'#fff');o.r(24,91,1,8,door);o.r(18,103,5,11,'#00000028');o.r(26,103,5,11,'#00000028');o.r(31,102,1,3,'#ffd24a');
  o.r(8,115,32,4,'#c7bdb6');o.r(8,115,32,1,'#ebe4da');o.r(8,85,2,3,'#3a3346');o.r(7,88,4,6,'#ffe27a');o.r(8,88,1,5,'#fffbe0');
  ventana(o,46,86,21,19,{flor:1});
  if(ivy)for(let i=0;i<70;i++){const u=hsh(i,4),v=hsh(i,9),x=68+u*6-(v>.6?u*8:0),y=116-v*66;o.r(x,y,3,2,HOJA[1+i%3]);if(i%3==2)o.r(x,y,1,1,HOJA[5])}
})}
S.huis1=house('rojo','#f6e3c0','#1f6b57','#2f8068',1);S.huis2=house('ocre','#fff4dc','#2859a6','#3468b8');S.huis3=house('azul','#fff4dc','#d2502f','#dfe5f2');S.huis4=house('rosa','#f6e3c0','#4a3a5c','#5b8f4a',1);
S.fiets=mk(42,28,o=>{const w='#352b3d';for(const x of[10,31]){o.ring(x,18,7,w);o.ring(x,18,6,'#6b6475');for(let a=0;a<4;a++)o.l(x-4+a*2,14,x+4-a*2,22,'#c8ccd6');o.r(x-1,17,2,2,w)}o.l(10,18,16,9,'#e4572e',2);o.l(16,9,28,9,'#e4572e',2);o.l(28,9,20,18,'#e4572e',2);o.l(20,18,10,18,'#b93a20',1);o.l(16,9,20,18,'#e4572e',1);o.l(28,5,31,18,'#e4572e',1);o.r(12,6,8,3,'#5d3a2c');o.r(25,3,7,2,'#5d3a2c');o.r(29,6,9,6,'#c79556');o.r(29,8,9,1,'#9b6b38');o.r(18,17,4,4,'#c8ccd6')},0);
S.hond=[0,1].map(f=>mk(32,26,o=>{o.l(5,11,2,f?5:8,'#a9682f',3);o.e(13,14,9,5.5,'#c98645');o.e(12,12,7,3,'#e3a963');for(const x of[6,10,16,20])o.r(x,17,3,7,x%4?'#a9682f':'#c98645');o.r(5,23,16,1,'#fff');o.e(23,9,6,6,'#c98645');o.e(27,11,3.4,2.6,'#f6e3c6');o.r(29,9,2,2,INK);o.r(24,7,2,2,INK);o.e(19,9,2.5,5,'#80481f');o.r(18,14,8,2,'#2f74d0');o.r(25,14,3,2,'#ff6f7d')}));
S.kat=[0,1].map(f=>mk(28,22,o=>{const a='#6a6680',b='#918da8',c='#4b4760';o.e(12,14,9,5.5,a);o.e(11,12,7,3,b);for(let i=0;i<3;i++)o.r(8+i*4,9,2,4,c);o.p([[17,8],[17,1],[21,5]],a);o.p([[22,5],[26,1],[26,8]],a);o.e(21.5,9,5.5,5,a);o.e(21,8,4,3,b);o.r(18,9,3,1,INK);o.r(23,9,3,1,INK);o.r(21,11,2,1,'#ff9aa8');o.e(21.5,12,2,1.2,'#eee');o.l(3,16,f?7:9,19,c,3);o.r(17,17,6,2,'#eee')}));
const blo=(o,x,y,k,m='#ffd24a')=>{o.r(x-1,y-3,3,7,k);o.r(x-3,y-1,7,3,k);o.r(x-1,y-1,3,3,m)};
S.bloem=mk(32,24,o=>{for(const[x,y]of[[6,9],[14,6],[22,10],[27,7],[10,14],[19,15]])o.l(x,y,16+(x-16)*.6,22,'#2f8f45',1);o.e(16,20,12,3,'#2f8f45');for(let i=0;i<7;i++)o.l(5+i*3.6,16,5+i*3.6+(i%2?1:-1),21,'#7dcc52');for(const[x,y]of[[6,8],[14,5],[22,9],[27,6],[10,13],[19,14]])blo(o,x,y,(x%2)?'#ff7a8d':'#e6304a')});
S.bank=mk(46,26,o=>{for(const x of[7,35]){o.r(x,4,3,20,'#4a5a58');o.r(x-2,22,7,2,'#4a5a58')}for(const[y,k]of[[4,'#e0a052'],[9,'#c98642']]){o.r(3,y,40,4,k);o.r(3,y,40,1,'#f7c77c')}o.r(2,15,42,5,'#c98642');o.r(2,15,42,2,'#f7c77c');o.r(2,19,42,1,'#8a5433')});
S.lantaarn=mk(18,48,o=>{o.r(8,14,3,30,'#2f4a4c');o.r(8,14,1,30,'#5e8584');o.r(6,41,7,4,'#2f4a4c');o.r(4,44,11,2,'#2f4a4c');o.r(5,17,9,1,'#2f4a4c');o.p([[5,5],[14,5],[12,14],[7,14]],'#ffe27a');o.r(7,6,2,7,'#fffbe0');o.r(4,3,11,2,'#2f4a4c');o.r(7,1,5,2,'#2f4a4c')});
S.eend=[0,1].map(f=>mk(26,22,o=>{const y=f;o.p([[2,8+y],[7,11+y],[5,15+y]],'#f4f0e4');o.e(11,13+y,8,4.6,'#f4f0e4');o.e(10,12+y,5,2.6,'#c9b8a0');o.e(18,6+y,4.4,4.4,'#1f8a5d');o.r(15,10+y,6,2,'#fff');o.r(15,3+y,3,2,'#58c98e');o.r(21,6+y,4,2,'#ffab2e');o.r(19,5+y,1,2,INK);o.r(2,18,20,1,'#bfeaf6');o.r(6,20,12,1,'#8fd3ea')}));
S.bord=mk(38,34,o=>{o.r(17,18,4,15,'#8a5433');o.r(17,18,1,15,'#b27a48');o.r(2,3,34,17,'#1c4fa8');o.r(2,3,34,1,'#5b8be0');o.r(3,4,32,15,'#fff');o.r(4,5,30,13,'#1c4fa8');
  let x=6;for(const c of['101110101','111010111','101010111','111010010','111100111'].slice(0,0))x+=4;for(let i=0;i<3;i++)o.r(8,8+i*3,[14,11,8][i],1,'#fff');o.p([[25,14],[29,7],[33,14]],'#fff');o.r(28,13,2,3,'#fff')});
I.water=mk(40,30,o=>{o.e(20,16,18,12,'#dfc68c');o.e(20,16,16,10,'#2c8fce');o.e(18,14,11,6,'#54b9e4');for(const[x,y,w]of[[10,11,7],[20,14,9],[13,18,8],[24,20,6]])o.r(x,y,w,1,'#d8f5fc')});
// Puente
const tabla=(o,x,y,w,h)=>{for(let j=0;j<h;j++){const f=(j/5)|0,q=j%5;for(let i=0;i<w;i++){const t=hsh((i+f*7)>>4,f,2);let k=q==4?0:q==0?4:t<.35?1:t<.75?2:3;if(q==2&&hsh(i>>2,f,3)<.18)k=Math.max(1,k-1);o.r(x+i,y+j,1,1,['#5d3930','#96603a','#a87044','#ba8250','#dca768'][k])}}};
S.deck=mk(52,80,o=>{tabla(o,2,0,48,80);for(const x of[0,46]){o.r(x,0,6,80,'#cfd8e0');o.r(x,0,2,80,'#fff');o.r(x+4,0,2,80,'#8f9db0');for(let y=2;y<80;y+=13){o.r(x-1,y,8,4,'#fff');o.r(x,y+4,6,1,'#71809a')}}o.r(6,0,3,80,'#14284a40')},0);
S.gate=mk(64,58,o=>{for(const x of[3,55]){o.r(x,10,6,46,'#f2f5f7');o.r(x+4,10,2,46,'#a9b6c0');o.r(x-1,52,8,4,'#8a94a0')}o.r(1,8,62,6,'#f2f5f7');o.r(1,12,62,2,'#a9b6c0');o.r(8,2,3,8,'#f2f5f7');o.r(53,2,3,8,'#f2f5f7');o.r(5,1,54,3,'#f2f5f7');o.r(28,8,8,6,'#e4572e')});
S.raised=mk(52,44,o=>{tabla(o,2,2,48,40);o.r(1,1,4,42,'#e9edf0');o.r(47,1,4,42,'#e9edf0');for(let x=2;x<50;x+=8){o.r(x,32,4,5,'#e4332e');o.r(x+4,32,4,5,'#fff')}});
I.brug=mk(64,52,o=>{o.r(0,34,64,16,'#2c8fce');o.r(4,39,10,1,'#d8f5fc');o.r(48,44,11,1,'#d8f5fc');o.r(2,30,60,6,'#a7713f');o.r(2,30,60,2,'#cb9659');for(const x of[12,48]){o.r(x,8,4,34,'#f2f5f7')}o.r(6,5,52,5,'#f2f5f7');o.l(8,9,3,30,'#a9b6c0');o.l(55,9,60,30,'#a9b6c0')});
// Molino y aspas
S.molen=mk(66,96,o=>{const cu=(y,a,b)=>a+(b-a)*((y-30)/64);
  for(let y=30;y<66;y++){const w=cu(y,11,16);for(let x=-w|0;x<w;x++){const u=x/w,r=(y/4)|0,q=y%4,t=hsh((x+(r&1)*2)>>2,r,6);let k=u<-.45?3:u<.1?2:u<.55?1:0;if(q==3&&t<.75)k=Math.max(0,k-1);if(q==0&&t>.72)k=Math.min(4,k+1);o.r(33+x,y,1,1,['#4a2f33','#6a4538','#8a5f43','#a97d53','#cba36c'][k])}}
  muro(o,14,66,38,28,'rojo',(x,y)=>Math.abs(x-33)<cu(y,11,18.5));for(let y=66;y<94;y++)for(let x=40;x<53;x++)if(Math.abs(x-33)<cu(y,11,18.5)&&(x>45||bay(x,y)<.55))o.r(x,y,1,1,'#1e143c40');
  o.r(5,60,56,2,'#a8683f');o.r(5,62,56,3,'#7b4c2c');o.r(5,60,56,1,'#d99a5c');for(let x=8;x<60;x+=8)o.r(x,65,2,5,'#5d3930');for(let x=6;x<61;x+=6)o.r(x,52,2,8,'#fff4dc');o.r(5,51,56,2,'#fff4dc');o.r(5,56,56,1,'#d8c3ae');
  o.p([[18,31],[21,19],[27,13],[39,13],[45,19],[48,31]],'#1f5a50');o.p([[19,30],[22,20],[27,14],[35,14],[33,30]],'#2f7a62');o.p([[21,28],[23,20],[27,15],[30,15],[27,28]],'#58a47c');for(let y=17;y<30;y+=4)o.r(20,y,26,1,'#17463f');o.r(17,30,32,2,'#fff4dc');
  o.r(26,74,14,20,'#f6e3c0');o.r(28,76,10,18,'#1f6b57');o.r(28,76,2,18,'#4b9a80');o.r(33,76,1,18,'#12473a');o.r(35,85,1,2,'#ffd24a');ventana(o,28,40,10,9);o.r(24,92,18,2,'#c7bdb6')});
S.aspas=[...Array(12)].map((_,f)=>mk(92,92,o=>{for(let k=0;k<4;k++){const a=(f/12+k)*Math.PI/2,c=Math.cos(a),s=Math.sin(a),q=(u,v)=>[46+c*u-s*v,46+s*u+c*v];o.p([q(10,1),q(43,1),q(43,10),q(10,9)],'#fff4dc');o.p([q(10,6),q(43,7),q(43,10),q(10,9)],'#dcc3a2');for(let u=14;u<43;u+=6)o.l(...q(u,1),...q(u,9),'#b48a5c');o.l(...q(0,0),...q(44,0),'#7b4c2c',2)}o.e(46,46,4,4,'#ffc62e')}));
I.molen=on(S.molen,100,114,17,18,()=>{});I.molen.getContext('2d').drawImage(S.aspas[4],4,0);
// Escuela
const TINY={S:'111100111001111',C:'111100100100111',H:'101101111101101',O:'111101101101111',L:'100100100100111'};
S.school=mk(140,122,o=>{
  muro(o,58,20,24,34,'rosa');o.r(76,20,6,34,'#1e143c38');for(const x of[57,81])o.r(x,20,2,34,'#f6e3c0');tejas(o,[[52,21],[70,2],[88,21]],['#173f58','#22607f','#2f7fa0','#52a8c0','#8fd6da']);o.r(69,0,2,4,'#ffd24a');o.r(51,20,38,2,'#fff4dc');
  o.e(70,34,8.5,8.5,'#5d3930');o.e(70,34,7.5,7.5,'#fff8e8');o.e(71,35,6,6,'#f0dfc6');o.e(69.5,33.5,6,6,'#fff8e8');o.r(69,29,2,6,INK);o.r(70,34,5,1,INK);
  tejas(o,[[3,70],[17,42],[123,42],[137,70]],['#173f58','#22607f','#2f7fa0','#52a8c0','#8fd6da']);o.r(16,40,108,3,'#8fd6da');o.r(16,42,108,1,'#22607f');
  for(const x of[28,102]){muro(o,x,48,12,14,'rosa');tejas(o,[[x-3,50],[x+6,40],[x+15,50]],['#173f58','#22607f','#2f7fa0','#52a8c0','#8fd6da']);ventana(o,x+2,52,8,8,{luz:0})}
  o.r(3,69,134,4,'#fff4dc');o.r(3,72,134,1,'#b08a74');muro(o,8,73,124,46,'rosa');o.r(8,73,124,2,'#1e143c50');o.r(8,112,124,8,'#9b8f96');for(let x=8;x<132;x+=9)o.r(x,112,8,7,x%2?'#b1a6aa':'#a59aa0');o.r(8,112,124,1,'#cfc5c4');
  for(const x of[14,34,94,114])ventana(o,x,80,13,20);
  o.r(55,74,30,46,'#f6e3c0');o.r(55,74,30,2,'#fffdf4');o.r(58,84,24,36,'#12473a');o.r(59,85,11,35,'#1f6b57');o.r(71,85,10,35,'#1a5c4b');o.r(59,85,2,35,'#4b9a80');for(const x of[62,73]){o.r(x,88,6,12,'#ffe9a8');o.r(x,88,6,1,'#fff');o.r(x+3,88,1,12,'#1f6b57')}o.r(68,103,1,3,'#ffd24a');o.r(72,103,1,3,'#ffd24a');o.r(52,118,36,3,'#d8d0c8');
  o.r(53,71,34,10,'#2b1d33');o.r(54,72,32,8,'#3d2a4a');[...'SCHOOL'].forEach((c,i)=>[...TINY[c]].forEach((b,j)=>+b&&o.r(58+i*4+j%3,74+(j/3|0),1,1,'#ffe27a')));
  for(const x of[10,46,90,126])for(let i=0;i<7;i++){o.r(x+hsh(i,x)*9-4,113+hsh(x,i)*5,3,2,['#1a5a45','#3f974a','#6dba4d'][i%3])}});
// Productos del mercado
I.kaas=mk(30,24,o=>{o.e(14,14,12,8,'#d99a1e');o.e(14,10,12,7,'#ffc62e');o.e(12,8,8,3.5,'#ffe27a');o.p([[14,10],[29,6],[29,14],[16,18]],'#00000000');o.p([[14,10],[26,12],[22,21],[14,21]],'#fff0a6');o.r(17,13,3,3,'#e0a92e');o.r(20,17,2,2,'#e0a92e');o.r(5,9,5,3,'#e4332e')});
I.brood=mk(34,22,o=>{o.e(17,13,15,7,'#9c5a26');o.e(17,11,14,6.5,'#cf8a3e');o.e(15,9,10,3.5,'#eeb566');for(const x of[9,15,21])o.l(x,14,x+4,6,'#fff0cc',2)});
I.appel=mk(24,26,o=>{o.e(8,15,6.5,8,'#c81f35');o.e(15,15,6.5,8,'#c81f35');o.e(9,13,5.5,6.5,'#ef3f4c');o.r(6,10,3,4,'#ffc2c0');o.r(11,3,2,6,'#6b412d');o.e(16,5,4,2.2,'#5cbb4a')});
I.vis=mk(36,20,o=>{o.p([[25,10],[34,3],[34,17]],'#4d86b0');o.e(15,10,13,7,'#6fa9cf');o.e(14,12.5,11,4,'#e2f1f7');o.p([[12,4],[20,1],[20,5]],'#4d86b0');o.r(6,8,3,3,'#fff');o.r(7,9,2,2,INK);o.l(11,6,12,14,'#4d86b0');for(let i=0;i<4;i++)o.r(15+i*3,8+(i%2)*2,2,1,'#3c6d94')});
I.melk=mk(20,30,o=>{o.r(7,2,6,5,'#2f74d0');o.p([[7,7],[13,7],[17,13],[3,13]],'#e8f1fb');o.r(3,13,14,15,'#fff');o.r(14,13,3,15,'#c4d2e2');o.r(3,17,14,6,'#2f74d0');o.r(6,19,3,2,'#fff');o.r(10,18,3,3,'#fff')});
I.ei=mk(20,24,o=>{o.e(10,13,7.5,9,'#e2b48c');o.e(9,12,6.4,8,'#f7d9b8');o.e(7,8,2.5,3,'#fff5e8')});
// Géneros a la escala del personaje (16 × 32): una pieza mide como su mano o su cabeza, nunca más
const M={};
M.kaas=mk(12,10,o=>{o.e(6,5.5,4.6,3.4,'#e0a126');o.e(6,4.6,4.6,2.6,'#ffc62e');o.r(4,3,3,2,'#e4332e')});
M.brood=mk(14,9,o=>{o.e(7,4.7,5.6,3,'#d18c40');for(const x of[4,7,10])o.r(x,3,1,3,'#fff0cc')});
M.appel=mk(8,9,o=>{o.e(4,5.2,2.8,2.8,'#e0304a');o.r(4,1,1,2,'#6b412d');o.r(5,1,1,1,'#5cbb4a')});
M.vis=mk(15,8,o=>{o.p([[9,4],[13,1],[13,7]],'#4d86b0');o.e(6,4,4.6,2.6,'#7fb6da');o.r(3,5,6,1,'#e8f5fa');o.r(3,3,1,1,INK)});
M.melk=mk(7,13,o=>{o.r(2,1,3,2,'#2f74d0');o.r(1,4,5,8,'#fff');o.r(2,3,3,1,'#fff');o.r(1,6,5,3,'#2f74d0')});
M.ei=mk(7,8,o=>{o.e(3.5,4,2.2,2.8,'#f7d9b8')});
const caja=(o,x,y,w,h=6)=>{o.r(x,y,w,h,INK);o.r(x+1,y+1,w-2,h-2,'#d99a5c');o.r(x+1,y+(h>>1),w-2,1,'#8a5433')};
const genero=(o,it)=>{const d=(x,y)=>o.g.drawImage(M[it],x,y),m=M[it],fila=(n,x0,dx,base)=>{for(let i=0;i<n;i++)d(Math.round(x0+i*dx),base-m.height)};
  if(it=='kaas'){fila(3,8,10,29);fila(3,6,11,41);fila(2,12,11,35)}
  if(it=='brood'){fila(2,9,14,29);fila(2,9,14,36);fila(3,4,12,41)}
  if(it=='vis'){fila(2,8,15,29);o.r(5,34,36,7,INK);o.r(6,35,34,5,'#dff3fb');fila(2,8,15,37);fila(2,8,15,41)}
  if(it=='melk'){fila(4,8,8,31);fila(5,6,7,41)}
  if(it=='appel'||it=='ei'){const w=it=='appel'?6:5;fila(it=='appel'?5:6,8,w,30);for(const x of[5,24]){fila(3,x,w-.5,34);fila(2,x+3,w-.5,31);fila(3,x+1,w-.5,37);caja(o,x,35,18,6)}}};
const stall=(it,a,b)=>mk(46,62,o=>{const oa=k=>hex(mix(rgb3(k),[60,20,80],.28)),cl=k=>hex(mix(rgb3(k),[255,255,240],.4));o.r(4,16,3,44,'#6e4330');o.r(4,16,1,44,'#a06a40');o.r(39,16,3,44,'#6e4330');o.r(7,18,32,24,'#3a2430');o.r(7,18,32,5,'#271828');o.r(9,28,28,1,'#5d3930');
  o.r(2,42,42,18,'#a8683f');for(let i=0;i<6;i++){const x=2+i*7;o.r(x,43,6,16,['#b8784a','#a8683f','#c08450'][i%3]);o.r(x,43,1,16,'#d99a5c');o.r(x+6,43,1,16,'#6e4330');o.r(x+2,48+(i%3)*3,2,1,'#8a5433')}o.r(1,39,44,4,'#e6b06c');o.r(1,39,44,1,'#ffdf9c');o.r(1,43,44,1,'#6e4330');
  for(let i=0;i<6;i++){const x=2+i*7,k=i%2?a:b;for(let y=3;y<16;y++)o.r(x,y,7,1,y<6?cl(k):y>12?oa(k):k);o.r(x+6,4,1,12,oa(k));o.e(x+3.5,16,3.5,3.4,k);o.r(x+1,18,5,1,oa(k))}o.r(1,2,44,2,'#e6b06c');o.r(1,3,44,1,'#a8683f');
  genero(o,it)});
S.kaas=stall('kaas','#ffc62e','#fff');S.brood=stall('brood','#e4572e','#fff');S.appel=stall('appel','#3f9a45','#fff');S.vis=stall('vis','#2f74d0','#fff');S.melk=stall('melk','#58b4d8','#fff');S.ei=stall('ei','#e87fa0','#fff');
S.koe=[0,1].map(f=>mk(48,36,o=>{for(const x of[9,14,27,32])o.r(x,22,4,12,x%2?'#d9d5da':'#fff');for(const x of[9,14,27,32])o.r(x,31,4,3,'#4a3f52');o.e(21,17,15,8.5,'#fff');o.e(15,14,6,5,'#3a3042');o.e(28,18,5,4.5,'#3a3042');o.r(8,23,28,2,'#d9d5da');o.e(24,25,4,2.4,'#ffa9b4');o.l(6,13,f?3:5,24,'#d9d5da');o.r(f?2:4,24,3,4,'#3a3042');const h=f?1:0;o.r(33,4+h,2,4,'#e8d9b0');o.r(42,4+h,2,4,'#e8d9b0');o.e(38.5,13+h,5.5,7,'#fff');o.r(35,7+h,3,6,'#3a3042');o.r(30,8+h,4,3,'#3a3042');o.r(43,8+h,3,3,'#3a3042');o.e(38.5,18+h,5,3.2,'#ffa9b4');o.r(36,17+h,1,2,'#a85265');o.r(40,17+h,1,2,'#a85265');o.r(36,11+h,2,2,'#111');o.r(41,11+h,2,2,'#111')}));
S.schaap=[0,1].map(f=>mk(36,28,o=>{for(const x of[9,13,20,24])o.r(x,19,3,7,'#4a3f52');for(const[x,y]of[[8,13],[12,9],[18,8],[23,11],[22,16],[15,17],[9,16]])o.e(x,y,5.5,5,'#dcd6cc');for(const[x,y]of[[9,12],[13,8],[18,7],[21,12],[14,14]])o.e(x,y-1,4,3.4,'#fffdf5');const h=f?1:0;o.e(28,13+h,4.5,5.5,'#4a3f52');o.r(22,11+h,4,2,'#4a3f52');o.e(27,8+h,4,2.4,'#fffdf5');o.r(27,12+h,1,2,'#fff');o.r(30,12+h,1,2,'#fff')}));
S.boot=[0,1].map(f=>mk(66,44,o=>{const y=f;o.p([[2,24+y],[64,24+y],[56,38+y],[10,38+y]],'#a32f2b');o.p([[2,24+y],[64,24+y],[62,28+y],[4,28+y]],'#fff');o.p([[8,34+y],[58,34+y],[56,38+y],[10,38+y]],'#7a2126');o.r(16,12+y,26,12,'#fff3e2');o.r(14,9+y,30,4,'#1f6b57');for(const x of[19,28])o.r(x,15+y,6,5,'#3d6f9e'),o.r(x,15+y,3,2,'#8ec9ea');o.r(48,3+y,2,21,'#8a5433');o.r(50,4+y,9,2,'#e4332e');o.r(50,6+y,9,2,'#fff');o.r(50,8+y,9,2,'#2f5bb0');o.r(4,40,56,1,'#bfeaf6')}));
const tul=(o,x,y,k,l)=>{o.r(x,y,1,7,'#2f8f45');o.r(x-2,y+3,1,4,'#5cbb4a');o.r(x+2,y+2,1,5,'#2f8f45');o.r(x-2,y-4,5,5,k);o.r(x-2,y-6,1,2,k);o.r(x,y-6,1,2,k);o.r(x+2,y-6,1,2,k);o.r(x-2,y-4,1,4,l)};
I.tulp=mk(24,36,o=>{o.r(11,16,2,18,'#2f8f45');o.p([[11,34],[3,18],[8,24]],'#5cbb4a');o.p([[13,34],[21,16],[16,24]],'#2f8f45');o.p([[5,3],[9,8],[12,2],[15,8],[19,3],[19,13],[15,18],[9,18],[5,13]],'#ffc62e');o.p([[5,3],[9,8],[9,18],[5,13]],'#ffe27a');o.p([[15,8],[19,3],[19,13],[15,18]],'#e59a1c')});
S.tulp=mk(144,82,o=>{const K=[['#ef3f4c','#ff8c8c'],['#ffc62e','#fff0a6'],['#e667a8','#ffb5da'],['#ff8a2b','#ffc48a'],['#8b57c9','#c5a0ee']];for(let r=0;r<5;r++){const y=14+r*15;o.r(1,y+4,142,6,'#6b412d');for(let x=5;x<141;x+=6)tul(o,x+(r%2)*2,y+(hsh(x,r)<.5?1:0),...K[r])}},0);
I.wafel=I.wafel||mk(16,16,o=>{o.e(8,8,6.5,6.5,'#a7642a');o.e(8,8,5.5,5.5,'#e0a052');for(let i=-3;i<4;i+=3){o.l(8+i,3,8+i,12,'#a7642a');o.l(3,8+i,12,8+i,'#a7642a')}});
S.wafel=mk(11,11,o=>{o.e(5.5,5.5,4.4,4.4,'#e0a052');for(const i of[3,5,7]){o.r(i,2,1,7,'#a7642a');o.r(2,i,7,1,'#a7642a')}});
S.hek=mk(34,20,o=>{for(const x of[3,16,29]){o.r(x,2,3,16,'#fff');o.r(x+2,2,1,16,'#b9c4cc')}o.r(1,5,32,3,'#fff');o.r(1,11,32,3,'#fff');o.r(1,13,32,1,'#b9c4cc')});
S.steen=mk(24,18,o=>{o.e(12,11,10,6,'#8d8794');o.e(11,9,8,4.4,'#b8b3bd');o.e(8,7,3,2,'#dcd8de')});
S.riet=mk(18,26,o=>{for(let i=0;i<6;i++){o.l(3+i*2.4,24,1+i*3,7+(i%3)*3,'#4b9a3e');if(i%2)o.r(i*3,3+(i%3)*3,2,6,'#7b4c2c')}},0);
I.boek=mk(16,16,o=>{o.r(2,2,12,12,'#1c4fa8');o.r(4,2,1,12,'#0f3272');o.r(6,4,6,4,'#fff');o.r(3,13,11,1,'#fff')});
for(const k of['boom','bloem','bank','lantaarn','bord','school','fiets'])I[k]=S[k];
for(const k of['hond','kat','eend','koe','schaap','boot'])I[k]=S[k][0];I.huis=S.huis1;

// Personas de 16 x 32: dir 0 frente, 1 espalda, 2 derecha, 3 izquierda; f 0 quieto, 1 y 2 apoyos, 3 y 4 el pie que pasa. La izquierda es el perfil girado con la luz recolocada: siempre viene de la izquierda.
function person(p,dir,fr){const f=fr>2?0:fr;return mk(16,32,q0=>{const zi=dir==3,o=zi?{r:(x,y,w,h,k)=>q0.r(16-(x|0)-(w|0),y,w,h,k)}:q0,LZ=(x,y,w,h,k)=>q0.r(x,y,w,h,k);
  const mano=p.guantes||p.skin,k0=p.nino?4:0,b=f?1:0,{skin:sk,coat:c,leg:l,shoe:z,hair:h}=p,s2=p.skin2,c2=zi?p.coat3:p.coat2,c3=zi?p.coat2:p.coat3,l2=osc(l),h1=p.hair2,h0=osc(h,.35),lado=dir>1,atr=dir==1;
  // piernas
  const pie=(x,up,k)=>{const y=21+k0,H=8-up-k0,pl=p.corto?sk:l;o.r(x,y,3,H,k?osc(pl):pl);o.r(zi?x+2:x,y,1,H,k?osc(pl):cla(pl,.18));if(p.corto)o.r(x,y,3,3,k?l2:l);o.r(x,28-up,3,2,z);if(!atr)o.r(x,28-up,1,1,cla(z,.45));if(lado)o.r(x+3,29-up,1,1,z)};
  if(lado){if(f){pie(f==1?4:9,1,1);pie(f==1?9:4,0,0)}else if(fr>2){pie(fr==3?5:7,2,fr==3?1:0);pie(6,0,fr==3?0:1)}else{pie(7,0,1);pie(6,0,0)}}else{pie(4,f==1?2:0,0);pie(9,f==2?2:0,1)}
  // cuerpo
  const y=12+b+k0,W=lado?7:8,X=4,L=p.largo?12:p.nino?8:9;o.r(X,y,W,L,c);if(p.rayas)for(let i=1;i<L-1;i+=2)o.r(X,y+i,W,1,p.rayas);o.r(X,y,2,L,c3);o.r(X+W-2,y,2,L,c2);o.r(X,y+L-1,W,1,osc(c2,.2));
  if(p.falda){for(let i=0;i<8;i++){const q=Math.min(2,i>>1);o.r(X-(q>1?1:0),y+8+i,W+(q>1?2:0),1,l);o.r(X-(q>1?1:0),y+8+i,2,1,cla(l,.2));o.r(X+W-2,y+8+i,q>1?3:2,1,l2);if(i>1)o.r(X+3,y+8+i,1,1,l2)}}
  if(!atr&&!lado){if(p.botones)for(let i=0;i<3;i++)o.r(8,y+3+i*3,1,1,p.botones);else if(!p.delantal&&!p.rayas)o.r(8,y+2,1,L-2,c2);o.r(6,y,4,1,p.cuello||c3);if(p.cuello)o.r(7,y+1,2,1,p.cuello)}
  if(p.peto){o.r(X,y+5,W,L-5,l);o.r(lado?7:5,y+3,lado?3:6,3,atr?c:l);for(const x of lado?[7]:[5,10])o.r(x,y,1,4,l);if(!lado&&!atr){o.r(5,y+3,1,1,'#ffd24a');o.r(10,y+3,1,1,'#ffd24a');o.r(7,y+5,2,2,l2)}}
  if(p.bata&&!atr&&!lado){o.r(7,y,2,L,p.bata);o.r(6,y,1,4,p.bata);o.r(9,y,1,4,p.bata);o.r(5,y+7,2,2,c2)}
  if(p.corbata&&!atr&&!lado){o.r(6,y,4,3,'#fff8ec');o.r(7,y+3,2,2,'#fff8ec');o.r(7,y,2,6,p.corbata)}
  if(p.fonendo&&!atr&&!lado){o.r(5,y,1,4,p.fonendo);o.r(10,y,1,5,p.fonendo);o.r(10,y+5,1,1,'#dfe6ee')}
  if(p.cinto)o.r(X,y+6,W,1,p.cinto);if(p.delantal&&!atr){const D=typeof p.delantal=='string'?p.delantal:'#fff8ec',D2=osc(D,.16);o.r(X+1,y+3,W-2,11,D);o.r(X+W-3,y+3,1,11,D2);o.r(X+2,y+1,1,2,D);o.r(X+W-3,y+1,1,2,D);o.r(X+2,y+8,4,1,D2)}
  if(p.mochila&&!lado){o.r(5,y,1,5,p.mochila);o.r(10,y,1,5,p.mochila);if(atr){o.r(5,y+1,6,7,p.mochila);o.r(5,y+1,6,1,cla(p.mochila));o.r(6,y+5,4,1,osc(p.mochila))}}if(p.mochila&&lado){o.r(2,y+1,3,7,p.mochila);o.r(2,y+1,3,1,cla(p.mochila))}
  if(p.guitarra){const G=p.guitarra;if(atr){o.r(5,y+4,6,6,G);o.r(6,y+1,4,3,G);o.r(7,y+6,2,2,INK);o.r(7,y-3,2,7,osc(G,.35));o.r(5,y+4,1,5,cla(G))}else if(lado){o.r(1,y+3,3,7,G);o.r(2,y-4,1,7,osc(G,.35))}else for(let i=0;i<8;i++)o.r(4+i,y+i,1,1,osc(G,.4))}
  if(p.bolsillo){const B=osc(p.delantal,.3);if(atr){o.r(X,y+6,W,1,p.delantal);o.r(7,y+6,2,3,p.delantal);o.r(6,y,1,6,p.delantal);o.r(9,y,1,6,p.delantal)}else if(!lado){o.r(5,y+8,6,3,B);o.r(6,y+6,1,3,'#c4d2e2');o.r(8,y+7,1,2,'#e4572e');o.r(9,y+6,1,3,'#ffd24a');o.r(5,y+4,2,2,'#27a89f');o.r(5,y+4,1,1,'#bff3d8')}else{o.r(8,y+8,3,3,B);o.r(9,y+7,1,2,'#ffd24a')}}
  const llave=(x,y)=>{const K=p.llave,D=osc(K,.3);o.r(x,y+3,2,3,K);o.r(x+1,y+3,1,3,D);o.r(x-1,y+5,4,2,K);o.r(x-1,y+7,1,2,K);o.r(x+2,y+7,1,2,D);o.r(x,y-1,2,1,K)};
  // brazos
  const br=(x,d,k)=>{o.r(x,y+1,2,6,k?c2:c);o.r(x,y+1,1,6,k?c2:c3);if(p.rayas)for(let i=1;i<6;i+=2)o.r(x,y+i,2,1,p.rayas);if(p.manga)o.r(x,y+4,2,3,sk);o.r(x,y+6+d,2,1,osc(c2,.2));o.r(x,y+7+d,2,2,mano);if(p.guantes)o.r(x,y+6+d,2,1,cla(mano,.4))};
  if(lado){const d=f==1?3:f==2?-3:0;for(let i=0;i<6;i++)o.r(7+Math.round(d*i/6),y+1+i,2,1,i==5?osc(c2,.2):c2);o.r(7+d,y+7,2,2,mano);if(p.llave)llave(7+d,y+6);if(p.maletin)o.r(6+d,y+9,5,4,p.maletin),o.r(6+d,y+9,5,1,cla(p.maletin))}else{br(2,f==2?-1:0,0);br(12,f==1?-1:0,1);if(p.llave)llave(12,y+6+(f==1?-1:0));if(p.maletin)o.r(12,y+9+(f==1?-1:0),4,4,p.maletin)}
  if(p.scarf){o.r(X,y-1,W,2,p.scarf);o.r(X,y-1,3,1,cla(p.scarf));if(!lado)o.r(5,y+1,2,4,p.scarf);else o.r(3,y,2,4,osc(p.scarf,.2))}
  // cabeza
  const t=1+b+k0;o.r(4,t+1,8,1,h);o.r(3,t+2,10,8,h);
  if(atr){o.r(4,t+10,8,1,h0);LZ(4,t+3,4,2,h1);for(let i=4;i<12;i+=2)o.r(i,t+6,1,4,h0);o.r(3,t+9,10,1,h0);if(p.melena)o.r(3,t+10,10,3,h);if(p.bob)o.r(2,t+6,12,5,h),o.r(2,t+10,12,1,h0);if(p.calva)o.r(4,t+1,8,5,sk),o.r(5,t+2,3,1,cla(sk,.5));if(p.trenza)for(let i=0;i<5;i++){o.r(7,t+9+i*2,2,1,h);o.r(7,t+10+i*2,2,1,h1);if(i==4)o.r(7,t+18,2,1,p.trenza)}}
  else if(lado){o.r(7,t+4,6,7,sk);o.r(13,t+7,1,1,sk);o.r(7,t+10,5,1,s2);o.r(6,t+6,2,2,s2);o.r(11,t+6,1,2,INK);o.r(11,t+5,1,1,h0);o.r(6,t+3,7,2,h);LZ(4,t+3,5,1,h1);o.r(3,t+7,3,3,h0);if(p.calva)o.r(4,t+1,8,4,sk),LZ(5,t+2,3,1,cla(sk,.5));if(p.bigote)o.r(10,t+8,4,1,p.bigote);if(p.flequillo)o.r(7,t+4,5,1,h);if(p.bob)o.r(3,t+9,4,3,h),o.r(3,t+11,4,1,h0);if(p.labios)o.r(11,t+9,2,1,p.labios);o.r(9,t+8,1,1,'#f0907c');if(p.melena)o.r(3,t+9,4,4,h);if(p.barba){o.r(7,t+8,5,3,h);o.r(8,t+11,3,1,h0)}if(p.gafas)o.r(9,t+6,4,1,p.gafas)}
  else{o.r(4,t+4,8,7,sk);o.r(4,t+10,8,1,s2);o.r(4,t+4,8,1,osc(sk,.16));o.r(5,t+6,2,1,h0);o.r(9,t+6,2,1,h0);o.r(5,t+7,1,2,INK);o.r(10,t+7,1,2,INK);if(p.pestanas){o.r(4,t+7,1,1,INK);o.r(11,t+7,1,1,INK)}o.r(6,t+7,1,1,'#fff');o.r(9,t+7,1,1,'#fff');o.r(4,t+9,1,1,'#f0907c');o.r(11,t+9,1,1,'#f0907c');o.r(7,t+9,2,1,osc(s2,.25));
    o.r(4,t+3,8,2,h);o.r(3,t+3,2,5,h);o.r(11,t+3,2,5,h);o.r(p.raya||6,t+4,1,1,sk);o.r(5,t+2,4,1,h1);o.r(4,t+3,2,1,h1);if(p.melena){o.r(2,t+6,2,7,h);o.r(12,t+6,2,7,h0)}if(p.rizo){for(const[x,q]of[[2,4],[2,7],[12,3],[12,6]])o.r(x,t+q,2,2,h);o.r(3,t+4,1,1,h1)}
    if(p.calva){o.r(4,t+1,8,4,sk);o.r(5,t+2,3,1,cla(sk,.5))}if(p.flequillo)o.r(4,t+4,8,2,h),o.r(4,t+5,1,1,h0),o.r(8,t+5,1,1,h0);if(p.bob){o.r(2,t+5,2,6,h);o.r(12,t+5,2,6,h0)}if(p.trenza){for(let i=0;i<4;i++){o.r(3,t+9+i*2,2,1,h);o.r(3,t+10+i*2,2,1,h1)}o.r(3,t+17,2,1,p.trenza)}if(p.labios)o.r(7,t+9,2,1,p.labios);if(p.bigote){o.r(5,t+9,6,1,p.bigote);o.r(6,t+8,4,1,p.bigote)}if(p.barba){o.r(4,t+8,8,3,h);o.r(5,t+11,6,1,h0);o.r(7,t+9,2,1,s2);o.r(4,t+8,2,1,h1)}if(p.gafas){for(const x of[4,6,9,11])o.r(x,t+7,1,2,p.gafas);o.r(7,t+7,2,1,p.gafas)}}
  if(p.coleta){if(lado){o.r(1,t+4,3,3,h);o.r(1,t+6,2,6,h);o.r(1,t+11,2,1,h0);o.r(3,t+4,1,2,p.coleta)}else if(atr){o.r(6,t+4,4,9,h);o.r(6,t+4,1,8,h1);o.r(6,t+12,4,1,h0);o.r(6,t+4,4,1,p.coleta)}else{o.r(12,t+3,2,7,h0);o.r(12,t+3,2,1,p.coleta)}}
  if(p.rapado&&!atr){if(!lado){o.r(3,t+6,1,4,sk);o.r(12,t+6,1,4,osc(sk,.15));o.r(4,t+4,8,1,sk)}else o.r(3,t+7,3,3,sk),o.r(3,t+10,3,1,s2)}else if(p.rapado)o.r(3,t+7,10,3,sk),o.r(4,t+10,8,1,s2);
  if(p.mono){o.r(5,t-1,6,3,h);o.r(6,t-1,2,1,h1);o.r(5,t+1,6,1,h0)}
  if(p.hat){const H=p.hat,H2=p.hat2,H3=cla(H,.35);o.r(4,t,8,1,H);o.r(3,t+1,10,3,H);LZ(4,t+1,4,1,H3);LZ(11,t+1,2,3,osc(H,.25));if(p.capa){o.r(lado?2:1,t+4,lado?13:14,1,H2);o.r(3,t+3,10,1,p.capa)}else{o.r(3,t+4,10,1,H2);if(!atr)o.r(lado?9:3,t+4,lado?6:10,1,H2);if(p.pompon)o.r(7,t-1,2,1,p.pompon);if(p.placa&&!atr)o.r(lado?11:7,t+2,2,2,p.placa)}}
  if(p.loco){if(lado){o.r(2,t+3,1,2,h);o.r(1,t+6,2,2,h);o.r(2,t+9,2,2,h0)}else{o.r(2,t+2,1,2,h);o.r(1,t+5,2,3,h);o.r(2,t+9,1,2,h);o.r(13,t+3,1,2,h);o.r(13,t+6,2,3,h0)}}
  if(p.lapiz){o.r(3,t+1,2,1,'#f08a98');o.r(10,t,2,1,p.lapiz);o.r(11,t-1,2,1,p.lapiz);o.r(13,t-1,1,1,INK)}
  if(p.lentes){const G=p.lentes,V='#2fb8b0',V2='#c9fff2';o.r(3,t+4,10,1,'#5d3a2c');if(!atr)for(const x of lado?[9]:[4,8]){o.r(x,t+2,4,4,G);o.r(x,t+2,4,1,cla(G,.5));o.r(x+1,t+3,2,2,V);o.r(x+1,t+3,1,1,V2)}}
  if(p.cascos){o.r(4,t,8,1,p.cascos);if(lado)o.r(6,t+5,3,4,p.cascos),o.r(7,t+6,1,2,cla(p.cascos,.5)),o.r(7,t,1,5,p.cascos);else o.r(2,t+5,2,4,p.cascos),o.r(12,t+5,2,4,p.cascos),o.r(3,t+1,1,4,p.cascos),o.r(12,t+1,1,4,p.cascos)}
  if(p.flor&&!atr){o.r(4,t+2,3,3,p.flor);o.r(5,t+3,1,1,'#ffe27a')}
})}
const SK={skin:'#f6cda4',skin2:'#d99a78'},P={
 yo:{...SK,hair:'#6b3c2a',hair2:'#a9683f',coat:'#ffc62e',coat2:'#dc8f1c',coat3:'#ffe27a',leg:'#35608f',shoe:'#d2402f',scarf:'#d2402f',largo:1,botones:'#a85f14'},
 truus:{...SK,hair:'#d9d5e2',hair2:'#ffffff',coat:'#8a55ab',coat2:'#5f3580',coat3:'#b583d3',leg:'#4a4560',shoe:'#6b3f26',mono:1,loco:1,lentes:'#d9962a',lapiz:'#ffc62e',cuello:'#fff',manga:1,delantal:'#a5683a',bolsillo:1,guantes:'#e8843a',llave:'#c4d2e2'},
 kees:{...SK,hair:'#c56a2c',hair2:'#eb9a55',coat:'#2b4d8c',coat2:'#1a3163',coat3:'#4f78bd',leg:'#4a4560',shoe:'#3a2430',hat:'#2b4d8c',hat2:'#142447',barba:1,botones:'#ffd24a',largo:1},
 noor:{skin:'#b0744c',skin2:'#85492f',hair:'#2f2030',hair2:'#6b4a60',coat:'#2f9270',coat2:'#1c6652',coat3:'#66c79a',leg:'#1c6652',shoe:'#5d3a2c',delantal:1,falda:1,rizo:1},
 anna:{skin:'#eab88c',skin2:'#c0805c',hair:'#9c3626',hair2:'#d9643f',coat:'#e4643a',coat2:'#b03a28',coat3:'#ff9a6c',leg:'#35608f',shoe:'#f2ece4',melena:1,raya:8,cinto:'#6e2a24'}};
for(const k in P)S['p_'+k]=[0,1,2,3].map(d=>[0,1,2,3,4].map(f=>person(P[k],d,f)));

// Suelo: 480 x 704 píxeles, pintado una sola vez
// Cada pueblo tiene su terreno: tamaño, caminos y, si los hay, estanque, canal, mar con arena, calzada y vías
const TER={
 klinkerdam:{w:480,h:704,pond:[108,612,70,40],canal:1,road:(x,y)=>(x>=214&&x<266&&((y>=184&&y<304)||(y>=368&&y<650)))||(x>=14&&x<466&&((y>=190&&y<234)||(y>=478&&y<530)))||(y>=488&&y<520)||(((x-240)/62)**2+((y-505)/44)**2<1)},
 winkelbeek:{w:500,h:500,pond:[392,392,58,34],road:(x,y)=>(y>=188&&y<244)||(x>=196&&x<244&&y>=188&&y<420)||(((x-220)/54)**2+((y-346)/38)**2<1)},
 spoordrecht:{w:680,h:570,via:66,asf:[258,318],zebra:[300,340],road:(x,y)=>(y>=74&&y<100)||(y>=192&&y<258)||(y>=318&&y<344)||(y>=482&&y<530)||(x>=300&&x<340&&y>=318&&y<530)||(x>=196&&x<222&&y>=74&&y<200)},
 duinzand:{w:560,h:580,mar:120,arena:330,road:(x,y)=>(y>=426&&y<470)||(x>=230&&x<268&&y>=318&&y<440)}};
let MW=480,MH=704,TE=TER.klinkerdam;
const inPond=(x,y,g=0)=>!!TE.pond&&((x-TE.pond[0])/(TE.pond[2]+g))**2+((y-TE.pond[1])/(TE.pond[3]+g))**2<1;
const orilla=x=>TE.mar+Math.sin(x/37)*5+Math.sin(x/13)*2,fin_arena=x=>TE.arena+Math.sin(x/29)*7+Math.sin(x/11)*3;
const isRoad=(x,y)=>TE.road(x,y);
function ground(t='klinkerdam'){TE=TER[t];MW=TE.w;MH=TE.h;const c=document.createElement('canvas');c.width=MW;c.height=MH;const g=c.getContext('2d'),im=g.createImageData(MW,MH),d=im.data;
  const rgb={};const col=h=>rgb[h]||(rgb[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
  const smooth=(x,y,s)=>{const X=Math.floor(x/s),Y=Math.floor(y/s),u=x/s-X,v=y/s-Y,f=t=>t*t*(3-2*t);const a=hsh(X,Y,s),b=hsh(X+1,Y,s),e=hsh(X,Y+1,s),h=hsh(X+1,Y+1,s);return(a+(b-a)*f(u))*(1-f(v))+(e+(h-e)*f(u))*f(v)};
  const PR=['#3b8a4a','#4a9d4a','#5fb04c','#78c250','#97d55a','#bfe873'],AG=['#8fe6ee','#58c8e4','#3aa9da','#2c8dca','#2374b6','#1d5e9e'];
  const brick=(x,y,b)=>{const i=Math.floor(x/4),j=Math.floor(y/4),k=(((i-j)%4)+4)%4,H=k<2,bx=H?i-(k==1):i,by=H?j:j-(k==2),lx=x-bx*4,ly=y-by*4,L=H?lx:ly,A=H?ly:lx,id=hsh(bx,by,7),z=smooth(x,y,46);if(L==7||A==3)return b?'#87453f':'#a05a49';let c=rgb3(['#c87b5c','#bd6d53','#d48a67','#b4644f','#cb8468','#c27259'][id*6|0]);if(A==0||L==0)c=mix(c,[255,226,170],.24);if(b)c=mix(c,[70,24,70],.22);else if(z>.62&&bay(x,y)<(z-.55)*2)c=mix(c,[255,220,170],.13);else if(z<.36&&bay(x,y)<.5)c=mix(c,[90,40,90],.1);return hex(c)};
  const water=(x,y,q)=>{const n=smooth(x,y*2.2,17)*2.2+smooth(x+70,y*3,7)*.9;let t=Math.min(4.6,1.2+q*.2)+(n-1.5)*.95;t=Math.max(1,Math.min(5,Math.floor(t+bay(x,y)*.7)));const f=hsh(x>>4,y>>2,4),lx=x&15;if(f<.2&&(y&3)==1&&lx>2+f*20&&lx<9+f*20)t=Math.max(0,t-2);if(f<.2&&(y&3)==2&&lx>3+f*20&&lx<11+f*20)t=Math.min(5,t+1);return AG[t]};
  const piedra=(x,y,s)=>{const f=(y>>2)&1,l=(x+f*6)%12;return l==0||(y&3)==3?'#7d6d74':(y&3)==0?'#d9cbbb':hsh((x+f*6)/12|0,y>>2,s)<.4?'#a89a98':'#b9aaa2'};
  const cerca=(x,y,n)=>{for(let r=1;r<=n;r++)if(!isRoad(x+r,y)||!isRoad(x-r,y)||!isRoad(x,y+r)||!isRoad(x,y-r))return r;return 0};
  const T=[['.0..0.','.31.31','024024','.11.11'],['0....','.3.0.','.24.4','01214'],['..5..','.353.','..2..','.12..']];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let k;const j=Math.floor(hsh(x>>1,y>>1,2)*4);
    if(TE.via&&y>=TE.via-18&&y<TE.via+6){const q=y-(TE.via-18);k=(q==5||q==17)?'#dfe6f0':(q==6||q==18)?'#7a86a0':(q>2&&q<21&&x%9<4)?(x%9==0?'#8a5a3e':'#6e4330'):['#a89a98','#968a92','#b9aaa2','#857a86'][j]}
    else if(TE.asf&&y>=TE.asf[0]&&y<TE.asf[1]){const[a,b]=TE.asf,z=x>=TE.zebra[0]&&x<TE.zebra[1],n=hsh(x>>1,y>>1);if(y<a+3||y>=b-3)k=y==a||y==b-3?'#efe6da':'#b9aaa2';else if(z&&y>a+5&&y<b-6&&(x-TE.zebra[0])%10<6)k=n<.12?'#e4dccf':'#fff8ec';else if(!z&&(y==((a+b)>>1)||y==((a+b)>>1)+1)&&x%26<14)k='#f4e8d2';else k=n<.1?'#6a667a':n>.9?'#524e62':'#5c586c'}
    else if(TE.mar&&y<fin_arena(x)){const m=orilla(x),d=y-m;if(d<0){k=water(x,y,Math.min(16,-d*.45));if(d>-2)k='#ffffff';else if(d>-5&&hsh(x>>2,y>>1)<.6)k='#c8f2f4';else if(d<-12&&d>-15&&hsh(x>>3,y>>1)<.4)k='#e8fafa'}else{const n=smooth(x,y,34),f=d<9;k=f?(bay(x,y)<.5?'#d9b878':'#e0c284'):n+bay(x,y)*.3>.78?'#f8e8b8':n+bay(x,y)*.3<.42?'#e6cd94':'#f0dba6';if(!f&&hsh(x,y)<.02)k='#c8a468';if(!f&&((x+Math.round(Math.sin(y/9)*4))%23==0)&&y%11<4)k='#dcc088';if(fin_arena(x)-y<4&&j<2)k=PR[2+(j&1)]}}
    else if(TE.canal&&y>=304&&y<368){if(y<316)k=y<306?(y==304?'#f4e8d2':'#cdbda9'):y<315?piedra(x,y-306,3):'#17426f';else if(y>=364)k=y==364?'#fff6e0':y==367?'#a3918a':'#d9cbbb';else if(y>=361)k=y==361&&hsh(x>>2,1)<.6?water(x,y,1):hsh(x>>1,y)<.35?'#ffffff':'#b5f0f2';else{k=water(x,y,Math.min(y-315,361-y));if(y<320&&bay(x,y)<.9-(y-316)*.2)k=hex(mix(rgb3(k),[20,40,90],.4))}}
    else if(inPond(x,y)){let q=1;while(q<18&&inPond(x,y,-q*2))q++;k=water(x,y,q);if(!inPond(x,y,-3))k=hsh(x>>1,y>>1)<.4?'#ffffff':'#b5f0f2';else if(!inPond(x,y-5,-4))k=hex(mix(rgb3(k),[20,40,90],.35))}
    else if(inPond(x,y,7)){const e=!inPond(x,y,5.5);k=e&&j<2?PR[1]:!inPond(x,y,3)?(hsh(x,y)<.25?'#e8cf95':'#f3dfaa'):(hsh(x,y)<.2?'#b88f5c':'#d9b878')}
    else if(isRoad(x,y)){const r=cerca(x,y,5);if(r&&r<=1+(j>>1))k=PR[j%2?3:1];else if(r&&r<=2+(j>>1))k='#3a5a3e';else k=brick(x,y,r>0)}
    else if(TE.canal&&((y>=297&&y<304)||(y>=368&&y<376)))k=brick(x,y,y==303||y==368);
    else{const n=smooth(x,y,52)*.62+smooth(x,y,17)*.38+(Math.sin((x+y*.8)/34)>.55?.1:0),v=n*6.4-.9+bay(x,y)*.62;let t=Math.max(0,Math.min(4,Math.floor(v)));t=Math.max(1,Math.min(3,t));
      const cx=Math.floor(x/11),cy=Math.floor(y/9),h=hsh(cx,cy,5),m=T[h*97%3|0];if(h<.42){const ox=x-cx*11-(hsh(cx,cy,6)*5|0),oy=y-cy*9-(hsh(cx,cy,8)*4|0),c=m[oy]?.[ox];if(c&&c!='.'){const w=+c;t=m===T[2]&&h>.12?(w==5?4:w):w>4?4:Math.max(0,Math.min(5,t+(w<1?2:w==3?1:w==4?-1:w==2?-1:0)))}}
      k=PR[t];const fx=Math.floor(x/16),fy=Math.floor(y/16),q=hsh(fx,fy,9);if(q<.09){const ox=x-fx*16-3-(q*90|0),oy=y-fy*16-5;const F=['#ffffff','#ffd9ec','#ffe27a'][q*999%3|0];if((ox==1&&(oy==0||oy==2))||(oy==1&&(ox==0||ox==2)))k=F;else if(ox==1&&oy==1)k='#f0a02c';else if((ox==1||ox==2)&&oy==3)k=PR[0]}
      if(isRoad(x,y+3)||isRoad(x+2,y)||isRoad(x-2,y))k=PR[j>2?5:j>1?4:3];else if(isRoad(x,y-3))k=PR[j>1?1:0]}
    const q=col(k),i=(y*MW+x)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255}
  g.putImageData(im,0,0);return c}
