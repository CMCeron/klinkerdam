// Unir parejas: cada palabra en neerlandés con lo que significa. Es la práctica de las lecciones.
const PAREJAS=5;
// Reparte una lista en tableros parecidos, de PAREJAS como mucho
function tableros(L){const n=Math.ceil(L.length/PAREJAS),T_=Array.from({length:n},()=>[]);L.forEach((x,i)=>T_[i%n].push(x));return T_}
function empareja(L,fin,titulo){
  const todos=tableros(shuf(L)),X=TXT.parejas;
  const juega=n=>{
    if(n>=todos.length)return fin();
    const lote=todos[n],hechas=new Set(),falladas=new Set(),nl=shuf(lote),es=shuf(lote);let elegida=null;
    const ficha_=(lado,i,txt)=>`<button data-${lado}="${i}" aria-pressed="false">${txt}</button>`;
    const t=panel(`<p class="who">${titulo}</p><div class="bar"><i style="width:${n/todos.length*100}%"></i></div><div class="parejas">${nl.map((i,j)=>ficha_('pn',i,`<b lang="nl">${art(i)}</b>`)+ficha_('pe',es[j],esc(W[es[j]][2]))).join('')}</div><p class="fb es" role="status">${X.ayuda}</p>`,{cls:'juego'});
    const fb=t.querySelector('.fb'),boton=(lado,i)=>t.querySelector(`[data-${lado}="${i}"]`);
    const marca_=b=>{t.querySelectorAll('.parejas button').forEach(x=>x.setAttribute('aria-pressed',x==b));elegida=b};
    // Dos palabras pueden significar lo mismo: vale la que toque
    const casan=(a,b)=>W[a][2]==W[b][2];
    const une=(a,b)=>{
      marca_(null);if(!casan(a,b)){bad();falladas.add(a);fb.innerHTML=X.no(art(a),esc(W[b][2]));return}
      good();crece(a,!falladas.has(a));guarda();hechas.add(a);for(const x of[boton('pn',a),boton('pe',b)]){x.disabled=true;x.classList.add('good')}
      fb.textContent=TXT.comun.bien;if(hechas.size==lote.length)seguir(t,()=>juega(n+1))};
    t.querySelectorAll('.parejas button').forEach(b=>b.onclick=()=>{
      const{pn,pe}=b.dataset;if(pn)say(full(pn));
      const otra=elegida&&elegida.dataset;if(!otra||!!otra.pn==!!pn){if(!pn)beep(520);return marca_(b)}
      une(pn||otra.pn,pe||otra.pe)});
  };juega(0);
}
