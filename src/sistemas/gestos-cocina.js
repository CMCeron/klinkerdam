// Minijuegos de la cocina. Cada uno es un gesto: cortar, pelar, verter, remover…
//
// GESTOS[nombre](opciones, mesa) devuelve un juego con:
//   abajo(x,y), mueve(x,y), arriba(x,y)   el dedo o el ratón
//   tic(dt)                               el tiempo, en segundos
//   pinta(g,t)                            el dibujo
//   progreso()                            de 0 a 1
//   nota                                  null mientras se juega; al terminar, de 0 a 1
//   mano(t)                               [x,y,pulsa]: cómo se hace. La usan la mano de ejemplo, el teclado y las pruebas
//   pulso                                 1 si lo que cuenta es el momento de pulsar y no el recorrido
// Las coordenadas son las de la mesa, de 180 × 172. mesa.chispas(x,y,colores,n) suelta migas o salpicaduras.
const MESA={w:180,h:172,cx:90,cy:87};
const limita=(v,a,b)=>Math.max(a,Math.min(b,v)),centrado=(g,s,x,y)=>g.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height/2));
const conSombra=(g,s,x,y,alto=3)=>{g.globalAlpha=.25;g.drawImage(siluetaDe(s),Math.round(x-s.width/2+alto),Math.round(y-s.height/2+alto));g.globalAlpha=1;centrado(g,s,x,y)};
const SILUETA=new Map(),siluetaDe=s=>{let c=SILUETA.get(s);if(!c){c=mk(s.width,s.height,o=>{o.g.drawImage(s,0,0);o.g.globalCompositeOperation='source-in';o.r(0,0,s.width,s.height,'#2a1420')},0);SILUETA.set(s,c)}return c};
const girado=(g,s,x,y,a)=>{g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.drawImage(s,-s.width>>1,-s.height>>1);g.restore()};
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// Cuanto más cerca de lo ideal, más nota: 1 hasta «bien» y 0 a partir de «mal»
const puntua=(error,bien,mal)=>limita(1-(error-bien)/(mal-bien),0,1);

// Indicador con flecha: zona verde de a hasta b, de 0 a 1
function indicador(g,v,a,b,colores){const x=30,y=158,w=120;g.fillStyle=INK;g.fillRect(x-2,y-2,w+4,12);
  for(let i=0;i<w;i++){const u=i/w;g.fillStyle=u>=a&&u<=b?'#5ec46a':colores(u);g.fillRect(x+i,y,1,8)}
  g.fillStyle='#ffffff66';g.fillRect(x,y,w,2);
  const p=Math.round(x+limita(v,0,1)*w);for(let i=0;i<7;i++){g.fillStyle=INK;g.fillRect(p-i-1,y-5-i,i*2+3,1)}for(let i=0;i<5;i++){g.fillStyle='#fff';g.fillRect(p-i,y-5-i,i*2+1,1)}}
const calor=u=>u<.5?'#f8e2ae':u<.8?'#e9a84a':'#5a3a2c',frio=u=>u<.5?'#8fc4ea':'#ee6a4a';

// Frotar una superficie: la base de pelar, untar y espolvorear. Cuenta los puntos de la silueta que ya ha tocado el dedo.
function superficie(s,radio,x0=MESA.cx-s.width/2,y0=MESA.cy-s.height/2){
  const alfa=s.getContext('2d').getImageData(0,0,s.width,s.height).data,puntos=[],mascara=lienzo(s.width,s.height),m=mascara.getContext('2d');
  for(let y=3;y<s.height;y+=5)for(let x=3;x<s.width;x+=5)if(alfa[(y*s.width+x)*4+3]>128)puntos.push({x,y,ya:0});
  const total=puntos.length;let hechos=0;
  const marca=(x,y,pincel)=>{x-=x0;y-=y0;pincel(m,x,y);let nuevos=0;for(const p of puntos)if(!p.ya&&Math.hypot(p.x-x,p.y-y)<radio){p.ya=1;nuevos++}hechos+=nuevos;return nuevos};
  return{mascara,x0,y0,parte:()=>Math.min(1,hechos/total/.94),
    // Entre dos avisos del dedo puede haber un buen trecho: se rellena entero
    pasa(a,b,pincel){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3)||1;let nuevos=0;for(let i=1;i<=n;i++)nuevos+=marca(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,pincel);return nuevos},
    // Recorrido en zigzag que lo cubre todo
    zigzag(t){const f=Math.ceil(s.height/(radio*1.3)),u=t*.9%f,i=Math.floor(u),v=u-i;return[x0+(i%2?1-v:v)*s.width,y0+(i+.5)/f*s.height,1]}}}
