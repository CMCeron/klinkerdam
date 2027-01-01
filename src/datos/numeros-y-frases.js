// Números, plurales y frases hechas
const NUM=['één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien'].map((n,i)=>[n,...TXT.numeros[i]]);
// Frases del registro: [frase, paso del capítulo 1 en el que aparece]
const PHR=[['Hallo!',1],['Ik ben Truus.',1],['Dank je wel!',3],['Ja',3],['Nee',3],['Waar is de kat?',3],['Dag!',5],['Tot ziens!',5],['Goedemorgen!',6],['Ik wil graag kaas.',8],['alsjeblieft',8],['Gefeliciteerd!',10],['Welkom!',11]].map(([nl,p])=>[nl,dic(nl),p]);
const CIF=['nul','één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien','twintig'];
const PLURAL={kaas:['stuk kaas','stukken kaas'],brood:['brood','broden'],appel:['appel','appels'],vis:['vis','vissen'],melk:['fles melk','flessen melk'],ei:['ei','eieren']};
