// Lo que se lleva de un sitio a otro del mapa. Lo juega sistemas/llevar.js, con el paso {t:'lleva',k}.
// modo: 'coloca' (cosas fuera de su sitio), 'reparte' (te dan la caja y te dicen adónde) o 'trae' (te dicen qué pasa y piensas qué hace falta).
// carga: lo que se ve en tus manos en el modo «reparte», si no es una caja.
// w: lo que se lleva; en: encima de qué está; a: adónde va; ax: cuál, si hay varios; pon: dónde queda a la vista; v: palabras que se practican; no y si: lo que te contestan en el modo «trae».
const LLEVA={
// Capítulo 1: devolver cada letrero a su sitio. queda: lo que dejas se queda en el mapa para siempre
borden:{mapa:'klinkerdam',modo:'reparte',carga:'bordje',queda:1,nl:'Ga terug naar Kees',cosas:[
 {a:'bank',d:T('Dit bord hoort bij de bank.'),v:['bank','bord']},
 {a:'hond',d:T('Deze hoort bij de hond. Hij is heel lief!'),v:['hond']},
 {a:'water',d:T('Deze moet bij het water staan. Hier mag je niet zwemmen!'),v:['water']},
 {a:'bloem',d:T('Zet deze bij een bloem. Niet plukken, alsjeblieft!'),v:['bloem']},
 {a:'lantaarn',d:T('Nu de lantaarn. Kies er maar een!'),v:['lantaarn']},
 {a:'huis',d:T('Deze is voor een huis. Daar kun je logeren.'),v:['huis']},
 {a:'brug',d:T('En de laatste: die is voor de brug!'),v:['brug']}]},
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
// Capítulo 7, vivir: las cajas de la mudanza y las reparaciones
dozen:{mapa:'piso',modo:'reparte',nl:'Ga terug naar Ria',cosas:[
 {a:'wasmachine',d:T('In deze doos zit vuile was. Waar wordt die weer schoon?'),v:['wasmachine','schoon','doos']},
 {a:'verwarming',d:T('Deze doos is nat geworden. Zet hem waar het warm is.'),v:['verwarming','warm']},
 {a:'brievenbus',d:T('Hier zitten oude brieven in. Zet hem waar de post komt.'),v:['brievenbus','brief']},
 {a:'ladder',d:T('Deze moet naar boven. Zet hem bij de ladder.'),v:['ladder']}]},
klussen:{mapa:'piso',modo:'trae',nl:'Praat met Ria',no:T('Nee, daar heb ik nu niets aan.'),si:T('Ja, daarmee lukt het wel!'),cogibles:['ladder','verf','hamer','bezem','doos'],cosas:[
 {w:'hamer',d:T('Ik wil deze foto ophangen. Ik heb al een spijker.'),v:['hamer']},
 {w:'ladder',d:T('De lamp is kapot, maar hij hangt te hoog voor mij.'),v:['ladder','kapot']},
 {w:'verf',d:T('Die muur is zo saai. Ik wil hem geel maken!'),v:['verf','geel']},
 {w:'bezem',d:T('Wat een rommel op de vloer! Zo is het niet schoon.'),v:['bezem','rommel']}]},
// Capítulo 7, trabajar: lo que necesita Karin y el reparto por la oficina
bureau:{mapa:'kantoor',modo:'trae',nl:'Praat met Karin',no:T('Nee, daar kan ik nu niet mee werken.'),si:T('Ja, nu kan ik weer verder!'),cogibles:['scherm','toetsenbord','muis','map'],cosas:[
 {w:'scherm',d:T('Mijn computer is aan, maar ik zie helemaal niets!'),v:['scherm','computer']},
 {w:'muis',d:T('Ik zie het al, maar ik kan nergens op klikken.'),v:['muis']},
 {w:'toetsenbord',d:T('Nu wil ik een e-mail schrijven, maar ik kan niet typen.'),v:['toetsenbord']},
 {w:'map',d:T('De klant komt zo. Waar zitten zijn papieren in?'),v:['map','klant']}]},
post:{mapa:'kantoor',modo:'reparte',carga:'map',nl:'Ga terug naar Karin',cosas:[
 {a:'prullenbak',d:T('Dit papier is oud. Het mag weg.'),v:['prullenbak','oud']},
 {a:'whiteboard',d:T('Een goed idee! Hang het op, dan ziet iedereen het.'),v:['whiteboard','idee']},
 {a:'koffiemachine',d:T('Wie dit leest, heeft eerst koffie nodig. Leg het daar maar neer.'),v:['koffiemachine']},
 {a:'lift',d:T('Dit moet naar de vijfde verdieping. Ik neem nooit de trap.'),v:['lift']}]},
// Capítulo 7, colegas: lo que falta en la fiesta
feestje:{mapa:'feest',modo:'trae',nl:'Praat met Jip',no:T('Haha, nee! Dat zoek ik niet.'),si:T('Top, precies wat ik zocht!'),cogibles:['microfoon','pizza','glas','fles','camera'],cosas:[
 {w:'pizza',d:T('Ik heb nog niets gegeten. Is er nog iets warms?'),v:['pizza']},
 {w:'glas',d:T('Ik wil iets drinken, maar ik heb niets om uit te drinken.'),v:['glas','drinken']},
 {w:'fles',d:T('Nu heb ik een glas, maar het is nog leeg!'),v:['fles']},
 {w:'camera',d:T('Iedereen bij elkaar! En nu even lachen!'),v:['camera','lachen']},
 {w:'microfoon',d:T('Ik wil zingen, maar niemand hoort mij!'),v:['microfoon','zingen']}]},
// Capítulo 6: lo que hace falta según el tiempo
tiempo:{mapa:'duinzand',modo:'trae',nl:'Praat met Sofie',no:T('Nee, dat helpt niet. Denk nog eens goed na!'),si:T('Ja, precies wat ik nodig had!'),cogibles:['parasol','paraplu','ijs','vlieger','zonnebril','bal','schelp'],cosas:[
 {w:'zonnebril',d:T('De zon schijnt in mijn ogen. Ik zie niets!'),v:['zonnebril','zon']},
 {w:'ijs',d:T('Pff, het is zo warm! Ik wil iets kouds eten.'),v:['ijs','warm','koud']},
 {w:'parasol',d:T('Die zon is te warm voor mij. Ik wil in de schaduw zitten.'),v:['parasol','zon','warm']},
 {w:'vlieger',d:T('Er is nu veel wind. Wat kunnen we daarmee doen?'),v:['vlieger','wind']},
 {w:'paraplu',d:T('Kijk, die wolken! Straks komt er regen.'),v:['paraplu','regen']}]}};
