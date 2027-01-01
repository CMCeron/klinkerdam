const s=require('../base.js'),fs=require('fs');(async()=>{const{b,p}=await s(390,780);
const src=['motor','sistemas','interfaz','escenas'].flatMap(c=>{const d=__dirname+'/../../src/'+c+'/';return fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(d+f,'utf8'))}).join('\n');
const R=await p.evaluate(src=>{const out=new Map();// propia: clave aparte para quien habla, porque otros dicen lo mismo
 const add=(t,v,c,propia)=>{if(!t)return;for(const m of t.includes('{n}')?[t.replace(/ ?\{n\}.*$/,''),...(t.match(/[^.!?]+[.!?]+/g)||[]).filter(x=>!x.includes('{n}'))]:[t]){const k=(propia||v=='f'||v=='m'?v+'|':'')+nk(m);if(nk(m)&&!out.has(k))out.set(k,{k,t:m.trim(),v,c})}};
 const suel=(t,c)=>t.split(' ').forEach(w=>busca(w)&&add(w.replace(/[^A-Za-zà-ÿÀ-ß’'-]/g,''),'tolk',c));
 const linea=(l,k,c)=>{if(!l)return;if(l.q){l.o.forEach(o=>{add(o[0],'f',c);add(o[0],'m',c)});return}if(l.tolk)return;if(l[0]){add(l[0],k,c);suel(l[0],c)}};
 const zc=z=>typeof z=='number'?1:+String(z)[0];
 add('Hallo!','noor','comun');for(const x of['Dat is','Dag!','Een kaartje, alsjeblieft.','Goed gedaan!','Ga naar buiten','Vertaal de fiets','Waar is de gans?','de boter','Zeg het maar!'])add(x,x=='Dag!'?'tolk':x=='Zeg het maar!'?'noor':'tolk','comun');
 NUM.forEach(n=>add(n[0],'tolk','comun'));for(let i=1;i<=20;i++){add(`Dat is dan ${CIF[i]} ${i==1?'munt':'munten'}.`,'noor','comun');add(i==1?'Nog één woord.':`Nog ${CIF[i]} woorden.`,'tolk','comun')}
 PHR.forEach(x=>add(x[0],/Truus/.test(x[0])?'truus':'tolk','comun'));for(const k in N)add('Praat met '+N[k].n,'tolk','comun');
 for(const k in SMALL)linea(SMALL[k],k,'comun');for(const k in FOE){add(FOE[k][3],'foe:'+k,'comun');add(FOE[k][0],'tolk','comun')}
 for(const k in MERCADO)linea([MERCADO[k][1]],'noor','comun');linea(['Fijn dat je er bent! Er is zoveel te doen.'],'noor','comun');
 for(const i of PU){for(let n=2;n<=6;n++)add(`${cap(CIF[n])} ${PLURAL[i][1]}, alsjeblieft.`,['truus','kees','anna','henk','els','daan'][PU.indexOf(i)],'comun');for(let n=1;n<=5;n++)add(`${cap(full(i))} kost ${CIF[n]}.`,'noor','comun')}
 for(const r in REC){const R=REC[r],c='comun';(R.d||[]).forEach(l=>linea(l,R.q,c));R.p.forEach(x=>add(x[0],'tolk',c));add(R.a+' '+R.n,'tolk',c);if(R.q)add(`${cap(R.n)}! Ja, zo heet het! Dank je wel!`,R.q,c)}
 for(let i=11;i<=20;i++)add(CIF[i],'tolk','comun');for(const k in PEDIR)for(const v of['f','m'])add(pideNl(k),v,'comun');for(const k in MOSTRADOR)for(const v of k=='otro'?['f','m']:['noor'])add(MOSTRADOR[k],v,'comun');
 // Cada tendero cobra con su voz; solo los totales a los que se llega en su tienda
 for(const t in TIENDA)if(t!='noor'){let L=new Set([0]);for(let i=0;i<CESTA_MAX;i++)for(const n of[...L])for(const a of TIENDA[t].l)if(n+a[1]<=TOTAL_MAX)L.add(n+a[1]);L.delete(0);for(const n of L)add(totalNl(n),t,'tiendas',1);for(const k in MOSTRADOR)if(k!='otro')add(MOSTRADOR[k],t,'tiendas',1)}
 NOTAS.forEach(x=>add(x,'tolk','comun'));for(const r in REC){add(`Maak de ${REC[r].n}`,'tolk','comun');if(REC[r].q)add(`Breng de ${REC[r].n} naar ${N[REC[r].q].n}`,'tolk','comun')}
 for(const k in MAPA)if(!MAPA[k].in){add(`Een kaartje naar ${MAPA[k].n}, alsjeblieft.`,'f','comun');add(`Een kaartje naar ${MAPA[k].n}, alsjeblieft.`,'m','comun')}
 for(const m of src.matchAll(/\bT\('([^']{3,})'/g))if(!m[1].startsWith('Eh…'))linea([m[1]],/klanten|Super/.test(m[1])?'noor':'kees','comun');
 for(const c in MENSAJE)linea(MENSAJE[c],'mis','c'+c);
 BIENVENIDA.concat(PUERTA).forEach(l=>linea(l,'truus','comun'));
 for(const f in SEM)for(const c in SEM[f])SEM[f][c].forEach(l=>linea(l,'sem','c'+c));
 // Capítulo 3: el café, la tienda de Mo y el escaparate
 for(const t in TURNOS)TURNOS[t].forEach(c=>linea(c.d,c.q,'c3'));for(const[k,q]of[['gracias','els'],['falta','kees'],['otro','henk'],['cuenta','truus'],['toma','sanne'],['adios','truus'],['animo','sanne'],['contento','anna'],['leche','sanne']])linea(CAFE[k],q,'c3');
 ['met melk','zonder melk'].forEach(x=>add(x,'tolk','c3'));for(const x of['f','m']){add(ENCARGO.si,x,'c3');add(ENCARGO.no_,x,'c3');ENCARGO.cosas.forEach(a=>add(ENCARGO.pregunta(a[1]),x,'c3'))}ENCARGO.cosas.forEach(a=>suel(a[1],'c3'));ENCARGO.lista.forEach(a=>suel(a,'c3'));
 for(const k in ENCARGO.precios)linea(ENCARGO.precios[k],'mo','c3');for(const k of['regateo','caro','pequeno','bien'])linea(ENCARGO[k],'mo','c3');ESCENARIOS.forEach(x=>linea(x.d,'lotte','c3'));for(const k in PRENDAS)linea(PRENDAS[k],'lotte','c3');linea(ASI,'lotte','c3');
 add('Bedien de gasten','tolk','c3');for(const c in CH)for(const x of CH[c].steps)if(x.t=='dish'&&x.d)add(`Breng de ${REC[x.r].n} naar ${N[x.n].n}`,'tolk','c'+c);
 // Lo que se lleva, se señala, se escribe y se canta en cada capítulo
 for(const[c,pasos_]of[...Object.entries(CH).map(([c,h])=>[c,h.steps]),...Object.values(CH7).map(h=>[7,h.steps])])for(const x of pasos_){const C='c'+c;if(x.t=='lleva'){const E=LLEVA[x.k];add(E.nl,'tolk',C);linea(E.no,x.n,C);linea(E.si,x.n,C);E.cosas.forEach(y=>linea(y.d,x.n,C))}if(PISTAS[x.t])PISTAS[x.t].forEach(y=>linea(y.d,y.q,C));if(x.tras)x.tras.forEach(l=>linea(l,x.n,C))}
 
 const capDePaso=k=>Object.keys(CH).find(c=>CH[c].steps.some(x=>x.t==k))||7;
 for(const k in FORMULARIOS){const P=FORMULARIOS[k],C='c'+capDePaso(k);P.hojas.forEach(F=>F.d.forEach(l=>linea(l,F.q,C)));linea(P.bien,P.quien,C);linea(P.mal,P.quien,C)}
 for(const k in CANCIONES)CANCIONES[k].versos.flat().forEach(l=>linea([sinCorchetes(l[0])],CANCIONES[k].quien,'c'+capDePaso(k)));
 for(const k in CONTESTA)CONTESTA[k].forEach(x=>{linea(x.d,x.q,'c7');for(const v of['f','m'])add(x.o[x.r][0],v,'c7')});for(const k in PAGOS)linea(PAGOS[k].d,PAGOS[k].q,'c7');
 AYER.gente.forEach(x=>linea(x.d,x.q,'c6'));linea(AYER.mal,'sofie','c6');linea(AYER.bien,'sofie','c6');
 const pasos=(P,c)=>P.forEach(p=>{for(const q of['d','early','after','luego'])(p[q]||[]).forEach(l=>linea(l,p.n,c));if(p.l)p.l.forEach(l=>add(l[1],p.end?p.end[0]:'tolk',c));if(p.end){const e=typeof p.end[0]=='string'&&N[p.end[0]]?p.end.slice(1):[p.end];e.forEach(l=>linea(l,N[p.end[0]]?p.end[0]:'kees',c))}});
 for(const c in CH)pasos(CH[c].steps,'c'+c);for(const f in CH7)pasos(CH7[f].steps,'c7');FINAL.forEach(l=>linea(l,'willem','c7'));
 for(const k in GR)GR[k][2].forEach(f=>add(f[0],'tolk','c'+parseInt(k)));for(const k in ZIJN)add(ZIJN[k][0],'tolk','c'+parseInt(k));
 for(const i of ids){const c='c'+zc(W[i][6]);add(full(i),'tolk',c);add(W[i][4],'tolk',c);add(W[i][1],'tolk',c)}
 return{L:[...out.values()],ellas:[...ELLAS],n:Object.keys(N)}},src);
fs.writeFileSync('/tmp/voz/frases.json',JSON.stringify(R,null,0));const c={};R.L.forEach(x=>c[x.c]=(c[x.c]||0)+1);console.log(R.L.length,c,R.ellas,R.n.join());console.log(R.L.filter((_,i)=>i%90==0).map(x=>x.v+': '+x.t).join('\n'),p.errs);await b.close()})()
