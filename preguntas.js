// Preguntas: las comparten pruebas, lecciones, combates y retos
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},uno=a=>a[Math.random()*a.length|0];
const ids=Object.keys(W),zone=z=>ids.filter(i=>W[i][6]==z),full=i=>(W[i][0]?W[i][0]+' ':'')+W[i][1],art=i=>(W[i][0]?`<span class="${W[i][0]}">${W[i][0]}</span> `:'')+esc(W[i][1]);
const sprI=k=>{if(k.startsWith('jas:'))return F.jas(k.slice(4));if(k.startsWith('gorro:'))return F.gorro(k.slice(6));if(k.startsWith('bici:'))return S.bici(k.slice(5))[0];const s=I[k]||S[k];return Array.isArray(s)?s[0]:s};
const pinta=(c,k)=>{const s=typeof k=='string'?sprI(k):k;if(!s)return;c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0)};
const iconos=r=>r.querySelectorAll('[data-ic]').forEach(c=>pinta(c,c.dataset.ic)),ic=(k,x='')=>`<canvas data-ic="${k}" ${x}></canvas>`;
// Frases para ordenar: las de gramática ya vistas y las de las palabras que conoces
const limpia=s=>s.replace(/[.!?,«»…]/g,'').trim();
function frases(pool){const L=[];for(const c in GR)if(st.gr?.[c])L.push(...GR[c][2]);for(const i of pool||conocidas()){const f=limpia(W[i][4]),n=f.split(' ').length;if(n>=3&&n<=6)L.push([f,W[i][5]])}return L}
const conocidas=()=>ids.filter(i=>st.known[i]);
function pregunta(i,tipo,pool){const w=W[i],otras=shuf((pool||conocidas()).filter(k=>k!=i&&W[k][2]!=w[2])).sort((a,b)=>(!W[a][0]!=!w[0])-(!W[b][0]!=!w[0])).slice(0,3);while(otras.length<3){const k=uno(ids);if(k!=i&&!otras.includes(k)&&W[k][2]!=w[2])otras.push(k)}
  const op=shuf([i,...otras]),dib=op.every(k=>I[k]);if(tipo=='foto'&&!I[i])tipo='texto';if(tipo=='dehet'&&!w[0])tipo='texto';if((tipo=='palabra'||tipo=='oir')&&!dib)tipo=tipo=='oir'?'oirtxt':'signif';
  const de=op.map(k=>[k,I[k]?ic(k):esc(W[k][2]),W[k][2]]),nl=op.map(k=>[k,art(k)]),q={i,tipo,bien:i,di:full(i),sol:`<b lang="nl">${art(i)}</b>, ${esc(w[2])}`};
  if(tipo=='foto')return{...q,cab:`<div class="top"><canvas class="pic" data-ic="${i}"></canvas><p class="ask">¿Cómo se dice «${esc(w[2])}»?</p></div>`,op:nl};
  if(tipo=='texto')return{...q,cab:`<p class="ask">¿Cómo se dice «${esc(w[2])}»?</p>`,op:nl};
  if(tipo=='palabra')return{...q,cab:`<p class="ask">¿Qué es <span class="nl" lang="nl">${art(i)}</span>?</p>`,op:de};
  if(tipo=='signif')return{...q,cab:`<p class="ask">¿Qué significa <span class="nl" lang="nl">${art(i)}</span>?</p>`,op:op.map(k=>[k,esc(W[k][2])])};
  if(tipo=='oir'||tipo=='oirtxt')return{...q,oye:1,cab:`<p class="ask">Escucha y elige.</p><div class="row"><button data-oye>Escuchar otra vez</button></div>`,op:tipo=='oir'?de:op.map(k=>[k,esc(W[k][2])])};
  if(tipo=='dehet')return{...q,bien:w[0],cab:`<div class="top">${I[i]?`<canvas class="pic" data-ic="${i}"></canvas>`:''}<p class="ask">¿<span class="de">de</span> o <span class="het">het</span>?<br><span class="nl" lang="nl">… ${esc(w[1])}</span></p></div>`,op:[['de','<span class="de">de</span>'],['het','<span class="het">het</span>']]};
  // ordenar letras
  return{...q,tipo:'letras',cab:`<div class="top">${I[i]?`<canvas class="pic" data-ic="${i}"></canvas>`:''}<p class="ask">Escribe «${esc(w[2])}»${w[0]?`<br><span class="${w[0]}">${w[0]}</span> …`:''}</p></div>`,orden:[...w[1]],junta:''}}
