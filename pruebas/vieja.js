const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:360,height:560},hasTouch:true,isMobile:true,deviceScaleFactor:2});
await c.addInitScript(()=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('klinkerdam1',JSON.stringify({known:{kat:{s:2,t:1},huis:{s:1,t:1}},step:5,find:0,waf:[1,2],x:240,y:556,mute:false}))}});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.goto(`http://localhost:${process.env.PUERTO||8125}/index.html`);await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/v0.png'});await p.click('#start');await p.waitForTimeout(700);await p.screenshot({path:'/tmp/v1.png'});
console.log(await p.evaluate(()=>JSON.stringify([st.v,st.ch,st.step,st.foco,st.inv,Object.keys(st.known).length,goal()])));
for(const s of['#listo','[data-o=colegas]'])if(await p.$(s)&&await p.isVisible(s)){await p.click(s);await p.waitForTimeout(500)}else console.log('no visible',s);
await p.screenshot({path:'/tmp/v2.png'});console.log(await p.evaluate(()=>JSON.stringify([st.v,st.ch,st.step,st.foco,mk_,st.inv,goal()])));
await p.evaluate(()=>{cierra();noche=0;st.fase=null;st.ch=3;st.mon=30;st.gr={1:1,2:1};for(const i of ids.slice(0,90))st.known[i]={s:2,t:1};carga('klinkerdam',206,492);combate('meeuw',{jefe:1})});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v3.png'});await p.click('#ok');await p.click('#q2');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v4.png'});
await p.evaluate(()=>{duelo=null;$('arena').hidden=true;cierra();dialog('sanne',CH[3].steps[0].d)});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v5.png'});
await p.setViewportSize({width:390,height:780});await p.evaluate(()=>{cierra();combate('dief',{jefe:1})});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v6.png'});
await p.evaluate(()=>{duelo=null;$('arena').hidden=true;cierra();carga('els');combate('stof',{jefe:1})});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/v7.png'});
await b.close()})()
