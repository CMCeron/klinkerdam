const s=require('./base.js');(async()=>{const{b,p}=await s(360,740);let n=0;const sh=async()=>{await p.waitForTimeout(300);await p.screenshot({path:`/tmp/di_${String(n++).padStart(2,'0')}.png`})};
await p.click('#start');await p.fill('#nom','Robin');await p.click('#listo');await p.click('#salta');await sh();await p.click('#ok');await p.click('#ok');await sh();await p.click('#ok');await sh();
await p.evaluate(()=>{escena=null;noche=0;st.fase=null;st.foco='vivir';cierra();carga('klinkerdam',300,512);habla('truus')});await sh();await p.click('#ok');await sh();await p.click('#ok');await sh();await p.click('#ok');await sh();await p.click('#ok');
await p.click('[data-i="1"]');await sh();await p.click('[data-i="0"]');await sh();await p.evaluate(()=>{cierra();dialog('truus',D.hola.slice(6))});await sh();
await p.evaluate(()=>{for(const i of ids.slice(0,150))st.known[i]={s:2,t:1};st.ch=6;st.step=4;st.mon=30;cierra();menuVecino('sem')});await sh();
await p.evaluate(()=>{cierra();dialog('wit',CH[5].steps[0].d)});await sh();
await p.evaluate(()=>{cierra();tienda_('noor')});await sh();await p.click('[data-i="1"]');await sh();await p.evaluate(()=>{st.mon=1;cierra();compra('noor',TIENDA.noor.l[0])});await sh();
await p.evaluate(()=>{cierra();mercado()});await sh();await p.evaluate(()=>{cierra();puesto()});await sh();
await p.evaluate(()=>{cierra();encargo('pannenkoek')});for(let i=0;i<2;i++)await p.click('#ok');await sh();
await p.evaluate(()=>{cierra();st.ch=6;st.step=3;st.find=2;carga('duinzand');hud()});await sh();await p.evaluate(()=>combate('krab',{jefe:1}));await sh();
console.log(p.errs.length);await b.close()})()
