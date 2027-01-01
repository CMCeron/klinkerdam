// Misiones: paso actual, objetivo, flecha y hablar con un vecino
// Juegos de un paso que se abren en un panel: tipo de paso → función que avisa al terminar. Cada sistema añade los suyos.
const JUEGOS={};
const paso=()=>pasos()[st.step],pasos=()=>st.ch<7?CH[st.ch].steps:st.ch==7?CH7[st.foco||'vivir'].steps:[];
const buscando=()=>{const p=paso();return p?.t=='find'&&!st.fase?p.l[st.find]:st.ganso?null:null};
function meta(){const p=paso();if(st.fase=='casa')return['klinkerdam',null];if(st.fase)return null;if(st.ganso)return['klinkerdam',RV.find(r=>r.riv=='gans')];
  if(!p){return null}
  if(p.t=='words'){if(st.ch==1&&!kn(0))return['klinkerdam',{w:'fiets'}];const f=delPaso(p).filter(i=>!st.known[i]);const aqui=f.some(i=>MAPA[mk_].objs.some(o=>o.w==i));return aqui||!f.length?null:[dondeW(f[0]),null]}
  if(p.t=='find'){const w=p.l[st.find][0],k=dondeW(w);return fallos>1?[k,{w}]:k!=mk_&&!MAPA[mk_].in==!MAPA[k].in&&PUEBLOS.includes(k)?[k,null]:null}
  if(p.t=='quiz'&&faltan(p).length){const f=faltan(p);return fallos>=0&&f.length<=3?[dondeW(f[0]),{w:f[0]}]:null}
  if(p.t=='sirve')return metaCafe();
  if(p.t=='lleva')return metaEncargo(p);
  if(p.t=='dish'){if(pedido(p)&&!st.plat.some(a=>a[0]==p.r))return p.r!='tosti'&&leFalta(p.r).length?['klinkerdam',{npc:'noor'}]:['micasa',{uso:'cocina'}];return[donde(p.n),{npc:p.n}]}
  return p.n?[donde(p.n),{npc:p.n}]:null}
function flecha(){const m=meta();if(!m)return null;const[k,q]=m;if(k&&k!=mk_)return salidaHacia(k);if(!q)return null;if(q.npc)return NP.find(n=>n.npc==q.npc);if(q.riv)return q;return O.filter(o=>q.w?o.w==q.w&&(!q.ax||Math.abs(o.x-q.ax)<20):o.uso==q.uso).sort((a,b)=>dist(a,me.x,me.y)-dist(b,me.x,me.y))[0]}
// Palabras de un paso de traducir: una lista concreta o toda la zona
const delPaso=p=>p.w||zone(p.z),yaSabe=p=>delPaso(p).filter(i=>st.known[i]).length;
// ¿Te han pedido ya el plato? Con d te dan la receta; sin d, hay que adivinarlo
const pedido=p=>p.d?st.find:st.rec[p.r]==1,leFalta=r=>REC[r].ing.filter(i=>!st.ing[i]);
const kn=z=>zone(z).filter(i=>st.known[i]).length,faltan=p=>p.z.flatMap(z=>zone(z)).filter(i=>!st.known[i]);
const lugar=n=>{const k=donde(n);return k&&k!=mk_?` (${MAPA[k].n})`:''};
function goal(){if(st.fase=='casa')return['Ga naar buiten',TXT.objetivo.salir];if(st.ganso)return['Waar is de gans?',TXT.objetivo.ganso];
  const p=paso();if(!p||p.t=='end')return['Goed gedaan!',st.hecho7[st.foco]?TXT.objetivo.terminada:TXT.objetivo.bien];const nn=p.n&&N[p.n].n,hab_=[`Praat met ${nn}`,TXT.objetivo.habla(nn)+(p.n?lugar(p.n):'')];
  if(p.t=='words')return st.ch==1&&!kn(0)&&p.z==0?['Vertaal de fiets',TXT.objetivo.bici]:[`${Math.min(yaSabe(p),p.k)} / ${p.k} woorden`,st.ch==1?p.z==0?TXT.objetivo.pueblo:TXT.objetivo.canal:TXT.objetivo.nuevas(TXT.pistas[p.en||p.z])];
  if(p.t=='find'){const f=p.l[st.find];return[f[1],(fallos>1?TXT.objetivo.busca(W[f[0]][2]):f[2].replace('___','…'))+(p.reloj?' '+TXT.objetivo.quedan(quedan):'')]}
  if(p.t=='quiz'&&faltan(p).length){const n=p.z.flatMap(z=>zone(z)).length;return[`${n-faltan(p).length} / ${n} woorden`,TXT.objetivo.faltan(nn)]}
  if(p.t=='dish'){const r=REC[p.r];if(p.d?!st.find:!st.rec[p.r])return hab_;if(st.plat.some(a=>a[0]==p.r))return[`Breng de ${r.n} naar ${nn}`,TXT.objetivo.lleva(nn)+lugar(p.n)];return[`Maak de ${r.n}`,TXT.objetivo.cocina(leFalta(p.r).map(i=>ING[i][2]))]}
  if(p.t=='sirve'&&st.sirve)return objetivoCafe();
  if(p.t=='lleva'&&st.lleva)return objetivoEncargo(p);
  return hab_}
