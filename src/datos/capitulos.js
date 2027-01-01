// Capítulos: la lista de misiones de cada uno, en orden
// Enfoques: [título, explicación]
const FOC=TXT.enfoques;
// Tipos de misión. n: vecino; z: zona de palabras; d: lo que te dice
const pide=l=>l.map(([w,nl])=>[w,nl,TXT.busquedas[nl]||dic(nl)]),lee=(n,z,...d)=>({t:'lesson',n,z,d}),hab=(n,...d)=>({t:'talk',n,d}),pal=(z,k,n)=>({t:'words',z,k,n}),bus=(...l)=>({t:'find',l:pide(l)}),gra=(n,k,...d)=>({t:'gram',n,k,d}),jefe=(n,e,d,z)=>({t:'boss',n,e,d,z}),foco={t:'focus',n:'sem'},
// estas: traducir unas palabras concretas; fichas: lección sin examen, porque lo aprendido se usa justo después; turno: servir en el café
estas=(n,en,w)=>({t:'words',n,en,w,z:String(W[w[0]][6]),k:w.length}),fichas=(n,z,...d)=>({t:'lesson',solo:1,n,z,d}),turno=(k,d,after)=>({t:'sirve',n:'sanne',turno:k,d,after}),
// compra: después de pasar por la tienda. after: si has comprado algo; luego: si no. Nunca corta la historia
// lleva: encargo en el mapa (datos/encargos.js); juega: un juego de JUEGOS, en un panel
compra=(n,ids,d,after,luego)=>({t:'compra',n,ids,d,after,luego}),lleva=(n,k,d,after)=>({t:'lleva',n,k,d,after}),juega=(t,n,d,after)=>({t,n,d,after}),fin={t:'end'};
const CH={
1:{steps:[
 hab('truus',...D.hola),pal(0,6,'truus'),hab('truus',...D.gracias),{t:'find',l:pide(FIND1),end:['truus',T('Heel goed! Ga nu maar naar Kees, bij de brug.')]},
 gra('kees',1,...D.kees),pal(0,12,'kees'),lleva('kees','borden',D.borden,D.cruza),
 hab('noor',...D.mercado),pal(1,8,'noor'),hab('noor',...D.pedir),{t:'find',l:pide(FIND2),end:['noor',T('Bedankt! Hier, brood en kaas voor jou.'),T('Ga je even bij Kees langs? Hij heeft honger.')],da:['brood','kaas']},
 {t:'dish',n:'kees',r:'tosti',end:T('Heerlijk! Ga nu maar naar juf Anna, bij de school.')},
 pal(1,12,'anna'),juega('tekening','anna',D.escuela,[T('Prachtig! Alle woorden hangen weer op hun plek.')]),
 juega('raadsel','anna',[T('Nu een spelletje: ik zie, ik zie wat jij niet ziet!')],[T('Wat goed! Hier is je diploma… Hé!')]),
 jefe('anna','meeuw',[T('O nee, die meeuw heeft je diploma!'),T('Kom op, je kunt het!')],[0,1]),fin]},
2:{steps:[
 hab('els',T('Hoi, kom binnen! Ik ben Els, de dochter van Truus.'),Q('Wat een mooi huis!','Wat een klein huis!'),T('Dank je! Kijk maar rond. Doe of je thuis bent.'),T('Vanavond komt de hele familie eten. Blijf je ook?')),pal('2',8,'els'),
 fichas('els','2a',T('Kijk, een foto van mijn familie. Zal ik ze even voorstellen?')),
 juega('foto','els',[T('Weet jij nu wie wie is?')],[T('Knap, hoor! Nu ken je iedereen.')]),
 lleva('els','orden',[T('O nee, niets ligt op zijn plek! En de familie komt zo.'),T('Help je me even opruimen?')],[T('Zo, dat is beter! Wat ben jij handig.')]),
 lee('henk','2b',T('Dag! Ik ben opa Henk. Kom er gezellig bij zitten.'),T('Vertel eens, waar woon jij?')),gra('daan',2,T('Hé, dit is mijn kamer!'),T('Nou ja, je mag wel even kijken.')),pal('2',16,'daan'),foco,
 fichas('daan','2c',T('Mijn bed is klein, maar mijn kast is heel groot!')),
 {t:'guisa',n:'daan',r:'pannenkoek',d:[T('Ik heb zo’n honger! Zullen we pannenkoeken bakken?'),Q('Ja, lekker!','Ja, jammer!'),T('Ik heb alles al: bloem, melk en een ei!')],after:[T('Mmm, dat ruikt lekker! Mama, het eten is klaar!')]},
 juega('mesa','daan',[T('Kijk, vier borden! Wie krijgt welke pannenkoek?')],[T('Eet smakelijk, allemaal!')]),
 jefe('els','stof',[T('Getver, wat een rommel! Er zit iets onder het bed!'),T('Help je me even?')],['2','2a','2b','2c']),fin]},
3:{steps:[
 hab('sanne',T('Hoi! Wat wil je drinken?'),Q('Een koffie, alsjeblieft.','Een kast, alsjeblieft.'),T('Komt eraan! Kijk ondertussen maar even rond.')),estas('sanne','cafe',BARRA),
 turno(1,[T('Poeh, wat is het druk vandaag! Kun jij me even helpen?'),Q('Ja, natuurlijk!','Nee, dank je.'),T('Fijn! Vraag maar wat ze willen.')],[T('Dat ging hartstikke goed!')]),
 fichas('sanne','3a',T('Kom, even pauze. Alsjeblieft, een koffie voor jou.')),gra('sanne',3,T('Let op, hè? Niet iedereen wil melk in de koffie.')),
 turno(2,[T('O, daar komen nog meer mensen! Help je nog even?')],[T('Wat een team! Zonder jou was het niet gelukt.')]),
 {t:'dish',n:'sanne',r:'appeltaart',d:[T('O nee, de appeltaart is op! En iedereen wil taart.'),T('Ik heb hier het recept. Wil jij er eentje bakken?'),Q('Ja hoor, geen probleem!','Ja hoor, geen taart!'),T('Super! Op de markt hebben ze alles vers.')],
  after:[T('Wat ruikt dat heerlijk! Even proeven, hoor…'),T('Mmm! De lekkerste appeltaart van Winkelbeek!'),T('Zeg, ik heb ook nieuwe spullen nodig voor het café.'),T('Hier is honderd euro en een lijstje. Ga je even naar Mo?')]},
 estas('mo','mo',['friet','kassa','geld','tomaat','banaan','aardappel']),lleva('mo','mo',[T('Ah, daar ben je! Geef je me even wat spullen aan?')],[T('Top! Zonder jou stond ik hier tot morgen.')]),
 fichas('mo','3b',T('Hallo! Kom binnen, alles is lekker goedkoop!')),
 {t:'recado',n:'mo',d:[T('Een lijstje van Sanne? Laat eens zien!')]},foco,
 estas('lotte','lotte',['tas','broek','jas','schoen','shirt']),fichas('lotte','3c',T('Hoi! Zoek je iets speciaals?'),T('Welke kleur vind je mooi?')),
 {t:'viste',n:'lotte',d:[T('Mijn etalage is nog leeg. Kun jij de pop aankleden?')],after:[T('Prachtig! Zo komt iedereen naar binnen.')]},
 compra('lotte',['ab:8','ab:9','ab:10','ex:gorra','ex:sombrero','ex:capa'],[T('Je hebt hard gewerkt vandaag. Zoek eens iets moois uit voor jezelf!')],[T('Wauw, dat staat je goed!')],[T('Geen haast, hoor. Kom gerust nog eens kijken!')]),
 jefe('mo','robot',[T('Help! De kassa is gek geworden!'),T('Hij wil steeds meer geld!')],['3','3a','3b','3c']),fin]},
4:{steps:[
 hab('joris',T('Goedemiddag! Mag ik je kaartje even zien?'),Q('Alsjeblieft. Waar is het hotel?','Alsjeblieft. Waar is het bad?'),T('In het centrum. Loop maar een rondje door de stad!')),estas('fatima','4',['station','halte','kerk','museum','hotel','bus','winkel']),
 fichas('fatima','4a',T('Hoi! Ben je de weg kwijt?'),T('Geen probleem, ik leg het even uit.')),
 compra('fatima',['bici'],[T('Met een fiets ben je overal veel sneller. Wil je er eentje?')],[T('Veel plezier met je fiets! Rijd je wel voorzichtig?')],[T('Ook goed! Mijn fietsen lopen niet weg.')]),
 lleva('fatima','cajas',[T('Zeg, ik moet vijf dozen naar de stad brengen, maar ik heb geen tijd.'),Q('Ik breng ze wel!','Ik eet ze wel!'),T('Super! Ik vertel je steeds waar je heen moet.')],[T('Alles bezorgd? Wat ben jij snel!')]),
 fichas('joris','4b',T('Weet je hoe laat het is? De trein wacht niet!')),
 juega('trenes','joris',[T('Kijk, al die koffers! Welke koffer moet in welke trein?')],[T('Perfect! Alle koffers zijn op tijd.')]),
 gra('joris',4,T('Rustig maar, je hebt nog vijf minuten.')),pal('4',14,'fatima'),foco,lee('fatima','4c',T('Ik ga naar huis. Loop je een stukje mee?')),
 {...bus(['kaartje','O jee, zo laat al! Waar is mijn kaartje?'],['koffer','En mijn koffer? Waar staat die?'],['stoplicht','Stop! Het is rood. Wacht bij het stoplicht.'],['trein','Daar staat de trein! Rennen!']),n:'joris',reloj:75,tras:[T('Mooi op tijd! Stap maar in.'),T('Je bent te laat, maar de trein ook. Wat een geluk!')]},
 jefe('joris','wolk',[T('Dames en heren, er rijden geen treinen door de storm.'),T('Kun jij die wolk wegjagen?')],['4','4a','4b','4c']),fin]},
5:{steps:[
 hab('wit',T('Goedemorgen. Heeft u een afspraak?'),Q('Ja, ik heb een afspraak om tien uur.','Ja, ik heb een pannenkoek om tien uur.'),T('Een momentje, alstublieft. U kunt hier wachten.')),estas('wit','gemeente',['formulier','paspoort','pen','computer','telefoon','brief']),
 fichas('wit','5a',T('Zegt u het maar. Wat is uw naam?')),
 juega('form','wit',[T('Wat is het druk! Kunt u mij even helpen met de formulieren?')],[T('Dank u wel. Dat scheelt mij een uur werk!')]),
 estas('vos','consulta',['dokter','pil','pleister','thermometer']),fichas('vos','5b',T('Hallo, ik ben dokter Vos. Wat is er aan de hand?'),T('Waar heb je pijn?')),
 juega('cura','vos',[T('De wachtkamer zit vol! Help je me met de patiënten?')],[T('Jij wordt later vast ook dokter!')]),gra('vos',5,T('Je moet een paar dagen rusten. En veel water drinken!')),
 {t:'dish',n:'vos',r:'kippensoep'},pal('5',13,'wit'),foco,lee('wit','5c',T('Ik zoek een gaatje in de agenda. Welke dag komt u uit?')),
 juega('agenda','wit',[T('Iedereen wil een afspraak! Zet u ze in de agenda?')],[T('Keurig! De hele week is gevuld.')]),
 jefe('wit','draak',[T('O jee, er zijn veel te veel formulieren!'),T('Pas op, ze bewegen!')],['5','5a','5b','5c']),fin]},
6:{steps:[
 hab('sofie',T('Hé, hoi! Lekker weertje, hè?'),Q('Ja, heerlijk!','Ja, jammer!'),T('Kom, we gaan lekker naar het strand!'),T('Vanavond is er een feestje. Help je mee?')),estas('sofie','6',['parasol','paraplu','ijs','vlieger','zonnebril','bal','schelp']),
 fichas('sofie','6a',T('Zie je die wolken? Straks gaat het regenen.')),
 lleva('sofie','tiempo',[T('Het weer verandert hier steeds. Kun je halen wat we nodig hebben?')],[T('Nu kan er niets meer misgaan!')]),
 compra('kiki',['ex:sol','vlieger','rec:kibbeling'],[T('Ga je naar het feest? Ik heb nog leuke dingen voor op het strand!')],[T('Alsjeblieft! En veel plezier vanavond.')],[T('Niks gevonden? Geeft niet. Veel plezier vanavond!')]),
 fichas('bram','6b',T('Ken je dit liedje? Zing maar mee!')),
 juega('lied','bram',[T('Ik ben de helft van mijn liedje kwijt. Help je me zoeken?')],[T('Dat wordt dé hit van de zomer!')]),
 gra('bram',6,T('Wat heb je gisteren gedaan?')),pal('6',14,'sofie'),foco,fichas('bram','6c',T('Ik heb de hele dag gitaar gespeeld. En jij?')),
 juega('ayer','sofie',[T('Hé, de taart is weg! Wat heeft iedereen gisteren gedaan?')],[T('Kijk, sporen in het zand! Het was geen mens…')]),
 jefe('sofie','krab',[T('Au, mijn teen! Wat een enorme krab!')],['6','6a','6b','6c']),fin]}};
