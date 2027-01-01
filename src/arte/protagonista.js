// Protagonista: opciones de aspecto y cómo se viste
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
YO.abrigo.push('#f4f0ea','#2f3a5c','#e4702e');
Object.assign(YO.extra,{gorra:{hat:'#1c4fa8',hat2:'#153c82'},sombrero:{hat:'#f0d08a',hat2:'#c89a4e'},capa:{capa:'#8a55ab'},sol:{gafas:'#d8203c'}});
