// Dibujos de rivales, objetos de tienda y De Tolk
I.tolk=mk(28,36,o=>{o.r(3,4,22,30,'#1f8f8a');o.r(3,4,3,30,'#4fc4b8');o.r(22,4,3,30,'#14665f');o.r(6,7,16,13,INK);o.r(7,8,14,11,'#bff3d8');o.r(8,9,5,2,'#fff');o.r(8,13,11,1,'#1f8f8a');o.r(8,16,7,1,'#1f8f8a');o.e(14,27,4.5,4.5,'#ffc62e');o.e(13,26,2,2,'#fff0a6');o.r(6,24,3,2,'#c8450a');o.r(19,24,3,2,'#1c4fa8');o.r(19,1,2,4,'#4fc4b8');o.e(20,1.5,1.6,1.6,'#e4332e')});
I.munt=mk(14,14,o=>{o.e(7,7,6,6,'#d9921a');o.e(6.6,6.6,5,5,'#ffc62e');o.r(5,4,2,6,'#fff0a6');o.r(8,4,1,6,'#b87a12')});
I.hart=mk(15,14,o=>{o.e(4.6,5,4,4,'#e4332e');o.e(10.4,5,4,4,'#e4332e');o.p([[1,6],[14,6],[7.5,13]],'#e4332e');o.r(3,3,2,2,'#ffb0a8')});
I.wafel=S.wafel;
I.koffie=mk(26,26,o=>{o.r(5,10,14,13,'#fff');o.r(16,10,3,13,'#c4d2e2');o.r(19,12,4,2,'#fff');o.r(21,13,2,6,'#fff');o.r(19,18,4,2,'#fff');o.r(6,11,12,3,'#6b412d');o.r(5,16,14,3,'#1c4fa8');o.r(3,23,19,2,'#c4d2e2');o.r(9,3,1,5,'#b9c4cc');o.r(13,2,1,5,'#b9c4cc')});
I.paraplu=mk(34,34,o=>{o.e(17,15,15,13,'#c8450a');o.r(0,16,34,18,'#00000000');o.g.clearRect(0,16,34,18);for(const x of[2,12,22])o.e(x+5,16,5,3,'#a33506');o.e(12,11,5,6,'#ff8a5f');o.r(16,16,2,13,'#8a5433');o.r(12,29,6,2,'#8a5433');o.r(12,26,2,4,'#8a5433')});
Object.assign(P,{sem:{skin:'#8a5636',skin2:'#6b3f26',hair:'#241a26',hair2:'#4d3a4d',coat:'#4a5fb0',coat2:'#34458a',coat3:'#7388d6',leg:'#3a3346',shoe:'#fff',hat:'#27a89f',hat2:'#14706b',mochila:'#8a5433',pompon:'#bff3d8',botones:'#26346b'},
 willem:{...SK,hair:'#5a5470',hair2:'#837c9c',coat:'#3a2a55',coat2:'#271b3d',coat3:'#5a4580',leg:'#271b3d',shoe:INK,hat:'#4a3570',hat2:'#1d142e',capa:'#bff3d8',scarf:'#8fe0c4',largo:1,botones:'#bff3d8'}});
