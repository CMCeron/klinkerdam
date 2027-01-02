// Portada y arranque. Se carga el último.
function portada(){if(started)return;vestir(st.look);$('start').textContent=st.fase=='crea'&&!st.vieja?TXT.portada.jugar:TXT.portada.continuar;$('nueva').hidden=st.fase=='crea'&&!st.vieja}
function empieza(){$('title').hidden=true;try{audio()}catch{}vestir(st.look);oculto=0;
  if(st.fase=='crea')return crear(()=>{if(st.vieja){delete st.vieja;st.fase=null;$('hud').hidden=false;elegirFoco(()=>{started=true;cierra();carga('klinkerdam');guarda();entrada();toast(TXT.avisos.crecido)});return}st.fase='noche';guarda();llegada()});
  if(st.fase=='noche')return llegada();$('hud').hidden=false;busy=false;const mm=st.map,mx=st.x,my=st.y;started=true;carga(MAPA[mm]?mm:'klinkerdam',mx,my);beep(392,523,659);hud();setTimeout(entrada,300);if(O.some(apagada))setTimeout(()=>toast(TXT.avisos.seApagan),900)}
$('start').onclick=()=>{cargaVoces();empieza()};$('nueva').onclick=()=>{panel(`<p class="nl">${TXT.portada.deCero}</p><p class="es">${TXT.portada.seBorra}</p><div class="row"><button id="ok1">${TXT.portada.borrar}</button><button class="go" id="no">${TXT.portada.conservar}</button></div>`);$('no').onclick=()=>$('talk').hidden=true;$('ok1').onclick=()=>{$('talk').hidden=true;st=NUEVA();try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}if(cloud)cloud.set(JSON.parse(JSON.stringify(st))).catch(()=>{});portada();empieza()}};
ponIdiomas($('idiomas'));pinta($('monIco'),'munt');pinta($('tolkIco'),'tolk');vestir(st.look);carga('klinkerdam',104,250);oculto=1;portada();requestAnimationFrame(frame);
addEventListener('pagehide',guarda);document.addEventListener('visibilitychange',()=>document.hidden&&guarda());
if(window.claude?.use)linkCloud()