const redondel=r=>(m,x,y)=>{for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));m.fillRect(Math.round(x)-w,Math.round(y)+j,w*2+1,1)}};
function frotar({base,capa,quita,radio,pincel,herramienta,agarre,migas,segundos,fondo},mesa){
  const S_=superficie(capa,radio),tmp=lienzo(capa.width,capa.height),c=tmp.getContext('2d');let dedo=null,tiempo=0;
  const J={nota:null,progreso:S_.parte,mano:S_.zigzag,
    abajo(x,y){dedo=[x,y];J.mueve(x,y)},arriba(){dedo=null},
    mueve(x,y){if(!dedo||J.nota!=null)return;if(S_.pasa(dedo,[x,y],pincel||redondel(radio))&&migas)mesa.chispas(x,y,migas,2);dedo=[x,y];mesa.roce();if(S_.parte()>=1)J.nota=puntua(tiempo,segundos,segundos*3.5)},
    tic(dt){if(tiempo||dedo)tiempo+=dt},
    pinta(g){fondo(g);conSombra(g,base,MESA.cx,MESA.cy);c.globalCompositeOperation='source-over';c.clearRect(0,0,tmp.width,tmp.height);c.drawImage(S_.mascara,0,0);c.globalCompositeOperation=quita?'source-out':'source-in';c.drawImage(capa,0,0);g.drawImage(tmp,S_.x0,S_.y0);
      if(dedo)herramienta(g,...dedo);else if(J.nota==null)herramienta(g,...agarre)}};
  return J}

const fondoTabla=g=>centrado(g,CERCA.tabla,MESA.cx,MESA.cy);
const fondoFuego=(g,t,fuerza=1)=>{g.fillStyle='#2b1d33';g.fillRect(4,24,172,140);g.fillStyle='#4a4358';g.fillRect(6,26,168,136);g.fillStyle='#5f5870';g.fillRect(6,26,168,2);const n=28;for(let i=0;i<n;i++){const a=i/n*6.283,h=(6+3*Math.sin(t/70+i*2.1))*fuerza;const x=90+Math.cos(a)*64,y=100+Math.sin(a)*48;g.fillStyle='#2f74d0';g.fillRect(x-2,y-h*.5,4,h+2);g.fillStyle='#ffb23a';g.fillRect(x-1,y-h,2,h)}};
// Superficie de un guiso: caldo, tropezones y remolino
const CALDO={verde:['#4f7d2a','#6fa03f','#97c65a'],dorado:['#c8862a','#e3a844','#f7d27e'],agua:['#6fa9cf','#93c6e2','#c8e6f4'],masa:['#dcb878','#f0d6a0','#fdf0cb']};
const DENTRO={cazo:{s:'cazo',y:38,rx:64,ry:23},cuenco:{s:'cuenco',y:34,rx:65,ry:19}};
function tropezones(g,x,y,rx,ry,que,giro){que.forEach(([k,n],j)=>{for(let i=0;i<n;i++){const a=giro+i*6.283/n+j*1.3,r=.35+.45*hsh(i,j+3),px=Math.round(x+Math.cos(a)*rx*r),py=Math.round(y+Math.sin(a)*ry*r);if(k=='guisante'){g.fillStyle='#3f6f22';g.fillRect(px-2,py-1,5,4);g.fillStyle='#a9d45f';g.fillRect(px-1,py-1,3,2)}else if(k=='zanahoria'){g.fillStyle='#b54c11';g.fillRect(px-4,py-2,8,5);g.fillStyle='#ff9f4c';g.fillRect(px-3,py-2,6,3)}else if(k=='salchicha')g.drawImage(CERCA.rodaja,0,0,30,24,px-8,py-6,15,12);else if(k=='pollo'){g.fillStyle='#b9692a';g.fillRect(px-6,py-3,12,7);g.fillStyle='#ffdda6';g.fillRect(px-5,py-3,9,4)}else if(k=='patata'){g.fillStyle='#cf9f3c';g.fillRect(px-6,py-4,12,8);g.fillStyle='#fff0b5';g.fillRect(px-5,py-4,9,5)}}})}
const TROPEZONES={verde:[['guisante',14],['zanahoria',5],['salchicha',4]],dorado:[['pollo',5],['zanahoria',6]],agua:[['patata',7],['zanahoria',5]],masa:[]};
function charco(g,x,y,rx,ry,colores,giro=0,mezcla=1){for(let v=-ry;v<ry;v++){const w=Math.floor(Math.sqrt(1-((v+.5)/ry)**2)*rx);for(let u=-w;u<w;u+=2){const r=Math.hypot(u/rx,v/ry),a=Math.atan2(v/ry,u/rx),s=Math.sin(a*2+r*7-giro*2);g.fillStyle=s>.55?colores[2]:s<-.7?colores[mezcla>.9?1:0]:colores[1];g.fillRect(Math.round(x+u),Math.round(y+v),2,1)}}}
function recipiente(g,en,caldo,giro,y=MESA.cy,mezcla=1){const d=DENTRO[en],s=CERCA[d.s];conSombra(g,s,MESA.cx,y);charco(g,MESA.cx,y-s.height/2+d.y+2,d.rx,d.ry,CALDO[caldo],giro,mezcla);tropezones(g,MESA.cx,y-s.height/2+d.y,d.rx,d.ry,TROPEZONES[caldo],giro)}

