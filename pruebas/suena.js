const s=require('./base.js'),fs=require('fs');(async()=>{const{b,p}=await s(390,780);
const L=JSON.parse(fs.readFileSync(__dirname+'/voz/frases.json')).L;
await p.evaluate(()=>{window.LOG=[];const o=toca;toca=async(b,y)=>{const t=performance.now();LOG.push(b.length);return o(b,y)};st.op.voz=1});
await p.click('#start');await p.waitForTimeout(1500);
console.log('clips tras empezar',await p.evaluate(()=>[Object.keys(CLIP).length,ac?.state,hayVoz()]));
// sonido real: medir la salida
console.log('sale audio',await p.evaluate(async()=>{const an=ac.createAnalyser(),c=ac.createBufferSource;const orig=ac.createGain.bind(ac);ac.createGain=()=>{const g=orig();g.connect(an);return g};let m=0;const iv=setInterval(()=>{const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);m=Math.max(m,...d)},20);const t=performance.now();await say('Goedemorgen! Heb je goed geslapen?',1);clearInterval(iv);return{pico:m,ms:performance.now()-t,partes:LOG.length}}));
console.log(await p.evaluate(async()=>{const r=[];for(const t of['Ja, dat klopt! Ik ben Robin.','Dat is de fiets','de fiets. De fiets is van mij.','Dat is dan vijf munten.','kaas,','De kaas kost drie. De vis kost vier.','Een kaartje naar Winkelbeek, alsjeblieft.'])r.push([t,partes(t),partes(t).map(x=>!!clip(x))]);return r}));
await p.evaluate(async()=>{for(let c=1;c<8;c++)await cargaVoz('c'+c)});
const falta=await p.evaluate(()=>{const F=[],v=t=>{if(!partes(genNl(t)).every(x=>clip(x)))F.push(t)};for(const g of['chica','chico']){st.look.g=g;const S=o=>{if(!o)return;if(Array.isArray(o)&&typeof o[0]=='string'&&typeof o[1]=='string'&&/[a-z]/i.test(o[0]))return v(o[0]);if(o.q&&o.o)return o.o.forEach(x=>v(x[0]));if(typeof o=='object')Object.values(o).forEach(S)};for(const c in CH)CH[c].steps.forEach(s=>['d','early','after'].forEach(k=>S(s[k])));for(const f in CH7)CH7[f].steps.forEach(s=>S(s.d));S(SEM);S(FINAL);S(MENSAJE);NOTAS.forEach(v);for(const r in REC)REC[r].p.forEach(x=>v(x[0]));ids.forEach(i=>{v(full(i));v(W[i][4]);v('Dat is '+full(i))})}return[...new Set(F)]});console.log('sin voz',falta.length,falta.slice(0,20),p.errs);
await b.close()})()
