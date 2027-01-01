// Objetivo, monedas y botones de arriba
function hud(){if(!started)return;const[a,b]=goal();$('goalNl').textContent=a;$('goalEs').textContent=b;$('mon').textContent=st.mon;$('hud').hidden=noche>0||busy&&!$('talk').hidden&&innerHeight<620;$('tolkBtn').hidden=!st.tolk||busy;$('menuBtn').classList.toggle('aviso',st.ch>=3&&porOlvidar().length>7);document.body.classList.toggle('zurdo',!!st.op.zur)}
