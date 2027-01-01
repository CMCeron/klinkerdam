// Gramática: frases para ordenar de cada capítulo. El título y la explicación están en src/textos/<idioma>/mundo.js.
// GR: capítulo: [título, explicación, [[frase, traducción]]]
const GR={
1:['Ik ben Kees','Jij bent nieuw hier','De hond is lief','Zij is de juf','Wij zijn vrienden'],
2:['Dit is mijn familie','Ik heb twee boeken','Is dit jouw stoel?','Wij hebben een grote tafel'],
3:['Ik wil geen koffie','De jas is niet duur','Hoeveel kost de broek?','Wil je thee of sap?'],
4:['Vandaag ga ik naar Utrecht','Morgen neem ik de trein','Het is half drie','Het hotel is naast het museum'],
5:['Ik moet morgen werken','Ik wil een afspraak maken','Kun je mij helpen?','Mag ik jouw pen gebruiken?'],
6:['Ik heb een ijsje gegeten','Wij hebben veel gelachen','Ik ben op het strand geweest','Heb jij de zee gezien?'],
'7vivir':['Ik wil deze woning huren','Morgen verhuizen wij','Kun je de verwarming repareren?'],
'7trabajar':['Ik heb een vraag','Vandaag begin ik om negen uur','Wij moeten het project afmaken'],
'7colegas':['Zullen we morgen afspreken?','Gisteravond hebben wij gedanst','Wil je nog even blijven?']};
// En el capítulo 1 no se ordena la frase: se elige la forma de «zijn»
const FORMAS=['ben','bent','is','zijn'];
// «Ik ben, jij bent» vuelve en cada capítulo: una frase con palabras de ese capítulo
const ZIJN={2:'Mijn boeken zijn oud',3:'Jij bent een goede klant',4:'Ik ben op het station',5:'Jij bent ziek',6:'Wij zijn op het strand','7vivir':'Jij bent mijn nieuwe buurman','7trabajar':'Ik ben op kantoor','7colegas':'Wij zijn goede vrienden'};
for(const k in ZIJN)ZIJN[k]=[ZIJN[k],dic(ZIJN[k])];
for(const k in GR)GR[k]=[...TXT.gramatica[k],GR[k].map(f=>[f,dic(f)])];
