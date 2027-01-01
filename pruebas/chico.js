const s=require('./base.js');(async()=>{let n=0;for(const[w,h]of[[360,560],[360,740],[844,390]]){const{b,p}=await s(w,h);const sh=async()=>{await p.waitForTimeout(500);await p.screenshot({path:`/tmp/i2_${String(n++).padStart(2,'0')}.png`})};
await p.evaluate(()=>{for(const i of ids.slice(0,90))st.known[i]={s:2,t:1};st.fase=null;st.tolk=1;st.foco='vivir';st.ch=3;st.step=0;st.mon=20;st.nom='Robin'});await p.click('#start');await p.waitForTimeout(900);
await p.evaluate(()=>{carga('winkelbeek');dialog('sanne',CH[3].steps[0].d)});await sh();await p.click('#ok');await sh();
await p.evaluate(()=>{cierra();const o=MAPA.klinkerdam;st.ch=7;st.foco='vivir';dialog('willem',FINAL,null,2)});await sh();
await p.evaluate(()=>{cierra();st.ch=3;carga('momo');compra('mo',TIENDA.mo.l[0])});await sh();
await p.evaluate(()=>{cierra();carga('klinkerdam',300,250);elegirFoco(cierra,1)});await sh();console.log(w,h,p.errs);await b.close()}})()