const GESTOS={
// Seguir con el dedo las líneas de corte, una a una
cortar({que,cortes},mesa){
  const s=CERCA[que],x0=MESA.cx-s.width/2,y0=MESA.cy-s.height/2,util={wortelPelada:[20,124],vis:[30,108],brood:[10,112],worst:[8,116]}[que]||[6,s.width-6];
  const linea=i=>Math.round(util[0]+(util[1]-util[0])*(i+1)/(cortes+1));let n=0,dedo=null,desvio=[],recorrido=0,abre=0;const errores=[];
  // Cara interior de cada rodaja: una franja clara en el corte
  const CARA={brood:'#fff3d6',kaas:'#ffe98f',wortelPelada:'#ffd9a8',appelPelada:'#fffbe6',aardappelPelada:'#fff6cc',ui:'#f3ead8',worst:'#f0b08e',vis:'#f6c3b4'}[que];
  const trozo=i=>{const a=i?linea(i-1):0,b=i==n?s.width:linea(i);return[a,b]};
  const corta=()=>{errores.push(desvio.length?desvio.reduce((a,b)=>a+b)/desvio.length:9);mesa.chispas(x0+linea(n),MESA.cy+10,[CARA,'#ffffff'],8);mesa.golpe();n++;abre=0;dedo=null;if(n==cortes)J.nota=errores.reduce((a,e)=>a+puntua(e,3,14),0)/cortes};
  const J={nota:null,progreso:()=>n/cortes,
    mano(t){const x=x0+linea(Math.min(n,cortes-1)),u=t%1.3;return[x,y0-14+Math.min(1,u)*(s.height+30),u<1?1:0]},
    abajo(x,y){if(J.nota!=null||y>MESA.cy+4||Math.abs(x-x0-linea(n))>26)return;dedo=[x,y];desvio=[];recorrido=y},
    mueve(x,y){if(!dedo)return;dedo=[x,y];if(y>y0&&y<y0+s.height)desvio.push(Math.abs(x-x0-linea(n)));if(y>y0+s.height+2&&recorrido<MESA.cy)corta()},
    arriba(x,y){if(dedo&&y>y0+s.height*.7)corta();dedo=null},
    tic(dt){abre=Math.min(1,abre+dt*5)},
    pinta(g,t){fondoTabla(g);const sep=3;
      for(let i=0;i<=n;i++){const[a,b]=trozo(i),dx=(i-n/2)*sep-(i==n?0:(1-abre)*(i==n-1?-sep:0));g.globalAlpha=.25;g.drawImage(siluetaDe(s),a,0,b-a,s.height,Math.round(x0+a+dx+3),y0+3,b-a,s.height);g.globalAlpha=1;g.drawImage(s,a,0,b-a,s.height,Math.round(x0+a+dx),y0,b-a,s.height);if(i<n)filo(g,s,b-1,Math.round(x0+b+dx),y0,CARA)}
      if(J.nota==null){const x=Math.round(x0+linea(n)+n/2*sep);for(let y=y0-14;y<y0+s.height+14;y+=6){g.fillStyle=INK;g.fillRect(x-2,y-1,4,5);g.fillStyle=Math.floor(t/120+y/6)%4?'#ffffff':'#ffc62e';g.fillRect(x-1,y,2,3)}}
      const k=CERCA.cuchillo;if(dedo)g.drawImage(k,Math.round(dedo[0]-12),Math.round(dedo[1]-40));else if(J.nota==null)g.drawImage(k,152,74)}};
  return J},
pelar({que},mesa){const colores={wortel:RAMPA.zanahoria,appel:RAMPA.manzana,aardappel:RAMPA.patata}[que];
  return frotar({base:CERCA[que+'Pelada'],capa:CERCA[que],quita:1,radio:9,segundos:que=='wortel'?5:8,migas:colores.slice(1,4),fondo:fondoTabla,agarre:[152,128],herramienta:(g,x,y)=>g.drawImage(CERCA.pelador,Math.round(x-15),Math.round(y-12))},mesa)},
untar(_,mesa){return frotar({base:CERCA.rebanada,capa:CERCA.untada,radio:10,segundos:6.5,fondo:fondoTabla,agarre:[158,106],herramienta:(g,x,y)=>g.drawImage(CERCA.untador,Math.round(x-12),Math.round(y-12))},mesa)},
espolvorear({que,sobre,crudo},mesa){const base=platoDe(sobre,crudo?0:1),capa=mk(base.width,base.height,o=>{o.g.drawImage(base,0,0);o.g.globalCompositeOperation='source-in';o.r(0,0,base.width,base.height,'#ffffff')},0);
  return frotar({base,capa,radio:13,segundos:6.5,migas:['#ffffff','#f2ece4'],fondo:fondoTabla,agarre:[150,34],pincel:(m,x,y)=>{for(let i=0;i<16;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*13;m.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r),1+(i%3==0),1)}},
    herramienta:(g,x,y)=>girado(g,CERCA[que],x,y-34,2.6)},mesa)},
