// Suelo de los pueblos: se pinta una sola vez por pueblo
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
