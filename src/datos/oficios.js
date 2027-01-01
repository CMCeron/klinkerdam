// Capítulo 3: lo que se hace en el café, en la tienda de Mo y en el escaparate de Lotte.
// Las traducciones con huecos (___) están en TXT.huecos, con la frase como clave.
// Pedidos de cada turno del café. q: quién pide; l: lo que hay que llevarle («koffie:met» es con leche); v: otras palabras que se practican; cuenta: después pide la cuenta.
const TURNOS={
1:[{q:'henk',d:T('Goedemorgen! Een koffie, alsjeblieft.'),l:['koffie']},
   {q:'daan',d:T('Ik heb zo’n dorst! Mag ik een glas sap?'),l:['sap']},
   {q:'els',d:T('Voor mij een thee en een stuk taart, graag.'),l:['thee','taart']}],
2:[{q:'kees',d:T('Ik wil iets eten, maar geen soep. Doe mij maar een pannenkoek.'),l:['pannenkoek'],v:['eten','geen']},
   {q:'anna',d:T('Mag ik een koffie zonder melk? En een kom soep, graag.'),l:['koffie:zonder','soep'],v:['zonder']},
   {q:'henk',d:T('Vandaag drink ik geen koffie. Ik neem een biertje!'),l:['bier'],v:['drinken','geen']},
   {q:'truus',d:T('Een koffie met melk, alsjeblieft. Nee, geen taart, ik heb niet zo’n honger.'),l:['koffie:met'],v:['met','niet'],cuenta:1}]};
// Lo que se puede coger en el café
const BARRA=['koffie','thee','taart','sap','bier','soep','pannenkoek'];
const CAFE={gracias:T('Lekker, dank je wel!'),falta:T('Dank je, maar ik mis nog iets.'),otro:T('Eh… dat heb ik niet besteld.'),
cuenta:T('Mag ik de rekening, alsjeblieft?'),toma:T('Hier is de rekening, voor Truus.'),adios:T('Dank je wel! Tot de volgende keer!'),
animo:T('Vraag maar wat ze willen!'),contento:T('Heerlijk, hoor!'),leche:T('Met melk of zonder melk?')};
// Encargo en la tienda de Mo: [qué es, cómo se llama, precio, aspecto]. Hay que comprar uno de cada sin pasarse de cien euros.
const ENCARGO={dinero:100,lista:['een lamp','een stoel','een klok, maar geen kleine'],no:'de kleine klok',
cosas:[['lamp','de nieuwe lamp',50,'nuevo'],['lamp','de oude lamp',12,'viejo'],['stoel','de mooie stoel',50,'bonito'],['stoel','de oude stoel',20,'viejo'],['klok','de grote klok',50,'grande'],['klok','de kleine klok',20,'chico']],
precios:{12:T('Twaalf euro. Dat is bijna gratis!'),20:T('Twintig euro. Goedkoop, hè?'),50:T('Vijftig euro. Dat is toch niet duur?')},
pregunta:n=>`Hoeveel kost ${n}?`,si:'Die wil ik kopen.',no_:'Nee, dat is te duur.',
regateo:T('Korting? Nee joh, het is al zo goedkoop!'),caro:T('Dat is samen te duur. Je hebt maar honderd euro!'),pequeno:T('Die klok is wel klein, hoor. Wil Sanne dat?'),bien:T('Precies goed! Ik breng alles vanavond naar Sanne.')};
// Escaparate de Lotte: qué color lleva cada prenda del maniquí
const ESCENARIOS=[
{d:T('Ik wil een geel shirt en een zwarte broek.'),r:{shirt:'geel',broek:'zwart'}},
{d:T('Nu een blauwe jas, een witte broek en zwarte schoenen.'),r:{jas:'blauw',broek:'wit',schoen:'zwart'}},
{d:T('De jas is groen en de schoenen zijn wit. En de broek? Niet blauw, maar rood!'),r:{jas:'groen',broek:'rood',schoen:'wit'}}];
const PRENDAS={jas:T('De jas klopt nog niet.'),shirt:T('Het shirt klopt nog niet.'),broek:T('De broek klopt nog niet.'),schoen:T('De schoenen kloppen nog niet.')};
const ASI=T('Ja, precies zo!');
const TINTES={rood:'#e0353f',blauw:'#2f74d0',groen:'#3fae5a',geel:'#ffc62e',zwart:'#3a3346',wit:'#ffffff'};
// Color y prenda: la traducción con huecos de una frase, o la entera si no los tiene
const conHuecos=d=>TXT.huecos[d[0]]||d[1];