const preFrase=([f,es])=>({tipo:'frase',cab:`<p class="ask">Ordena la frase:</p><p class="es">${esc(es)}</p>`,orden:f.split(' '),junta:' ',di:f,sol:`<b lang="nl">${esc(f)}</b>`});
// Pinta la pregunta en el y avisa con cb(acierto, milisegundos). La ayuda (hint) quita dos respuestas malas.
function plantea(el,q,cb,{hint}={}){const t0=performance.now();let hecho=0;const fin=ok=>{if(hecho)return;hecho=1;cb(ok,performance.now()-t0)};
  if(q.orden){const bien=q.orden,n=bien.length;let fich=shuf(bien.map((c,i)=>[c,i]));if(n>1&&fich.map(a=>a[0]).join()==bien.join())fich.reverse();const puesto=[];
    el.innerHTML=q.cab+`<div class="hueco ${q.junta?'fr':''}" lang="nl"></div><div class="fichas ${q.junta?'fr':''}">${fich.map((c,i)=>`<button data-f="${i}" lang="nl">${esc(c[0])}</button>`).join('')}</div><div class="row"><button data-borra>Borrar</button><button class="go" data-ok disabled>Comprobar</button></div><p class="fb es" role="status"></p>`;iconos(el);
    const H=el.querySelector('.hueco'),ver=()=>{H.innerHTML=q.junta?puesto.map(i=>`<span>${esc(fich[i][0])}</span>`).join(' '):bien.map((_,j)=>`<span>${puesto[j]!=null?esc(fich[puesto[j]][0]):'&nbsp;'}</span>`).join('');el.querySelectorAll('[data-f]').forEach(b=>b.disabled=puesto.includes(+b.dataset.f));el.querySelector('[data-ok]').disabled=puesto.length<n};ver();
    el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{puesto.push(+b.dataset.f);beep(440+puesto.length*30);ver()});el.querySelector('[data-borra]').onclick=()=>{puesto.pop();ver()};
    el.querySelector('[data-ok]').onclick=()=>{const ok=puesto.map(i=>fich[i][0]).join('|')==bien.join('|');H.classList.add(ok?'good':'bad');el.querySelectorAll('button').forEach(b=>b.disabled=true);fin(ok)};return}
  const uno_=q.op.some(o=>(o[1].replace(/<[^>]+>/g,'')).length>22);
  el.innerHTML=q.cab+`<div class="opts ${uno_?'one':''}">${q.op.map(o=>`<button data-k="${esc(o[0])}" ${o[2]?`aria-label="${esc(o[2])}"`:''}>${o[1]}</button>`).join('')}</div><p class="fb es" role="status"></p>`;iconos(el);
  if(q.oye){say(q.di);el.querySelector('[data-oye]').onclick=()=>say(q.di,1)}
  if(hint&&q.op.length>2)shuf(q.op.filter(o=>o[0]!=q.bien)).slice(0,2).forEach(o=>el.querySelector(`[data-k="${CSS.escape(o[0])}"]`).disabled=true);
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const ok=b.dataset.k==q.bien;el.querySelectorAll('[data-k]').forEach(x=>{x.disabled=true;if(x.dataset.k==q.bien)x.classList.add('good')});if(!ok)b.classList.add('bad');fin(ok)})}
const seguir=(el,fn,txt='Seguir')=>{const r=document.createElement('div');r.className='row';r.innerHTML=`<button class="go">${txt}</button>`;el.append(r);const b=r.firstChild;b.focus({preventScroll:true});r.scrollIntoView({block:'nearest'});b.onclick=fn};
// Serie de preguntas en el panel: las falladas vuelven al final
function prueba(qs,done,{titulo=''}={}){let q=qs.map(x=>[x,1]);const tot=q.length;let n=0;const sig_=()=>{if(!q.length){cierra();return done()}const[x,prim]=q.shift();const t=panel(`${titulo?`<p class="who">${titulo}</p>`:''}<div class="bar"><i style="width:${n/tot*100}%"></i></div><div id="pq"></div>`);const el=$('pq');
  plantea(el,x,ok=>{if(ok){good();n++}else{bad();q.push([x.i?pregunta(x.i,x.tipo):x,0])}if(prim&&x.i)crece(x.i,ok);say(x.di);guarda();el.querySelector('.fb').innerHTML=(ok?'¡Bien! ':'Casi. Es ')+x.sol+'.';seguir(el,sig_)})};sig_()}
const TIP=()=>['foto','palabra','dehet',...(hayVoz()?['oir']:['letras'])];
const mezcla=L=>L.map((i,n)=>{const t=TIP();return pregunta(i,t[(n+(Math.random()*2|0))%t.length])});
function crece(i,ok){const k=st.known[i]||(st.known[i]={s:0,t:0});k.s=ok?Math.min(5,k.s+1):Math.max(0,k.s-1);k.t=Date.now()}
// Las palabras a punto de olvidarse: más tiempo sin verlas que lo que aguanta su nivel
const olvido=i=>(Date.now()-st.known[i].t)/864e5/(2**st.known[i].s*.7),porOlvidar=()=>conocidas().filter(i=>olvido(i)>1);
function repaso(n=8){const L=conocidas().map(i=>[i,olvido(i)-st.known[i].s*.01]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(a=>a[0]);prueba(mezcla(shuf(L)),()=>{good();toast('¡Repaso terminado!');hud()})}
// Lección: tarjetas de palabras sin dibujo y una prueba corta
function leccion(L,done,titulo){let n=0;const ver=()=>{if(n>=L.length)return prueba(shuf(L).map((i,k)=>pregunta(i,k%2?'signif':'texto',L.length>3?L:null)),done,{titulo});const i=L[n],w=W[i];if(!st.known[i]){st.known[i]={s:0,t:Date.now()};beep(659,880)}
  panel(`<p class="who">${titulo}: palabra ${n+1} de ${L.length}</p><div class="bar"><i style="width:${n/L.length*100}%"></i></div><p class="nl gr" lang="nl">${art(i)}</p><p class="es">${esc(w[2])}</p><p class="pron">Suena «${esc(w[3])}»</p><div class="ex"><b lang="nl">${esc(w[4])}</b>${esc(w[5])}</div><div class="row">${n?'<button id="atr">Anterior</button>':''}<button id="hear">Escuchar</button><button class="go" id="ok">Siguiente</button></div>`);
  say(full(i));$('hear').onclick=()=>{say(full(i)+'. '+w[4],1)};$('ok').onclick=()=>{n++;ver()};if(n)$('atr').onclick=()=>{n--;ver()};guarda()};ver()}
function gramatica(k,done){const[t,e,F_]=GR[k];st.gr=st.gr||{};st.gr[k]=1;panel(`<p class="who">Un truco</p><p class="nl">${t}</p><p class="es">${e}</p><div class="row"><button class="go" id="ok">Practicar</button></div>`);$('ok').onclick=()=>prueba(F_.map(preFrase),done,{titulo:t})}
