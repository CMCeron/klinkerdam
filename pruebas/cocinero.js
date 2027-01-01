// Cocina sola, para las pruebas: elige bien y hace el gesto que enseña la mano de ejemplo, con sucesos de puntero.
// Se pasa a la página con p.evaluate(cocinero); después, cocina_() avanza un poco y devuelve si aún hay algo en el fuego.
module.exports=()=>{
  const suelta={};let baja=0,tiempo=0;
  const toca=(tipo,x,y)=>{const G=guiso,b=G.c.getBoundingClientRect();G.c.dispatchEvent(new PointerEvent(tipo,{pointerId:1,bubbles:true,clientX:b.left+(x+G.ox)*G.z,clientY:b.top+(y+G.oy)*G.z}))};
  // fotograma a mano, para no esperar al reloj
  const avanza=()=>{const G=guiso,J=G.juego;tiempo+=.03;const[x,y,p]=J.mano(tiempo);if(p&&!baja)toca('pointerdown',x,y);else if(p)toca('pointermove',x,y);else if(baja)toca('pointerup',x,y);baja=p;J.tic(.03);if(J.nota!=null){if(baja)toca('pointerup',x,y);baja=0}};
  window.cocina_=()=>{const G=guiso;if(!G)return 0;
    if(G.fase=='elige')$('fops').querySelector(`[data-k="${REC[G.r].p[G.n][1]}"]`).click();
    else if(G.fase=='juega'){tiempo=0;baja=0;const[,,gesto]=REC[G.r].p[G.n];let i=0;for(;i<4000&&G.juego.nota==null;i++)avanza();if(G.juego.nota==null)throw Error('El minijuego no termina: '+gesto);window.NOTA_=[...(window.NOTA_||[]),[G.r,gesto,+G.juego.nota.toFixed(2),+(i*.03).toFixed(1)]]}
    else if(G.fase=='plato')$('ok').click();
    return 1}};
