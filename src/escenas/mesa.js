// Lo que comparten las escenas vistas de cerca (cocinar y comprar): escala del lienzo, dedo y chispas.
// G es la escena: guarda el lienzo (c), la escala (z), las chispas y el fondo ya dibujado.
// Píxeles enteros de pantalla por píxel de dibujo, con ancho × alto siempre a la vista
function encajaLienzo(G,ancho,alto){const b=G.c.parentElement.getBoundingClientRect(),d=Math.min(3,window.devicePixelRatio||1);
  const z=Math.max(1,Math.floor(Math.min(b.width*d/ancho,b.height*d/alto)*100)/100),e=z>=2?Math.floor(z):z;
  G.z=e/d;G.c.width=Math.ceil(b.width/G.z);G.c.height=Math.ceil(b.height/G.z);G.c.style.width=G.c.width*G.z+'px';G.c.style.height=G.c.height*G.z+'px';
  G.ox=Math.round((b.width/G.z-ancho)/2);G.oy=Math.round((b.height/G.z-alto)/2);G.fondo=null}
const enLienzo=(G,e)=>{const b=G.c.getBoundingClientRect();return[(e.clientX-b.left)/G.z,(e.clientY-b.top)/G.z]};
const FIESTA=['#ffc62e','#fff','#ff8a6a','#8cf0b0'];
function echaChispas(G,x,y,colores,n){if(still)return;for(let i=0;i<n;i++)G.chispas.push({x,y,vx:(Math.random()-.5)*90,vy:-30-Math.random()*70,c:uno(colores),v:.5+Math.random()*.4})}
function pintaChispas(G,g,dt){for(const c of G.chispas){c.v-=dt;c.vy+=220*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;g.fillStyle=c.c;g.fillRect(Math.round(c.x),Math.round(c.y),2,2)}G.chispas=G.chispas.filter(c=>c.v>0)}
