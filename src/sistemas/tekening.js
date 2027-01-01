// Capítulo 1: devolver las palabras al dibujo de la clase. Eliges una tarjeta, la oyes y tocas lo que nombra.
JUEGOS.tekening=fin=>{
  const D=TEKENING,Z=D.zonas(),X=TXT.tekening,orden=shuf(Object.keys(Z)),puestas=[];let carta=orden[0],fallo=0;
  const t=panel(`<div class="escena letreros"><canvas width="${D.w}" height="${D.h}" aria-hidden="true"></canvas>${orden.map((k,i)=>{const[x,y,w,h]=Z[k];return`<button data-s="${k}" aria-label="${TXT.senalar.sitio(i+1)}" style="left:${x/D.w*100}%;top:${y/D.h*100}%;width:${w/D.w*100}%;height:${h/D.h*100}%"></button>`}).join('')}</div><div class="fichas fr">${orden.map(k=>`<button data-tj="${k}" lang="nl">${art(k)}</button>`).join('')}</div><p class="fb es" role="status">${X.ayuda}</p><div class="row"><button id="hear">${TXT.comun.escuchar}</button></div>`,{cls:'juego',cerrar:cierra});
  const fb=t.querySelector('.fb'),sitio=k=>t.querySelector(`[data-s="${k}"]`),tarjeta=k=>t.querySelector(`[data-tj="${k}"]`);
  t.querySelector('canvas').getContext('2d').drawImage(mk(D.w,D.h,o=>D.pinta(o),0),0,0);
  const elige=k=>{carta=k;fallo=0;t.querySelectorAll('[data-tj]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tj==k));say(full(k))};
  const pon=k=>{
    if(k!=carta){bad();fallo++;fb.innerHTML=X.no+(fallo>1?' '+TXT.senalar.pista(full(carta),W[carta][2]):'');return}
    good();crece(k,!fallo);guarda();puestas.push(k);const s=sitio(k);s.innerHTML=`<span lang="nl">${art(k)}</span>`;s.setAttribute('aria-label',full(k));s.disabled=true;tarjeta(k).disabled=true;
    const queda=orden.filter(x=>!puestas.includes(x));if(queda.length){fb.textContent=TXT.comun.bien;return elige(queda[0])}
    carta=null;fb.textContent=X.lista;$('hear').disabled=true;seguir(t,fin)};
  t.querySelectorAll('[data-tj]').forEach(b=>b.onclick=()=>elige(b.dataset.tj));t.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>pon(b.dataset.s));
  $('hear').onclick=()=>say(full(carta),1);elige(carta);
};
