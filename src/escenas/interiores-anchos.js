// Plano apaisado de cada interior, para pantallas más anchas que altas. El vertical, el del móvil, está en interiores.js.
// No repite los muebles: los del plano vertical se mueven por grupos, [x0,y0,x1,y1,dx,dy], con lo que tengan encima.
// Lo que no está en ningún grupo se queda donde estaba. «mas» son adornos que solo salen aquí.
const ALTO_ANCHO=190;
function ancha(k,w,[pared,suelo,extra],grupos,mas=[]){const v=MAPA[k],h=ALTO_ANCHO;
  const salto=(x,y)=>(grupos.find(([x0,y0,x1,y1])=>x>=x0&&x<=x1&&y>=y0&&y<=y1)||[0,0,0,0,0,0]).slice(4);
  const mueve=o=>{if(o.salida)return{...o,x:w>>1,y:h-2};const[dx,dy]=salto(o.x,o.y),n={...o,x:o.x+dx,y:o.y+dy};if(o.sobre)n.sobre=o.sobre+dy;if(o.caja)n.caja=o.caja.map((c,i)=>c+(i%2?dy:dx));return n};
  const gente=L=>Object.fromEntries(Object.entries(L||{}).map(([n,[x,y,...r]])=>{const[dx,dy]=salto(x,y);return[n,[x+dx,y+dy,...r]]}));
  v.ancho={...v,w,h,x:w>>1,y:h-22,bg:()=>sala(w,h,pared,suelo,extra),objs:[...v.objs.map(mueve),...mas],npc:gente(v.npc),riv:gente(v.riv)}}
const conVentana=(x,k='#e4572e')=>[mueble(F.ventana,x,40,0,0,{alto:1}),mueble(F.cortina(0,k),x-20,41,0,0,{alto:1}),mueble(F.cortina(1,k),x+20,41,0,0,{alto:1})];

// Cocina a la izquierda con su mesa, y dormitorio a la derecha
ancha('micasa',320,['crema','madera',(g,R)=>{azulejo(R,24,110);alfombra(g,212,134,44,23,'#d8475a')}],[
 [130,150,170,175,-70,-32],[140,65,150,75,112,0],[160,70,195,110,114,0],[165,220,195,230,46,-156],[170,45,185,55,114,-14],[0,220,30,230,0,-48],[50,138,58,146,76,-20],[135,220,145,228,130,-52]],
 [...conVentana(178),mueble(F.planta,304,176,10,5)]);
// Salón a la izquierda, cocina y mesa en el centro, dormitorio y baño a la derecha
ancha('els',340,['azul','madera',(g,R)=>{azulejo(R,158,74);alfombra(g,84,156,46,22,'#5b98c8')}],[
 [140,150,210,170,26,-36],[10,260,50,270,226,-158],[80,245,95,255,202,-180],[60,255,75,265,-44,-86],[180,225,210,240,112,-118],[205,270,225,280,106,-106],[110,230,125,245,0,-78],[150,270,170,280,98,-120]],
 conVentana(252,'#5b98c8'));
// Pupitres a los dos lados, con pasillo en medio
ancha('aula',320,['verde','losa',(g,R)=>{R(109,12,102,38,'#8a5433');R(112,15,96,32,'#1f5a50');R(119,22,40,1,'#fff');R(119,28,30,1,'#bfeccb');R(119,34,46,1,'#fff');cuadro(g,14,18,26,20,'#8fd0ea','#ffc62e');cuadro(g,280,18,26,20,'#ffd8d0','#f0a89a')}],[
 [100,60,110,70,56,0],[185,65,200,75,112,0],[0,100,130,140,0,-12],[131,100,180,140,58,-12],[0,165,130,190,0,-16],[131,165,180,190,58,-16]],
 [108,154].flatMap(y=>[mueble(F.mesa(34),270,y,32,10),mueble(F.silla,270,y+18,10,4)]));
// Mostrador en el centro y una mesa a cada lado
ancha('cafe',320,['crema','losa',(g,R)=>{cuadro(g,98,16,26,20,'#6b412d','#eab060');R(138,10,44,26,'#2b2436');for(const y of[15,20,25,30])R(142,y,y%4?26:32,1,'#fff')}],[
 [60,80,170,110,42,0],[180,60,200,70,42,0],[10,50,62,70,56,0],[10,140,80,165,12,-18],[120,180,185,200,110,-56],[10,230,25,240,0,-60],[185,230,200,240,110,-60]],
 [...conVentana(52,'#a8683f'),...conVentana(276,'#a8683f')]);
// Ropa a la izquierda, sombreros y botas en el centro, mostrador a la derecha
ancha('modas',320,['rosa','madera',g=>alfombra(g,160,128,46,24,'#d8475a')],[
 [110,10,185,50,24,0],[120,95,200,125,104,-8],[15,130,65,155,24,-14],[15,210,35,220,0,-40],[185,225,200,235,110,-54]],
 conVentana(268,'#d8475a'));
