// Hace una copia del juego para probar capítulos sueltos: node pruebas/copia.js carpeta 2 3 4. El 7 da a elegir entre los tres enfoques, y el 1 empieza con Kees
// La portada deja elegir capítulo y su partida se guarda aparte, así que no toca la del juego.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),[,,D,...CAPS]=process.argv;
if(!D||!CAPS.length||fs.existsSync(D)&&fs.readdirSync(D).length){console.error('Uso: node pruebas/copia.js carpeta-nueva 2 3 4');process.exit(1)}
fs.mkdirSync(D,{recursive:true});for(const f of['index.html','recursos'])fs.cpSync(path.join(R,f),path.join(D,f),{recursive:true});
const cambia=(f,a,b)=>{const p=path.join(D,f),s=fs.readFileSync(p,'utf8');if(!s.includes(a))throw Error(`No encuentro «${a}» en ${f}`);fs.writeFileSync(p,s.replace(a,b))};
cambia('index.html','<title>Klinkerdam</title>','<title>Klinkerdam: prueba de capítulos</title>');
cambia('index.html','</body>',`<script>
// Solo en la copia de prueba: elegir capítulo
linkCloud=async()=>{};
const deCapitulo=(c,foco)=>{st=NUEVA();Object.assign(st,{fase:null,tolk:1,foco:foco||'vivir',ch:c,step:c==1?4:0,mon:c==7?80:20,rec:{tosti:2},inv:{wafel:2,koffie:0,paraplu:0,hint:0},guiado:1,letras:Array.from({length:c-1},()=>1),map:{3:'winkelbeek',4:'klinkerdam',5:'spoordrecht',6:'spoordrecht',7:{vivir:'klinkerdam',trabajar:'spoordrecht',colegas:'duinzand'}[foco]}[c]||'klinkerdam',x:null,y:null,gr:Object.fromEntries([1,2,3,4,5,6].filter(n=>n<c).map(n=>[n,1]))});
  if(c==1)zone(0).slice(0,8).forEach(i=>st.known[i]={s:1,t:Date.now()});
  // Una de cada cuatro, vista hace días: así se ven los globos de las palabras que se olvidan
  ids.forEach((i,n)=>{if(capDe(i)<c&&!/vivir|trabajar|colegas/.test(W[i][6]))st.known[i]={s:2,t:Date.now()-(n%4?36e5:6*864e5)}});cargaVoces();empieza()};
{const c=document.createElement('div');c.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center';c.innerHTML=${JSON.stringify(CAPS)}.flatMap(n=>n==7?Object.keys(CH7).map(f=>[7,f]):[[n,'']]).map(([n,f])=>'<button data-cap="'+n+'" data-foco="'+f+'" style="margin:0;color:var(--ink);font-weight:800">'+TXT.menu.capitulo(n,(f?CH7[f]:CH[n]).name)+'</button>').join('');$('nueva').after(c);c.querySelectorAll('button').forEach(b=>b.onclick=()=>deCapitulo(+b.dataset.cap,b.dataset.foco));
 const o=portada;portada=()=>{o();$('nueva').hidden=true;$('start').hidden=st.fase=='crea'};portada();document.querySelector('#title p').textContent='Copia de prueba. Elige un capítulo: no toca tu partida.'}
</script></body>`);
// Todos los idiomas dentro de la página, en lugar de pedirlos al elegir uno
{const tx=path.join(R,'src/textos');cambia('index.html','<script src="src/textos/carga.js"></script>',"<script>const IDIOMA_GUARDADO='klinkerdam-idioma'</script>\n"+fs.readdirSync(tx).filter(k=>k!='es'&&fs.statSync(path.join(tx,k)).isDirectory()).flatMap(k=>fs.readdirSync(path.join(tx,k)).map(f=>`<script src="src/textos/${k}/${f}"></script>`)).join('\n'))}
// Cada copia guarda su partida según el nombre de la carpeta. Todo el código en index.html, para publicar solo la página y las voces
const pag=path.join(D,'index.html'),lee=f=>fs.readFileSync(path.join(R,f),'utf8'),KEY_=`'klinkerdam-prueba-${path.basename(D)}'`;fs.writeFileSync(pag,fs.readFileSync(pag,'utf8').replace(/<script src="(src\/[^"]+)"><\/script>/g,(_,f)=>'<script>'+lee(f).replace("'klinkerdam1'",KEY_)+'</script>').replace(/<link rel="stylesheet" href="(src\/[^"]+)">/,(_,f)=>'<style>'+lee(f)+'</style>'));
console.log('Copia en',D);
