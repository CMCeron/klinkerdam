const {chromium}=require('playwright');
// PANTALLA=1919x870 delante de la orden pasa la prueba en un ordenador
// IDIOMA=pl la pasa en otro idioma
const[W,H]=(process.env.PANTALLA||'390x780').split('x').map(Number);
module.exports=async(w=W,h=H)=>{const movil=!process.env.PANTALLA;const b=await chromium.launch();const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:movil?2:1,hasTouch:movil,isMobile:movil});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>{p.errs.push(e.message);console.log('ERR',e.message,(e.stack||'').split('\n')[1])});p.on('console',m=>m.type()=='error'&&!/ERR_|Failed to load/.test(m.text())&&console.log('C',m.text().slice(0,200)));if(process.env.IDIOMA)await p.addInitScript(k=>localStorage.setItem('klinkerdam-idioma',k),process.env.IDIOMA);await p.goto(`http://localhost:${process.env.PUERTO||8125}/index.html`);await p.waitForTimeout(1500);return{b,c,p}};