// Llevar cada loncha al centro del pan
colocar(_,mesa){return llevar({que:'loncha',veces:2,destino:[90,84],radio:34,exacto:1,pinta(g,puestas){fondoTabla(g);conSombra(g,CERCA.rebanada,90,84);g.drawImage(CERCA.untada,44,42);puestas.forEach(([x,y])=>conSombra(g,CERCA.loncha,x,y,2))},salidas:[[30,138],[150,138]]},mesa)},
// Arrastrar cosas a la cazuela, al cuenco o al plato
echar({que,veces,en='cazo'},mesa){const plato_=en=='plato';
  return llevar({que,veces,destino:[90,plato_?66:58],radio:plato_?44:54,exacto:plato_,salidas:Array.from({length:veces},(_,i)=>[veces==1?90:28+i*124/(veces-1),146]),
    pinta(g,puestas){if(plato_){fondoTabla(g);conSombra(g,platoDe('pure'),90,76);puestas.forEach(([x,y])=>conSombra(g,CERCA[que],x,y,2));return}
      const y=70,d=DENTRO[en],s=CERCA[d.s],cy=y-s.height/2+d.y;conSombra(g,s,90,y);if(en=='cazo')charco(g,90,cy+2,d.rx,d.ry,CALDO.agua);else g.drawImage(CERCA.harinaMonte,90-52,cy-12);
      puestas.forEach((_,i)=>{const a=i*2.4+.6;g.save();g.beginPath();g.ellipse(90,cy+2,d.rx,d.ry,0,0,7);g.clip();centrado(g,CERCA[que],90+Math.cos(a)*26,cy+Math.sin(a)*6);g.restore()})},alCaer:(x,y)=>mesa.chispas(x,y,en=='cazo'?CALDO.agua:['#fff','#f6f2ec'],9)},mesa)},
