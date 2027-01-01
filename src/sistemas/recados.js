// Encargos del capítulo 3 que se hacen en un panel: comprar para Sanne en la tienda de Mo y vestir el maniquí de Lotte

// ---------- La lista de Sanne: preguntar precios y que alcance el dinero ----------
function comprasSanne(fin){
  const E=ENCARGO,sabe={},lleva={};let elegida=-1,frase=null,fallos_=0,ayuda_='';
  const suma=()=>Object.values(lleva).reduce((n,i)=>n+E.cosas[i][2],0),cifra=n=>CIF_EURO[n];
  const ver=()=>{
    const y=$('talk').scrollTop,t=panel(`<div class="lista_s"><p class="who">${TXT.recados.lista}</p><p lang="nl">${E.lista.map(l=>`<span>${tocable(l)}</span>`).join('')}</p><p class="es">${TXT.recados.dinero('<b lang="nl">honderd euro</b>')}</p></div><div class="opts tres genero">${E.cosas.map(([w,nl,,asp],i)=>`<button data-c="${i}" class="${lleva[w]==i?'good':''} ${elegida==i?'mira':''}" aria-label="${TXT.recados.cosas[nl]}"><canvas data-ic="${w}" class="${asp}"></canvas><span lang="nl">${sabe[i]?cifra(E.cosas[i][2])+' euro':'? euro'}</span></button>`).join('')}</div>${frase?`<p class="nl med" lang="nl">${tocable(frase[0])}</p>${trad(conHuecos(frase))}`:`<p class="es">${TXT.recados.toca}</p>`}<p class="fb es" role="status">${ayuda_}</p><div class="row">${elegida>=0&&lleva[E.cosas[elegida][0]]!=elegida?`<button data-si lang="nl">Kopen</button><button data-no lang="nl">Te duur!</button>`:''}<button class="go" data-paga lang="nl" ${Object.keys(lleva).length<3?'disabled':''}>Betalen</button></div>`,{cls:'juego',cerrar:cierra});
    t.scrollTop=y;tapaPistas(t,frase?conHuecos(frase):'');glosa(t);
    t.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>pregunta_(+b.dataset.c));
    t.querySelector('[data-si]')?.addEventListener('click',()=>{lleva[E.cosas[elegida][0]]=elegida;beep(520,660);say(E.si);elegida=-1;frase=null;ver()});
    t.querySelector('[data-no]')?.addEventListener('click',()=>{const w=E.cosas[elegida][0];if(lleva[w]==elegida)delete lleva[w];elegida=-1;contesta(E.no_,E.regateo)});
    t.querySelector('[data-paga]').onclick=paga;
  };
  // Hablas tú y después contesta Mo
  const contesta=async(tu,mo)=>{frase=mo;ver();const v=vuelta;calla();const turno=turnoV+1;await say(tu);if(v==vuelta&&turno==turnoV&&frase==mo)say(mo[0])};
  const pregunta_=i=>{elegida=i;sabe[i]=1;ayuda_='';contesta(E.pregunta(E.cosas[i][1]),E.precios[E.cosas[i][2]])};
  const paga=()=>{
    const mal=E.cosas[lleva.klok][1]==E.no?E.pequeno:suma()>E.dinero?E.caro:null;
    if(mal){bad();fallos_++;frase=mal;elegida=-1;ayuda_=fallos_>1?TXT.recados.cifras:mal==E.pequeno?TXT.recados.miraLista:TXT.recados.miraPrecios;ver();return say(mal[0])}
    zone('3b').forEach(w=>crece(w,fallos_<2));good();dialog('mo',[E.bien],fin);
  };
  ver();
}
const CIF_EURO={12:'twaalf',20:'twintig',50:'vijftig',100:'honderd'};

// ---------- El escaparate de Lotte: poner a cada prenda su color ----------
JUEGOS.viste=fin=>vistePop(fin);
function vistePop(fin,n=0){
  if(n>=ESCENARIOS.length)return fin();
  const{d,r}=ESCENARIOS[n],ropa=Object.fromEntries(Object.keys(r).map(k=>[k,null]));let tinte=null,frase=d,fallo=0;
  const t=panel(`<div class="bar"><i style="width:${n/ESCENARIOS.length*100}%"></i></div><div id="dicho"></div><div class="escaparate"><canvas id="pop" width="48" height="90" aria-hidden="true"></canvas><div class="prendas">${Object.keys(r).map(k=>`<button data-p="${k}" lang="nl"><i></i>${k=='schoen'?'de schoenen':full(k)}</button>`).join('')}</div></div><div class="tintes">${shuf(Object.keys(TINTES)).map(c=>`<button data-t="${c}" aria-label="${W[c][2]}" style="--c:${TINTES[c]}"></button>`).join('')}</div><p class="fb es" role="status">${TXT.recados.elige}</p><div class="row"><button id="hear">${TXT.comun.escuchar}</button><button class="go" id="ok" disabled>${TXT.comun.listo}</button></div>`,{cls:'juego',cerrar:cierra});
  const fb=t.querySelector('.fb'),habla__=()=>{const c=$('dicho');c.innerHTML=habla_('lotte',frase[0],conHuecos(frase));caras(c);iconos(c);tapaPistas(c,conHuecos(frase));glosa(c)};
  const ver=()=>{const c=$('pop').getContext('2d'),vivos=Object.fromEntries(Object.entries(ropa).map(([k,v])=>[k,v&&TINTES[v]]));c.clearRect(0,0,48,90);c.drawImage(maniqui(vivos),0,0);
    t.querySelectorAll('[data-p] i').forEach(i=>{const v=ropa[i.parentElement.dataset.p];i.style.background=v?TINTES[v]:'';i.classList.toggle('no',!v)});
    t.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==tinte));$('ok').disabled=Object.values(ropa).some(v=>!v)};
  const pinta_=k=>{if(!k)return;if(!tinte){fb.textContent=TXT.recados.antesColor;return}ropa[k]=tinte;beep(600);fb.textContent='';ver()};
  t.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tinte=b.dataset.t;fb.textContent=TXT.recados.tocaPrenda;ver()});
  t.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>pinta_(b.dataset.p));
  $('pop').onclick=e=>{const b=$('pop').getBoundingClientRect();pinta_(prendaEn(ropa,(e.clientY-b.top)/b.height*90))};
  $('hear').onclick=()=>say(frase[0],1);
  $('ok').onclick=()=>{
    const mal=Object.keys(r).find(k=>ropa[k]!=r[k]);
    if(mal){bad();fallo++;say(PRENDAS[mal][0]);fb.innerHTML=`<b lang="nl">${PRENDAS[mal][0]}</b> ${PRENDAS[mal][1]}${fallo>1?' '+TXT.recados.es(full(r[mal]),W[r[mal]][2]):''}`;return}
    for(const k in r){crece(k,!fallo);crece(r[k],!fallo)}good();say(ASI[0]);frase=ASI;habla__();fb.textContent='';t.querySelectorAll('button').forEach(b=>b.disabled=true);$('ok').parentElement.remove();seguir(t,()=>vistePop(fin,n+1))};
  habla__();ver();say(d[0]);
}
