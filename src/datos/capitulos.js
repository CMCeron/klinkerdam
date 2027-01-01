// Capítulos: la lista de misiones de cada uno, en orden
// Enfoques: [título, explicación]
const FOC=TXT.enfoques;
// Tipos de misión. n: vecino; z: zona de palabras; d: lo que te dice
const pide=l=>l.map(([w,nl])=>[w,nl,TXT.busquedas[nl]||dic(nl)]),lee=(n,z,...d)=>({t:'lesson',n,z,d}),hab=(n,...d)=>({t:'talk',n,d}),pal=(z,k,n)=>({t:'words',z,k,n}),bus=(...l)=>({t:'find',l:pide(l)}),gra=(n,k,...d)=>({t:'gram',n,k,d}),jefe=(n,e,d,z)=>({t:'boss',n,e,d,z}),foco={t:'focus',n:'sem'},
// estas: traducir unas palabras concretas; fichas: lección sin examen, porque lo aprendido se usa justo después; turno: servir en el café
estas=(n,en,w)=>({t:'words',n,en,w,z:String(W[w[0]][6]),k:w.length}),fichas=(n,z,...d)=>({t:'lesson',solo:1,n,z,d}),turno=(k,d,after)=>({t:'sirve',n:'sanne',turno:k,d,after}),fin={t:'end'};
const CH={
1:{steps:[hab('truus',...D.hola),pal(0,6,'truus'),hab('truus',...D.gracias),{t:'find',l:pide(FIND1),end:['truus',T('Heel goed! Ga nu maar naar Kees, bij de brug.')]},{t:'quiz',n:'kees',z:[0],k:8,need:0,d:[...D.puente,...D.prueba],early:[...D.puente,...D.faltan],after:D.cruza},hab('noor',...D.mercado),pal(1,8,'noor'),hab('noor',...D.pedir),{t:'find',l:pide(FIND2),end:['noor',T('Bedankt! Hier, brood en kaas voor jou.'),T('Ga je even bij Kees langs? Hij heeft honger.')],da:['brood','kaas']},{t:'dish',n:'kees',r:'tosti',end:T('Heerlijk! Ga nu maar naar juf Anna, bij de school.')},{t:'quiz',n:'anna',z:[0,1],k:12,need:1,d:D.escuela,early:[T('Hoi! Je mist nog een paar woorden aan deze kant. Kom je straks terug?')],after:[T('Geslaagd! Hier is je diploma… Hé!')]},jefe('anna','meeuw',[T('O nee, die meeuw heeft je diploma!'),T('Kom op, je kunt het!')],[0,1]),fin]},
2:{steps:[
 hab('els',T('Hoi, kom binnen! Ik ben Els, de dochter van Truus.'),Q('Wat een mooi huis!','Wat een klein huis!'),T('Dank je! Kijk maar rond. Doe of je thuis bent.')),pal('2',8,'els'),
 lee('els','2a',T('Kijk, een foto van mijn familie. Zal ik ze even voorstellen?')),
 bus(['sleutel','Ik ben mijn sleutel kwijt!'],['klok','Hoe laat is het? Kijk eens op de klok.'],['koelkast','Is er nog melk? Kijk even in de koelkast.'],['spiegel','Hoe zit mijn haar? Waar is de spiegel?']),
 lee('henk','2b',T('Dag! Ik ben opa Henk. Kom er gezellig bij zitten.'),T('Vertel eens, waar woon jij?')),gra('daan',2,T('Hé, dit is mijn kamer!'),T('Nou ja, je mag wel even kijken.')),pal('2',16,'daan'),foco,lee('daan','2c',T('Mijn bed is klein, maar mijn kast is heel groot!')),
 jefe('els','stof',[T('Getver, wat een rommel! Er zit iets onder het bed!'),T('Help je me even?')],['2','2a','2b','2c']),fin]},
3:{steps:[
 hab('sanne',T('Hoi! Wat wil je drinken?'),Q('Een koffie, alsjeblieft.','Een kast, alsjeblieft.'),T('Komt eraan! Kijk ondertussen maar even rond.')),estas('sanne','cafe',BARRA),
 turno(1,[T('Poeh, wat is het druk vandaag! Kun jij me even helpen?'),Q('Ja, natuurlijk!','Nee, dank je.'),T('Fijn! Vraag maar wat ze willen.')],[T('Dat ging hartstikke goed!')]),
 fichas('sanne','3a',T('Kom, even pauze. Alsjeblieft, een koffie voor jou.')),gra('sanne',3,T('Let op, hè? Niet iedereen wil melk in de koffie.')),
 turno(2,[T('O, daar komen nog meer mensen! Help je nog even?')],[T('Wat een team! Zonder jou was het niet gelukt.')]),
 {t:'dish',n:'sanne',r:'appeltaart',d:[T('O nee, de appeltaart is op! En iedereen wil taart.'),T('Ik heb hier het recept. Wil jij er eentje bakken?'),Q('Ja hoor, geen probleem!','Ja hoor, geen taart!'),T('Super! Op de markt hebben ze alles vers.')],
  after:[T('Wat ruikt dat heerlijk! Even proeven, hoor…'),T('Mmm! De lekkerste appeltaart van Winkelbeek!'),T('Zeg, ik heb ook nieuwe spullen nodig voor het café.'),T('Hier is honderd euro en een lijstje. Ga je even naar Mo?')]},
 estas('mo','mo',['friet','kassa','geld','tomaat','banaan','aardappel']),fichas('mo','3b',T('Hallo! Kom binnen, alles is lekker goedkoop!')),
 {t:'recado',n:'mo',d:[T('Een lijstje van Sanne? Laat eens zien!')]},foco,
 estas('lotte','lotte',['tas','broek','jas','schoen','shirt']),fichas('lotte','3c',T('Hoi! Zoek je iets speciaals?'),T('Welke kleur vind je mooi?')),
 {t:'viste',n:'lotte',d:[T('Mijn etalage is nog leeg. Kun jij de pop aankleden?')],after:[T('Prachtig! Zo komt iedereen naar binnen.')]},
 jefe('mo','robot',[T('Help! De kassa is gek geworden!'),T('Hij wil steeds meer geld!')],['3','3a','3b','3c']),fin]},
4:{steps:[
 hab('joris',T('Goedemiddag! Mag ik je kaartje even zien?'),Q('Alsjeblieft. Waar is het hotel?','Alsjeblieft. Waar is het bad?'),T('In het centrum. Loop maar een rondje door de stad!')),pal('4',7,'joris'),
 lee('fatima','4a',T('Hoi! Ben je de weg kwijt?'),T('Geen probleem, ik leg het even uit.')),
 bus(['museum','Ga hier rechtdoor, naar het museum.'],['halte','Ik sta bij de halte. Waar ben jij?'],['koffer','Heb jij mijn koffer gezien?'],['kerk','We zien elkaar bij de kerk.']),
 lee('joris','4b',T('Weet je hoe laat het is? De trein wacht niet!')),gra('joris',4,T('Rustig maar, je hebt nog vijf minuten.')),pal('4',14,'fatima'),foco,lee('fatima','4c',T('Ik ga naar huis. Loop je een stukje mee?')),
 jefe('joris','wolk',[T('Dames en heren, er rijden geen treinen door de storm.'),T('Kun jij die wolk wegjagen?')],['4','4a','4b','4c']),fin]},
5:{steps:[
 hab('wit',T('Goedemorgen. Heeft u een afspraak?'),Q('Ja, ik heb een afspraak om tien uur.','Ja, ik heb een pannenkoek om tien uur.'),T('Een momentje, alstublieft. U kunt hier wachten.')),pal('5',7,'wit'),
 lee('wit','5a',T('Zegt u het maar. Wat is uw naam?')),
 bus(['paspoort','Mag ik uw paspoort even zien?'],['pen','Wilt u hier tekenen? Hier is een pen.'],['pleister','Au! Heeft iemand een pleister?'],['agenda','Volgende week? Even in mijn agenda kijken.']),
 lee('vos','5b',T('Hallo, ik ben dokter Vos. Wat is er aan de hand?'),T('Waar heb je pijn?')),gra('vos',5,T('Je moet een paar dagen rusten. En veel water drinken!')),pal('5',13,'wit'),foco,lee('vos','5c',T('Kun je volgende week terugkomen? Maandag misschien?')),
 jefe('wit','draak',[T('O jee, er zijn veel te veel formulieren!'),T('Pas op, ze bewegen!')],['5','5a','5b','5c']),fin]},
6:{steps:[
 hab('sofie',T('Hé, hoi! Lekker weertje, hè?'),Q('Ja, heerlijk!','Ja, jammer!'),T('Kom, we gaan lekker naar het strand!')),pal('6',7,'sofie'),
 lee('sofie','6a',T('Zie je die wolken? Straks gaat het regenen.')),
 bus(['paraplu','Het regent! Heb jij een paraplu?'],['gitaar','Bram, waar is je gitaar?'],['ijs','Ik heb zin in ijs!'],['cadeau','Sst! Dit cadeau is voor Sofie.']),
 lee('bram','6b',T('Ken je dit liedje? Zing maar mee!')),gra('bram',6,T('Wat heb je gisteren gedaan?')),pal('6',14,'sofie'),foco,lee('bram','6c',T('Ik heb de hele dag gitaar gespeeld. En jij?')),
 jefe('sofie','krab',[T('Au, mijn teen! Wat een enorme krab!')],['6','6a','6b','6c']),fin]}};
