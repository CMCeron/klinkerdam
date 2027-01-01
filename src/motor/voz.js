// Voz neerlandesa grabada
// Voz: grabaciones propias en voz/*.json ({frase: mp3 en base64}). Se cargan por capítulos. Si falta una frase, voz neerlandesa del sistema.
const syn=window.speechSynthesis;let nlv=null;
const voices=()=>{try{nlv=syn?.getVoices().filter(v=>/^nl/i.test(v.lang)).sort((a,b)=>/NL$/i.test(b.lang)-/NL$/i.test(a.lang))[0]||null}catch{}};voices();try{syn?.addEventListener('voiceschanged',voices)}catch{}
const CLIP={},PAQ={},cargaVoz=n=>PAQ[n]||(PAQ[n]=fetch(`recursos/voz/${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{Object.assign(CLIP,d)}).catch(()=>{delete PAQ[n]}));
const cargaVoces=async()=>{if(!st.op.voz)return;await cargaVoz('comun');for(const c of[st.ch,st.ch+1,...Array.from({length:7},(_,i)=>st.ch-1-i)])if(c>0&&c<8)await cargaVoz('c'+c)};
const hayVoz=()=>!!st.op.voz&&(!!CLIP.hallo||!!nlv);let warned=0,turnoV=0,suena=null;
// Las claves no llevan mayúsculas ni signos. f| y m|: lo que dice el protagonista
const nk=t=>t.toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g,'').replace(/ +/g,' ').trim();
// quien: clave del vecino que habla, si tiene grabada esa frase con su voz (las tiendas)
const clip=(t,quien)=>CLIP[quien+'|'+nk(t)]||CLIP[(st.look.g=='chica'?'f|':'m|')+nk(t)]||CLIP[nk(t)];
// El nombre de quien juega no está grabado: si la frase acaba con él, se dice lo de antes
const sinNombre=t=>{const f=t.replace(/[.!?]$/,''),n=' '+genNl('{n}');return f.endsWith(n)?f.slice(0,-n.length):t};
// Una frase que no está grabada entera se dice por partes
const partes=t=>{if(clip(t))return[t];const corta=sinNombre(t);if(corta!=t&&clip(corta))return[corta];const L=t.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)?.map(x=>x.trim()).filter(Boolean)||[];if(L.length>1)return L.flatMap(partes);const m=t.match(/^(Dat is|Ik ben) (.+)$/);return m&&clip(m[1])&&(clip(m[2])||m[1]=='Ik ben')?[m[1],...(clip(m[2])?[m[2]]:[])]:[t]};
const calla=()=>{turnoV++;try{suena?.stop()}catch{}suena=null;try{syn?.cancel()}catch{}};
async function say(t,force,quien){if(!st.op.voz&&!force)return;calla();const yo_=turnoV;try{audio()}catch{}
  if(!clip(t)&&(force||!CLIP.hallo)){const c=cargaVoz('comun');await c;if(!clip(t))await Promise.all([1,2,3,4,5,6,7].filter(n=>n<=st.ch).map(n=>cargaVoz('c'+n)))}
  let falta=0;for(const x of clip(t,quien)?[t]:partes(t)){if(yo_!=turnoV)return;const b=clip(x,quien);if(b)await toca(b,yo_);else{voices();if(nlv)try{const u=new SpeechSynthesisUtterance(x);u.voice=nlv;u.lang=nlv.lang;u.rate=.85;syn.speak(u);continue}catch{}falta=1}}
  if(falta&&force&&!warned++)toast(TXT.avisos.sinVoz)}
async function toca(b,yo_){try{if(ac.state!='running')await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,250))]);if(ac.state!='running')throw 0;const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);const buf=await ac.decodeAudioData(u.buffer);if(yo_!=turnoV)return;await new Promise(fin=>{const n=ac.createBufferSource(),v=ac.createGain();v.gain.value=1.6;n.buffer=buf;n.connect(v).connect(ac.destination);n.onended=fin;suena=n;n.start();hablando=performance.now()+buf.duration*1000;setTimeout(fin,buf.duration*1000+400)})}
  catch{await new Promise(fin=>{const a=new Audio('data:audio/mpeg;base64,'+b);suena={stop:()=>{a.pause();fin()}};a.onended=a.onerror=fin;a.play().catch(fin)})}}
let hablando=0;
