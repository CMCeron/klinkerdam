// Muebles e interiores. Escala: el personaje mide 16 × 32.
// Encimera, mostrador y mesa: a la cintura (unos 20). Puerta, nevera y armario: algo más altos que él (unos 40).
const F={};
const tablero=(o,w,h=6,k='#e9b878')=>{o.r(0,0,w,h,k);o.r(0,0,w,1,cla(k));o.r(0,h-1,w,1,osc(k,.25))};
F.nevera=mk(20,42,o=>{o.r(1,1,18,38,'#bfe6de');o.r(1,1,3,38,'#eafbf6');o.r(16,1,3,38,'#8fcabf');o.r(1,14,18,1,'#4f8f86');o.r(14,7,1,5,'#fff');o.r(14,17,1,8,'#fff');o.r(5,4,3,3,'#ffe27a');o.r(6,8,4,3,'#ff9ab0');o.r(2,39,3,2,INK);o.r(15,39,3,2,INK)});
F.encimera=(w,k='#5b98c8',fr=1)=>mk(w,22,o=>{tablero(o,w,7);o.r(1,7,w-2,13,k);const n=Math.round((w-2)/11),d=(w-2)/n;for(let i=0;i<n;i++){const x=Math.round(1+i*d),z=Math.round(d)-2;o.r(x+1,9,z,10,cla(k,.22));o.r(x+1,9,z,1,cla(k,.5));o.r(x+z-2,13,1,3,'#ffd24a')}o.r(1,20,w-2,2,osc(k,.5))});
F.fregadero=mk(16,13,o=>{o.r(1,7,14,5,'#8f9bb0');o.r(2,8,12,3,'#5e6a82');o.r(7,2,2,5,'#dfe6f0');o.r(7,2,5,2,'#dfe6f0');o.r(11,3,1,2,'#dfe6f0')});
F.horno=mk(20,24,o=>{o.r(1,1,18,6,'#4a4560');o.e(5.5,3.8,2.5,1.5,'#2b2436');o.e(14,3.8,2.5,1.5,'#2b2436');o.r(1,7,18,14,'#f4f0ea');for(const x of[4,8,12,15])o.r(x,8,1,1,'#e4572e');o.r(3,11,14,7,'#3a3346');o.r(5,12,10,5,'#ff9a3c');o.r(6,14,8,2,'#ffd24a');o.r(1,21,18,2,'#3a3346')});
F.campana=mk(20,18,o=>{o.r(7,0,6,10,'#c4cbd8');o.p([[7,8],[13,8],[19,15],[1,15]],'#dfe4ec');o.r(1,15,18,2,'#8f9bb0')});
F.alacena=(w)=>mk(w,16,o=>{o.r(1,1,w-2,14,'#5b98c8');const n=Math.round(w/11),d=(w-2)/n;for(let i=0;i<n;i++){const x=Math.round(1+i*d),z=Math.round(d)-2;o.r(x+1,2,z,11,'#7db2da');o.r(x+1,2,z,1,'#b4dcf2');o.r(x+z-1,8,1,3,'#ffd24a')}});
F.vajilla=mk(26,44,o=>{o.r(1,1,24,40,'#a8683f');o.r(3,3,20,21,'#5d3930');for(const y of[13,23]){o.r(3,y,20,2,'#d99a5c')}
  for(const x of[4,10,16]){o.e(x+3,9.5,2.6,3,'#fff');o.r(x+2,8,2,2,'#5b8be0')}[['#e4572e',5],['#3fae5a',11],['#ffc62e',17]].forEach(([k,x])=>{o.r(x,17,4,6,k);o.r(x,16,4,1,'#f0e6d8')});
  for(const x of[3,13]){o.r(x,27,10,12,'#c98645');o.r(x,27,10,1,'#eab27a');o.r(x==3?11:14,32,1,2,'#ffd24a')}o.r(1,41,24,2,'#5d3930')});
