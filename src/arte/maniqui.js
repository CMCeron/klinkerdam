// Maniquí del escaparate de Lotte, la bandeja y el papel de la cuenta
// ropa: {jas,shirt,broek,schoen}: color, o null si aún no se ha elegido. Lo que no está en ropa no lo lleva puesto.
const SIN_COLOR='#cfc8d6';
const ZONAS_MANIQUI={cabeza:[0,16],torso:[16,44],piernas:[44,74],pies:[74,86]};
const maniqui=ropa=>mk(48,90,o=>{
  const t=k=>ropa[k]||SIN_COLOR,lleva=k=>k in ropa,madera='#e6c79c';
  o.r(23,10,2,70,'#8a5433');o.e(24,86,13,3,'#5d3930');o.e(24,8,6,7,madera);o.r(22,14,4,4,osc(madera));
  if(!lleva('schoen')){o.r(15,74,7,6,madera);o.r(26,74,7,6,madera)}
  const b=t('broek');o.r(15,44,18,8,b);o.r(15,50,8,25,b);o.r(25,50,8,25,b);o.r(15,44,18,2,osc(b,.35));o.r(23,52,1,2,osc(b,.35));o.r(20,54,1,20,osc(b,.15));o.r(30,54,1,20,osc(b,.15));
  const s=lleva('shirt')?t('shirt'):'#e9e2ee';o.p([[17,18],[31,18],[40,24],[38,33],[33,31],[33,45],[15,45],[15,31],[10,33],[8,24]],s);o.r(21,18,6,2,osc(s,.3));
  if(lleva('jas')){const j=t('jas');o.p([[16,17],[22,17],[22,52],[12,52],[13,32],[11,44],[5,43],[8,22]],j);o.p([[26,17],[32,17],[40,22],[43,43],[37,44],[35,32],[36,52],[26,52]],j);o.r(21,19,1,33,osc(j,.35));o.r(26,19,1,33,osc(j,.35));for(const y of[26,34,42])o.r(28,y,2,2,cla(j,.7));o.r(14,42,5,1,osc(j,.35));o.r(30,42,5,1,osc(j,.35))}
  if(lleva('schoen')){const z=t('schoen');for(const x of[13,26]){o.r(x+1,73,8,6,z);o.r(x-(x<20?1:0),77,10,4,z);o.r(x-(x<20?1:0),80,10,1,osc(z,.5))}}
});
// Qué prenda hay en una altura del dibujo
const prendaEn=(ropa,y)=>{const[[z]]=Object.entries(ZONAS_MANIQUI).filter(([,[a,b]])=>y>=a&&y<b).concat([['pies']]);return z=='torso'?'jas'in ropa?'jas':'shirt':z=='piernas'?'broek':z=='pies'&&'schoen'in ropa?'schoen':null};
const bandeja=n=>mk(12*n+12,6,o=>{o.r(1,1,12*n+10,3,'#cfd8e4');o.r(1,1,12*n+10,1,'#ffffff');o.r(3,4,12*n+6,1,'#8a94a8')});
const BANDEJAS=[1,2,3].map(bandeja);
S.cuenta=mk(11,14,o=>{o.r(1,1,9,12,'#fffaf0');for(const y of[3,5,7])o.r(3,y,5,1,'#8a7f94');o.r(5,10,3,1,'#e4332e')});
const BOCADILLO=mk(17,14,o=>{o.r(1,1,15,9,'#fff');o.p([[6,9],[11,9],[8,13]],'#fff');for(const x of[4,8,12])o.r(x,5,2,2,INK)});
