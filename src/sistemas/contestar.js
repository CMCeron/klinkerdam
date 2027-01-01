// Capítulo 7: elegir qué le contestas a cada persona y pagar lo que te dicen

// ---------- Contestar ----------
function contesta(k,fin,n=0){
  const L=CONTESTA[k];if(n>=L.length)return fin();const p=L[n],X=TXT.contestar,orden=k=='gasten'?[0,1]:shuf(p.o.map((_,i)=>i));let fallo=0;
  const t=panel(`<div class="bar"><i style="width:${n/L.length*100}%"></i></div><div id="dicho">${habla_(p.q,p.d[0],conHuecos(p.d))}</div><p class="ask">${X[k]}</p><div class="opts one">${orden.map(i=>`<button data-r="${i}" lang="nl">${esc(p.o[i][0])}</button>`).join('')}</div><p class="fb es" role="status"></p><div class="row"><button id="hear">${TXT.comun.escuchar}</button></div>`,{cls:'juego',cerrar:cierra});
  caras(t);tapaPistas(t,conHuecos(p.d));glosa(t);const fb=t.querySelector('.fb');$('hear').onclick=()=>say(p.d[0],1);
  t.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.r,bien=i==p.r;fb.innerHTML=(bien?TXT.comun.bien+' ':X.no+' ')+X.es(esc(p.o[i][0]),esc(p.o[i][1]));
    if(!bien){bad();fallo++;b.classList.add('bad');b.disabled=true;return}
    good();say(p.o[i][0]);p.v.forEach(w=>crece(w,!fallo));guarda();t.querySelectorAll('[data-r]').forEach(x=>x.disabled=true);b.classList.add('good');seguir(t,()=>contesta(k,fin,n+1))});
  say(p.d[0]);
}
for(const k in CONTESTA)JUEGOS[k]=fin=>contesta(k,fin);

// ---------- Pagar ----------
const MONEDAS_=[1,5,10,20];
function paga(k,fin){
  const P=PAGOS[k],X=TXT.pagar,hueca=conHuecos(P.d);let puesto=[],fallo=0;
  const ver=m=>{
    const n=puesto.reduce((a,b)=>a+b,0),t=panel(`${habla_(P.q,P.d[0],hueca)}<p class="ask suma">${X.puesto(n)}</p><div class="opts cuatro">${MONEDAS_.map(v=>`<button data-v="${v}" aria-label="${X.moneda(v)}" ${n+v>st.mon?'disabled':''}>${ic('munt')}<b>${v}</b></button>`).join('')}</div><p class="fb es" role="status">${m||X.ayuda(st.mon-n)}</p><div class="row"><button id="hear">${TXT.comun.escuchar}</button><button id="borra" ${n?'':'disabled'}>${TXT.preguntas.borrar}</button><button class="go" id="ok" ${n?'':'disabled'}>${X.pagar}</button></div>`,{cls:'juego',cerrar:cierra});
    iconos(t);caras(t);tapaPistas(t,hueca);glosa(t);$('hear').onclick=()=>say(P.d[0],1);$('borra').onclick=()=>{puesto.pop();ver()};
    t.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{puesto.push(+b.dataset.v);beep(700+puesto.length*40);ver()});
    $('ok').onclick=()=>{if(n!=P.n){bad();fallo++;return ver((n<P.n?X.poco:X.mucho)+(fallo>1?' '+X.pista(P.cifra,P.n):''))}crece('betalen',!fallo);crece(P.cifra,!fallo);good();pagar(-n);fin()}};
  ver();say(P.d[0]);
}