// Vecinos de los capítulos 2 a 7
const PL={skin:'#fbd9b5',skin2:'#e0a684'},PM={skin:'#d99a6a',skin2:'#a96a44'},PO={skin:'#8a5636',skin2:'#6b3f26'},ro=(coat,a=.28,b=.3)=>({coat,coat2:osc(coat,a),coat3:cla(coat,b)});
Object.assign(P,{
 els:{...SK,hair:'#e0b04e',hair2:'#ffe08c',...ro('#d8475a'),leg:'#8f2c48',shoe:'#5d2636',falda:1,bob:1,cuello:'#fff8ec',cinto:'#fff8ec'},
 henk:{...PL,hair:'#e6e2ea',hair2:'#ffffff',...ro('#7d9464'),leg:'#7a6250',shoe:'#4a332a',calva:1,bigote:'#f4f1f6',gafas:'#c8923a',botones:'#e8d9a8',largo:1},
 daan:{...SK,hair:'#d98a3a',hair2:'#ffbe66',coat:'#fff4e0',coat2:'#d6c4c0',coat3:'#ffffff',rayas:'#2f74d0',leg:'#c8453a',shoe:'#2f74d0',nino:1,corto:1,raya:8},
 sanne:{...PL,hair:'#b5653a',hair2:'#e8985c',...ro('#f0e4d0'),leg:'#4a4560',shoe:'#3a2430',coleta:'#e4572e',delantal:'#6b412d'},
 mo:{...PM,hair:'#2a2028',hair2:'#5a4650',...ro('#f0a02c'),leg:'#3f5a3a',shoe:'#5d3a2c',barba:1,delantal:'#2f7a4f',manga:1},
 lotte:{...PL,hair:'#4a2a52',hair2:'#8a5590',...ro('#f28ab0'),leg:'#5a3f86',shoe:'#ffffff',bob:1,flequillo:1,falda:1,hat:'#5a3f86',hat2:'#4a3272',labios:'#c8304a'},
 joris:{...SK,hair:'#7a4a2c',hair2:'#b0713f',...ro('#24407a'),leg:'#24304e',shoe:INK,hat:'#24407a',hat2:'#e8b62c',placa:'#ffd24a',bigote:'#7a4a2c',corbata:'#e8b62c',largo:1},
 fatima:{...PM,hair:'#33202a',hair2:'#6a4452',coat:'#fff0d8',coat2:'#d8bfae',coat3:'#ffffff',leg:'#e07a2c',shoe:'#4a332a',peto:1,trenza:'#27a89f',hat:'#27a89f',hat2:'#1a7a74'},
 wit:{...PL,hair:'#8c8a98',hair2:'#c4c2d0',...ro('#8a8494'),leg:'#4e4a5e',shoe:INK,corbata:'#b8304a',gafas:'#8fa6c4',calva:1,maletin:'#7a4a2c',largo:1},
 vos:{...PO,hair:'#2a1c24',hair2:'#5c4450',coat:'#ffffff',coat2:'#c4d2e2',coat3:'#ffffff',leg:'#35608f',shoe:'#5d3a2c',largo:1,bata:'#5fb0c8',fonendo:'#2b1d33',mono:1,gafas:'#c8453a'},
 sofie:{...PM,hair:'#f0c65a',hair2:'#fff0a6',coat:'#ffffff',coat2:'#cfdbe8',coat3:'#ffffff',rayas:'#e4465a',leg:'#2f8fcb',shoe:'#c08450',corto:1,manga:1,melena:1,hat:'#f0d08a',hat2:'#c89a4e',capa:'#e4465a'},
 bram:{...SK,hair:'#5a3626',hair2:'#96603c',...ro('#b83c34'),rayas:'#7e2430',leg:'#2c3a5c',shoe:'#5d3a2c',melena:1,barba:1,guitarra:'#d98a3a'},
 ria:{...PO,hair:'#3a2a30',hair2:'#6a5058',...ro('#e8a02c'),leg:'#8a3a5a',shoe:'#4a2434',falda:1,rizo:1,hat:'#d8475a',hat2:'#f0c03c',labios:'#c8304a',botones:'#8a4a14'},
 karin:{...PL,hair:'#2c2432',hair2:'#64566e',...ro('#1f8f8a'),leg:'#1c4a56',shoe:INK,bob:1,bata:'#fff8ec',largo:1,labios:'#c8304a',maletin:'#5d3a2c'},
 jip:{...SK,hair:'#3fae5a',hair2:'#a4ec7c',...ro('#6a4ac0'),leg:'#2b2440',shoe:'#ffc62e',cascos:'#ff6a8c',flequillo:1,manga:1,cinto:'#ffc62e'}});
