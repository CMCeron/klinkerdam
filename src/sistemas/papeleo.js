// Formularios y contratos: escuchar lo que cuenta una persona y elegir el dato de cada casilla
function formulario(k,fin,n=0){
  const P=FORMULARIOS[k];if(n>=P.hojas.length)return fin();const F=P.hojas[n],X=TXT.papeleo,puesto={},opc=F.campos.map(([,...o])=>shuf(o));let i=0,abierta_=0,mal=new Set(),fallo=0;
  const ver=()=>{
    const y=$('talk').scrollTop,f=F.d[i],hueca=conHuecos(f),t=panel(`<div id="dicho">${habla_(F.q,f[0],hueca)}</div><div class="row"><button id="hear">${TXT.comun.escuchar}</button><button id="mas">${X.mas(i+1,F.d.length)}</button></div><div class="papel"><p class="who" lang="nl">${P.titulo}</p>${F.campos.map(([c],j)=>`<button data-c="${j}" aria-pressed="${abierta_==j}" class="${mal.has(j)?'bad':''}" lang="nl"><b>${c}</b><span>${puesto[j]||'…'}</span></button>${abierta_==j?`<div class="datos">${opc[j].map(o=>`<button data-o="${esc(o)}" lang="nl">${esc(o)}</button>`).join('')}</div>`:''}`).join('')}</div><p class="fb es" role="status">${mal.size?X.repasa:X.ayuda}</p><div class="row"><button class="go" id="ok" ${Object.keys(puesto).length<F.campos.length?'disabled':''}>${X.entregar}</button></div>`,{cls:'juego',cerrar:cierra});
    t.scrollTop=y;caras(t);tapaPistas(t,hueca);glosa(t);
    $('hear').onclick=()=>say(f[0],1);$('mas').onclick=()=>{i=(i+1)%F.d.length;ver();say(F.d[i][0])};
    t.querySelectorAll('.papel>[data-c]').forEach(b=>b.onclick=()=>{abierta_=+b.dataset.c;ver()});
    t.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{puesto[abierta_]=b.dataset.o;mal.delete(abierta_);beep(600);const libre_=F.campos.findIndex((_,j)=>!puesto[j]);abierta_=libre_<0?-1:libre_;ver()});
    $('ok').onclick=()=>{
      mal=new Set(F.campos.flatMap(([,bien],j)=>puesto[j]==bien?[]:[j]));
      if(mal.size){bad();fallo++;abierta_=[...mal][0];const[a,b]=P.mal;ver();say(a);$('talk').querySelector('.fb').innerHTML=`<b lang="nl">${a}</b> ${b}`;return}
      P.v.forEach(w=>crece(w,!fallo));good();dialog(P.quien,[P.bien],()=>formulario(k,fin,n+1))}};
  ver();say(F.d[0][0]);
}
for(const k in FORMULARIOS)JUEGOS[k]=fin=>formulario(k,fin);