// Búsqueda contra el reloj: los segundos solo corren mientras puedes moverte
let quedan=0;setInterval(()=>{if(started&&!busy&&quedan>0&&paso()?.reloj){quedan--;hud()}},1000);
// Monedas por cada paso de la historia que se completa
const PAGA=2;
const pagar=n=>{st.mon=Math.max(0,st.mon+n);hud()};
function sig(){st.step++;st.find=0;fallos=0;guarda();hud();setTimeout(entrada,60)}
function entrada(){const p=paso();if(!p||busy&&p.t!='end')return;if(p.t=='words'&&yaSabe(p)>=p.k||p.solo&&zone(p.z).every(i=>st.known[i])||p.t=='dish'&&!p.d&&st.rec[p.r]==2||p.t=='compra'&&!st.find&&!puedeComprar(p).length)return sig();if(p.reloj&&!st.find)quedan=p.reloj;if(p.t=='find')say(p.l[st.find][1]);if(p.t=='end')finCapitulo()}
function trasPalabra(){const p=paso();if(p?.t=='words'&&yaSabe(p)>=p.k){toast(TXT.avisos.palabras(p.k,N[p.n].n));sig()}else if(p?.t=='quiz'&&!faltan(p).length)toast(TXT.avisos.todas(N[p.n].n));hud();guarda()}
function habla(k){if(NP.some(n=>n.npc==k&&n.cliente))return atiendeMesa(k);const n=NP.find(a=>a.npc==k);if(n&&!n.fijo){encara(n,me);n.esp=6}if(n)encara(me,n);
  const p=paso();if(!st.tolk&&k!='truus')return dialog(k,[T('Eh… eh…')]);
  if(p&&p.n==k&&p.t!='words'&&p.t!='find'&&!st.ganso)return mision(p,k);
  if(buscando())return dialog(k,[T('Heb je het al gevonden?')],()=>{hud();toast(TXT.avisos.buscaLoPedido)});
  const r=Object.keys(REC).find(r=>REC[r].q==k&&st.rec[r]!=2&&recetaLista(r));if(r&&!pasos().some(x=>x.r==r))return encargo(r,()=>hud());
  menuVecino(k)}
const recetaLista=r=>REC[r].cap==8?!!Object.keys(st.hecho7).length:st.ch>REC[r].cap||st.ch==REC[r].cap&&(r!='tosti'?st.step>=2:paso()?.t=='dish'||st.step>10);
function mision(p,k){
  if(p.t=='talk')return dialog(k,p.d,()=>sig());
  if(p.t=='quiz'){if(faltan(p).length)return dialog(k,p.early);const L=p.z.length>1?[...shuf(zone(0)).slice(0,p.k-7),...shuf(zone(1)).slice(0,7)]:shuf(zone(p.z[0])).slice(0,p.k);return dialog(k,p.d,()=>prueba(mezcla(shuf(L)),()=>{pagar(5);beep(196,262,330,392,523);dialog(k,p.after,()=>sig())}))}
  if(p.t=='lesson')return dialog(k,p.d,()=>leccion(zone(p.z),()=>{pagar(PAGA);sig()},N[k].n,p.solo));
  if(p.t=='sirve')return hablaSanne(p);
  if(p.t=='recado')return dialog(k,p.d,()=>comprasSanne(()=>{pagar(PAGA);sig()}));
  if(p.t=='compra')return!st.find&&puedeComprar(p).length?dialog(k,p.d,()=>atiende(k)):dialog(k,st.find?p.after:p.luego,()=>sig());
  if(p.t=='paga')return st.mon<PAGOS[p.k].n?dialog(k,[...p.d,...p.luego],()=>sig()):dialog(k,p.d,()=>paga(p.k,()=>dialog(k,p.after,()=>sig())));
  if(p.t=='lleva')return hablaEncargo(p);
  if(p.t=='guisa')return dialog(k,p.d,()=>{guisa(p.r,()=>{st.rec[p.r]=2;dialog(k,p.after,()=>{pagar(PAGA);sig()})})});
  if(JUEGOS[p.t])return dialog(k,p.d,()=>JUEGOS[p.t](()=>dialog(k,p.after,()=>{pagar(PAGA);sig()})));
  if(p.t=='gram')return dialog(k,p.d,()=>gramatica(p.k,()=>{pagar(PAGA);sig()}));
  if(p.t=='focus')return dialog(k,SEM[st.foco||'vivir'][st.ch],()=>leccion(zone(st.ch+(st.foco||'vivir')),()=>{pagar(PAGA);sig()},FOC[st.foco||'vivir'][0]));
  if(p.t=='dish'&&p.d)return encargoConReceta(p);
  if(p.t=='dish')return encargo(p.r,()=>{if(p.end)dialog('kees',[p.end],()=>sig());else sig()});
  if(p.t=='boss')return dialog(k,p.d,()=>combate(p.e,{jefe:1,z:p.z,gana:()=>{st.letras[st.ch-1]=1;if(p.e=='dief'){const[x,y]=junto(24),w={npc:'willem',x,y,hx:x,hy:y,dir:0,t:0,esp:99,fw:10,fh:5};NP=NP.filter(n=>n.npc!='willem').concat(w);encara(w,me);encara(me,w);return dialog('willem',FINAL,()=>sig())}sig()}}))}
