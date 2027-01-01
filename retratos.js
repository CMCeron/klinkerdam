// Retratos grandes para los diálogos, con expresiones. Se dibujan a partir del mismo aspecto (P, YO) que los personajes del mapa.
const OJOS={truus:'#2f8f8a',kees:'#3f78c0',noor:'#5a3420',anna:'#3f8a4a',els:'#3f78c0',daan:'#3f8a4a',henk:'#5a7aa0',sanne:'#6a8a3a',mo:'#4a2c1c',lotte:'#8a4a9a',joris:'#5a4632',fatima:'#6a3f22',wit:'#5a7aa0',vos:'#3a2418',sofie:'#2f8fcb',bram:'#5a3a22',sem:'#3a2418',ria:'#4a2a18',karin:'#1f7f7a',jip:'#8a5ac8',kiki:'#2f8f8a',willem:'#6a5ac0'};
const ELLAS=['truus','noor','anna','els','sanne','lotte','fatima','vos','sofie','ria','karin','kiki'],VIEJOS=['truus','henk','wit'],SOMB={kees:'gorra',joris:'gorra',sem:'gorro',sofie:'ala',kiki:'ala',willem:'capucha',lotte:'boina',fatima:'panuelo',ria:'panuelo'};
const RETR=new Map();
function busto(k,ex='normal',boca=0,cierra_=0){const yo=k=='yo',id=yo?'yo'+JSON.stringify(st.look)+ex+boca+cierra_:k+ex+boca+cierra_;let c=RETR.get(id);if(c)return c;c=dibujaBusto(yo?aspecto(st.look):P[k],yo?(st.look.g=='chica'):ELLAS.includes(k),{k,ex,boca,cierra_,ojo:OJOS[k]||'#6b4a2c',viejo:VIEJOS.includes(k),tipo:SOMB[k]||(yo&&{gorro:'gorro',gorra:'gorra',sombrero:'ala'}[st.look.extra])||(!yo&&P[k].hat?'gorra':'')});if(RETR.size>90)RETR.clear();RETR.set(id,c);return c}
function dibujaBusto(p,ella,{ex,boca,cierra_,ojo,viejo,tipo}){return mk(72,78,o=>{
  const s=p.skin,s2=p.skin2,s3=cla(s,.35),h=p.hair,h1=p.hair2,h0=osc(h,.35),hh=mixh(h,h1),c=p.coat,c2=p.coat2,c3=p.coat3,c4=osc(c2,.25),L=osc(s2,.35),nino=p.nino,dy=nino?5:0,{r,e,l}=o,q=(a,b)=>o.p(a,b);
  const Y=y=>y+dy,cuerpo=[[7,78],[10,Y(66)],[17,Y(59)],[29,Y(55)],[43,Y(55)],[55,Y(59)],[62,Y(66)],[65,78]];
  // pelo de atrás
  const rizos=(L_,k)=>L_.forEach(([x,y,R])=>e(x,Y(y),R,R,k));
  if(tipo!='capucha'){
    if(p.melena){q([[17,Y(24)],[55,Y(24)],[59,Y(50)],[57,Y(66)],[51,Y(69)],[48,Y(60)],[24,Y(60)],[21,Y(69)],[15,Y(66)],[13,Y(50)]],h0);q([[17,Y(26)],[23,Y(26)],[22,Y(64)],[16,Y(65)],[14,Y(50)]],h);l(19,Y(34),17,Y(60),hh)}
    else if(p.bob){e(36,Y(34),20,17,h0);q([[16,Y(30)],[56,Y(30)],[57,Y(47)],[52,Y(51)],[20,Y(51)],[15,Y(47)]],h0);q([[16,Y(30)],[22,Y(30)],[22,Y(50)],[17,Y(49)]],h)}
    else if(p.rizo){rizos([[18,24,6],[16,33,6],[17,42,5.5],[54,24,6],[56,33,6],[55,42,5.5],[24,15,7],[36,11,8],[48,15,7]],h0);rizos([[17,23,4.5],[15,32,4.5],[16,41,4],[24,14,5.5]],h)}
    else if(p.loco){rizos([[17,20,6],[14,29,6],[17,38,5],[55,20,6],[58,29,6],[55,38,5]],h0);rizos([[16,19,4],[13,28,4]],h1)}
    else if(!p.calva&&!p.rapado)e(36,Y(27),18,17,h0);
    if(p.coleta){e(57,Y(24),6,6,h);q([[53,Y(24)],[63,Y(24)],[65,Y(44)],[60,Y(54)],[56,Y(44)]],h);l(60,Y(28),61,Y(46),h1);q([[60,Y(30)],[64,Y(30)],[65,Y(44)],[60,Y(54)]],h0);e(52,Y(21),2.5,3.5,p.coleta)}
    if(p.mono){e(36,Y(8),9,7.5,h0);e(35,Y(7),8,6.5,h);e(33,Y(5),4,2.5,h1);l(30,Y(10),41,Y(9),h0)}}
  else{e(36,Y(30),25,27,p.hat2);e(35,Y(29),23,25,p.hat);e(30,Y(16),11,8,cla(p.hat,.18));q([[12,Y(34)],[60,Y(34)],[58,Y(60)],[14,Y(60)]],p.hat);e(36,Y(33),19,20,p.capa);e(36,Y(33),17,18,p.hat2)}
  if(p.mochila){r(14,Y(60),5,18,p.mochila);r(53,Y(60),5,18,p.mochila)}
  if(p.guitarra){l(58,Y(62),68,Y(30),'#6b3f26',4);r(65,Y(22),6,9,'#4a2a1c');for(let i=0;i<3;i++)r(64,Y(23+i*3),1,1,'#ffd24a')}
  // cuerpo
  q(cuerpo,c);q([[55,Y(59)],[62,Y(66)],[65,78],[50,78],[52,Y(64)]],c2);q([[17,Y(59)],[24,Y(57)],[19,Y(64)],[17,78],[7,78],[10,Y(66)]],c3);l(19,Y(66),18,78,c2);l(52,Y(66),53,78,c4);
  if(p.rayas)for(let y=60+dy;y<78;y+=5)for(let x=6;x<66;x++)if(o.g.getImageData(x,y,1,1).data[3]>128)r(x,y,1,2,x>52?osc(p.rayas,.25):p.rayas);
  // cuello
  r(30,Y(44),12,13,s2);r(30,Y(47),7,10,mixh(s,s2));q([[30,Y(55)],[42,Y(55)],[36,Y(61)]],s);q([[36,Y(55)],[42,Y(55)],[36,Y(61)]],s2);
  if(p.bata){q([[29,Y(55)],[43,Y(55)],[39,78],[33,78]],p.bata);q([[36,Y(60)],[43,Y(55)],[39,78],[36,78]],osc(p.bata,.18));q([[28,Y(55)],[31,Y(55)],[33,Y(70)],[25,Y(63)]],c3);q([[41,Y(55)],[44,Y(55)],[47,Y(63)],[39,Y(70)]],c2);l(33,Y(69),33,78,c4);l(39,Y(69),39,78,c4)}
  if(p.corbata){q([[28,Y(55)],[44,Y(55)],[36,Y(70)]],'#fff8ec');q([[34,Y(59)],[38,Y(59)],[39,Y(62)],[40,Y(74)],[36,78],[32,Y(74)],[33,Y(62)]],p.corbata);r(37,Y(62),2,13,osc(p.corbata));q([[27,Y(55)],[31,Y(55)],[36,Y(71)],[30,Y(68)]],c3);q([[41,Y(55)],[45,Y(55)],[42,Y(68)],[36,Y(71)]],c2)}
  if(p.cuello){q([[27,Y(54)],[36,Y(60)],[29,Y(65)],[23,Y(58)]],p.cuello);q([[45,Y(54)],[36,Y(60)],[43,Y(65)],[49,Y(58)]],osc(p.cuello,.14))}
  if(p.delantal){const D=typeof p.delantal=='string'?p.delantal:'#fff8ec',D2=osc(D,.2);q([[24,Y(66)],[48,Y(66)],[50,78],[22,78]],D);r(24,Y(66),24,1,cla(D,.3));r(45,Y(67),4,12,D2);l(25,Y(66),27,Y(56),D,2);l(46,Y(66),44,Y(56),D2,2)}
  if(p.peto){q([[25,Y(65)],[47,Y(65)],[49,78],[23,78]],p.leg);l(25,Y(65),23,Y(57),p.leg,3);l(45,Y(65),47,Y(57),osc(p.leg,.2),3);r(25,Y(66),2,2,'#ffd24a');r(45,Y(66),2,2,'#ffd24a')}
  if(p.botones&&!p.delantal&&!p.bata&&!p.corbata){l(36,Y(61),36,78,c2);for(const y of[65,72])e(39,Y(y),1.6,1.6,p.botones)}
  if(p.fonendo){l(28,Y(56),29,Y(68),p.fonendo,2);l(43,Y(56),43,Y(70),p.fonendo,2);e(44,Y(72),3,3,'#c4d2e2');e(43.5,Y(71.5),1.5,1.5,'#fff')}
  if(p.guitarra)l(20,Y(57),46,78,'#6b3f26',3);
  if(p.capa&&!p.hat){q([[12,Y(60)],[27,Y(54)],[36,Y(60)],[45,Y(54)],[60,Y(60)],[67,78],[50,78],[36,Y(63)],[22,78],[5,78]],p.capa);l(36,Y(60),36,Y(62),'#ffd24a',2)}
  if(p.scarf){e(36,Y(55),12,4.5,osc(p.scarf,.25));e(35,Y(54),11,3.6,p.scarf);r(27,Y(52),8,1,cla(p.scarf));q([[27,Y(56)],[34,Y(57)],[33,Y(71)],[26,Y(70)]],p.scarf);l(32,Y(59),31,Y(70),osc(p.scarf,.25))}
  // cabeza
  e(20,Y(34),3,4.5,s2);e(52,Y(34),3,4.5,s2);e(20,Y(34),1.6,3,s);
  const cara_=(k,d=0)=>{e(36+d,Y(29),15.5-d/2,16,k);q([[21+d,Y(32)],[51.5-d,Y(32)],[50-d,Y(40)],[45-d,Y(46)],[39,Y(50)],[34,Y(50)],[27+d,Y(46)],[22+d,Y(40)]],k)};
  cara_(s2);o.g.save();o.g.beginPath();o.g.rect(0,0,49,78);o.g.clip();cara_(s,-.6);o.g.restore();q([[27,Y(46)],[45,Y(46)],[39,Y(50)],[34,Y(50)]],mixh(s,s2));e(27,Y(40),4,2.5,mixh(s,s3));
  if(!p.calva)r(22,Y(24),28,2,mixh(s,s2));
  const B=(a,b,m)=>{const k=viejo&&!p.lentes?'#a9a4b4':osc(p.rapado?h:h,.2);l(a[0],Y(a[1]),b[0],Y(b[1]),k,m||(ella?1:2))};
  // ojos
  const alto=nino?8:ella?8:6,ancho=nino?6:ella?6:5,y0=31,risa=ex=='risa',parpado=viejo?1:0;
  for(const d of[0,1]){const x=d?41:31-ancho,mx=v=>d?x+v:x+ancho-1-v; // mx: 0 = lado de la nariz
    if(risa||cierra_){for(let i=0;i<ancho+1;i++){const t=i/(ancho),y=risa?Math.round(3-Math.sin(t*3.14)*3):Math.round(3+Math.sin(t*3.14)*1);r(x+i-(d?0:1),Y(y0+1+y),1,2,INK)}continue}
    const a=ex=='sorpresa'?alto+1:ex=='triste'?alto-1:alto-parpado,y=ex=='sorpresa'?y0-1:y0+alto-a,ip=ancho-2;
    r(x,Y(y),ancho,a,'#fff');r(x,Y(y),ancho,1,'#cdd3e4');const ix=d?x:x+ancho-ip-0,iw=ex=='sorpresa'?ip-1:ip;const jx=d?ix+(ex=='sorpresa'?1:0):ix-(ex=='sorpresa'?1:0);
    r(jx,Y(y+1),iw,a-1,osc(ojo,.35));r(jx,Y(y+Math.ceil(a/2)),iw,Math.floor(a/2)-1,ojo);r(jx+(iw>2?1:0),Y(y+2),iw>3?2:1,Math.max(2,a-4),INK);r(jx,Y(y+1),2,2,'#fff');r(jx+iw-1,Y(y+a-2),1,1,cla(ojo,.6));
    r(x-(d?0:1),Y(y-1),ancho+1,ella||nino?2:1,INK);r(d?x+ancho:x-1,Y(y),1,2,INK);if(ella||p.pestanas){r(d?x+ancho+1:x-2,Y(y-1),1,1,INK);r(d?x+ancho+1:x-2,Y(y-2),1,1,INK)}
    r(x+1,Y(y+a),ancho-2,1,L);if(viejo)r(x,Y(y+a+2),ancho,1,s2)}
  // cejas
  const by=ex=='sorpresa'?24:ex=='feliz'||risa?26:27;
  if(ex=='enfado'){B([24,26],[30,30],2);B([48,26],[42,30],2)}else if(ex=='triste'){B([24,29],[30,26]);B([48,29],[42,26])}else if(ex=='duda'){B([24,28],[30,28]);B([42,25],[48,24])}else{B([24,by+1],[27,by]);B([27,by],[30,by]);B([42,by],[45,by]);B([45,by],[48,by+1])}
  // nariz, mejillas y boca
  r(36,Y(38),1,2,s2);r(35,Y(40),3,1,L);r(35,Y(39),1,1,s3);
  const rub=mixh(s,'#f0705c');if(ella||nino||ex=='feliz'||risa){e(25.5,Y(42),3,1.6,rub);e(46.5,Y(42),3,1.6,rub)}
  if(viejo){l(29,Y(41),28,Y(44),s2);l(43,Y(41),44,Y(44),s2)}
  if(p.barba){q([[21,Y(34)],[24,Y(41)],[30,Y(42)],[42,Y(42)],[48,Y(41)],[51,Y(34)],[52,Y(44)],[46,Y(53)],[36,Y(57)],[26,Y(53)],[20,Y(44)]],h);q([[42,Y(42)],[48,Y(41)],[51,Y(34)],[52,Y(44)],[46,Y(53)],[36,Y(57)]],osc(h,.2));for(let i=0;i<5;i++)l(26+i*4,Y(47),27+i*4,Y(51),i<3?h1:h0);q([[28,Y(42)],[36,Y(40.5)],[44,Y(42)],[42,Y(44)],[30,Y(44)]],hh)}
  const lab=p.labios||(ella?'#c8505a':'#8f3f38'),dentro='#7a2230',M=Y(44)+(p.barba?1:0);
  if(ex=='sorpresa')e(36.5,M+1.5,boca?3:2.2,boca?3.4:2.6,dentro);
  else if(ex=='feliz'||risa){if(boca||risa){q([[30,M-1],[43,M-1],[41,M+3],[38,M+5],[35,M+5],[32,M+3]],dentro);r(31,M-1,11,1,'#fff');r(34,M+3,5,1,'#f0808a')}else{r(31,M-1,1,1,L);r(32,M,2,1,lab);r(34,M+1,5,1,lab);r(39,M,2,1,lab);r(41,M-1,1,1,L)}}
  else if(ex=='triste'||ex=='enfado'){if(boca){q([[33,M+3],[34,M],[39,M],[40,M+3]],dentro)}else{r(34,M,5,1,lab);r(32,M+1,2,1,lab);r(39,M+1,2,1,lab)}}
  else if(boca){e(36.5,M+1,3,2.2,dentro);r(35,M+2,3,1,'#f0808a')}else{r(33,M,7,1,lab);r(ex=='duda'?39:32,M-1,1,1,L);if(ex!='duda')r(40,M-1,1,1,L)}
  if(ella&&!boca&&!risa&&ex!='feliz')r(35,M+2,3,1,mixh(s,s2));
  if(p.bigote){q([[27,Y(43)],[35,Y(40)],[37,Y(40)],[45,Y(43)],[43,Y(45)],[36,Y(43)],[29,Y(45)]],p.bigote);l(37,Y(42),43,Y(44),osc(p.bigote,.2))}
  // pelo de delante
  const casco=(k,b=24)=>{o.g.save();o.g.beginPath();o.g.rect(0,0,72,Y(b));o.g.clip();e(36,Y(26),18,18.5,k);o.g.restore()};
  if(tipo=='capucha'){q([[23,Y(22)],[36,Y(17)],[49,Y(22)],[46,Y(26)],[41,Y(22)],[37,Y(28)],[31,Y(23)],[26,Y(29)]],h);l(29,Y(21),35,Y(19),h1)}
  else if(p.calva){q([[17,Y(27)],[22,Y(25)],[23,Y(35)],[19,Y(40)],[16,Y(34)]],h);q([[55,Y(27)],[50,Y(25)],[49,Y(35)],[53,Y(40)],[56,Y(34)]],h0);l(18,Y(29),19,Y(37),h1);e(30,Y(19),5,2.5,s3);l(29,Y(24),42,Y(24),s2)}
  else if(p.rapado){casco(h,21);q([[20,Y(20)],[24,Y(20)],[22,Y(31)],[19,Y(31)]],h);q([[52,Y(20)],[48,Y(20)],[50,Y(31)],[53,Y(31)]],h0);l(26,Y(12),36,Y(9),h1)}
  else{casco(h,p.flequillo?23:21);o.g.save();o.g.beginPath();o.g.rect(44,0,30,Y(23));o.g.clip();e(36,Y(26),18,18.5,osc(h,.16));o.g.restore();
    if(p.flequillo){q([[19,Y(20)],[53,Y(20)],[53,Y(28)],[48,Y(27)],[45,Y(29)],[41,Y(27)],[37,Y(29)],[33,Y(27)],[29,Y(29)],[25,Y(27)],[19,Y(29)]],h);for(const x of[26,34,42])l(x,Y(21),x+(x<36?-1:1),Y(27),h0)}
    else if(p.rizo)rizos([[23,21,5],[31,18,5.5],[40,18,5.5],[48,21,5],[20,28,4],[52,28,4]],h);
    else{const x=p.raya==8?42:29;q([[x,Y(12)],[x+3,Y(16)],[50,Y(20)],[54,Y(24)],[53,Y(36)],[50,Y(30)],[46,Y(25)],[40,Y(22)],[x+1,Y(18)]],x<36?h:hh);q([[x,Y(12)],[x-2,Y(20)],[28,Y(26)],[24,Y(27)],[22,Y(35)],[18,Y(37)],[17,Y(25)],[21,Y(16)]],h);if(x<36)q([[x+2,Y(15)],[42,Y(21)],[47,Y(27)],[41,Y(26)],[34,Y(22)]],h);l(x,Y(12),x+1,Y(18),h0)}
    q([[19,Y(26)],[23,Y(26)],[22,Y(37)],[20,Y(40)],[18,Y(34)]],h);q([[53,Y(26)],[49,Y(26)],[50,Y(37)],[52,Y(40)],[54,Y(34)]],h0);
    if(!p.hat){o.g.save();for(let i=0;i<9;i++)r(24+i*2,Y(17-Math.round(Math.sin((i+1)/10*3.14)*4)),2,2,h1);r(28,Y(11),7,1,h1);o.g.restore()}}
  if(p.melena&&tipo!='capucha'){q([[17,Y(30)],[22,Y(30)],[23,Y(48)],[27,Y(62)],[20,Y(66)],[16,Y(52)]],h);l(19,Y(38),22,Y(60),h1);q([[55,Y(30)],[50,Y(30)],[49,Y(48)],[46,Y(62)],[53,Y(66)],[57,Y(52)]],h0);l(53,Y(38),50,Y(60),h)}
  if(p.bob){q([[16,Y(28)],[22,Y(28)],[24,Y(44)],[21,Y(51)],[16,Y(48)]],h);l(18,Y(32),19,Y(46),h1);q([[56,Y(28)],[50,Y(28)],[48,Y(44)],[51,Y(51)],[57,Y(48)]],h0)}
  if(p.trenza){for(let i=0;i<5;i++){e(20+(i&1),Y(44+i*6),4,3.6,h0);e(19.5+(i&1),Y(43+i*6),3,2.6,h);r(18+(i&1),Y(42+i*6),2,1,h1)}r(17,Y(71),8,3,p.trenza)}
  // sombreros y accesorios
  const H=p.hat,H2=p.hat2;if(H&&tipo!='capucha'){const Hc=cla(H,.35),domo=(b,ry=20)=>{o.g.save();o.g.beginPath();o.g.rect(0,0,72,Y(b));o.g.clip();e(36,Y(24),19.5,ry,H);o.g.beginPath();o.g.rect(46,0,26,Y(b));o.g.clip();e(36,Y(24),19.5,ry,osc(H,.2));o.g.restore();e(28,Y(b-11),6,2.5,Hc)};
    if(tipo=='gorro'){domo(19,19);q([[16,Y(16)],[56,Y(16)],[57,Y(23)],[15,Y(23)]],H2);for(let x=18;x<56;x+=4)r(x,Y(17),1,6,osc(H2,.3));if(p.pompon){e(36,Y(5),5,4.5,osc(p.pompon,.15));e(35,Y(4),4,3.5,p.pompon)}}
    else if(tipo=='gorra'){q([[15,Y(17)],[17,Y(7)],[27,Y(3)],[45,Y(3)],[55,Y(7)],[57,Y(17)]],H);q([[45,Y(3)],[55,Y(7)],[57,Y(17)],[48,Y(17)]],osc(H,.2));l(24,Y(6),36,Y(5),Hc,2);r(16,Y(16),40,4,H2);q([[17,Y(20)],[55,Y(20)],[51,Y(25)],[36,Y(27)],[21,Y(25)]],osc(H2,.4));l(24,Y(22),36,Y(23),cla(H2,.3));if(p.placa){e(36,Y(12),4,4,p.placa);e(35,Y(11),1.6,1.6,'#fff0a6')}}
    else if(tipo=='ala'){domo(18,20);r(17,Y(14),38,5,p.capa||H2);r(17,Y(14),20,1,cla(p.capa||H2,.3));e(36,Y(21),32,5,H2);e(35,Y(20),31,4,H);l(12,Y(18),30,Y(17),Hc);for(let x=10;x<62;x+=6)r(x,Y(21),2,1,H2)}
    else if(tipo=='boina'){e(38,Y(11),22,9,H2);e(36,Y(10),21,8.4,H);e(28,Y(7),8,3,Hc);r(35,Y(0),2,3,H2);r(20,Y(17),33,3,H2)}
    else{domo(18,19);q([[17,Y(16)],[55,Y(16)],[56,Y(22)],[36,Y(19)],[16,Y(22)]],H2);q([[52,Y(17)],[66,Y(10)],[67,Y(17)],[57,Y(20)]],H);q([[53,Y(19)],[66,Y(20)],[62,Y(28)],[55,Y(23)]],H2)}}
  if(p.lentes){r(17,Y(17),38,4,'#5d3a2c');for(const x of[28,44]){e(x,Y(18.5),7.5,6.5,osc(p.lentes,.35));e(x,Y(18),7,6,p.lentes);e(x,Y(18),5,4.2,'#1d7f7a');e(x,Y(18.5),4.3,3.4,'#2fb8b0');l(x-3,Y(18),x,Y(15),'#c9fff2',2)}r(35,Y(17),3,3,p.lentes)}
  if(p.lapiz){l(47,Y(11),59,Y(1),p.lapiz,3);l(58,Y(1),61,Y(0),'#f6cda4',2);l(47,Y(11),48,Y(10),'#f08a98',3)}
  if(p.gafas){const G=p.gafas;for(const x of[23,40]){r(x,Y(30),10,1,G);r(x,Y(39),10,1,G);r(x-1,Y(31),1,8,G);r(x+10,Y(31),1,8,G);if(st_sol(p))r(x,Y(31),10,8,osc(G,.55)),l(x+2,Y(36),x+5,Y(32),cla(G,.4));else l(x+7,Y(32),x+8,Y(33),'#fff')}r(34,Y(33),5,1,G);l(20,Y(33),22,Y(33),G);l(51,Y(33),53,Y(33),G)}
  if(p.cascos){for(let a=0;a<30;a++){const t=Math.PI*(1+a/29);r(36+Math.cos(t)*20-1,Y(27+Math.sin(t)*22),3,3,p.cascos)}for(const x of[18,54]){e(x,Y(33),5,7,osc(p.cascos,.3));e(x-1,Y(33),3.5,5.5,p.cascos)}r(15,Y(30),1,4,'#fff')}
  if(p.flor){for(let a=0;a<5;a++)e(22+Math.cos(a*1.257)*3.4,Y(18+Math.sin(a*1.257)*3.4),2.4,2.4,p.flor);e(22,Y(18),1.8,1.8,'#ffe27a')}
  if(ex=='enfado'){const v='#d8303c';r(54,Y(12),1,4,v);r(51,Y(15),4,1,v);r(57,Y(12),1,4,v);r(57,Y(15),4,1,v);r(51,Y(18),4,1,v);r(54,Y(18),1,4,v);r(57,Y(18),4,1,v);r(57,Y(18),1,4,v)}
  if(ex=='sorpresa'){q([[59,Y(24)],[62,Y(31)],[59,Y(34)],[56,Y(31)]],'#bfeaf6');r(58,Y(29),1,2,'#fff')}
})}
const mixh=(a,b)=>hex(mix(rgb3(a),rgb3(b),.5)),st_sol=p=>p.gafas=='#d8203c';
// Expresión de cada frase: la pone el texto, salvo que la línea lleve la suya en EXP
const EXP={};
function gestoDe(nl,es=''){if(EXP[nl])return EXP[nl];const t=nl+' '+es;
  if(/kwijt|ziek|pijn|jammer|spijt|honger|niemand|nog nooit|vergeten|Sorry|genoeg\?/i.test(t))return'triste';
  if(/Hé! Die|Stop|pikt|niks!/i.test(t))return'enfado';
  if(/raars|Help!|O nee|O jee|Au[,!]|Getver|Pas op|daar!|Diploma… Hé|gek geworden|bewegen|storm|zijn weg|rommel|Er zit iets/i.test(t))return'sorpresa';
  if(/lekker|leuk|Heerlijk|Gefeliciteerd|Super|Goed zo|knap|Heel goed|Dank je wel|Bedankt|gezellig|Top!|tof|Geslaagd|hartstikke|dansen|feest|lief|Welkom|zo heet het/i.test(nl))return/!/.test(nl)?(nl.length%3==0?'risa':'feliz'):'feliz';
  if(/\?/.test(nl))return'duda';return/!/.test(nl)?'feliz':'normal'}
