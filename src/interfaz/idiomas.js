// Botones para elegir el idioma de quien juega: en la portada y en Ajustes
const botonesIdioma=()=>Object.entries(IDIOMAS).map(([k,n])=>`<button data-idioma="${k}" lang="${k}" aria-pressed="${k==IDIOMA}">${n}</button>`).join('');
// Los textos se leen al arrancar, así que al cambiar de idioma se guarda la partida y se vuelve a cargar la página
function cambiaIdioma(k){if(k==IDIOMA)return;guarda();try{localStorage.setItem(IDIOMA_GUARDADO,k)}catch{return}location.reload()}
function ponIdiomas(caja){caja.innerHTML=botonesIdioma();caja.querySelectorAll('button').forEach(b=>b.onclick=()=>cambiaIdioma(b.dataset.idioma))}
