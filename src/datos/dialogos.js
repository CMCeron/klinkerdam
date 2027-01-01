// Diálogos del capítulo 1, de Sem, de la llegada y del final. Solo el neerlandés; la traducción está en src/textos/<idioma>/dialogos.js.
// Capítulo 1
const D={
hola:[T('Goedemorgen! Heb je goed geslapen?'),T('Kijk, dit is voor jou. Het heet De Tolk.'),{tolk:1},T('Zo. Versta je me nu?'),Q('Ja, dank je wel!','Nee, tot ziens!'),T('Mooi! Ik ben Truus. En wie ben jij?'),Q('Ik ben {n}.','Ik ben Truus.'),T('Leuk je te ontmoeten!'),T('Er is vannacht iets raars gebeurd. Alle woorden zijn weg!'),T('Kijk maar naar de borden. Ze zijn helemaal leeg.'),T('Help je ons zoeken?'),Q('Ja, natuurlijk!','Nee, dank je.'),T('Wat lief! Begin maar met de fiets, hier naast het huis.')],
gracias:[T('Zes woorden al! Wat knap!'),Q('Dank je wel!','Goedemorgen!'),T('Eens kijken wat je nog weet. Ik vraag, jij zoekt.'),Q('Is goed!','Nee, dank je.')],
kees:[T('Hoi! Ik ben Kees. Ik werk hier bij de brug.'),T('En wie ben jij?'),Q('Hoi Kees! Ik ben {n}.','Hoi Kees! Jij bent {n}.'),T('Aangenaam, {n}!'),T('Wil je naar de overkant? Dan moet je eerst de woorden kennen.')],
borden:[T('Ken je de woorden al? Wat fijn! Alle borden liggen hier door elkaar.'),T('Help je me ze terugzetten? Dan mag je over de brug.'),Q('Ja, natuurlijk!','Nee, dank je.')],
cruza:[T('Goed zo! Loop maar door.'),Q('Tot ziens!','Hallo!'),T('Doei! Fijne dag nog!')],
mercado:[T('Goedemorgen! Stukje kaas proeven?'),Q('Goedemorgen!','Welterusten!'),T('Ik ben Noor. Ik sta hier elke dag op de markt.'),T('Kijk rustig rond en kom straks even terug.')],
pedir:[T('Zeg het maar!'),Q('Ik wil graag kaas, alsjeblieft.','Kaas! Nu!'),T('Alsjeblieft! Zeg, het is druk. Kun je me even helpen?')],
escuela:[T('Hoi! Welkom op school. Ik ben juf Anna.'),T('Kijk, deze tekening hangt altijd in de klas. Maar de woorden zijn weg!'),T('Hang jij ze weer op?')]};
// Búsquedas: [palabra que hay que encontrar, cómo te la piden]
const FIND1=[['kat','Waar is de kat?'],['fiets','Waar is de fiets?'],['boom','Waar is de boom?'],['eend','Zie jij de eend?']];
const FIND2=[['kaas','Mag ik een stukje kaas?'],['brood','Ik wil graag een brood.'],['appel','Doe mij maar een appel.'],['vis','Heb je ook verse vis?']];
// Charla de Sem en los capítulos 2 a 6, según el enfoque
const SEM={
vivir:{
2:[T('Hoi! Jij bent nieuw hier, toch? Ik ben Sem.'),T('Zoek je een kamer?'),Q('Ja, ik zoek een woning.','Nee, ik zoek mijn kat.'),T('Dat is niet makkelijk, hoor. Maar ik help je wel.')],
3:[T('Hé, ga je boodschappen doen?'),Q('Ja. Is de winkel nog open?','Ja. Is de winkel ver?'),T('Ja, tot acht uur. En de kaas is in de aanbieding!')],
4:[T('Ga je met de trein? Vergeet niet in te checken!'),Q('Ik heb een abonnement.','Ik heb een koffer.'),T('Handig! Maar je moet nog steeds in- en uitchecken.')],
5:[T('Ben je al bij de gemeente geweest?'),Q('Nee, ik wil me nog inschrijven.','Nee, ik wil nog slapen.'),T('Doe dat snel. Daarna kun je een huisarts zoeken.')],
6:[T('De buurvrouw is jarig vandaag. Ga je mee?'),Q('Gefeliciteerd met je verjaardag!','Beterschap!'),T('Perfect. En er is taart!')]},
trabajar:{
2:[T('Hoi! Ik ben Sem. Ik werk bij Karin op kantoor.'),T('Zoek je werk?'),Q('Ja! Is Karin een leuke baas?','Ja! Is Karin een leuke hond?'),T('Heel leuk! Je krijgt ook aardige collega’s.')],
3:[T('Hè hè, eindelijk pauze! Wat eet jij?'),Q('Een boterham met kaas.','Een schoen met kaas.'),T('Ik ook, elke dag. Eet smakelijk!')],
4:[T('De trein heeft weer vertraging. Ben je op tijd?'),Q('Nee, ik kom te laat.','Nee, ik kom te vroeg.'),T('Bel Karin even. Dan is het geen probleem.')],
5:[T('Heb je je contract al getekend?'),Q('Nog niet. Ik wil het eerst lezen.','Nog niet. Ik wil het eerst eten.'),T('Slim! Morgen hebben we een vergadering, om negen uur.')],
6:[T('Vrijdagmiddag! Ga je mee naar de borrel?'),Q('Ja, gezellig!','Nee, ik ben ziek.'),T('Leuk! Eentje, en dan is het weekend.')]},
colegas:{
2:[T('Hoi! Ik ben Sem. Ken je hier al mensen?'),Q('Nee, nog niet.','Nee, nooit meer.'),T('Nou, dan ken je mij nu! Kom, we gaan kletsen.')],
3:[T('Ik heb dorst. Zullen we iets drinken?'),Q('Goed idee! Ik trakteer.','Goed idee! Jij betaalt.'),T('Top! Dan is het volgende rondje voor mij.')],
4:[T('Hé, waar blijf je? Ik ben er al!'),Q('Sorry, ik ben onderweg!','Sorry, ik ben thuis!'),T('Oké, tot zo!')],
5:[T('Sorry, ik kan vanavond niet. Ik ben ziek.'),Q('Wat jammer! Beterschap!','Wat leuk! Proost!'),T('Dank je. Volgende week weer, oké?')],
6:[T('Zaterdag geeft Jip een feest. Kom je ook?'),Q('Leuk! Wat zal ik meenemen?','Leuk! Wie ben jij?'),T('Iets te drinken. En je mooiste stem!')]}};
// Comienzo
const LLEGADA=TXT.llegada.map(t=>['',t]);
const BIENVENIDA=[T('Hé, hallo! Gaat het?'),T('Wat ben je laat! Kom maar mee, hoor.')];
const PUERTA=[T('Kijk, dit is jouw huis.'),T('Je mag hier slapen. Welterusten!')];
// Al cerrar cada capítulo, De Tolk recibe un mensaje
const MENSAJE={1:T('Wie ben jij?'),2:T('Stop met zoeken. Nu.'),3:T('Ik weet waar je bent.'),4:T('Ik praat al jaren alleen met dit apparaat.'),5:T('Ik heb De Tolk zelf gemaakt. Ik heet Willem.'),6:T('Ik was ook ooit nieuw hier. Niemand had geduld met mij.')};
const FINAL=[T('Welkom? Dat heeft nog nooit iemand tegen me gezegd.'),T('Ik wilde alleen de taal leren.'),T('Ik bewaarde een paar woorden. En toen nog een paar. En toen alles.'),T('Hier zijn jullie woorden terug. Het spijt me.'),Q('Blijf bij ons!','Ga weg!'),T('Meen je dat? Dank je wel. Heel graag.')];
