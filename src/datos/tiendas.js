// Tiendas. Cada artículo: [identificador, precio, dibujo, nombre]. Al final se le añade qué es, en el idioma de quien juega.
const TIENDA={
noor:{nl:'De kraam van Noor',l:[['wafel',3,'wafel','de stroopwafel'],['koffie',5,'koffie','de koffie'],...Object.entries(ING).map(([k,v])=>['ing:'+k,v[3],k,v[0]+' '+v[1]])]},
sanne:{nl:'Het café van Sanne',l:[['wafel',3,'wafel','de stroopwafel'],['koffie',5,'koffie','de koffie'],['rec:appeltaart',12,'appeltaart','het recept: appeltaart']]},
mo:{nl:'De winkel van Mo',l:[['paraplu',6,'paraplu','de paraplu'],['hint',4,'tolk','de hint'],['rec:stamppot',12,'stamppot','het recept: stamppot'],['mu:plant',8,'plant','de plant'],['mu:lamp',12,'lamp','de lamp'],['mu:klok',15,'klok','de klok'],['mu:televisie',20,'televisie','de televisie']]},
lotte:{nl:'De winkel van Lotte',l:[['ab:8',8,'jas:#f4f0ea','de witte jas'],['ab:9',8,'jas:#2f3a5c','de donkerblauwe jas'],['ab:10',10,'jas:#e4702e','de oranje jas'],['ex:gorra',6,'gorro:#1c4fa8','de blauwe pet'],['ex:sombrero',9,'gorro:#f0d08a','de hoed'],['ex:capa',14,'jas:#8a55ab','de cape']]},
fatima:{nl:'De fietsenmaker',l:[['bici',20,'bici:#e4572e','de fiets'],['col:#2f74d0',5,'bici:#2f74d0','de blauwe fiets'],['col:#3fae5a',5,'bici:#3fae5a','de groene fiets'],['col:#e87fa0',5,'bici:#e87fa0','de roze fiets']]},
kiki:{nl:'De strandwinkel',l:[['ex:sol',8,'zonnebril','de zonnebril'],['vlieger',10,'vlieger','de vlieger'],['rec:kibbeling',14,'kibbeling','het recept: kibbeling']]}};
for(const k in TIENDA)for(const a of TIENDA[k].l)a.push(a[0].startsWith('ing:')?TXT.tiendas.paraCocinar(ING[a[2]][2]):TXT.articulos[a[0]]);
// Cómo se pide cada cosa, por su dibujo: «Mag ik …, alsjeblieft?». Hay que elegir la última palabra o la que va entre asteriscos.
const PEDIR={wafel:'een stroopwafel',koffie:'een koffie',kaas:'een stuk kaas',brood:'een brood',boter:'een pakje boter',bloem2:'een pak bloem',melk:'een fles melk',ei:'een ei',erwten:'een zak erwten',wortel:'een wortel',worst:'een worst',appel:'een appel',suiker:'een pak suiker',aardappel:'een aardappel',kip:'een stuk kip',ui:'een ui',vis:'een stuk vis',
appeltaart:'het recept voor appeltaart',paraplu:'een paraplu',tolk:'een hint',plant:'een plant',lamp:'een lamp',klok:'een klok',televisie:'een televisie',stamppot:'het recept voor stamppot',
'jas:#f4f0ea':'de *witte* jas','jas:#2f3a5c':'de *donkerblauwe* jas','jas:#e4702e':'de *oranje* jas','gorro:#1c4fa8':'de blauwe pet','gorro:#f0d08a':'de hoed','jas:#8a55ab':'de cape',
'bici:#e4572e':'de fiets','bici:#2f74d0':'de *blauwe* fiets','bici:#3fae5a':'de *groene* fiets','bici:#e87fa0':'de *roze* fiets',
zonnebril:'een zonnebril',vlieger:'een vlieger',kibbeling:'het recept voor kibbeling'};
// Palabras que no se venden, para las tiendas con pocas entre las que elegir
const OTRAS={fatima:['bel','band']};
const palabraDe=k=>PEDIR[k]?PEDIR[k].match(/\*(.+)\*/)?.[1]||PEDIR[k].split(' ').pop():k;
// Con hueco, lo pone en lugar de la palabra que hay que elegir
const pideNl=(k,hueco)=>{const f=/\*/.test(PEDIR[k])?PEDIR[k]:PEDIR[k].replace(/\S+$/,'*$&*');return`Mag ik ${f.replace(/\*(.+)\*/,hueco||'$1')}, alsjeblieft?`};
// Lo que se dice en el mostrador
const MOSTRADOR={hola:'Zeg het maar!',otro:'Nog eentje, graag.',mas:'Anders nog iets?',falta:'O, heb je niet genoeg?',poco:'Dat is te weinig.',mucho:'Dat is te veel.',justo:'Precies gepast, dank je wel!'};
const totalNl=n=>`Dat is dan ${CIF[n]} ${n==1?'munt':'munten'}.`;
