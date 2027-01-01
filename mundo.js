// Mapas: pueblos (terreno pintado) e interiores (salas). Cada objeto: w palabra, sp dibujo, x centro, y base, fw/fh huella.
const MAPA={};
const ob_=(w,sp,x,y,fw,fh,x2={})=>({w,sp,x,y,fw,fh,...x2});
const cosa=(sp,x,y,fw,fh,x2)=>ob_('',sp,x,y,fw,fh,x2);               // adorno sin palabra
const obj=(w,x,y,fw,fh,x2)=>ob_(w,w,x,y,fw,fh,x2);                   // palabra con su propio dibujo
const puerta=(x,y,a,x2={})=>({door:a,x,y,fw:20,fh:4,suelta:1,...x2});  // entrar en un interior u otro pueblo
const arboles=(l,s='boom')=>l.map(([x,y])=>s=='boom'?ob_('boom','boom',x,y,10,6):cosa('pino',x,y,9,5));

MAPA.klinkerdam={n:'Klinkerdam',musica:0,x:240,y:556,objs:[
 ob_('huis','huis1',58,474,70,30),ob_('huis','huis2',138,474,70,30),ob_('huis','huis3',344,474,70,30),ob_('huis','huis4',424,474,70,30),
 puerta(122,478,'micasa',{t:'Tu casa'}),puerta(328,478,'els',{t:'La casa de Els',ch:2}),puerta(408,478,'piso',{t:'El piso',ch:7,foco:'vivir'}),puerta(240,188,'aula',{t:'La escuela',norte:1}),
 puerta(472,506,'winkelbeek',{t:'Winkelbeek',ch:3,px:20,py:220,fw:14,fh:26,borde:1}),cosa('flecha',454,538,6,4),
 cosa('parada',74,546,5,4,{tren:1}),
 ob_('fiets','fiets',192,474,28,6),obj('bord',192,400,8,4),obj('bank',108,558,40,7),obj('bank',330,410,40,7),
 ...[[204,540],[276,540],[204,440],[276,440],[204,246],[276,290]].map(([x,y])=>obj('lantaarn',x,y,6,4)),
 obj('hond',330,566,22,6),obj('kat',376,600,14,5),obj('eend',152,598,16,6,{agua:1}),obj('bloem',300,612,24,5),obj('bloem',372,662,24,5),obj('bloem',160,420,24,5),
 ...arboles([[30,580],[196,682],[322,690],[392,580],[446,668],[30,430],[92,420],[390,424],[452,430],[158,112],[300,64],[26,300],[176,290],[20,110]]),
 ...arboles([[14,700],[52,698],[98,702],[146,700],[250,702],[286,700],[362,702],[404,700],[466,700],[14,640],[466,610],[14,474],[14,46],[50,38],[92,42],[128,36],[176,44],[214,38],[256,40],[340,38],[378,42],[418,36],[462,44],[470,110],[470,180],[14,180],[470,292]],'pino'),
 ob_('water','',108,612,120,62,{area:1}),ob_('brug','',240,374,52,8,{area:1}),
 obj('molen',84,184,60,16),obj('school',240,184,118,24),
 obj('kaas',332,186,42,12),obj('brood',381,186,42,12),obj('appel',430,186,42,12),obj('vis',338,288,42,12),obj('melk',388,288,42,12),obj('ei',438,288,42,12),
 obj('koe',66,280,32,8),obj('schaap',122,275,24,6),obj('boot',112,338,86,14,{agua:1}),obj('tulp',394,122,140,76),
 ...[32,66,100,134].map(x=>cosa('hek',x,250,33,4)),cosa('steen',44,664,18,6),cosa('steen',300,392,18,6),...[[40,600],[172,640],[70,656]].map(([x,y])=>cosa('riet',x,y,6,3))],
 npc:{truus:[304,500],kees:[282,392],noor:[296,252],anna:[196,206],henk:[356,430,2],sem:[250,560,2,2],willem:[178,524,8]},
 riv:{gans:[410,238]}};