// Mantener pulsado hasta la línea
verter({que},mesa){const META=.72,liquido=que=='melk',HARINA=liquido?.2:0;let nivel=HARINA,echa=0,inclina=0;
  const J={nota:null,pulso:1,progreso:()=>Math.min(1,(nivel-HARINA)/(META-HARINA)),mano:()=>[60,60,nivel<META?1:0],
    abajo(){if(J.nota==null)echa=1},mueve(){},arriba(){echa=0;if(J.nota==null&&nivel>META-.13)J.nota=puntua(Math.abs(nivel-META),.03,.2)},
    tic(dt){inclina+=((echa?1:0)-inclina)*Math.min(1,dt*9);if(echa&&inclina>.8&&J.nota==null){nivel+=dt*.27;mesa.roce();if(nivel>=1){nivel=1;echa=0;J.nota=0}}},
    pinta(g,t){const y0=46,fondo=y0+94,alto=84,h=Math.round(nivel*alto);conSombra(g,CERCA.cristal,90,y0+52);
      for(let i=0;i<h;i++){const w=anchoCristal(i)-(!liquido&&i>h-4?Math.round(4+3*Math.sin(i*2)):0),y=fondo-i,leche=liquido&&i>HARINA*alto;g.fillStyle=leche?(i>h-3?'#ffffff':'#f1f5fa'):(hsh(i,2)>.5?'#f6f0e4':'#eee4d2');g.fillRect(90-w,y,w*2,1);g.fillStyle=leche?'#cfdcea':'#d8c9b0';g.fillRect(90+w-5,y,5,1)}
      const ym=fondo-Math.round(META*alto),wm=anchoCristal(META*alto);g.fillStyle='#5ec46a88';g.fillRect(90-wm,ym-3,wm*2,7);g.fillStyle='#1d7a3f';for(let x=0;x<wm*2-3;x+=6)g.fillRect(90-wm+x,ym,4,1);
      g.fillStyle='#ffffffaa';for(let i=14;i<76;i++)g.fillRect(90-anchoCristal(i)+4,fondo-i,i%30<22?3:0,1);
      if(echa&&inclina>.8){const yb=fondo-h;for(let y=34;y<yb;y++){const w=liquido?5+Math.round(Math.sin(y*.3+t/50)):9;if(liquido){g.fillStyle='#ffffff';g.fillRect(84,y,w,1);g.fillStyle='#cfdcea';g.fillRect(84+w-1,y,1,1)}else for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff':'#e6dfd6';g.fillRect(82+Math.floor(hsh(i,y-(t/12|0))*w),y,2,1)}}}
      girado(g,CERCA[que],52+inclina*2,30-inclina*2,.15+inclina*1.55)}};
  return J},
// Dos toques a tiempo: uno rompe la cáscara y otro la abre
romper({solo},mesa){let n=0,reloj=0,cae=0;const errores=[],aguja=()=>.5-.5*Math.cos(reloj*2.5),J={nota:null,pulso:1,progreso:()=>n/2,mano:()=>[90,60,Math.abs(aguja()-.5)<.07?1:0],
    abajo(){if(J.nota!=null||cae||reloj<.15)return;errores.push(Math.abs(aguja()-.5));n++;mesa.golpe();mesa.chispas(90,70,['#fff8ec','#f2cba3'],7);if(n==2)cae=.01;else reloj=0},mueve(){},arriba(){},
    tic(dt){if(!cae)reloj+=dt;else if(J.nota==null&&(cae+=dt*1.5)>=1){mesa.chispas(90,108,['#ffbe34','#fff'],8);J.nota=(puntua(errores[0],.1,.42)+puntua(errores[1],.1,.42))/2}},
    pinta(g,t){const y=100,d=DENTRO.cuenco,cy=y-54+d.y;conSombra(g,CERCA.cuenco,90,y);if(!solo)g.drawImage(CERCA.harinaMonte,38,cy-12);
      if(n<2){const s=n?Math.sin(t/60)*.5:0;girado(g,CERCA.huevo,90+s,44,0);if(n)girado(g,CERCA.grieta,90+s,44,0)}else{const a=Math.min(1,cae*3);girado(g,CERCA.cascaras[0],90-20*a,36,-.9*a);girado(g,CERCA.cascaras[1],90+20*a,40,.9*a);centrado(g,CERCA.yema,90,46+(cy-52)*Math.min(1,cae*1.1)**2+4)}
      if(J.nota==null&&!cae)indicador(g,aguja(),.36,.64,frio)}};return J},
// Vueltas alrededor del centro, ni muy despacio ni a lo loco
remover({en,caldo='masa'},mesa){const VUELTAS=6,y=92,d=DENTRO[en],cy=y-CERCA[d.s].height/2+d.y;let dedo=null,giro=0,antes=0,vel=0,bien=0,total=0;
  const angulo=(x,y_)=>Math.atan2((y_-cy)/d.ry,(x-90)/d.rx);
  const J={nota:null,progreso:()=>Math.min(1,Math.abs(giro)/6.283/VUELTAS),mano(t){const a=t*5.6;return[90+Math.cos(a)*d.rx*.6,cy+Math.sin(a)*d.ry*.7,1]},
    abajo(x,y_){dedo=[x,y_]},arriba(){dedo=null},
    mueve(x,y_){if(!dedo||J.nota!=null)return;let da=angulo(x,y_)-angulo(...dedo);if(da>Math.PI)da-=6.283;if(da<-Math.PI)da+=6.283;dedo=[x,y_];giro+=da;mesa.roce()},
    tic(dt){const v=Math.abs(giro-antes)/dt/6.283;antes=giro;vel+=(v-vel)*Math.min(1,dt*6);if(dedo&&J.nota==null){total+=dt;if(vel>.3&&vel<2)bien+=dt;if(vel>2.2)mesa.chispas(90+Math.cos(giro)*40,cy,CALDO[caldo],1)}if(J.progreso()>=1&&J.nota==null)J.nota=puntua(1-bien/(total||1),.25,.9)},
    pinta(g){const p=J.progreso();recipiente(g,en,caldo,giro*.9,y,p);if(caldo=='masa'&&p<.9){const a=giro*.8;g.globalAlpha=1-p;for(let i=0;i<5;i++){g.fillStyle=i%2?'#ffbe34':'#ffffff';g.fillRect(90+Math.cos(a+i*1.25)*36-5,cy+Math.sin(a+i*1.25)*10-2,11,5)}g.globalAlpha=1}
      const a=dedo?[limita(dedo[0],90-d.rx*.75,90+d.rx*.75),limita(dedo[1],cy-d.ry*.7,cy+d.ry*.7)]:[112,cy];g.save();g.beginPath();g.rect(0,-60,200,60+a[1]+3);g.clip();const c=CERCA.cuchara;g.translate(Math.round(a[0]),Math.round(a[1]));g.scale(1,-1);g.drawImage(c,-13,-6);g.restore()}};return J},
// Un lado, vuelta en el aire, el otro lado y al plato
voltear({que},mesa){const IDEAL=1,VEL=.3;let lado=[0,0],cara=0,dedo=null,aire=0,abajo_=1;const errores=[];
  const vuelta=()=>{if(aire||J.nota!=null||lado[abajo_]<.25)return;errores.push(Math.abs(lado[abajo_]-IDEAL));aire=.01;mesa.golpe()};
  const J={nota:null,progreso:()=>errores.length/2,mano:t=>{const u=t%1.1,ya=lado[abajo_]>.93;return[90,ya?112-Math.min(1,u*2)*62:112,ya&&u<.7?1:0]},tecla:vuelta,
    abajo(x,y){dedo=[x,y]},mueve(x,y){if(dedo&&dedo[1]-y>22){dedo=null;vuelta()}},arriba(){dedo=null},
    tic(dt){if(aire){aire+=dt*1.7;if(aire>=1){aire=0;cara=abajo_;abajo_=1-abajo_;mesa.golpe();if(errores.length==2)J.nota=(puntua(errores[0],.14,.75)+puntua(errores[1],.14,.75))/2}}else if(J.nota==null)lado[abajo_]=Math.min(2,lado[abajo_]+dt*VEL)},
    pinta(g,t){fondoFuego(g,t);centrado(g,CERCA.sarten,90,100);const y=84,h=Math.sin(aire*Math.PI),giro=Math.cos(aire*Math.PI),L=CERCA[que];
      const c=aire>.5?lado[abajo_]:lado[cara],s=segunTostado(L,c),alto=Math.max(5,Math.round(s.height*Math.abs(giro)*(que=='tosti'?.86:1))),ancho=s.width;
      g.fillStyle='#0008';g.fillRect(90-ancho*.4,y+30-4,ancho*.8*(1-h*.3),8);g.drawImage(s,0,0,s.width,s.height,Math.round(90-ancho/2),Math.round(y-h*62-alto/2),ancho,alto);
      if(!aire&&J.nota==null){for(let i=0;i<5;i++){const u=(t/500+hsh(i,2))%1;g.fillStyle=u<.5?'#fff6c8':'#ffcf3e';g.fillRect(90+(i-2)*ancho*.24+Math.sin(t/90+i)*3,y+38-u*6,2,2)}humo(g,t,90,y-34,lado[abajo_]);indicador(g,lado[abajo_]/2,.42,.58,calor)}}};return J},
// Varias piezas que se doran cada una a su ritmo
dorar({que,en},mesa){const sitios=en=='bandeja'?HOYOS.map(([x,y])=>[x+4,y+32]):[[56,70],[92,58],[128,72],[62,100],[98,92],[126,104]];
  const P_=sitios.map(([x,y],i)=>({x,y,n:-.25-.28*((i*5)%6),v:.25+.03*hsh(i,2),fin:0,nota:null,sale:0})),J={nota:null,pulso:1,progreso:()=>P_.filter(p=>p.fin).length/P_.length,
    mano(){const p=P_.find(p=>!p.fin&&p.n>.95);return p?[p.x,p.y,1]:[MESA.cx,150,0]},
    abajo(x,y){const p=P_.filter(p=>!p.fin&&p.n>=.2).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(!p||Math.hypot(p.x-x,p.y-y)>26)return;p.fin=1;p.nota=puntua(Math.abs(p.n-1),.16,.7);mesa.golpe();mesa.chispas(p.x,p.y,p.nota>.5?['#ffe27a','#fff']:['#4a2e22','#8a7f94'],7)},mueve(){},arriba(){},
    tic(dt){for(const p of P_)if(!p.fin){p.n+=dt*p.v;if(p.n>=1.95){p.fin=1;p.nota=0}}else p.sale=Math.min(1,p.sale+dt*3);if(J.nota==null&&P_.every(p=>p.sale==1))J.nota=P_.reduce((a,p)=>a+p.nota,0)/P_.length},
    pinta(g,t){fondoFuego(g,t);if(en=='bandeja')g.drawImage(CERCA.bandeja,4,32);else{centrado(g,CERCA.sarten,90,100);charco(g,90,86,66,42,['#c8862a','#dca23a','#f0c566'],t/1400)}
      for(const p of P_){if(p.n<0)continue;if(p.fin&&p.sale==1)continue;const s=segunTostado(CERCA[que],p.n),lista=!p.fin&&p.n>.84&&p.n<1.16;if(!p.fin&&en!='bandeja')for(let i=0;i<4;i++){g.fillStyle='#fff3c4';g.fillRect(p.x-20+i*12+Math.sin(t/80+i+p.x)*2,p.y+14+Math.sin(t/60+i*2)*2,2,2)}g.globalAlpha=1-p.sale;centrado(g,s,p.x,p.y-p.sale*46);g.globalAlpha=1;if(lista){const b=Math.floor(t/140)%2;g.fillStyle='#fff';for(const[a,c]of[[-20,-14],[20,-16],[22,8]]){g.fillRect(p.x+a-2-b,p.y+c,5+b*2,1);g.fillRect(p.x+a,p.y+c-2-b,1,5+b*2)}}if(!p.fin&&p.n>1.35)humo(g,t,p.x,p.y-14,1.6)}}};return J},
hornear({que},mesa){let n=0;const J={nota:null,pulso:1,progreso:()=>Math.min(1,n),mano:()=>[90,100,n>.97?1:0],abajo(){if(n<.3||J.nota!=null)return;J.nota=puntua(Math.abs(n-1),.1,.7);mesa.golpe()},mueve(){},arriba(){},
    tic(dt){if(J.nota==null&&(n+=dt*.2)>=2){n=2;J.nota=0}},
    pinta(g,t){conSombra(g,CERCA.horno,90,86);g.fillStyle='#7a2c14';g.fillRect(18,56,142,82);g.globalAlpha=.35+.12*Math.sin(t/180);g.fillStyle='#ffb23a';g.fillRect(18,112,142,26);g.fillStyle='#ff8a3a';g.fillRect(18,90,142,22);g.globalAlpha=1;g.fillStyle='#8594a8';for(let y=0;y<2;y++)g.fillRect(18,130+y*5,142,1);centrado(g,segunTostado(CERCA[que],n),89,102);g.fillStyle='#ffffff22';for(let i=0;i<30;i++)g.fillRect(30+i,136-i*2.6,16,3);const s=String(Math.max(0,Math.ceil((1-n)*5))).padStart(2,'0');g.fillStyle='#8cf0b0';[...'00:'+s].forEach((c,i)=>cifra(g,c,71+i*6,19));if(n>1.25)humo(g,t,90,40,n);indicador(g,n/2,.42,.58,calor)}};return J},
// Mantener la flecha en lo verde durante unos segundos
hervir({caldo},mesa){const DURA=8;let fuego=.15,pulsa=0,reloj=0,bien=0;const zona=()=>.58+.14*Math.sin(reloj*.8),J={nota:null,pulso:1,progreso:()=>reloj/DURA,mano:()=>[90,100,fuego<zona()?1:0],
    abajo(){pulsa=1},mueve(){},arriba(){pulsa=0},
    tic(dt){if(J.nota!=null)return;fuego=limita(fuego+(pulsa?.55:-.4)*dt,0,1);if(reloj||pulsa)reloj+=dt;if(Math.abs(fuego-zona())<.13)bien+=dt;if(fuego>.92)mesa.chispas(40+Math.random()*100,56,CALDO[caldo],1);if(reloj>=DURA)J.nota=puntua(1-bien/DURA,.22,.9)},
    pinta(g,t){fondoFuego(g,t,.3+fuego*1.6);const y=82;recipiente(g,'cazo',caldo,t/2200,y);const cy=y-58+40,n=Math.round(4+fuego*16);for(let i=0;i<n;i++){const u=(t/(500-fuego*250)+hsh(i,9))%1,x=90+(hsh(i,1)-.5)*104,yy=cy+(hsh(i,2)-.5)*28,r=1+Math.round(u*2);g.fillStyle=CALDO[caldo][2];g.fillRect(x-r,yy-r,r*2+1,r*2);g.fillStyle='#fff';g.fillRect(x-r+1,yy-r,1,1)}humo(g,t,70,cy-16,fuego*1.6);humo(g,t+700,112,cy-16,fuego*1.6);const z=zona();indicador(g,fuego,z-.13,z+.13,frio)}};return J},
machacar(_,mesa){const T_=Array.from({length:8},(_,i)=>({x:90+Math.cos(i*2.4)*(18+i*5),y:80+Math.sin(i*2.4)*(7+i*2),v:2,z:i%3==2})),cae={x:118,y:50,t:0};let tiempo=0,ult=null;
  const quedan=()=>T_.reduce((a,p)=>a+p.v,0),J={nota:null,pulso:1,progreso:()=>1-quedan()/16,mano(t){const p=T_.find(p=>p.v);return p?[p.x,p.y,t%.34<.17?1:0]:[90,80,0]},
    abajo(x,y){if(J.nota!=null)return;Object.assign(cae,{x:limita(x,44,136),y:limita(y,62,98),t:1});let da=0;for(const p of T_)if(p.v&&Math.hypot(p.x-x,p.y-y)<21){p.v--;da=1}mesa.golpe();if(da)mesa.chispas(x,y,['#fff0b5','#ffa655'],6);if(!quedan())J.nota=puntua(tiempo,5,16)},mueve(){},arriba(){},
    tic(dt){if(J.progreso())tiempo+=dt;cae.t=Math.max(0,cae.t-dt*5)},
    pinta(g){const y=100;conSombra(g,CERCA.cazo,90,y);charco(g,90,82,64,23,['#e2b04e','#f3d078','#fdeab0'],1);for(const p of T_){const s=CERCA.cubos[p.z?1:0];if(p.v==2)centrado(g,s,p.x,p.y);else if(p.v==1)g.drawImage(s,0,0,s.width,s.height,Math.round(p.x-11),Math.round(p.y-3),22,9);else{g.fillStyle=p.z?'#ffa655':'#fff0b5';g.fillRect(p.x-6,p.y-1,4,2);g.fillRect(p.x+2,p.y+1,5,2)}}
      g.drawImage(CERCA.pasapures,Math.round(cae.x-26),Math.round(cae.y-80-(1-cae.t)*16))}};return J}
};
// Franja clara en la cara cortada, siguiendo la silueta
function filo(g,s,x,px,py,color){const k='filo'+x;let c=SILUETA.get(s)?.[k];if(!c){const d=s.getContext('2d').getImageData(x,0,1,s.height).data;c=mk(3,s.height,o=>{for(let y=0;y<s.height;y++)if(d[y*4+3]>128){o.r(0,y,3,1,color);o.r(2,y,1,1,osc(color,.45))}},0);const q=siluetaDe(s);q[k]=c}g.drawImage(c,px-1,py)}
function humo(g,t,x,y,fuerza){if(still||fuerza<.5)return;const n=Math.round(fuerza*4);for(let i=0;i<n;i++){const u=(t/1500+i/n)%1,r=2+Math.round(u*4);g.globalAlpha=(1-u)*.5;g.fillStyle=fuerza>1.5?'#4a4358':'#ffffff';g.fillRect(Math.round(x+Math.sin(u*5+i*2)*7-r/2),Math.round(y-u*34),r,r)}g.globalAlpha=1}
// Números del reloj del horno, de 3 × 5
const CIFRAS={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],':':['000','010','000','010','000']};
const cifra=(g,c,x,y)=>CIFRAS[c].forEach((f,j)=>[...f].forEach((b,i)=>b=='1'&&g.fillRect(x+i,y+j,1,1)));
// Arrastrar piezas desde la mesa hasta un sitio
function llevar({que,veces,destino,radio,exacto,salidas,pinta,alCaer},mesa){const s=CERCA[que],[dx,dy]=destino,puestas=[],errores=[];let fuera=salidas.map(([x,y])=>({x,y,x0:x,y0:y})),coge=null,tiros=0;
  const J={nota:null,progreso:()=>puestas.length/veces,
    mano(t){const p=fuera.find(p=>p!=coge)||coge;if(!p)return[dx,dy,0];const u=Math.min(1,t%1.5),a=coge||p;return[a.x0+(dx-a.x0)*u,a.y0+(dy-a.y0)*u,t%1.5<1.1?1:0]},
    abajo(x,y){if(J.nota!=null)return;coge=[...fuera].sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(!coge||Math.hypot(coge.x-x,coge.y-y)>34)coge=null;else Object.assign(coge,{x,y})},
    mueve(x,y){if(coge)Object.assign(coge,{x,y})},
    arriba(){const p=coge;coge=null;if(!p)return;tiros++;const d=Math.hypot(p.x-dx,(p.y-dy)*1.3);if(d>radio)return Object.assign(p,{x:p.x0,y:p.y0});fuera=fuera.filter(q=>q!=p);puestas.push([p.x,p.y]);errores.push(d);mesa.golpe();alCaer?.(p.x,p.y);if(puestas.length==veces)J.nota=exacto?errores.reduce((a,e)=>a+puntua(e,10,radio*1.3),0)/veces:puntua(tiros-veces,0,4)},
    tic(){},pinta(g,t){pinta(g,puestas,t);for(const p of fuera)conSombra(g,s,p.x,p.y-(p==coge?4:0),p==coge?8:3)}};return J}
