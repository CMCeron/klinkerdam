// Completar canciones (capítulo 6 y fiesta del 7) y reconstruir qué hizo ayer cada uno

// ---------- La canción ----------
const ACORDES=[[262,330,392],[220,262,330],[175,220,262],[196,247,294]];
const rasguea=i=>{if(!st.op.fx)return;try{audio();ACORDES[i%4].forEach((f,j)=>nota(f,ac.currentTime+j*.04,.9,.05,'triangle'))}catch{}};
function cancion_(k,fin,n=0){
  const{versos:C,zona:z_}=CANCIONES[k];if(n>=C.length)return fin();const L=C[n],X=TXT.cancion,faltan_=L.flatMap(([nl])=>[...nl.matchAll(/\[(\w+)\]/g)].map(m=>m[1])),otras=shuf(zone(z_).filter(w=>!faltan_.includes(w))).slice(0,2),fich=shuf([...faltan_,...otras]),puesto=[];let fallo=0;
  const verso=(nl,k0)=>{let k=k0;return nl.split(/(\[\w+\])/).map(x=>x[0]=='['?`<span class="caja" data-v="${k}">${puesto[k++]||'&nbsp;'}</span>`:esc(x)).join('')};
  const ver=m=>{
    let k=0;const y=$('talk').scrollTop,t=panel(`<p class="who">${X.estrofa(n+1,C.length)}</p><div class="cancion">${L.map(([nl,es],i)=>{const h=verso(nl,k);k+=(nl.match(/\[/g)||[]).length;return`<button data-l="${i}" aria-label="${X.oir(i+1)}"><b lang="nl">${h}</b><span class="es">${esc(es)}</span></button>`}).join('')}</div><div class="fichas fr">${fich.map(w=>`<button data-p="${w}" lang="nl" ${puesto.includes(w)?'disabled':''}>${w}</button>`).join('')}</div><p class="fb es" role="status">${m||X.ayuda}</p><div class="row"><button id="borra" ${puesto.length?'':'disabled'}>${TXT.preguntas.borrar}</button><button class="go" id="ok" ${puesto.length<faltan_.length?'disabled':''}>${X.cantar}</button></div>`,{cls:'juego',cerrar:cierra});
    t.scrollTop=y;t.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{rasguea(+b.dataset.l);say(sinCorchetes(L[b.dataset.l][0]),1)});
    t.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(puesto.length>=faltan_.length)return;puesto.push(b.dataset.p);beep(440+puesto.length*40);ver()});
    $('borra').onclick=()=>{puesto.pop();ver()};$('ok').onclick=comprueba};
  const comprueba=()=>{const i=faltan_.findIndex((w,j)=>puesto[j]!=w);if(i>=0){bad();fallo++;puesto.length=i;return ver(fallo>1?X.pista(faltan_[i],W[faltan_[i]][2]):X.no)}faltan_.forEach(w=>crece(w,!fallo));guarda();canta()};
  // Todos cantan la estrofa, verso a verso
  const canta=async()=>{good();const t=$('talk'),v=vuelta;t.querySelector('.fb').textContent=X.todos;t.querySelectorAll('.fichas,.row').forEach(x=>x.remove());t.querySelectorAll('button').forEach(b=>b.disabled=true);
    let pasa=0;const sigue=()=>{if(pasa++)return;calla();cancion_(k,fin,n+1)};seguir(t,sigue);
    for(let i=0;i<L.length;i++){if(vuelta!=v||pasa)return;t.querySelectorAll('[data-l]').forEach((b,j)=>b.classList.toggle('suena',j==i));rasguea(i);await Promise.all([say(sinCorchetes(L[i][0])),new Promise(r=>setTimeout(r,900))])}};
  ver();rasguea(0);
}
for(const k in CANCIONES)JUEGOS[k]=fin=>cancion_(k,fin);

// ---------- ¿Qué hizo ayer cada uno? ----------
JUEGOS.ayer=fin=>{
  const A=AYER,X=TXT.ayer,puesto={},oido=new Set();let i=0,fallo=0,mal=[];
  const ver=m=>{
    const y=$('talk').scrollTop,g_=A.gente[i],hueca=conHuecos(g_.d),t=panel(`<div class="caras">${A.gente.map((p,j)=>`<button data-q="${j}" aria-pressed="${i==j}" class="${mal.includes(j)?'bad':''}">${cara(p.q)}<span>${N[p.q].n}</span>${puesto[j]?ic(puesto[j]):'<i>?</i>'}</button>`).join('')}</div><div id="dicho">${habla_(g_.q,g_.d[0],hueca)}</div><p class="ask">${X.pregunta(N[g_.q].n)}</p><div class="opts cinco">${A.cartas.map(c=>`<button data-k="${c}" aria-label="${X.cartas[c]}" class="${puesto[i]==c?'good':''}">${ic(c)}</button>`).join('')}</div><p class="fb es" role="status">${m||''}</p><div class="row"><button id="hear">${TXT.comun.escuchar}</button><button class="go" id="ok" ${Object.keys(puesto).length<A.gente.length?'disabled':''}>${TXT.comun.listo}</button></div>`,{cls:'juego',cerrar:cierra});
    t.scrollTop=y;caras(t);tapaPistas(t,hueca);glosa(t);if(!oido.has(i)){oido.add(i);say(g_.d[0])}
    $('hear').onclick=()=>say(g_.d[0],1);t.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{i=+b.dataset.q;ver()});
    t.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{for(const j in puesto)if(puesto[j]==b.dataset.k)delete puesto[j];puesto[i]=b.dataset.k;mal=mal.filter(j=>j!=i);beep(600);const libre_=A.gente.findIndex((_,j)=>!puesto[j]);if(libre_>=0)i=libre_;ver()});
    $('ok').onclick=()=>{mal=A.gente.flatMap((p,j)=>puesto[j]==p.r?[]:[j]);if(mal.length){bad();fallo++;i=mal[0];ver(`<b lang="nl">${A.mal[0]}</b> ${A.mal[1]}`);return say(A.mal[0])}
      A.gente.forEach(p=>p.v.forEach(w=>crece(w,!fallo)));good();dialog('sofie',[A.bien],fin)}};
  ver();
};
