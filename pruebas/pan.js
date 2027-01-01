const s=require('./base.js');(async()=>{const{b,p}=await s();let n=0;const sh=async k=>{await p.waitForTimeout(350);await p.screenshot({path:`/tmp/pa_${String(n++).padStart(2,'0')}.png`})};const ev=(f,a)=>p.evaluate(f,a);
await p.click('#start');await p.click('#listo');await p.click('#salta');await ev(()=>{escena=null;noche=0;st.fase=null;st.foco='vivir';st.tolk=1;st.ch=1;st.step=1;st.nom='Ana';st.mon=30;cierra();carga('klinkerdam',206,492)});await sh();
await p.click('#tolkBtn');await p.waitForTimeout(600);await sh();await p.click('#ok');
await ev(()=>{for(const i of ids.slice(0,60))st.known[i]={s:Math.random()*5|0,t:Date.now()-3e8};st.ch=3;st.step=0;st.letras=[1,1];st.gr={2:1};st.inv={wafel:3,koffie:1,paraplu:1,hint:1};st.rec={tosti:2,pannenkoek:1};st.ing={brood:1,kaas:1,boter:1,melk:2};st.plat=[['tosti',2]];st.waf=[0,1,2];menu()});await sh();
await ev(()=>registro());await sh();await ev(()=>mochila(menu));await sh();await ev(()=>recetario());await sh();await ev(()=>{$('sheet').hidden=true;atiende('noor')});await sh();
await ev(()=>pideArticulo(venta.genero[1]));await sh();await ev(()=>{cierraTienda();retos()});await sh();await ev(()=>{$('sheet').hidden=true;memoria()});await sh();
await ev(()=>{cierra();guisa('tosti')});await sh();await ev(()=>{dejaGuiso();mercado()});await sh();await ev(()=>{cierra();puesto()});await sh();
await ev(()=>{cierra();combate('meeuw',{jefe:1})});await sh();await p.click('#ok');await sh();await p.click('#q1');await sh();await ev(()=>{const x=document.querySelector('#duel [data-k]:not(:disabled)');x.click()});await sh();
await ev(()=>{duelo=null;combate('dief',{jefe:1})});await p.click('#ok');await p.click('#q2');await sh();
await ev(()=>{duelo=null;$('arena').hidden=true;cierra();carga('els');combate('stof',{jefe:1})});await sh();await ev(()=>{duelo=null;$('arena').hidden=true;cierra();dialog('sanne',CH[3].steps[0].d)});await sh();
await ev(()=>{cierra();st.ch=4;carga('duinzand');combate('krab',{})});await sh();await ev(()=>{duelo=null;$('arena').hidden=true;cierra();carga('spoordrecht',300,230);combate('duif',{})});await sh();
await ev(()=>{duelo=null;$('arena').hidden=true;cierra();carga('cafe')});await sh();await ev(()=>{carga('spoordrecht',300,230);st.own=['bici'];st.bici='#2f74d0';me.dir=2;st.step=3;busy=false;hud()});await sh();
await ev(()=>{st.ch=1;st.step=13;finCapitulo()});await sh();
await b.close()})()