MAPA.winkelbeek={n:'Winkelbeek',musica:1,x:30,y:220,objs:[
 cosa('cafe',70,184,86,26),cosa('modas',180,184,86,26),cosa('momo',290,184,86,26),ob_('huis','huis4',390,184,70,26),ob_('huis','huis1',462,184,70,26),
 puerta(94,188,'cafe',{t:'El café de Sanne'}),puerta(204,188,'modas',{t:'La tienda de Lotte'}),puerta(314,188,'momo',{t:'La tienda de Mo'}),
 puerta(6,218,'klinkerdam',{t:'Klinkerdam',px:452,py:508,fw:12,fh:30,borde:1}),cosa('flechai',22,264,6,4),cosa('parada',480,268,5,4,{tren:1}),
 ob_('friet','frietkraam',96,330,44,12),obj('bank',270,292,40,7),obj('lantaarn',140,262,6,4),obj('lantaarn',340,262,6,4),obj('fiets',392,262,28,6),
 obj('bloem',168,300,24,5),obj('bloem',300,352,24,5),obj('kat',262,372,14,5),obj('eend',384,388,16,6,{agua:1}),ob_('water','',392,392,100,54,{area:1}),
 ...arboles([[40,350],[150,410],[290,450],[330,330],[474,350],[60,450]]),...arboles([[14,494],[60,496],[110,492],[170,496],[214,494],[260,496],[330,494],[380,496],[430,492],[484,494],[14,390],[486,440],[14,50],[60,42],[120,46],[240,44],[350,40],[430,46],[486,60]],'pino'),
 cosa('riet',330,404,6,3),cosa('riet',452,384,6,3),...[210,176].map(x=>cosa('hek',x,440,33,4))],
 npc:{sem:[220,340,3,3]},riv:{wesp:[128,372]}};

MAPA.spoordrecht={n:'Spoordrecht',musica:2,x:100,y:228,objs:[
 obj('trein',330,72,160,12),obj('station',100,190,128,26),obj('museum',282,190,120,24),obj('kerk',408,190,80,24),obj('hotel',508,190,78,24),cosa('kantoor',618,190,88,24),
 puerta(618,194,'kantoor',{t:'La oficina',ch:7,foco:'trabajar'}),{tren:1,x:100,y:196,fw:40,fh:4,suelta:1},
 obj('tram',130,312,118,14),obj('auto',420,308,48,10),obj('bus',560,310,86,12),obj('halte',196,250,44,8),obj('stoplicht',290,254,6,4),obj('koffer',40,222,12,5),obj('kaartje',150,246,12,4),
 ob_('zebrapad','',320,312,40,46,{area:1}),
 cosa('gemeente',96,476,104,26),cosa('consulta',212,476,74,26),cosa('taller',420,476,86,26),obj('winkel',540,476,86,26),
 puerta(96,480,'gemeente',{t:'El ayuntamiento',ch:5}),puerta(194,480,'consulta',{t:'La consulta',ch:5}),puerta(444,480,'taller',{t:'El taller de bicis'}),
 obj('lantaarn',240,250,6,4),obj('lantaarn',460,250,6,4),obj('lantaarn',270,500,6,4),obj('lantaarn',360,500,6,4),obj('fiets',484,488,28,6),obj('bank',560,240,40,7),obj('bank',150,350,40,7),
 obj('bloem',250,390,24,5),obj('bloem',384,386,24,5),...arboles([[30,390],[270,430],[366,420],[640,400],[480,380],[590,376],[650,480]]),...arboles([[20,564],[70,566],[120,562],[170,566],[230,564],[290,566],[350,564],[410,566],[470,562],[530,566],[590,564],[650,566]],'pino')],
 npc:{joris:[140,222],sem:[380,222,4,5]},riv:{duif:[320,226,4],mug:[320,410,5]}};

