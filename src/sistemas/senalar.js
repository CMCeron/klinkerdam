// Entender una frase y señalar en un dibujo a qué se refiere. Las frases están en datos/escuchar.js y los dibujos en arte/escenas-cerca.js.
// manos: lo que hay que coger antes de señalar. gasta: lo ya señalado no se puede volver a usar.
const ESCENAS={raadsel:{dibujo:TEKENING},foto:{dibujo:FOTO},mesa:{dibujo:MESA_CENA,gasta:1},trenes:{dibujo:TRENES},cura:{dibujo:CUERPO,manos:['pleister','pil','thermometer']},agenda:{dibujo:AGENDA,gasta:1}};
function senala(k,fin,n=0){
  const E=ESCENAS[k],L=PISTAS[k],D=E.dibujo;if(n>=L.length)return fin();
  const p=L[n],hechas=L.slice(0,n),Z=D.zonas(p),X=TXT.senalar;let mano=null,fallo=0;
  const t=panel(`<div class="bar"><i style="width:${n/L.length*100}%"></i></div><div id="dicho"></div><div class="escena ${E.manos?'baja':''}"><canvas width="${D.w}" height="${D.h}" aria-hidden="true"></canvas>${Object.entries(Z).map(([z,[x,y,w,h]],i)=>`<button data-z="${z}" aria-label="${X.sitio(i+1)}" ${E.gasta&&hechas.some(d=>d.r==z)?'disabled':''} style="left:${x/D.w*100}%;top:${y/D.h*100}%;width:${w/D.w*100}%;height:${h/D.h*100}%"></button>`).join('')}</div>${E.manos?`<div class="manos">${E.manos.map(m=>`<button data-u="${m}" aria-pressed="false" aria-label="${W[m][2]}">${ic(m)}</button>`).join('')}</div>`:''}<p class="fb es" role="status">${X.ayuda[k]}</p><div class="row"><button id="hear">${TXT.comun.escuchar}</button></div>`,{cls:'juego',cerrar:cierra});
  const fb=t.querySelector('.fb'),pinta_=h=>{const c=mk(D.w,D.h,o=>D.pinta(o,p,h),0);t.querySelector('.escena canvas').getContext('2d').drawImage(c,0,0)};
  const dice=tr=>{const c=$('dicho');c.innerHTML=habla_(p.q,p.d[0],tr);caras(c);iconos(c);if(tr.includes('___'))tapaPistas(c,tr);glosa(c)};
  const falla=(m)=>{bad();fallo++;fb.innerHTML=m+(fallo>1?' '+X.pista(full(p.v[0]),W[p.v[0]][2]):'')};
  t.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{mano=b.dataset.u;beep(520);t.querySelectorAll('[data-u]').forEach(x=>x.setAttribute('aria-pressed',x==b));fb.textContent=X.ayudaMano});
  t.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{
    if(p.u&&!mano)return fb.textContent=X.antesMano;
    // Con dos brazos y dos manos vale cualquiera
    if(b.dataset.z.replace(/([a-z])2$/,'$1')!=p.r)return falla(X.no[k]);
    if(p.u&&mano!=p.u)return falla(X.noMano);
    good();p.v.forEach((w,i)=>crece(w,!fallo&&i<2));guarda();b.classList.add('bien');pinta_([...hechas,p]);dice(p.d[1]);fb.textContent=TXT.comun.bien;
    t.querySelectorAll('.escena button,.manos button').forEach(x=>x.disabled=true);$('hear').onclick=()=>say(p.d[0],1);seguir(t,()=>senala(k,fin,n+1))});
  dice(conHuecos(p.d));pinta_(hechas);$('hear').onclick=()=>say(p.d[0],1);say(p.d[0]);
}
for(const k in ESCENAS)JUEGOS[k]=fin=>senala(k,fin);
