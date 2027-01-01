// Pincel: todo se dibuja por código, píxel a píxel. Luz desde arriba a la izquierda.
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
// Números de 3 × 5: el reloj del horno y las monedas
const CIFRAS={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],':':['000','010','000','010','000']};
