// Cómo se escribe un diálogo. Aquí solo va el neerlandés: la traducción se busca por la frase, en el idioma de quien juega.
// T: habla un vecino. Da [neerlandés, traducción, gesto]; el gesto es lo que ves mientras aún no tienes De Tolk.
const T=nl=>TXT.gestos[nl]?[nl,dic(nl),TXT.gestos[nl]]:[nl,dic(nl)];
// Q: respondes tú. Primero la buena y después la mala. {n} es tu nombre.
const Q=(ok,no)=>{const[q,why]=TXT.respuestas[ok];return{q,o:[[ok,dic(ok)],[no,dic(no),why]]}};
// {tolk:1} entrega De Tolk