for(const k in P)if(!S['p_'+k])S['p_'+k]=[0,1,2,3].map(d=>[0,1,2,3,4].map(f=>person(P[k],d,f)));
// Objetos a escala de las personas. El dibujo grande sigue en la ficha del traductor (I).
S.hond=[0,1].map(f=>mk(20,16,o=>{o.r(1,f?5:3,2,4,'#a9682f');o.r(3,6,10,5,'#c98645');o.r(4,6,8,2,'#e3a963');for(const x of[3,6,9,11])o.r(x,11,2,3,x%2?'#c98645':'#a9682f');o.r(11,2,6,7,'#c98645');o.r(15,5,3,3,'#f6e3c6');o.r(17,5,1,1,INK);o.r(14,4,1,2,INK);o.r(10,2,2,5,'#80481f');o.r(11,9,4,1,'#2f74d0')}));
S.kat=[0,1].map(f=>mk(18,14,o=>{o.r(1,f?4:6,2,5,'#4b4760');o.r(3,6,9,6,'#6a6680');o.r(4,6,6,2,'#918da8');o.r(5,7,1,3,'#4b4760');o.r(8,7,1,3,'#4b4760');o.r(9,3,7,6,'#6a6680');o.r(9,1,2,2,'#6a6680');o.r(14,1,2,2,'#6a6680');o.r(10,6,2,1,INK);o.r(13,6,2,1,INK);o.r(12,7,1,1,'#ff9aa8');o.r(4,11,2,1,'#eee');o.r(10,11,2,1,'#eee')}));
S.eend=[0,1].map(f=>mk(18,14,o=>{const y=f;o.r(2,6+y,2,2,'#f4f0e4');o.r(3,7+y,10,4,'#f4f0e4');o.r(5,7+y,5,2,'#c9b8a0');o.r(10,2+y,5,5,'#1f8a5d');o.r(11,2+y,2,1,'#58c98e');o.r(15,4+y,2,1,'#ffab2e');o.r(13,3+y,1,1,INK);o.r(2,12,12,1,'#bfeaf6')}));
S.wafel=mk(12,11,o=>{o.e(6,6,4.6,3.8,'#a7642a');o.e(6,5,4.6,3.8,'#eab060');for(const x of[3,6,9])o.r(x,2,1,7,'#b9742f');for(const y of[3,6])o.r(2,y,9,1,'#b9742f');o.r(4,2,2,1,'#ffe0a0');o.r(4,4,2,1,'#ffd890')});
S.fiets=mk(34,23,o=>{for(const x of[8,25]){o.ring(x,15,6,'#352b3d');o.ring(x,15,5,'#7a7386');for(let a=0;a<3;a++)o.l(x-3+a*3,11,x+3-a*3,19,'#c8ccd6');o.r(x,15,1,1,INK)}o.l(8,15,13,8,'#e4572e',2);o.l(13,8,22,8,'#ff8a5f');o.l(13,9,22,9,'#c23f22');o.l(22,8,16,15,'#e4572e',2);o.l(16,15,8,15,'#b93a20');o.l(22,4,25,15,'#e4572e',2);o.r(10,5,6,2,'#5d3a2c');o.r(10,5,6,1,'#9a6a4a');o.r(20,2,5,2,'#5d3a2c');o.r(24,5,8,5,'#c79556');o.r(24,5,8,1,'#efc383');o.r(24,7,8,1,'#9b6b38');o.r(15,14,3,3,'#c8ccd6')},0);
S.bank=mk(38,23,o=>{for(const x of[5,30]){o.r(x,4,3,17,'#3f5254');o.r(x,4,1,17,'#7c9896');o.r(x-1,19,5,2,'#3f5254')}for(const[y,k]of[[3,'#dca768'],[8,'#c08450']]){o.r(2,y,34,4,k);o.r(2,y,34,1,'#ffdf9c');o.r(2,y+3,34,1,'#8a5433');for(let i=0;i<5;i++)o.r(4+i*7,y+1+(i&1),4,1,'#a8683f')}o.r(1,14,36,4,'#dca768');o.r(1,14,36,1,'#ffdf9c');o.r(1,17,36,2,'#8a5433')});
S.bord=mk(32,30,o=>{o.r(14,16,4,13,'#8a5433');o.r(14,16,1,13,'#c08450');o.r(1,2,30,16,'#f2f5f7');o.r(2,3,28,14,'#1c4fa8');o.r(3,4,26,1,'#5b8be0');o.r(3,15,26,1,'#153c82')});
// Cocina: ingredientes y platos
const plato=(o,y=22)=>{o.e(17,y,15,5,'#cfdbe8');o.e(17,y-1,14,4,'#ffffff');o.e(17,y-1,10,2.6,'#e4ecf4')};
I.tosti=mk(34,30,o=>{plato(o);o.p([[5,20],[17,6],[29,20]],'#b9742f');o.p([[7,17],[17,5],[27,17]],'#eab060');o.r(6,18,23,2,'#ffd24a');o.r(9,20,3,2,'#ffd24a');o.r(20,20,2,3,'#ffd24a');for(const x of[13,17,21])o.l(x-2,15,x+1,11,'#a7642a')});
I.bloem2=mk(26,32,o=>{o.r(4,6,18,24,'#f4ead8');o.r(18,6,4,24,'#d6c6ae');o.r(3,4,20,4,'#fffaf0');o.r(6,13,13,9,'#1c4fa8');for(let i=0;i<4;i++)o.l(12,20,8+i*3,14,'#ffe27a');o.r(6,24,13,1,'#1c4fa8')});
I.boter=mk(32,22,o=>{o.r(1,16,30,4,'#cfdbe8');o.p([[5,8],[12,4],[28,4],[28,14],[21,17],[5,17]],'#ffd95a');o.p([[5,8],[12,4],[28,4],[21,8]],'#fff0a6');o.r(21,8,1,9,'#e0ab2e');o.p([[9,8],[15,4],[18,4],[12,8]],'#ffffff')});
I.suiker=mk(26,28,o=>{o.r(4,8,18,18,'#d8eef6');o.r(5,13,16,12,'#ffffff');o.r(18,9,3,16,'#b5d4e2');o.r(3,4,20,5,'#e4572e');o.r(3,4,20,1,'#ff9a7a');for(let i=0;i<9;i++)o.r(6+hsh(i,2)*12,15+hsh(i,5)*8,1,1,'#c4d2e2')});
I.pan=mk(52,30,o=>{o.l(34,14,50,9,'#8a5433',3);o.e(20,17,19,9,'#3a3346');o.e(20,14,18,7,'#6d667c');o.e(20,14,16,6,'#2b2436')});
I.appeltaart=mk(38,30,o=>{o.e(19,22,18,6,'#cfdbe8');o.e(19,20,15,7,'#b9742f');o.r(4,13,30,7,'#c98645');o.e(19,13,15,6,'#eab060');for(let i=0;i<5;i++){o.l(6+i*6,9,9+i*6,17,'#a7642a',2);o.l(12+i*5,8,6+i*5,17,'#ffd890')}});
I.erwtensoep=mk(34,28,o=>{o.e(17,20,14,7,'#c4d2e2');o.r(3,13,28,6,'#ffffff');o.e(17,13,14,5,'#ffffff');o.e(17,13,12,4,'#6fa03f');o.r(11,12,4,2,'#e4572e');o.r(19,13,4,2,'#ff9a3c');o.r(15,15,3,1,'#a9d45f');o.r(4,17,26,2,'#1c4fa8');o.l(11,2,12,6,'#cfdbe8');o.l(19,1,20,6,'#cfdbe8')});
// Protagonista personalizable. Todo se combina con todo, sea chica o chico.
const YO={
 piel:[['#fbd9b5','#e0a684'],['#f6cda4','#d99a78'],['#e3ad7c','#b57d54'],['#c98a5c','#96603c'],['#9a6440','#704428'],['#6e4530','#4c2c1e']],
 color:[['#2a2028','#5a4650'],['#6b3c2a','#a9683f'],['#b5653a','#e8985c'],['#e0b04e','#ffe08c'],['#9c3626','#d9643f'],['#d9d5e2','#ffffff'],['#2f74d0','#7fb4f2'],['#e0609a','#ffa8cc']],
 peinado:{corto:{},lado:{raya:8},rizado:{rizo:1},rapado:{rapado:1},melena:{melena:1},coleta:{coleta:'#e4332e'},media:{bob:1,flequillo:1},trenza:{trenza:'#e4332e'},mono:{mono:1}},
 abrigo:['#ffc62e','#d8475a','#2f74d0','#3fae5a','#8a55ab','#f28ab0','#27a89f','#4a4560'],
 abajo:{vaquero:{leg:'#35608f'},negro:{leg:'#3a3346'},falda:{leg:'#b8304a',falda:1,largo:0,botones:0},corto:{leg:'#4a6a9a',corto:1}},
 extra:{nada:{},gafas:{gafas:'#2b1d33'},gorro:{hat:'#d2402f',hat2:'#8f2c30',pompon:'#ffffff'},cascos:{cascos:'#27a89f'},mochila:{mochila:'#8a5433'},flor:{flor:'#ff6a8c'}}};
const YO0={g:'chica',piel:1,color:1,peinado:'melena',abrigo:0,abajo:'vaquero',extra:'nada'};
const aspecto=a=>{const[skin,skin2]=YO.piel[a.piel],[hair,hair2]=YO.color[a.color],c=YO.abrigo[a.abrigo];return{skin,skin2,hair,hair2,coat:c,coat2:osc(c,.26),coat3:cla(c,.4),shoe:'#d2402f',scarf:c=='#d8475a'?'#ffc62e':'#d2402f',largo:1,botones:osc(c,.5),pestanas:a.g=='chica',...YO.peinado[a.peinado],...YO.abajo[a.abajo],...YO.extra[a.extra]}};
const vestir=a=>S.p_yo=[0,1,2,3].map(d=>[0,1,2,3,4].map(f=>person(aspecto(a),d,f)));