// Capítulo 7: los tres enfoques tienen los mismos pasos en el mismo orden, para que MUDANZA valga para todos.
// juegos: [encargo, juego con las palabras nuevas, segundo encargo o juego, pago]
const fin7=(n,f,saluda,lleva_,repasa,juego,otro,pago,truco)=>[hab(n,...saluda),pal('7'+f,8,n),lleva_,fichas(n,'7'+f+'t',repasa),juego,otro,pago,gra(n,'7'+f,truco),jefe(n,'dief',[T('Kijk, daar! Dat is de woordendief!'),T('Jij kunt hem stoppen. Jij kent alle woorden!')],null),fin],
paga_=(n,k,d,after,luego)=>({t:'paga',n,k,d:[d],after:[after],luego:[luego]});
const CH7={
vivir:{steps:fin7('ria','vivir',[T('Gefeliciteerd met je nieuwe woning! Ik ben Ria, de huurbaas.'),Q('Dank je! Hoeveel is de huur?','Dank je! Hoeveel is de buurman?'),T('Dat staat in het contract. Kijk eerst maar even rond!')],
 lleva('ria','dozen',[T('Je dozen zijn er! Zullen we ze samen uitpakken?')],[T('Zo, alles staat op zijn plek!')]),
 T('Hier is het contract. Lees het rustig door.'),
 juega('contract','ria',[T('Ik vertel wat we afspreken, en jij schrijft het op.')],[T('Mooi, dan is het officieel. Welkom thuis!')]),
 lleva('ria','klussen',[T('Er moet nog wat gebeuren in huis. Help je me klussen?')],[T('Kijk nou, het lijkt wel een ander huis!')]),
 paga_('ria','borg',T('O ja, nog één ding…'),T('Dank je wel. Nu is het echt jouw huis!'),T('Heb je het niet? Betaal het later maar.')),
 T('Het begint al op een echt thuis te lijken!'))},
trabajar:{steps:fin7('karin','trabajar',[T('Goedemorgen! Jij bent vast de nieuwe collega. Ik ben Karin.'),Q('Ja, dat klopt! Ik ben {n}.','Nee, ik ben de printer.'),T('Welkom! Loop even rond, dan leer je het kantoor kennen.')],
 lleva('karin','bureau',[T('Mijn bureau is verhuisd en nu doet niets het meer. Help je even?')],[T('Alles doet het weer. Jij bent goud waard!')]),
 T('Over vijf minuten hebben we een vergadering. Kom je ook?'),
 juega('correo','karin',[T('Er zijn vijf berichten voor ons. Wil jij antwoorden?')],[T('Snel en duidelijk. Zo zie ik het graag!')]),
 lleva('karin','post',[T('Ik heb hier een stapel papieren. Breng jij ze rond?')],[T('Klaar? Dan heb je een pauze verdiend.')]),
 paga_('karin','taart',T('Wie hier begint, trakteert op taart. Zo doen we dat!'),T('Heerlijk! Het hele team zegt dank je wel.'),T('Te weinig bij je? Dan betaal ik het wel.')),
 T('Je doet het hartstikke goed!'))},
colegas:{steps:fin7('jip','colegas',[T('Hé, daar ben je! Kom binnen! Ik ben Jip.'),Q('Hoi! Wat een tof feest!','Hoi! Wat een saai feest!'),T('Leuk, hè? Pak lekker wat te drinken!')],
 lleva('jip','feestje',[T('Het is zo druk, ik kan niets meer vinden! Help je me zoeken?')],[T('Nu kan het feest echt beginnen!')]),
 T('Ken je iedereen al? Kom, ik stel je voor!'),
 juega('gasten','jip',[T('Het is al laat. Wie blijft er nog, en wie gaat weg?')],[T('Mooi, de gezelligste mensen zijn er nog!')]),
 juega('karaoke','jip',[T('Karaoke! Bram begint, maar de tekst is half weg.')],[T('Wauw, het hele dorp zong mee!')]),
 paga_('jip','rondje',T('Van zingen krijg je dorst. Trakteer jij?'),T('Proost! Op jou!'),T('Geen geld? Dan betaal ik dit rondje wel!')),
 T('Je blijft toch nog wel even?'))}};
// Título, de qué va y pista final de cada capítulo
for(const[L,p]of[[CH,''],[CH7,'7']])for(const k in L)[L[k].name,L[k].sub,L[k].clue]=TXT.capitulos[p+k];
// Versión de los pasos. Si cambian los de un capítulo, sube PLAN y di en MUDANZA a qué paso va cada uno de los antiguos: {versión: {capítulo: [paso nuevo de cada paso viejo]}}
const PLAN=4,MUDANZA={4:{1:[0,1,2,3,4,5,7,8,9,10,11,12,15,16]},3:{1:[0,1,2,3,4,6,7,8,9,10,11,12,13],7:[0,1,3,4,7,8,9]},2:{2:[0,1,2,3,5,6,7,8,9,12,13],3:[0,1,2,4,4,4,5,11,12,16,17],4:[0,1,2,3,5,7,8,9,10,12,13],5:[0,1,2,3,4,7,9,10,11,13,14],6:[0,1,2,3,5,7,8,9,10,12,13]}};
