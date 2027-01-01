// Lo que se lleva de un sitio a otro del mapa. Lo juega sistemas/llevar.js, con el paso {t:'lleva',k}.
// modo: 'coloca' (cosas fuera de su sitio), 'reparte' (te dan la caja y te dicen adónde) o 'trae' (te dicen qué pasa y piensas qué hace falta).
// w: lo que se lleva; en: encima de qué está; a: adónde va; ax: cuál, si hay varios; pon: dónde queda a la vista; v: palabras que se practican; no y si: lo que te contestan en el modo «trae».
const LLEVA={
// Capítulo 2: recoger la casa antes de la cena
orden:{mapa:'els',modo:'coloca',nl:'Ruim het huis op',cosas:[
 {w:'boek',en:'wc',dy:16,a:'kast',d:T('Het boek hoort in de kast.'),v:['boek','kast']},
 {w:'vis',en:'bad',dy:9,a:'koelkast',d:T('De vis hoort in de koelkast, niet in het bad!'),v:['koelkast','bad']},
 {w:'sleutel',en:'bed',dy:14,a:'deur',pon:[16,-2],d:T('De sleutel hoort bij de deur.'),v:['sleutel','deur']},
 {w:'plant',en:'stoel',dy:8,a:'raam',pon:[0,30],d:T('De plant hoort bij het raam.'),v:['plant','raam']},
 {w:'brood',en:'televisie',dy:30,a:'tafel',pon:[-6,-11],d:T('Het brood hoort op de tafel.'),v:['tafel']}]},
// Capítulo 3: ayudar a Mo en su tienda
mo:{mapa:'momo',modo:'trae',nl:'Praat met Mo',no:T('Nee joh, dat bedoel ik niet!'),si:T('Ja, die bedoel ik!'),cogibles:['aardappel','tomaat','banaan','geld'],cosas:[
 {w:'aardappel',d:T('Ik maak friet. Geef me even een aardappel!'),v:['aardappel','friet']},
 {w:'tomaat',d:T('En nu een tomaat, voor de saus.'),v:['tomaat']},
 {w:'banaan',d:T('Poeh, ik heb honger! Mag ik een banaan?'),v:['banaan']},
 {w:'geld',d:T('Wat ligt daar? Dat geld moet in de kassa!'),v:['geld','kassa']}]},
// Capítulo 4: las cajas de Fatima
cajas:{mapa:'spoordrecht',modo:'reparte',nl:'Ga terug naar Fatima',cosas:[
 {a:'winkel',d:T('Deze doos is voor de winkel. Die is dichtbij, rechts naast mijn werkplaats.'),v:['winkel','dichtbij']},
 {a:'hotel',d:T('Deze is voor een man naast de kerk. Nee, niet links. Rechts!'),v:['kerk','rechts','naast']},
 {a:'museum',d:T('Ga bij de kerk naar links. Het is het grote gebouw.'),v:['museum','links']},
 {a:'halte',d:T('Ga nu rechtdoor naar het station. Joris wacht daar bij de halte.'),v:['halte','station','rechtdoor']},
 {a:'bank',ax:560,d:T('De laatste is ver! Iemand zit op de bank, achter de bus.'),v:['ver','achter','bus','op']}]},
// Capítulo 6: lo que hace falta según el tiempo
tiempo:{mapa:'duinzand',modo:'trae',nl:'Praat met Sofie',no:T('Nee, dat helpt niet. Denk nog eens goed na!'),si:T('Ja, precies wat ik nodig had!'),cogibles:['parasol','paraplu','ijs','vlieger','zonnebril','bal','schelp'],cosas:[
 {w:'zonnebril',d:T('De zon schijnt in mijn ogen. Ik zie niets!'),v:['zonnebril','zon']},
 {w:'ijs',d:T('Pff, het is zo warm! Ik wil iets kouds eten.'),v:['ijs','warm','koud']},
 {w:'parasol',d:T('Die zon is te warm voor mij. Ik wil in de schaduw zitten.'),v:['parasol','zon','warm']},
 {w:'vlieger',d:T('Er is nu veel wind. Wat kunnen we daarmee doen?'),v:['vlieger','wind']},
 {w:'paraplu',d:T('Kijk, die wolken! Straks komt er regen.'),v:['paraplu','regen']}]}};
