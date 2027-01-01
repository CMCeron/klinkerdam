// Vecinos: cuerpo de 16 × 32 píxeles y aspecto de cada uno
// Personas de 16 x 32: dir 0 frente, 1 espalda, 2 derecha, 3 izquierda; f 0 quieto, 1 y 2 apoyos, 3 y 4 el pie que pasa. La izquierda es el perfil girado con la luz recolocada: siempre viene de la izquierda.
function person(p,dir,fr){const f=fr>2?0:fr;return mk(16,32,q0=>{const zi=dir==3,o=zi?{r:(x,y,w,h,k)=>q0.r(16-(x|0)-(w|0),y,w,h,k)}:q0,LZ=(x,y,w,h,k)=>q0.r(x,y,w,h,k);
  const mano=p.guantes||p.skin,k0=p.nino?4:0,b=f?1:0,{skin:sk,coat:c,leg:l,shoe:z,hair:h}=p,s2=p.skin2,c2=zi?p.coat3:p.coat2,c3=zi?p.coat2:p.coat3,l2=osc(l),h1=p.hair2,h0=osc(h,.35),lado=dir>1,atr=dir==1;
  // piernas
  const pie=(x,up,k)=>{const y=21+k0,H=8-up-k0,pl=p.corto?sk:l;o.r(x,y,3,H,k?osc(pl):pl);o.r(zi?x+2:x,y,1,H,k?osc(pl):cla(pl,.18));if(p.corto)o.r(x,y,3,3,k?l2:l);o.r(x,28-up,3,2,z);if(!atr)o.r(x,28-up,1,1,cla(z,.45));if(lado)o.r(x+3,29-up,1,1,z)};
  if(lado){if(f){pie(f==1?4:9,1,1);pie(f==1?9:4,0,0)}else if(fr>2){pie(fr==3?5:7,2,fr==3?1:0);pie(6,0,fr==3?0:1)}else{pie(7,0,1);pie(6,0,0)}}else{pie(4,f==1?2:0,0);pie(9,f==2?2:0,1)}
  // cuerpo
  const y=12+b+k0,W=lado?7:8,X=4,L=p.largo?12:p.nino?8:9;o.r(X,y,W,L,c);if(p.rayas)for(let i=1;i<L-1;i+=2)o.r(X,y+i,W,1,p.rayas);o.r(X,y,2,L,c3);o.r(X+W-2,y,2,L,c2);o.r(X,y+L-1,W,1,osc(c2,.2));
  if(p.falda){for(let i=0;i<8;i++){const q=Math.min(2,i>>1);o.r(X-(q>1?1:0),y+8+i,W+(q>1?2:0),1,l);o.r(X-(q>1?1:0),y+8+i,2,1,cla(l,.2));o.r(X+W-2,y+8+i,q>1?3:2,1,l2);if(i>1)o.r(X+3,y+8+i,1,1,l2)}}
  if(!atr&&!lado){if(p.botones)for(let i=0;i<3;i++)o.r(8,y+3+i*3,1,1,p.botones);else if(!p.delantal&&!p.rayas)o.r(8,y+2,1,L-2,c2);o.r(6,y,4,1,p.cuello||c3);if(p.cuello)o.r(7,y+1,2,1,p.cuello)}
  if(p.peto){o.r(X,y+5,W,L-5,l);o.r(lado?7:5,y+3,lado?3:6,3,atr?c:l);for(const x of lado?[7]:[5,10])o.r(x,y,1,4,l);if(!lado&&!atr){o.r(5,y+3,1,1,'#ffd24a');o.r(10,y+3,1,1,'#ffd24a');o.r(7,y+5,2,2,l2)}}
  if(p.bata&&!atr&&!lado){o.r(7,y,2,L,p.bata);o.r(6,y,1,4,p.bata);o.r(9,y,1,4,p.bata);o.r(5,y+7,2,2,c2)}
  if(p.corbata&&!atr&&!lado){o.r(6,y,4,3,'#fff8ec');o.r(7,y+3,2,2,'#fff8ec');o.r(7,y,2,6,p.corbata)}
  if(p.fonendo&&!atr&&!lado){o.r(5,y,1,4,p.fonendo);o.r(10,y,1,5,p.fonendo);o.r(10,y+5,1,1,'#dfe6ee')}
  if(p.cinto)o.r(X,y+6,W,1,p.cinto);if(p.delantal&&!atr){const D=typeof p.delantal=='string'?p.delantal:'#fff8ec',D2=osc(D,.16);o.r(X+1,y+3,W-2,11,D);o.r(X+W-3,y+3,1,11,D2);o.r(X+2,y+1,1,2,D);o.r(X+W-3,y+1,1,2,D);o.r(X+2,y+8,4,1,D2)}
  if(p.mochila&&!lado){o.r(5,y,1,5,p.mochila);o.r(10,y,1,5,p.mochila);if(atr){o.r(5,y+1,6,7,p.mochila);o.r(5,y+1,6,1,cla(p.mochila));o.r(6,y+5,4,1,osc(p.mochila))}}if(p.mochila&&lado){o.r(2,y+1,3,7,p.mochila);o.r(2,y+1,3,1,cla(p.mochila))}
  if(p.guitarra){const G=p.guitarra;if(atr){o.r(5,y+4,6,6,G);o.r(6,y+1,4,3,G);o.r(7,y+6,2,2,INK);o.r(7,y-3,2,7,osc(G,.35));o.r(5,y+4,1,5,cla(G))}else if(lado){o.r(1,y+3,3,7,G);o.r(2,y-4,1,7,osc(G,.35))}else for(let i=0;i<8;i++)o.r(4+i,y+i,1,1,osc(G,.4))}
  if(p.bolsillo){const B=osc(p.delantal,.3);if(atr){o.r(X,y+6,W,1,p.delantal);o.r(7,y+6,2,3,p.delantal);o.r(6,y,1,6,p.delantal);o.r(9,y,1,6,p.delantal)}else if(!lado){o.r(5,y+8,6,3,B);o.r(6,y+6,1,3,'#c4d2e2');o.r(8,y+7,1,2,'#e4572e');o.r(9,y+6,1,3,'#ffd24a');o.r(5,y+4,2,2,'#27a89f');o.r(5,y+4,1,1,'#bff3d8')}else{o.r(8,y+8,3,3,B);o.r(9,y+7,1,2,'#ffd24a')}}
  const llave=(x,y)=>{const K=p.llave,D=osc(K,.3);o.r(x,y+3,2,3,K);o.r(x+1,y+3,1,3,D);o.r(x-1,y+5,4,2,K);o.r(x-1,y+7,1,2,K);o.r(x+2,y+7,1,2,D);o.r(x,y-1,2,1,K)};
  // brazos
  const br=(x,d,k)=>{o.r(x,y+1,2,6,k?c2:c);o.r(x,y+1,1,6,k?c2:c3);if(p.rayas)for(let i=1;i<6;i+=2)o.r(x,y+i,2,1,p.rayas);if(p.manga)o.r(x,y+4,2,3,sk);o.r(x,y+6+d,2,1,osc(c2,.2));o.r(x,y+7+d,2,2,mano);if(p.guantes)o.r(x,y+6+d,2,1,cla(mano,.4))};
  if(lado){const d=f==1?3:f==2?-3:0;for(let i=0;i<6;i++)o.r(7+Math.round(d*i/6),y+1+i,2,1,i==5?osc(c2,.2):c2);o.r(7+d,y+7,2,2,mano);if(p.llave)llave(7+d,y+6);if(p.maletin)o.r(6+d,y+9,5,4,p.maletin),o.r(6+d,y+9,5,1,cla(p.maletin))}else{br(2,f==2?-1:0,0);br(12,f==1?-1:0,1);if(p.llave)llave(12,y+6+(f==1?-1:0));if(p.maletin)o.r(12,y+9+(f==1?-1:0),4,4,p.maletin)}
  if(p.scarf){o.r(X,y-1,W,2,p.scarf);o.r(X,y-1,3,1,cla(p.scarf));if(!lado)o.r(5,y+1,2,4,p.scarf);else o.r(3,y,2,4,osc(p.scarf,.2))}
  // cabeza
  const t=1+b+k0;o.r(4,t+1,8,1,h);o.r(3,t+2,10,8,h);
  if(atr){o.r(4,t+10,8,1,h0);LZ(4,t+3,4,2,h1);for(let i=4;i<12;i+=2)o.r(i,t+6,1,4,h0);o.r(3,t+9,10,1,h0);if(p.melena)o.r(3,t+10,10,3,h);if(p.bob)o.r(2,t+6,12,5,h),o.r(2,t+10,12,1,h0);if(p.calva)o.r(4,t+1,8,5,sk),o.r(5,t+2,3,1,cla(sk,.5));if(p.trenza)for(let i=0;i<5;i++){o.r(7,t+9+i*2,2,1,h);o.r(7,t+10+i*2,2,1,h1);if(i==4)o.r(7,t+18,2,1,p.trenza)}}
  else if(lado){o.r(7,t+4,6,7,sk);o.r(13,t+7,1,1,sk);o.r(7,t+10,5,1,s2);o.r(6,t+6,2,2,s2);o.r(11,t+6,1,2,INK);o.r(11,t+5,1,1,h0);o.r(6,t+3,7,2,h);LZ(4,t+3,5,1,h1);o.r(3,t+7,3,3,h0);if(p.calva)o.r(4,t+1,8,4,sk),LZ(5,t+2,3,1,cla(sk,.5));if(p.bigote)o.r(10,t+8,4,1,p.bigote);if(p.flequillo)o.r(7,t+4,5,1,h);if(p.bob)o.r(3,t+9,4,3,h),o.r(3,t+11,4,1,h0);if(p.labios)o.r(11,t+9,2,1,p.labios);o.r(9,t+8,1,1,'#f0907c');if(p.melena)o.r(3,t+9,4,4,h);if(p.barba){o.r(7,t+8,5,3,h);o.r(8,t+11,3,1,h0)}if(p.gafas)o.r(9,t+6,4,1,p.gafas)}
  else{o.r(4,t+4,8,7,sk);o.r(4,t+10,8,1,s2);o.r(4,t+4,8,1,osc(sk,.16));o.r(5,t+6,2,1,h0);o.r(9,t+6,2,1,h0);o.r(5,t+7,1,2,INK);o.r(10,t+7,1,2,INK);if(p.pestanas){o.r(4,t+7,1,1,INK);o.r(11,t+7,1,1,INK)}o.r(6,t+7,1,1,'#fff');o.r(9,t+7,1,1,'#fff');o.r(4,t+9,1,1,'#f0907c');o.r(11,t+9,1,1,'#f0907c');o.r(7,t+9,2,1,osc(s2,.25));
    o.r(4,t+3,8,2,h);o.r(3,t+3,2,5,h);o.r(11,t+3,2,5,h);o.r(p.raya||6,t+4,1,1,sk);o.r(5,t+2,4,1,h1);o.r(4,t+3,2,1,h1);if(p.melena){o.r(2,t+6,2,7,h);o.r(12,t+6,2,7,h0)}if(p.rizo){for(const[x,q]of[[2,4],[2,7],[12,3],[12,6]])o.r(x,t+q,2,2,h);o.r(3,t+4,1,1,h1)}
    if(p.calva){o.r(4,t+1,8,4,sk);o.r(5,t+2,3,1,cla(sk,.5))}if(p.flequillo)o.r(4,t+4,8,2,h),o.r(4,t+5,1,1,h0),o.r(8,t+5,1,1,h0);if(p.bob){o.r(2,t+5,2,6,h);o.r(12,t+5,2,6,h0)}if(p.trenza){for(let i=0;i<4;i++){o.r(3,t+9+i*2,2,1,h);o.r(3,t+10+i*2,2,1,h1)}o.r(3,t+17,2,1,p.trenza)}if(p.labios)o.r(7,t+9,2,1,p.labios);if(p.bigote){o.r(5,t+9,6,1,p.bigote);o.r(6,t+8,4,1,p.bigote)}if(p.barba){o.r(4,t+8,8,3,h);o.r(5,t+11,6,1,h0);o.r(7,t+9,2,1,s2);o.r(4,t+8,2,1,h1)}if(p.gafas){for(const x of[4,6,9,11])o.r(x,t+7,1,2,p.gafas);o.r(7,t+7,2,1,p.gafas)}}
  if(p.coleta){if(lado){o.r(1,t+4,3,3,h);o.r(1,t+6,2,6,h);o.r(1,t+11,2,1,h0);o.r(3,t+4,1,2,p.coleta)}else if(atr){o.r(6,t+4,4,9,h);o.r(6,t+4,1,8,h1);o.r(6,t+12,4,1,h0);o.r(6,t+4,4,1,p.coleta)}else{o.r(12,t+3,2,7,h0);o.r(12,t+3,2,1,p.coleta)}}
  if(p.rapado&&!atr){if(!lado){o.r(3,t+6,1,4,sk);o.r(12,t+6,1,4,osc(sk,.15));o.r(4,t+4,8,1,sk)}else o.r(3,t+7,3,3,sk),o.r(3,t+10,3,1,s2)}else if(p.rapado)o.r(3,t+7,10,3,sk),o.r(4,t+10,8,1,s2);
  if(p.mono){o.r(5,t-1,6,3,h);o.r(6,t-1,2,1,h1);o.r(5,t+1,6,1,h0)}
  if(p.hat){const H=p.hat,H2=p.hat2,H3=cla(H,.35);o.r(4,t,8,1,H);o.r(3,t+1,10,3,H);LZ(4,t+1,4,1,H3);LZ(11,t+1,2,3,osc(H,.25));if(p.capa){o.r(lado?2:1,t+4,lado?13:14,1,H2);o.r(3,t+3,10,1,p.capa)}else{o.r(3,t+4,10,1,H2);if(!atr)o.r(lado?9:3,t+4,lado?6:10,1,H2);if(p.pompon)o.r(7,t-1,2,1,p.pompon);if(p.placa&&!atr)o.r(lado?11:7,t+2,2,2,p.placa)}}
  if(p.loco){if(lado){o.r(2,t+3,1,2,h);o.r(1,t+6,2,2,h);o.r(2,t+9,2,2,h0)}else{o.r(2,t+2,1,2,h);o.r(1,t+5,2,3,h);o.r(2,t+9,1,2,h);o.r(13,t+3,1,2,h);o.r(13,t+6,2,3,h0)}}
  if(p.lapiz){o.r(3,t+1,2,1,'#f08a98');o.r(10,t,2,1,p.lapiz);o.r(11,t-1,2,1,p.lapiz);o.r(13,t-1,1,1,INK)}
  if(p.lentes){const G=p.lentes,V='#2fb8b0',V2='#c9fff2';o.r(3,t+4,10,1,'#5d3a2c');if(!atr)for(const x of lado?[9]:[4,8]){o.r(x,t+2,4,4,G);o.r(x,t+2,4,1,cla(G,.5));o.r(x+1,t+3,2,2,V);o.r(x+1,t+3,1,1,V2)}}
  if(p.cascos){o.r(4,t,8,1,p.cascos);if(lado)o.r(6,t+5,3,4,p.cascos),o.r(7,t+6,1,2,cla(p.cascos,.5)),o.r(7,t,1,5,p.cascos);else o.r(2,t+5,2,4,p.cascos),o.r(12,t+5,2,4,p.cascos),o.r(3,t+1,1,4,p.cascos),o.r(12,t+1,1,4,p.cascos)}
  if(p.flor&&!atr){o.r(4,t+2,3,3,p.flor);o.r(5,t+3,1,1,'#ffe27a')}
})}
const SK={skin:'#f6cda4',skin2:'#d99a78'},P={
 yo:{...SK,hair:'#6b3c2a',hair2:'#a9683f',coat:'#ffc62e',coat2:'#dc8f1c',coat3:'#ffe27a',leg:'#35608f',shoe:'#d2402f',scarf:'#d2402f',largo:1,botones:'#a85f14'},
 truus:{...SK,hair:'#d9d5e2',hair2:'#ffffff',coat:'#8a55ab',coat2:'#5f3580',coat3:'#b583d3',leg:'#4a4560',shoe:'#6b3f26',mono:1,loco:1,lentes:'#d9962a',lapiz:'#ffc62e',cuello:'#fff',manga:1,delantal:'#a5683a',bolsillo:1,guantes:'#e8843a',llave:'#c4d2e2'},
 kees:{...SK,hair:'#c56a2c',hair2:'#eb9a55',coat:'#2b4d8c',coat2:'#1a3163',coat3:'#4f78bd',leg:'#4a4560',shoe:'#3a2430',hat:'#2b4d8c',hat2:'#142447',barba:1,botones:'#ffd24a',largo:1},
 noor:{skin:'#b0744c',skin2:'#85492f',hair:'#2f2030',hair2:'#6b4a60',coat:'#2f9270',coat2:'#1c6652',coat3:'#66c79a',leg:'#1c6652',shoe:'#5d3a2c',delantal:1,falda:1,rizo:1},
 anna:{skin:'#eab88c',skin2:'#c0805c',hair:'#9c3626',hair2:'#d9643f',coat:'#e4643a',coat2:'#b03a28',coat3:'#ff9a6c',leg:'#35608f',shoe:'#f2ece4',melena:1,raya:8,cinto:'#6e2a24'}};
for(const k in P)S['p_'+k]=[0,1,2,3].map(d=>[0,1,2,3,4].map(f=>person(P[k],d,f)));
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
 piet:{...SK,hair:'#c58a3a',hair2:'#f0c070',...ro('#3f8f6a'),leg:'#35608f',shoe:'#5d3a2c',barba:1},
 lisa:{...PL,hair:'#d9b04e',hair2:'#ffe79a',...ro('#7a5ab8'),leg:'#4a4560',shoe:'#3a2430',coleta:'#27a89f',cuello:'#fff8ec'},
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
P.kiki={...PL,hair:'#f0c65a',hair2:'#fff0a6',...ro('#27a89f'),leg:'#ff8a5c',shoe:'#fff',coleta:'#e4332e',hat:'#fff4dc',hat2:'#2f8fcb'};S.p_kiki=[0,1,2,3].map(d=>[0,1,2].map(f=>person(P.kiki,d,f)));