MAPA.duinzand={n:'Duinzand',musica:3,x:60,y:448,objs:[
 ob_('zee','',280,116,560,112,{area:1}),cosa('playa',110,422,86,26),puerta(134,426,'playa',{t:'La tienda de la playa'}),ob_('huis','huis2',420,422,70,26),puerta(404,426,'feest',{t:'La fiesta',ch:7,foco:'colegas'}),
 cosa('vuurtoren',512,350,26,14),cosa('parada',26,432,5,4,{tren:1}),
 obj('parasol',100,214,6,5),obj('bal',150,236,10,4),obj('ijs',74,232,8,4),obj('schelp',230,152,12,4),obj('vlieger',300,186,8,4),obj('zonnebril',122,220,12,3),obj('paraplu',344,250,16,5),obj('tent',430,234,48,12),obj('vuur',380,290,16,6),obj('gitaar',462,262,10,4),obj('radio',196,230,16,5),obj('ballon',250,268,6,4),obj('cadeau',286,276,14,5),
 obj('bank',330,418,40,7),obj('lantaarn',220,420,6,4),obj('lantaarn',280,420,6,4),...[60,90,300,330,360,390].map((x,i)=>cosa('palo',x,320+(i%2)*3,4,3)),...[[40,300],[170,300],[470,310],[540,250],[200,350],[320,348],[70,350]].map(([x,y])=>cosa('duna',x,y,20,4)),
 obj('bloem',180,510,24,5),obj('bloem',400,520,24,5),obj('kat',340,500,14,5),...arboles([[70,562],[262,566],[470,562],[540,420]]),...arboles([[20,576],[90,574],[150,576],[210,574],[320,576],[380,574],[440,576],[500,574],[548,576]],'pino')],
 npc:{sofie:[168,268],bram:[410,300],sem:[256,350,6,8]},riv:{kwal:[500,176]}};

// ---------- Interiores ----------
const PARED={crema:['#f4e4bc','#ecd8a8'],rosa:['#f4c4cc','#eeb4c0'],azul:['#c4dcec','#b4d0e4'],verde:['#cce4c8','#bcd8ba'],malva:['#d8cce8','#ccbce0'],gris:['#d8dce4','#ccd0da'],noche:['#4a3a78','#403068']};
function sala(w,h,pared,suelo,extra){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),[a,b]=PARED[pared],R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
 R(0,0,w,h,INK);R(4,4,w-8,56,a);for(let x=4;x<w-4;x+=12)R(x,4,6,56,b);R(4,4,w-8,2,osc(b,.2));R(4,54,w-8,6,'#fffaf0');R(4,59,w-8,1,osc(b,.35));
 if(suelo=='madera')for(let y=60;y<h-4;y++){const f=(y-60)/9|0,q=(y-60)%9;for(let x=4;x<w-4;x++){const id=(x+f*29)/46|0,l=(x+f*29)%46,t=hsh(id,f,4);g.fillStyle=q==8||l==0?'#a87044':q==0?'#eebf88':t<.33?'#d8a068':t<.66?'#dfaa72':'#d29a60';if(q==4&&hsh(x>>3,f,9)<.12)g.fillStyle='#c48c54';g.fillRect(x,y,1,1)}}
 else for(let y=60;y<h-4;y++)for(let x=4;x<w-4;x++){const X=(x-4)%16,Y=(y-60)%16,m=(((x-4)>>4)+((y-60)>>4))&1,[p,q]=suelo=='losa'?['#f4f0ea','#c8d8e4']:['#b8c0d0','#a8b2c6'];g.fillStyle=X==0||Y==0?osc(m?p:q,.14):X==1||Y==1?cla(m?p:q,.5):m?p:q;g.fillRect(x,y,1,1)}
 R(4,60,w-8,3,'#1e143c30');const m=w>>1;R(m-13,h-12,26,12,'#8a5433');R(m-12,h-11,24,10,'#c8643c');R(m-10,h-9,20,1,'#f0a878');R(m-10,h-5,20,1,'#f0a878');extra?.(g,R,w,h);return c}