F.ventana=mk(38,28,o=>{o.r(1,1,36,24,'#fff8ec');o.r(3,3,32,19,'#8fd3ee');o.p([[3,22],[3,17],[15,13],[35,17],[35,22]],'#5fb04c');o.r(8,6,6,2,'#fff');o.r(26,12,2,6,'#8a5433');o.l(22,7,32,16,'#fff8ec');o.l(32,7,22,16,'#fff8ec');o.r(18,3,2,19,'#fff8ec');o.r(3,11,32,2,'#fff8ec');o.r(0,24,38,3,'#dca768')});
F.cortina=(s,k='#e4572e')=>mk(9,28,o=>{for(let i=0;i<4;i++)o.r(1+i*2,1,2,25-(s?3-i:i)*2,i%2?k:cla(k,.35))});
F.mesa=(w)=>mk(w,26,o=>{o.r(2,14,3,11,'#8a5433');o.r(w-5,14,3,11,'#8a5433');o.r(0,0,w,13,'#c98645');for(let y=1;y<11;y+=4)o.r(1,y,w-2,1,'#dda466');o.r(0,11,w,3,'#9c5f34')});
F.silla=mk(13,24,o=>{o.r(1,1,2,21,'#8a5433');o.r(10,1,2,21,'#8a5433');for(const y of[2,6])o.r(3,y,7,2,'#c98645');o.r(1,11,11,5,'#e4572e');o.r(1,11,11,1,'#ff9a7a')});
F.planta=mk(14,22,o=>{for(const[x,y]of[[2,5],[5,1],[9,2],[12,6]])o.l(7,13,x,y,'#3f974a',2);o.e(7,8,4,4,'#6dba4d');o.r(3,14,8,7,'#c8643c');o.r(2,13,10,2,'#e8875a')});
F.sarten=mk(17,7,o=>{o.l(10,3,15,2,'#8a5433',1);o.e(6,3.6,4.6,2.4,'#5a5468');o.e(6,3.2,3.2,1.3,'#2b2436')});
F.utiles=mk(7,11,o=>{o.r(1,1,1,5,'#c8ccd6');o.r(3,1,1,5,'#8a5433');o.r(5,1,1,5,'#c8ccd6');o.r(1,5,5,5,'#e4572e')});
F.tabla=mk(18,6,o=>{o.r(1,1,16,4,'#a7642a');o.r(1,1,16,1,'#d99a5c')});
F.plato=mk(12,7,o=>{o.e(6,4,4.6,2,'#fff');o.p([[2,4],[6,0],[10,4]],'#e0a052')});
F.mostrador=(w,k='#8a5590')=>mk(w,24,o=>{tablero(o,w,7);o.r(1,7,w-2,15,k);const n=Math.round((w-2)/12),d=(w-2)/n;for(let i=0;i<n;i++){const x=Math.round(1+i*d);o.r(x+1,9,Math.round(d)-2,11,cla(k,.2));o.r(x+1,9,Math.round(d)-2,1,cla(k,.5))}});
F.caja=mk(13,12,o=>{o.r(3,1,8,4,'#5b6478');o.r(4,2,6,2,'#8cf0b0');o.r(1,6,11,5,'#5b6478');o.r(3,7,2,1,'#ffc62e');o.r(6,7,2,1,'#fff');o.r(9,7,1,1,'#e4572e')});
F.jas=(k)=>mk(14,17,o=>{o.r(6,0,1,2,'#8a94a8');o.p([[4,2],[10,2],[13,6],[13,12],[11,12],[11,16],[3,16],[3,12],[1,12],[1,6]],k);o.r(7,4,1,11,osc(k));o.r(9,7,1,1,cla(k,.6));o.r(9,11,1,1,cla(k,.6))});
F.perchero=(ks)=>mk(ks.length*12+8,34,o=>{const w=ks.length*12+8;o.r(1,3,w-2,2,'#8a5433');for(const x of[2,w-4]){o.r(x,1,2,31,'#8a5433');o.r(x-1,31,4,2,'#5d3930')}ks.forEach((k,i)=>o.g.drawImage(F.jas(k),3+i*12,4))});
F.espejo=mk(18,38,o=>{o.r(1,1,16,34,'#c98645');o.r(3,3,12,29,'#bfe4f2');o.p([[3,16],[3,11],[11,3],[15,3]],'#fff');o.r(2,35,3,2,'#8a5433');o.r(13,35,3,2,'#8a5433')});
F.gorro=(k)=>mk(11,8,o=>{o.e(5.5,4.5,3.6,3.4,k);o.r(1,5,9,2,osc(k))});
F.botas=mk(11,9,o=>{for(const x of[1,6]){o.r(x,1,3,6,'#8a5433');o.r(x,6,4,2,'#8a5433')}});
F.estante=(w)=>mk(w,5,o=>{o.r(0,0,w,2,'#dca768');o.r(0,2,w,1,'#a8683f');o.r(3,3,2,2,'#6e4330');o.r(w-5,3,2,2,'#6e4330')});
F.probador=mk(26,44,o=>{o.r(0,1,26,3,'#8a5433');for(let i=0;i<8;i++)o.r(1+i*3,4,3,37+(i%2),i%2?'#2f8f8a':'#58bdb4')});
F.maniqui=mk(18,34,o=>{o.r(8,22,2,9,'#8a5433');o.r(4,31,10,2,'#5d3930');o.e(9,4,2.6,3,'#f0d8b8');o.g.drawImage(F.jas('#e87fa0'),2,7)});