const fin7=(n,d1,d2,f,F,d3)=>[hab(n,...d1),pal('7'+f,8,n),lee(n,'7'+f+'t',d2),bus(...F),gra(n,'7'+f,d3),jefe(n,'dief',[T('Kijk, daar! Dat is de woordendief!'),T('Jij kunt hem stoppen. Jij kent alle woorden!')],null),fin];
const CH7={
vivir:{steps:fin7('ria',[T('Gefeliciteerd met je nieuwe woning! Ik ben Ria, de huurbaas.'),Q('Dank je! Hoeveel is de huur?','Dank je! Hoeveel is de buurman?'),T('Dat staat in het contract. Pak eerst je dozen maar uit!')],T('Hier is het contract. Lees het rustig door.'),'vivir',[['hamer','Ik wil een lamp ophangen. Heb je een hamer?'],['bezem','Wat een rommel! Waar staat de bezem?'],['verwarming','Koud, hè? Zet de verwarming maar aan.'],['brievenbus','Er is post voor je! Kijk maar in de brievenbus.']],T('Het begint al op een echt thuis te lijken!'))},
trabajar:{steps:fin7('karin',[T('Goedemorgen! Jij bent vast de nieuwe collega. Ik ben Karin.'),Q('Ja, dat klopt! Ik ben {n}.','Nee, ik ben de printer.'),T('Welkom! Loop even rond, dan leer je het kantoor kennen.')],T('Over vijf minuten hebben we een vergadering. Kom je ook?'),'trabajar',[['koffiemachine','Eerst koffie! Waar is de koffiemachine?'],['whiteboard','Goed idee! Schrijf het maar op het whiteboard.'],['prullenbak','Dit is oud. Gooi maar in de prullenbak.'],['map','Je contract zit in die map.']],T('Je doet het hartstikke goed!'))},
colegas:{steps:fin7('jip',[T('Hé, daar ben je! Kom binnen! Ik ben Jip.'),Q('Hoi! Wat een tof feest!','Hoi! Wat een saai feest!'),T('Leuk, hè? Pak lekker wat te drinken!')],T('Ken je iedereen al? Kom, ik stel je voor!'),'colegas',[['microfoon','Karaoke! Wie heeft de microfoon?'],['pizza','Ik heb honger. Is er nog pizza?'],['speaker','Ik hoor niks! Zet de speaker eens harder.'],['camera','Even een foto! Waar is de camera?']],T('Je blijft toch nog wel even?'))}};
// Título, de qué va y pista final de cada capítulo
for(const[L,p]of[[CH,''],[CH7,'7']])for(const k in L)[L[k].name,L[k].sub,L[k].clue]=TXT.capitulos[p+k];
// Versión de los pasos. Si cambian los de un capítulo, sube PLAN y di en MUDANZA a qué paso va cada uno de los antiguos: {versión: {capítulo: [paso nuevo de cada paso viejo]}}
const PLAN=2,MUDANZA={2:{3:[0,1,2,4,4,4,5,10,11,14,15]}};