const alfombra=(g,cx,cy,a,b,k)=>{for(let y=-b;y<=b;y++){const q=Math.round(a*Math.sqrt(1-(y/b)**2));g.fillStyle=y%7==0?cla(k,.45):Math.abs(y)>b-3?osc(k,.35):k;g.fillRect(cx-q,cy+y,q*2,1)}};
const cuadro=(g,x,y,w,h,k,l)=>{g.fillStyle=INK;g.fillRect(x,y,w,h);g.fillStyle='#dca768';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=k;g.fillRect(x+3,y+3,w-6,h-6);g.fillStyle=l;g.fillRect(x+3,y+h-8,w-6,5)};
const azulejo=(R,x,w)=>{R(x,40,w,20,'#ffffff');for(let X=x;X<x+w;X+=8){R(X,40,1,20,'#c4d8ea');if((X/8|0)%2){R(X+4,46,1,5,'#5b8be0');R(X+2,48,5,1,'#5b8be0')}}for(const y of[40,50])R(x,y,w,1,'#c4d8ea')};
// Interior: fondo, objetos, personas. La salida es la esterilla de abajo.
const casa=(k,o)=>{const m=MAPA[k]={in:1,musica:o.musica??4,x:o.w>>1,y:o.h-22,...o};m.objs=[{door:o.fuera[0],px:o.fuera[1],py:o.fuera[2],salida:1,x:o.w>>1,y:o.h-2,fw:22,fh:10,suelta:1,t:MAPA[o.fuera[0]].n},...o.objs]};
const mueble=(img,x,y,fw,fh=6,x2)=>({w:'',img,x,y,fw,fh,...x2});
casa('micasa',{n:'Tu casa',w:200,h:250,fuera:['klinkerdam',122,486],bg:()=>sala(200,250,'crema','madera',(g,R)=>{azulejo(R,24,118);alfombra(g,78,178,40,24,'#d8475a')}),objs:[
 mueble(F.nevera,16,68,18,8,{uso:'nevera'}),mueble(F.encimera(58),56,68,58,8),mueble(F.fregadero,40,54,0,0,{alto:1}),mueble(M.brood,62,52,0,0,{alto:1}),mueble(F.utiles,78,52,0,0,{alto:1}),mueble(F.horno,96,68,20,8,{uso:'cocina'}),mueble(F.campana,96,34,0,0,{alto:1}),mueble(F.vajilla,121,68,24,8,{uso:'recetas'}),
 mueble(F.ventana,52,38,0,0,{alto:1}),mueble(F.cortina(0,'#e4572e'),32,39,0,0,{alto:1}),mueble(F.cortina(1,'#e4572e'),72,39,0,0,{alto:1}),
 mueble(F.espejo,146,70,16,5,{uso:'espejo'}),mueble(S.bed,176,108,32,34),mueble(F.mesa(40),150,170,38,12),mueble(F.silla,138,156,10,4),mueble(F.silla,162,156,10,4),mueble(F.plato,150,157,0,0,{alto:1}),mueble(F.planta,16,224,10,5),mueble(S.kast,180,226,28,8),
 mueble(S.vlieger,178,50,0,0,{alto:1,si:'vlieger'})],npc:{}});
casa('els',{n:'La casa de Els',w:236,h:300,fuera:['klinkerdam',328,486],bg:()=>sala(236,300,'azul','madera',(g,R)=>{azulejo(R,158,74);alfombra(g,84,206,44,26,'#5b98c8');}),objs:[
 obj('deur',20,60,20,4,{pared:1}),obj('raam',122,44,0,0,{pared:1}),obj('klok',46,66,12,6),obj('kast',82,68,26,8),obj('koelkast',168,68,18,8),mueble(F.encimera(42,'#7fae6a'),204,68,42,8),
 obj('televisie',30,132,28,10),obj('lamp',62,130,10,5),obj('bank',30,176,36,7,{sp:'bank'}),obj('tafel',164,166,42,12),ob_('boek','boek',156,154,0,0,{sobre:166}),obj('stoel',196,164,10,5),obj('sleutel',178,154,0,0,{sobre:166}),
 obj('bed',30,268,30,34),obj('plant',66,262,12,6),obj('spiegel',88,250,14,5),obj('bad',198,234,40,12),obj('wc',214,276,14,8)].filter(o=>o.w!='bank'),npc:{els:[116,120],daan:[118,238]},riv:{spin:[160,274]}});
