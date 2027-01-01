// Iconos de la interfaz: De Tolk, moneda, corazón
I.tolk=mk(28,36,o=>{o.r(3,4,22,30,'#1f8f8a');o.r(3,4,3,30,'#4fc4b8');o.r(22,4,3,30,'#14665f');o.r(6,7,16,13,INK);o.r(7,8,14,11,'#bff3d8');o.r(8,9,5,2,'#fff');o.r(8,13,11,1,'#1f8f8a');o.r(8,16,7,1,'#1f8f8a');o.e(14,27,4.5,4.5,'#ffc62e');o.e(13,26,2,2,'#fff0a6');o.r(6,24,3,2,'#c8450a');o.r(19,24,3,2,'#1c4fa8');o.r(19,1,2,4,'#4fc4b8');o.e(20,1.5,1.6,1.6,'#e4332e')});
I.munt=mk(14,14,o=>{o.e(7,7,6,6,'#d9921a');o.e(6.6,6.6,5,5,'#ffc62e');o.r(5,4,2,6,'#fff0a6');o.r(8,4,1,6,'#b87a12')});
I.hart=mk(15,14,o=>{o.e(4.6,5,4,4,'#e4332e');o.e(10.4,5,4,4,'#e4332e');o.p([[1,6],[14,6],[7.5,13]],'#e4332e');o.r(3,3,2,2,'#ffb0a8')});
I.wafel=S.wafel;
I.koffie=mk(26,26,o=>{o.r(5,10,14,13,'#fff');o.r(16,10,3,13,'#c4d2e2');o.r(19,12,4,2,'#fff');o.r(21,13,2,6,'#fff');o.r(19,18,4,2,'#fff');o.r(6,11,12,3,'#6b412d');o.r(5,16,14,3,'#1c4fa8');o.r(3,23,19,2,'#c4d2e2');o.r(9,3,1,5,'#b9c4cc');o.r(13,2,1,5,'#b9c4cc')});
I.paraplu=mk(34,34,o=>{o.e(17,15,15,13,'#c8450a');o.r(0,16,34,18,'#00000000');o.g.clearRect(0,16,34,18);for(const x of[2,12,22])o.e(x+5,16,5,3,'#a33506');o.e(12,11,5,6,'#ff8a5f');o.r(16,16,2,13,'#8a5433');o.r(12,29,6,2,'#8a5433');o.r(12,26,2,4,'#8a5433')});
// Estrellas de la cocina y botón de escuchar
const estrella=(a,b,c)=>mk(21,20,o=>{const P=[];for(let i=0;i<10;i++){const r=i%2?4.2:9.4,t=i*Math.PI/5-Math.PI/2;P.push([10.5+Math.cos(t)*r,10.8+Math.sin(t)*r])}o.p(P,a);o.e(8.6,8.6,2.6,2.6,b);o.r(7,7,2,1,c)});
I.ster=estrella('#ffc62e','#ffe27a','#ffffff');I.sterLeeg=estrella('#c9c2cf','#ddd8e2','#eeeaf2');
I.oor=mk(24,20,o=>{o.r(2,7,5,7,'#1c4fa8');o.p([[6,7],[13,2],[13,19],[6,14]],'#1c4fa8');o.r(16,7,2,7,'#1c4fa8');o.r(20,4,2,13,'#1c4fa8')},0);
