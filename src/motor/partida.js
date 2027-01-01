// Partida guardada: qué se guarda, cuándo y cómo se convierten las antiguas
const KEY='klinkerdam1',NUEVA=()=>({v:2,plan:PLAN,known:{},ch:1,step:0,find:0,waf:[],mon:0,inv:{wafel:0,koffie:0,paraplu:0,hint:0},ing:{},plat:[],rec:{},est:{},own:[],letras:[],hecho7:{},s7:{},gr:{},rc:{},mk:{},borden:[],foco:'',look:{...YO0},nom:'',fase:'crea',tolk:0,map:'micasa',x:100,y:200,bici:0,op:{voz:1,fx:1,mus:1,zur:0}});
let st=NUEVA();
// Partida guardada a mitad de un capítulo cuyos pasos han cambiado: sigue en el paso que le toca
function muda(o){let{step=0,find=0,ch,plan=1}=o;for(let v=plan+1;v<=PLAN;v++){const L=MUDANZA[v]?.[ch];if(L){step=L[step]??L.at(-1);find=0}}
  // Los capítulos 7 que se dejaron a medias al cambiar de enfoque, y el truco del capítulo 1 para quien ya lo pasó
  const s7={...o.s7},gr={...o.gr};for(let v=plan+1;v<=PLAN;v++){const L=MUDANZA[v]?.[7];if(L)for(const f in s7)s7[f]=L[s7[f]]??L.at(-1)}if(ch>1||step>4)gr[1]=1;
  return{step,find,s7,gr,plan:Math.max(plan,PLAN)}}
function convierte(o){if(!o||typeof o!='object')return NUEVA();if(o.v==2)return{...NUEVA(),...o,...muda(o),inv:{...NUEVA().inv,...o.inv},op:{...NUEVA().op,...o.op}};
  const n=NUEVA();n.known=o.known||{};n.waf=o.waf||[];n.inv.wafel=n.waf.length;n.step=Math.min(o.step>9?11:o.step||0,11);n.find=o.find||0;if(n.step>0){n.tolk=1;n.vieja=1}if(o.mute)n.op={...n.op,voz:0,fx:0,mus:0};return{...n,...muda({...n,plan:1})}}
try{st=convierte(JSON.parse(localStorage.getItem(KEY)))}catch{}
const avance=o=>o.ch*100+o.step;let cloud=null,timer;
function guarda(){if(started){st.x=me.x;st.y=me.y}try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}
  if(cloud){clearTimeout(timer);timer=setTimeout(()=>cloud.set(JSON.parse(JSON.stringify(st))).catch(()=>{}),2500)}}
async function linkCloud(){try{const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!u)return;const d=db.doc('data/users/'+await u.id()+'/klinkerdam'),s=await d.get();if(s.metadata?.fromCache)return;
  if(s.exists){const raw=JSON.parse(JSON.stringify(s.data())),o=convierte(raw),k=st.known;if(!started&&avance(o)+(o.fase?0:1)>avance(st)+(st.fase?0:1))st=o;for(const src of[k,o.known])for(const i in src)if(W[i]&&(!st.known[i]||src[i].s>st.known[i].s))st.known[i]={...src[i]};portada()}
  cloud=d;if(started)guarda()}catch{}}