casa('aula',{n:'La escuela',w:210,h:240,fuera:['klinkerdam',240,200],bg:()=>sala(210,240,'verde','losa',(g,R)=>{R(54,12,102,38,'#8a5433');R(57,15,96,32,'#1f5a50');R(64,22,40,1,'#fff');R(64,28,30,1,'#bfeccb');R(64,34,46,1,'#fff');cuadro(g,14,18,26,20,'#8fd0ea','#ffc62e')}),objs:[
 mueble(null,104,66,96,6,{uso:'retos',caja:[54,12,102,50]}),...[[50,120],[104,120],[158,120],[50,170],[104,170],[158,170]].map(([x,y])=>mueble(F.mesa(34),x,y,32,10)),...[[50,138],[104,138],[158,138],[50,188],[104,188],[158,188]].map(([x,y])=>mueble(F.silla,x,y,10,4)),obj('boek',56,107,0,0,{sobre:120}),mueble(M.appel,104,107,0,0,{sobre:120}),mueble(F.planta,192,70,10,5)],npc:{}});
casa('cafe',{n:'El café de Sanne',w:210,h:260,musica:5,fuera:['winkelbeek',94,198],bg:()=>sala(210,260,'crema','losa',(g,R)=>{cuadro(g,16,16,26,20,'#6b412d','#eab060');R(60,12,44,26,'#2b2436');for(const y of[17,22,27,32])R(64,y,y%4?26:32,1,'#fff')}),objs:[
 mueble(F.vajilla,188,68,24,8),mueble(F.mostrador(96,'#a8683f'),118,106,96,12,{n:'sanne'}),obj('koffie',80,86,0,0,{sobre:106}),obj('thee',98,86,0,0,{sobre:106}),obj('taart',122,87,0,0,{sobre:106}),obj('sap',142,87,0,0,{sobre:106}),obj('bier',158,87,0,0,{sobre:106}),
 mueble(F.mesa(36),46,160,34,12),obj('soep',46,147,0,0,{sobre:160}),mueble(F.silla,20,158,10,4),mueble(F.silla,72,158,10,4),mueble(F.mesa(36),152,198,34,12),obj('pannenkoek',152,185,0,0,{sobre:198}),mueble(F.silla,126,196,10,4),mueble(F.silla,178,196,10,4),mueble(F.planta,18,236,10,5),mueble(F.planta,192,236,10,5)],npc:{sanne:[118,86,0,0,1]}});
casa('modas',{n:'La tienda de Lotte',w:210,h:250,musica:5,fuera:['winkelbeek',204,198],bg:()=>sala(210,250,'rosa','madera',(g)=>alfombra(g,96,176,46,26,'#d8475a')),objs:[
 mueble(F.perchero(['#d8475a','#ffc62e','#3fae5a']),32,72,44,6),obj('jas',74,70,12,5),mueble(F.espejo,98,72,16,5,{uso:'espejo'}),mueble(F.estante(66),150,26,0,0,{alto:1}),...['#5a3f86','#27a89f','#e4572e','#f0d08a'].map((k,i)=>mueble(F.gorro(k),126+i*16,24,0,0,{alto:1})),mueble(F.estante(66),150,46,0,0,{alto:1}),mueble(F.botas,130,44,0,0,{alto:1}),
 mueble(F.mostrador(70),160,122,70,12,{n:'lotte'}),mueble(F.caja,138,102,0,0,{sobre:122}),obj('tas',170,104,0,0,{sobre:122}),mueble(F.mesa(40),40,150,38,12),obj('shirt',30,137,0,0,{sobre:150}),obj('broek',50,138,0,0,{sobre:150}),obj('schoen',118,40,0,0,{w:'schoen',sobre:46,y:44,x:152}),mueble(F.maniqui,24,216,10,5),mueble(F.planta,192,230,10,5)],npc:{lotte:[160,102,0,0,1]}});
casa('momo',{n:'La tienda de Mo',w:210,h:250,musica:5,fuera:['winkelbeek',314,198],bg:()=>sala(210,250,'verde','losa',(g,R)=>{for(const y of[18,36]){R(14,y+8,96,3,'#a8683f');for(let i=0;i<9;i++)R(18+i*10,y,7,8,['#e4572e','#ffc62e','#5b98c8','#3fae5a'][(i+y)%4])}}),objs:[
 mueble(F.mostrador(84,'#2f7a4f'),148,110,84,12,{n:'mo'}),obj('kassa',122,90,0,0,{sobre:110}),obj('geld',146,90,0,0,{sobre:110}),
 ...[[34,150,'tomaat'],[84,150,'banaan'],[34,200,'aardappel']].flatMap(([x,y,w])=>[mueble(F.mesa(38),x,y,36,12),...[-10,8].map(d=>({...mueble(S[w],x+d,y-14,0,0,{sobre:y})})),obj(w,x,y-11,0,0,{sobre:y+.5})]),mueble(F.planta,190,228,10,5)],npc:{mo:[150,90,0,0,1]}});
