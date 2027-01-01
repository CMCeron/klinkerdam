// Diálogos con los vecinos y su traducción
// gen: pone en el texto el nombre y el género del protagonista. genNl: lo mismo en neerlandés
const gen=s=>TXT.genero(s,st.look.g=='chica',st.nom),genNl=s=>s.replace('{n}',st.nom||(st.look.g=='chica'?'de nieuwe buurvrouw':'de nieuwe buurman'));
// Traducción de De Tolk, siempre debajo de lo que dice el vecino. Los vecinos no hablan español.
const trad=es=>es&&st.tolk?`<div class="trad"><span>${ic('tolk')}De Tolk</span><p class="es">${esc(gen(es)).replace(/___/g,'<i class="hueco_" aria-label="'+TXT.comun.hueco+'"></i>')}</p></div>`:'';
const habla_=(k,nl,es,quien)=>`<div class="top say">${cara(k)}<div><p class="who">${quien||N[k].n}</p><p class="nl" lang="nl">${tocable(nl)}</p><p class="pron gl"></p></div></div>${trad(es)}`;
const glosa=t=>t.querySelectorAll('[data-w]').forEach(s=>s.onclick=()=>{const q=t.querySelector('.gl');if(q)q.innerHTML=`<b lang="nl">${esc(s.textContent)}</b>: ${esc(s.dataset.w)}`;say(s.textContent)});
// Palabras de los diálogos que se pueden tocar (desde el capítulo 2)
const busca=t=>{const w=t.toLowerCase().replace(/[^a-zà-ÿ]/g,'');return TXT.sueltas[w]||W[w]?.[2]||W[w.replace(/(en|s|e|t)$/,'')]?.[2]||null};
const tocable=t=>st.ch<2||!st.tolk?esc(t):t.split(' ').map(w=>busca(w)?`<span class="w" data-w="${esc(busca(w))}">${esc(w)}</span>`:esc(w)).join(' ');
function dialog(k,L,done,n=0){if(n>=L.length){cierra();return done?.()}
  const l=L[n],sigue=()=>dialog(k,L,done,n+1);if(l.tolk){if(st.tolk)return sigue();st.tolk=1;guarda();return tolkNuevo(sigue)}
  if(l.q){const O_=l.o.map(o=>[genNl(o[0]),gen(o[1]),o[2]]),t=panel(`<p class="ask">${l.q}</p><div class="opts one">${shuf(O_.map((o,i)=>`<button data-i="${i}" lang="nl">${esc(o[0])}</button>`)).join('')}</div><div class="fb" role="status"></div>`,{bus:k});
    t.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=O_[b.dataset.i];say(o[0]);const fb=t.querySelector('.fb'),bien=b.dataset.i=='0';fb.innerHTML=trad(bien?o[1]:`«${o[1]}» ${o[2]}`);iconos(fb);if(bk)bk.ex=bien?'feliz':'duda';if(bien){good();b.classList.add('good');t.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);seguir(t,sigue);coloca()}else{coloca();bad();b.classList.add('bad');b.disabled=true}});return}
  const t=panel(`${l[0]?habla_(k,l[0],l[1],k=='mis'?'???':k=='tolk'?'De Tolk':'')+(!st.tolk&&l[2]?`<p class="gesto">${l[2]}</p>`:''):`<p class="es gr">${esc(gen(l[1]))}</p>`}<div class="row">${l[0]?'<button id="hear">'+TXT.comun.escuchar+'</button>':''}<button class="go" id="ok">${TXT.comun.seguir}</button></div>`,{bus:l[0]?k:null,ex:gestoDe(l[0])});
  caras(t);glosa(t);if(l[0]){say(l[0]);$('hear').onclick=()=>say(l[0],1)}$('ok').onclick=sigue}
