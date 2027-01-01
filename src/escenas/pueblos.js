// Los cuatro pueblos. Cada objeto: w palabra, sp dibujo, x centro, y base, fw/fh huella.
const MAPA={};
const ob_=(w,sp,x,y,fw,fh,x2={})=>({w,sp,x,y,fw,fh,...x2});
const cosa=(sp,x,y,fw,fh,x2)=>ob_('',sp,x,y,fw,fh,x2);   // adorno sin palabra
const obj=(w,x,y,fw,fh,x2)=>ob_(w,w,x,y,fw,fh,x2);   // palabra con su propio dibujo
const puerta=(x,y,a,x2={})=>({door:a,x,y,fw:20,fh:4,suelta:1,...x2});   // entrar en un interior u otro pueblo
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