casa('taller',{n:'El taller de bicis',w:200,h:230,musica:5,fuera:['spoordrecht',444,490],bg:()=>sala(200,230,'gris','piedra',(g,R)=>{R(20,18,70,28,'#a8683f');for(let i=0;i<5;i++){R(27+i*13,22,3,14,'#cfd8e4');R(25+i*13,22,7,3,'#8a94a8')}}),objs:[mueble(F.mostrador(70,'#3f5f86'),146,110,70,12,{n:'fatima'}),mueble(F.caja,126,90,0,0,{sobre:110}),...['#e4572e','#3fae5a','#ffc62e'].map((c,i)=>mueble(S.bici(c)[0],36,100+i*42,30,6))],npc:{fatima:[150,90,0,0,1]}});
casa('gemeente',{n:'El ayuntamiento',w:230,h:280,musica:4,fuera:['spoordrecht',96,490],bg:()=>sala(230,280,'crema','losa',(g,R)=>{R(84,12,62,24,'#1c4fa8');R(86,14,58,20,'#fffaf0');R(92,20,40,2,'#c8450a');R(92,26,30,2,'#1c4fa8');alfombra(g,115,220,50,20,'#5b7ab8')}),objs:[
 mueble(F.mostrador(120,'#8a5433'),112,112,120,12,{n:'wit'}),obj('computer',68,94,0,0,{sobre:112}),obj('formulier',94,91,0,0,{sobre:112}),obj('pen',130,92,0,0,{sobre:112}),obj('paspoort',154,91,0,0,{sobre:112}),
 obj('bureau',194,172,44,12),obj('telefoon',182,158,0,0,{sobre:172}),obj('brief',204,157,0,0,{sobre:172}),obj('printer',28,160,22,10),obj('agenda',28,214,0,0,{sobre:226}),mueble(F.mesa(36),28,226,34,12),mueble(F.silla,194,196,10,4),mueble(F.planta,16,72,10,5),mueble(F.planta,214,72,10,5)],npc:{wit:[112,92,0,0,1]}});
casa('consulta',{n:'La consulta',w:200,h:240,musica:4,fuera:['spoordrecht',194,490],bg:()=>sala(200,240,'azul','losa',(g,R)=>{R(20,16,24,24,'#fff');R(29,19,6,18,'#3fae5a');R(23,25,18,6,'#3fae5a');cuadro(g,140,16,30,22,'#ffd8d0','#f0a89a')}),objs:[obj('dokter',62,78,12,5),mueble(F.mesa(48),146,132,46,12),obj('pil',130,119,0,0,{sobre:132}),obj('pleister',146,118,0,0,{sobre:132}),obj('thermometer',162,119,0,0,{sobre:132}),mueble(S.bed,30,170,30,34),mueble(F.silla,100,170,10,4),mueble(F.silla,120,170,10,4),mueble(F.vajilla,180,70,22,8),mueble(F.planta,180,222,10,5)],npc:{vos:[104,110]}});
casa('playa',{n:'La tienda de la playa',w:200,h:230,musica:3,fuera:['duinzand',134,438],bg:()=>sala(200,230,'azul','madera',(g,R)=>{for(const[x,k]of[[24,'#ff6a8c'],[60,'#ffc62e'],[96,'#3fae5a']]){R(x,14,20,32,k);R(x+9,14,2,32,'#fff')}}),objs:[mueble(F.mostrador(80,'#2f8fcb'),140,108,80,12,{n:'kiki'}),mueble(F.caja,112,88,0,0,{sobre:108}),mueble(S.bal,150,88,0,0,{sobre:108}),mueble(S.vlieger,172,46,0,0,{alto:1}),mueble(F.estante(46),40,72,40,5),mueble(S.schelp,34,67,0,0,{sobre:72}),mueble(S.parasol,40,170,8,5),mueble(S.bal,64,176,10,4),mueble(S.tent,160,190,48,10),mueble(S.zonnebril,52,66,0,0,{sobre:72}),mueble(F.planta,18,210,10,5)],npc:{kiki:[142,88,0,0,1]}});
casa('piso',{n:'Tu piso nuevo',w:230,h:270,fuera:['klinkerdam',408,486],bg:()=>sala(230,270,'crema','madera',(g,R)=>{R(150,10,40,34,'#2f8fcb');R(150,10,40,2,'#8fd0ea');R(156,44,3,6,'#2f8fcb');R(172,44,3,10,'#2f8fcb')}),objs:[
 mueble(F.ventana,56,40,0,0,{alto:1}),obj('verwarming',56,70,32,6),obj('ladder',152,78,14,6),obj('verf',178,82,10,5),obj('wasmachine',208,72,20,8),obj('doos',40,140,18,8),mueble(S.doos,58,146,18,8),mueble(F.mesa(40),160,160,38,12),obj('hamer',160,147,0,0,{sobre:160}),obj('bezem',210,150,8,4),obj('brievenbus',24,232,12,5),mueble(F.planta,208,250,10,5)],npc:{ria:[112,120]}});
