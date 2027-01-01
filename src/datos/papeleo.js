// Capítulo 5: los formularios que rellenas con lo que te cuentan. campos: [nombre, la buena, las que no]
// quien: a quién se entrega; titulo: el del papel; v: palabras que se practican; bien y mal: lo que te contesta
const FORMULARIOS={
form:{quien:'wit',titulo:'Formulier',v:['naam','adres','nummer','formulier'],mal:T('Dat klopt niet helemaal. Kijkt u nog even?'),bien:T('Uitstekend! Een stempel erop en klaar.'),hojas:[
{q:'henk',d:[T('Goedemorgen! Mijn naam is Henk de Boer.'),T('Mijn adres is Molenweg acht.'),T('En mijn nummer is nul zes, twee vier, drie negen.')],
 campos:[['Naam','Henk de Boer','Henk de Vries','Jan de Boer'],['Adres','Molenweg 8','Molenweg 3','Kerkweg 8'],['Nummer','06 24 39','06 42 39','06 24 93']]},
{q:'sanne',d:[T('Hoi! Ik wil een nieuw paspoort, want ik ga op reis.'),T('Mijn nummer is nul zes, vijf één, zeven twee. Nee, wacht: zeven drie!'),T('Ik woon op Dorpsstraat elf.'),T('O ja, mijn naam is Sanne Bakker.')],
 campos:[['Naam','Sanne Bakker','Sanne Visser','Anne Bakker'],['Adres','Dorpsstraat 11','Dorpsstraat 12','Stationsstraat 11'],['Nummer','06 51 73','06 51 72','06 15 73'],['Wat?','het paspoort','de brief','de afspraak']]}]},
// Capítulo 7, enfoque vivir: el contrato del piso
contract:{quien:'ria',titulo:'Huurcontract',v:['borg','verhuizen','repareren','kapot','huurbaas','tekenen'],mal:T('Hm, dat heb ik niet gezegd. Luister nog eens.'),bien:T('Klopt helemaal! Nu nog even tekenen.'),hojas:[
{q:'ria',d:[T('De huur is honderd munten.'),T('De borg is vijftig munten. Die krijg je later terug.'),T('Je mag zaterdag verhuizen. Nee, wacht: zondag!'),T('Ik moet nog iets repareren: de wasmachine is kapot.')],
 campos:[['Huur','100 munten','50 munten','20 munten'],['Borg','50 munten','100 munten','12 munten'],['Verhuizen','zondag','zaterdag','vrijdag'],['Repareren','de wasmachine','de verwarming','de ladder']]}]}};