// Cajones de fruta a la izquierda y mostrador a la derecha
ancha('momo',320,['verde','losa',(g,R)=>{for(const x of[14,122])for(const y of[18,36]){R(x,y+8,96,3,'#a8683f');for(let i=0;i<9;i++)R(x+4+i*10,y,7,8,['#e4572e','#ffc62e','#5b98c8','#3fae5a'][(i+y)%4])}}],[
 [110,80,195,112,100,0],[10,130,105,152,8,-34],[10,180,60,202,8,-36],[185,220,200,230,112,-52]],
 [...conVentana(270,'#3fae5a'),mueble(F.mesa(38),92,164,36,12),...[84,92,100].map(x=>mueble(M.appel,x,151,0,0,{sobre:164}))]);
ancha('taller',320,['gris','piedra',(g,R)=>{for(const x of[20,112]){R(x,18,70,28,'#a8683f');for(let i=0;i<5;i++){R(x+7+i*13,22,3,14,'#cfd8e4');R(x+5+i*13,22,7,3,'#8a94a8')}}}],[
 [105,80,185,112,104,0],[20,95,50,105,4,4],[20,140,50,145,60,-38],[20,180,50,190,4,-32]],
 [...conVentana(250,'#3f5f86'),mueble(S.bici('#5b98c8')[0],96,152,30,6),mueble(S.doos,300,168,18,8),mueble(S.doos,284,176,18,8)]);
// Mostrador en el centro, impresora a la izquierda y despacho a la derecha
ancha('gemeente',320,['crema','losa',(g,R)=>{R(129,12,62,24,'#1c4fa8');R(131,14,58,20,'#fffaf0');R(137,20,40,2,'#c8450a');R(137,26,30,2,'#1c4fa8');alfombra(g,160,148,50,20,'#5b7ab8')}],[
 [50,80,175,112,48,0],[170,150,220,200,80,-26],[10,150,40,165,8,-38],[10,205,50,230,8,-58],[205,65,220,75,90,0]],
 [...conVentana(54,'#1c4fa8'),...conVentana(266,'#1c4fa8')]);
// Camilla a la izquierda, sillas de espera junto a la pared y mesa a la derecha
ancha('consulta',300,['azul','losa',(g,R)=>{R(20,16,24,24,'#fff');R(29,19,6,18,'#3fae5a');R(23,25,18,6,'#3fae5a');cuadro(g,100,16,30,22,'#ffd8d0','#f0a89a')}],[
 [120,110,175,135,84,0],[170,60,190,75,100,0],[10,160,50,175,4,-16],[90,165,130,172,4,-98],[95,100,110,115,46,2],[170,215,190,225,102,-46]],
 conVentana(204,'#3fae5a'));
ancha('playa',300,['azul','madera',(g,R)=>{for(const[x,k]of[[24,'#ff6a8c'],[60,'#ffc62e'],[96,'#3fae5a'],[132,'#5b6ee0']]){R(x,14,20,32,k);R(x+9,14,2,32,'#fff')}}],[
 [95,80,185,110,92,0],[165,40,180,50,104,0],[30,165,75,180,16,-20],[130,185,190,195,84,-20],[10,205,25,215,0,-36]],
 conVentana(208,'#2f8fcb'));
// Mudanza: cajas a la izquierda, obra en el centro y mesa a la derecha
ancha('piso',320,['crema','madera',(g,R)=>{R(150,10,40,34,'#2f8fcb');R(150,10,40,2,'#8fd0ea');R(156,44,3,6,'#2f8fcb');R(172,44,3,10,'#2f8fcb')}],[
 [200,65,215,75,92,0],[30,135,70,150,0,-22],[140,145,180,162,84,-26],[200,145,220,155,90,-8],[15,225,30,235,0,-58],[200,245,215,255,94,-74],[105,115,120,125,18,0]],
 [...conVentana(246),mueble(S.doos,74,168,18,8)]);
// Un puesto a cada lado y la pizarra a la derecha
ancha('kantoor',340,['gris','piedra',(g,R)=>{for(const x of[92,132,172,212]){R(x,12,32,30,'#fff');R(x+2,14,28,26,'#8fd0ea');R(x+2,30,28,10,'#6d87a8')}}],[
 [180,65,225,80,92,0],[35,140,90,182,10,-30],[150,175,200,220,90,-62],[205,235,220,245,106,-66],[10,260,30,270,0,-90],[115,110,130,125,48,0]]);
// Pista de baile en el centro
ancha('feest',340,['noche','madera',(g,R)=>{alfombra(g,170,140,62,32,'#8a55ab');for(const[x,y,k]of[[130,124,'#ff6a8c'],[200,154,'#ffc62e'],[170,118,'#58b4e0'],[146,158,'#6dba4d'],[210,126,'#fff0a6']])R(x,y,5,3,k)}],[
 [120,30,130,40,44,0],[205,65,225,80,100,0],[150,100,200,120,98,-2],[20,195,50,215,8,-58],[200,235,220,255,100,-74],[110,120,120,130,46,6],[180,155,190,165,36,-14]],
 [mueble(S.slinger,278,32,0,0,{alto:1})]);