casa('kantoor',{n:'La oficina',w:240,h:290,fuera:['spoordrecht',618,206],bg:()=>sala(240,290,'gris','piedra',(g,R)=>{for(const x of[92,132]){R(x,12,32,30,'#fff');R(x+2,14,28,26,'#8fd0ea');R(x+2,30,28,10,'#6d87a8')}}),objs:[
 obj('lift',30,64,30,5),obj('koffiemachine',68,52,0,0,{sobre:68}),mueble(F.encimera(34,'#8a94a8'),68,68,34,8),obj('whiteboard',202,74,44,6),
 obj('bureau',60,158,44,12),obj('scherm',50,146,0,0,{sobre:158}),obj('toetsenbord',68,158-7,0,0,{sobre:158.5}),obj('muis',84,152,0,0,{sobre:158.6}),mueble(F.silla,60,180,10,4),mueble(S.bureau,176,196,44,12),obj('map',170,182,0,0,{sobre:196}),mueble(F.silla,176,218,10,4),obj('prullenbak',214,240,12,6),mueble(F.planta,20,266,10,5)],npc:{karin:[122,118]}});
casa('feest',{n:'La fiesta',w:240,h:280,musica:6,fuera:['duinzand',404,438],bg:()=>sala(240,280,'noche','madera',(g,R)=>{alfombra(g,120,186,56,34,'#8a55ab');for(const[x,y,k]of[[80,170,'#ff6a8c'],[150,200,'#ffc62e'],[120,164,'#58b4e0'],[96,204,'#6dba4d'],[160,172,'#fff0a6']])R(x,y,5,3,k)}),objs:[
 obj('slinger',62,32,0,0,{pared:1}),obj('discobal',126,34,0,0,{pared:1}),obj('speaker',22,74,20,8),mueble(S.speaker,216,74,20,8),obj('microfoon',64,82,8,4),obj('tafel',174,118,42,12,{w:'',sp:'tafel'}),obj('pizza',164,105,0,0,{sobre:118}),obj('glas',182,105,0,0,{sobre:118}),obj('fles',192,105,0,0,{sobre:118}),mueble(F.mesa(34),34,214,32,12),obj('camera',34,201,0,0,{sobre:214}),mueble(S.ballon,216,240,6,4),mueble(S.ballon,206,250,6,4)],npc:{jip:[116,124],bram:[86,96,7],sofie:[186,160,7]}});
P.kiki={...PL,hair:'#f0c65a',hair2:'#fff0a6',...ro('#27a89f'),leg:'#ff8a5c',shoe:'#fff',coleta:'#e4332e',hat:'#fff4dc',hat2:'#2f8fcb'};S.p_kiki=[0,1,2,3].map(d=>[0,1,2].map(f=>person(P.kiki,d,f)));
