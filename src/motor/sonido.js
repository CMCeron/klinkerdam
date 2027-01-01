// Efectos y música, generados por código
let ac;const audio=()=>{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state=='suspended')ac.resume();return ac};
const nota=(f,t,d,v,ty)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)};
const beep=(...n)=>{if(!st.op.fx)return;try{audio();n.forEach((f,i)=>nota(f,ac.currentTime+i*.08,.16,.08,'triangle'))}catch{}};
const good=()=>beep(523,659,784),bad=()=>beep(220,175);
// Melodías cortas y suaves, una por ambiente. Números: grados de la escala; - es silencio.
const MUS=[['C',108,'0 - 2 4 5 - 4 2 1 - 2 1 0 - - - 0 - 2 4 7 - 5 4 2 - 1 2 0 - - -'],['F',116,'0 2 4 - 2 4 5 - 4 2 0 - 1 2 1 - 0 2 4 - 5 7 5 - 4 2 1 - 0 - - -'],['D',122,'0 0 4 - 5 4 2 - 0 0 4 - 2 1 0 - 5 5 7 - 5 4 2 - 4 2 1 1 0 - - -'],['G',100,'4 - 5 7 5 - 4 - 2 - 4 5 4 - - - 1 - 2 4 2 - 1 - 0 - 2 1 0 - - -'],['C',84,'4 - - 2 - - 0 - 1 - - 2 - - - - 4 - - 5 - - 4 - 2 - - 0 - - - -'],['F',96,'0 - 4 - 2 - 4 - 1 - 5 - 4 - - - 0 - 4 - 5 - 7 - 4 - 1 - 0 - - -'],['A',128,'0 - 0 4 - 4 5 - 4 - 2 0 - 2 1 - 0 - 0 4 - 4 7 - 5 - 4 2 - 1 0 -'],['A',138,'0 0 - 0 3 - 0 - 5 4 3 - 1 - - - 0 0 - 0 3 - 5 - 7 5 4 3 1 - 0 -']];
const TON={C:261.6,D:293.7,F:174.6*2,G:196*2,A:220},ESC=[0,2,4,5,7,9,11,12],MEN=[0,2,3,5,7,8,10,12];let mus=-1,mp=0,mt=0;
setInterval(()=>{if(mus<0||!st.op.mus||!ac||ac.state!='running'||document.hidden)return;const[k,bpm,tx]=MUS[mus],n=tx.split(' '),d=30/bpm,E=mus==7?MEN:ESC;if(mt<ac.currentTime)mt=ac.currentTime+.05;while(mt<ac.currentTime+.35){const x=n[mp%n.length],b=TON[k]/2;if(x!='-')nota(TON[k]*2**(E[+x]/12),mt,d*1.7,.022,'triangle');if(mp%8==0)nota(b,mt,d*5,.03,'sine');if(mp%8==4)nota(b*1.5,mt,d*4,.022,'sine');mp++;mt+=d}},120);
const musica=n=>{if(mus!=n){mus=n;mp=0}};
