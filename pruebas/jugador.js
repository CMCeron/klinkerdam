// Cómo resuelve el bot lo que se juega de otra manera en cada capítulo. Se pasa a la página con p.evaluate(jugador, acierto).
// PANELES_(el): hace algo en el panel abierto si lo conoce. PASOS_(paso): hace algo en el mapa si conoce el paso.
module.exports=AC=>{
  const acierta=()=>Math.random()<AC,azar=L=>L[Math.random()*L.length|0],objeto=w=>O.find(o=>o.w==w);
  const aVecino=k=>{const d=NP.find(n=>n.npc==k);if(!d)return'SIN VECINO '+k+' en '+mk_;return B.va(d.fijo?O.find(o=>o.n==k):d)};
  const PASOS={
    sirve(){
      if(mk_!='cafe')return B.sal('cafe');if(!st.sirve)return aVecino('sanne');const V=st.sirve,L=clientes();
      const nuevo=L.find(c=>!V.e[c.q]);if(nuevo)return aVecino(nuevo.q);
      const c=L.find(c=>V.e[c.q]==ESPERA);if(!c)return aVecino(V.b.includes('rekening')?L.find(c=>V.e[c.q]==DEBE).q:'sanne');
      const falta=c.l.find(x=>!V.b.includes(x));if(!falta)return aVecino(c.q);
      if(V.b.length>=LLEVA_MAX)return B.va(objeto(V.b.find(x=>!c.l.includes(x)).split(':')[0]));
      const w=acierta()?falta.split(':')[0]:azar(BARRA);return B.va(objeto(w))},
    lleva(p){
      const E=encargoDe();if(!E){const k=donde(p.n);return k!=mk_?B.sal(k):aVecino(p.n)}
      const V=st.lleva,aQuien=()=>{const k=donde(p.n);return k!=mk_?B.sal(k):aVecino(p.n)};
      if(acabado_(E)||E.modo=='trae'&&V.c!=null)return aQuien();if(mk_!=E.mapa)return B.sal(E.mapa);
      if(E.modo=='trae')return B.va(objeto(acierta()?pendiente(E).w:azar(E.cogibles.filter(objeto))));
      if(V.c==null)return B.va(O.find(o=>o.cosa!=null));const c=pendiente(E);
      return B.va(acierta()?O.find(o=>o.w==c.a&&o.cosa==null&&(!c.ax||Math.abs(o.x-c.ax)<20)):azar(O.filter(o=>o.w&&o.cosa==null&&!o.area&&st.known[o.w])))},
    compra(p){const k=donde(p.n);if(k!=mk_)return B.sal(k);if(!st.find){const a=azar(puedeComprar(p));pagar(-a[1]);da(a[0]);st.find=1}return aVecino(p.n)},
    dish(p){
      if(p.r=='tosti'||!pedido(p)||st.plat.some(a=>a[0]==p.r))return;const f=leFalta(p.r);if(!f.length){if(mk_!='micasa')return B.sal('micasa');return B.va(O.find(o=>o.uso=='cocina'))}
      if(mk_!='klinkerdam')return B.sal('klinkerdam');const a=TIENDA.noor.l.find(a=>a[0]=='ing:'+f[0]);if(!enVenta('noor').includes(a))return'NO SE VENDE '+f[0];if(st.mon<a[1])return'SIN DINERO para '+f[0];pagar(-a[1]);da(a[0]);return''}};
  window.PASOS_=p=>PASOS[p.t]?.(p);
  // Señalar en un dibujo: la pista es la frase que se ve
  const senalando=el=>{const nl=el.querySelector('.say .nl').textContent,p=Object.values(PISTAS).flat().find(p=>p.d[0]==nl);
    if(p.u){const m=el.querySelectorAll('[data-u]');(acierta()?[...m].find(b=>b.dataset.u==p.u):azar([...m])).click()}
    (acierta()?el.querySelector(`[data-z="${p.r}"]`):azar([...el.querySelectorAll('[data-z]:not(:disabled)')])).click()};
  const PANELES=[
    ['[data-pn]',el=>{const nl=azar([...el.querySelectorAll('[data-pn]:not(:disabled)')]).dataset.pn,es=[...el.querySelectorAll('[data-pe]:not(:disabled)')];el.querySelector(`[data-pn="${nl}"]`).click();(acierta()?es.find(b=>b.dataset.pe==nl):azar(es)).click()}],
    ['[data-z]',senalando],
    ['[data-b]',el=>{const nl=el.querySelector('.say .nl').textContent,c=clientes().find(c=>c.d[0]==nl);el.querySelectorAll('[data-b]').forEach(b=>{if(c.l.includes(st.sirve.b[b.dataset.b])==acierta())b.click()});($('ok').disabled?$('atras_')||{click:cierra}:$('ok')).click()}],
    ['[data-s]',el=>{const k=el.querySelector('[data-tj][aria-pressed=true]:not(:disabled)')?.dataset.tj;if(!k)return el.querySelector('.go').click();(acierta()?el.querySelector(`[data-s="${k}"]`):azar([...el.querySelectorAll('[data-s]:not(:disabled)')])).click()}],
    ['[data-r]',el=>{const nl=el.querySelector('.say .nl').textContent,c=Object.values(CONTESTA).flat().find(c=>c.d[0]==nl);if(el.querySelector('[data-r].good'))return el.querySelector('.go').click();(acierta()?el.querySelector(`[data-r="${c.r}"]`):azar([...el.querySelectorAll('[data-r]:not(:disabled)')])).click()}],
    ['button[data-v]',el=>{const nl=el.querySelector('.say .nl').textContent,n=Object.values(PAGOS).find(c=>c.d[0]==nl).n,ya=+el.querySelector('.suma').textContent.match(/\d+/)[0];if(ya==n||ya&&!acierta())return $('ok').click();if(ya>n)return $('borra').click();[...el.querySelectorAll('[data-v]:not(:disabled)')].filter(b=>+b.dataset.v<=n-ya).at(-1).click()}],
    ['.papel [data-c]',el=>{const F=Object.values(FORMULARIOS).flatMap(P=>P.hojas).find(f=>f.d.some(d=>d[0]==el.querySelector('.say .nl').textContent)),o=[...el.querySelectorAll('[data-o]')];
      if(!$('ok').disabled&&!el.querySelector('.papel .bad'))return $('ok').click();if(!o.length)return(el.querySelector('.papel .bad')||el.querySelector('.papel [data-c]')).click();
      const bien=F.campos[el.querySelector('.papel [data-c][aria-pressed=true]').dataset.c][1];(acierta()?o.find(b=>b.dataset.o==bien):azar(o)).click()}],
    ['.cancion [data-l]',el=>{const f=[...el.querySelectorAll('.cancion')].map(c=>Object.values(CANCIONES).flatMap(c=>c.versos).find(L=>c.textContent.includes(L[0][1])))[0].flatMap(([nl])=>[...nl.matchAll(/\[(\w+)\]/g)].map(m=>m[1])),v=[...el.querySelectorAll('.caja')].filter(x=>x.textContent.trim()).length;
      if(!$('ok').disabled)return $('ok').click();(acierta()?el.querySelector(`[data-p="${f[v]}"]`):azar([...el.querySelectorAll('[data-p]:not(:disabled)')])).click()}],
    ['[data-q]',el=>{if(!$('ok').disabled&&!el.querySelector('.caras .bad'))return $('ok').click();const g=AYER.gente[el.querySelector('[data-q][aria-pressed=true]').dataset.q];el.querySelector(`[data-k=${acierta()?g.r:azar(AYER.cartas)}]`).click()}],
    ['[data-m]',el=>azar([...el.querySelectorAll('[data-m]')]).click()],
    ['.genero [data-c]',el=>{const E=ENCARGO,buenas=[1,3,4],si=el.querySelector('[data-si]'),mira=+el.querySelector('.mira')?.dataset.c;
      if(si)return(acierta()==buenas.includes(mira)?si:el.querySelector('[data-no]')).click();
      const puestas=[...el.querySelectorAll('[data-c].good')].map(b=>+b.dataset.c),falta=buenas.find(i=>!puestas.includes(i));
      if(falta==null||!el.querySelector('[data-paga]').disabled&&!acierta())return el.querySelector('[data-paga]').click();el.querySelector(`[data-c="${acierta()?falta:azar([0,1,2,3,4,5])}"]`).click()}],
    ['[data-t]',el=>{const r=ESCENARIOS.find(e=>el.querySelector('.say .nl')?.textContent==e.d[0])?.r;if(!r)return;for(const k in r){el.querySelector(`[data-t=${acierta()?r[k]:azar(Object.keys(TINTES))}]`).click();el.querySelector(`[data-p=${k}]`).click()}$('ok').click()}]];
  // Devuelve qué ha hecho, o nada si el panel es de los de siempre
  window.PANELES_=el=>{for(const[q,f]of PANELES){const b=el.querySelector(q+':not(:disabled)');if(b){f(el);return'propio'}}};
};
