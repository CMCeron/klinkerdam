// Paneles, hojas y avisos
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3400)}
let atras=null;
function panel(h,{cls='',cerrar,bus,ex}={}){conv=!!bus;busy=true;path=null;stop();const t=$('talk');$('act').hidden=$('tolkBtn').hidden=true;t.className='panel '+cls;t.hidden=false;t.innerHTML=h;t.scrollTop=0;iconos(t);atras=cerrar||null;if(cerrar)marcaAtras();t.querySelector('.go')?.focus({preventScroll:true});hud();hablando=0;retrato(bus,ex);return t}
let vuelta=0;
function cierra(){vuelta++;conv=0;bk=null;$('busto').hidden=true;$('talk').hidden=true;$('sheet').hidden=true;busy=false;atras=null;hud();$('hud').hidden=noche>0}
let marca=0;const marcaAtras=()=>{if(marca)return;try{history.pushState({k:1},'');marca=1}catch{}};addEventListener('popstate',()=>{marca=0;const f=atras;if(f){atras=null;f()}});
const cabeza=k=>{const z=k=='yo'?S.p_yo[0][0]:S['p_'+k]?.[0]?.[0];const c=document.createElement('canvas');c.width=18;c.height=19;if(z)c.getContext('2d').drawImage(z,1,1);return c};
const cara=k=>`<canvas class="pic" data-cara="${k}"></canvas>`,caras=r=>r.querySelectorAll('[data-cara]').forEach(c=>{const s=c.dataset.cara=='tolk'?I.tolk:c.dataset.cara=='mis'?S.dief[0]:cabeza(c.dataset.cara);c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0)});
const hoja=(h,cerrar=cierra)=>{bk=null;$('busto').hidden=true;busy=true;path=null;stop();$('talk').hidden=true;const s=$('sheet');s.hidden=false;$('act').hidden=$('tolkBtn').hidden=true;$('sheetIn').innerHTML=h;s.scrollTop=0;iconos(s);caras(s);atras=()=>{s.hidden=true;cerrar()};marcaAtras();const f=atras;s.querySelector('#shut')?.addEventListener('click',()=>{atras=null;f()});return s};
const cab=(t,b=TXT.comun.volver)=>`<div class="head"><h2>${t}</h2><button id="shut">${b}</button></div>`;
