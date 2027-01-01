// Frases que hay que entender para señalar algo en un dibujo. Las juega sistemas/senalar.js.
// q: quién habla; d: lo que dice; r: lo que hay que señalar; u: lo que hay que coger antes; v: palabras que se practican.
const PISTAS={
// Capítulo 1: «veo, veo» con el dibujo de la clase. La primera palabra de v es la que da la pista
raadsel:[
 {q:'anna',d:T('Ik zie een dier. Het geeft melk.'),r:'koe',v:['melk','koe']},
 {q:'anna',d:T('Ik zie iets op het water, maar het is geen eend.'),r:'boot',v:['water','boot']},
 {q:'anna',d:T('Ik zie een dier, maar het is geen koe.'),r:'schaap',v:['koe','schaap']},
 {q:'anna',d:T('Ik zie iets geels. Het is een bloem!'),r:'tulp',v:['bloem','tulp']},
 {q:'anna',d:T('Ik zie iets heel groots, maar het is geen school.'),r:'molen',v:['school','molen']},
 {q:'anna',d:T('Ik zie iets kleins, naast de melk.'),r:'ei',v:['melk','ei']}],
// Capítulo 2: la foto de la familia. Primero habla Els y después Daan: la misma persona cambia de nombre
foto:[
 {q:'els',d:T('Mijn moeder kookt heel goed.'),r:'truus',v:['moeder']},
 {q:'els',d:T('Mijn vader slaapt graag op de bank.'),r:'henk',v:['vader']},
 {q:'els',d:T('Mijn broer woont in Utrecht.'),r:'piet',v:['broer']},
 {q:'els',d:T('Mijn zus is altijd vrolijk.'),r:'lisa',v:['zus']},
 {q:'daan',d:T('Hoi! Zie je dat kind? Dat ben ik!'),r:'daan',v:['kind']},
 {q:'daan',d:T('Mijn oma maakt rare dingen.'),r:'truus',v:['oma']},
 {q:'daan',d:T('En mijn opa vertelt altijd verhalen.'),r:'henk',v:['opa']},
 {q:'daan',d:T('En wie is mijn moeder?'),r:'els',v:['moeder','familie']}],
// Capítulo 2: quién quiere cada tortita. r: tamaño y plato
mesa:[
 {q:'henk',d:T('Ik heb honger! Een grote pannenkoek op het oude bord, graag.'),r:'groot oud',v:['groot','oud']},
 {q:'truus',d:T('Voor mij een kleine, op het nieuwe bord.'),r:'klein nieuw',v:['klein','nieuw']},
 {q:'els',d:T('Ik heb niet zo veel honger. Doe mij maar een kleine.'),r:'klein oud',v:['klein']},
 {q:'daan',d:T('Joepie! De grote op het nieuwe bord is voor mij!'),r:'groot nieuw',v:['groot','nieuw']}],
// Capítulo 4: la maleta de cada uno, a su tren. r: hora de salida, o 'kluis' si no viaja hoy
trenes:[
 {q:'kees',d:T('Mijn trein gaat om drie uur.'),r:'3:00',v:['uur']},
 {q:'anna',d:T('Ik neem de trein van half drie.'),r:'2:30',v:['half']},
 {q:'lotte',d:T('Ik ben altijd laat! Mijn trein gaat om half vier.'),r:'3:30',v:['half','laat']},
 {q:'mo',d:T('Het is nu kwart over twee. Mijn trein gaat over een kwartier.'),r:'2:30',v:['kwartier','nu']},
 {q:'henk',d:T('Vandaag blijf ik hier. Ik ga morgen!'),r:'kluis',v:['vandaag','morgen']},
 {q:'sanne',d:T('Ik ben veel te vroeg. Mijn trein gaat pas om vier uur.'),r:'4:00',v:['vroeg','uur']}],
// Capítulo 5: dónde duele y qué se pone
cura:[
 {q:'joris',d:T('Ik ben van mijn fiets gevallen. Kijk, mijn been! Een pleister, graag.'),r:'been',u:'pleister',v:['been','pleister']},
 {q:'sanne',d:T('Ik heb keelpijn. Mag ik een pil?'),r:'keel',u:'pil',v:['keel','pil','pijn']},
 {q:'daan',d:T('Au, mijn hand! Ik wil een pleister!'),r:'hand',u:'pleister',v:['hand','pleister']},
 {q:'els',d:T('Ik ben ziek. Mijn hoofd is zo warm!'),r:'hoofd',u:'thermometer',v:['hoofd','ziek','thermometer']},
 {q:'fatima',d:T('Ik heb buikpijn. Helpt een pil daartegen?'),r:'buik',u:'pil',v:['buik','pil','pijn']},
 {q:'mo',d:T('Ik heb te veel dozen gedragen. Nu doet mijn arm pijn. Een pleister, misschien?'),r:'arm',u:'pleister',v:['arm','pleister','pijn']},
 {q:'henk',d:T('O, mijn rug! Ik word oud. Een pil, alstublieft.'),r:'rug',u:'pil',v:['rug','pil']}],
// Capítulo 5: la agenda de la semana
agenda:[
 {q:'truus',d:T('Kan ik dinsdag komen?'),r:'dinsdag',v:['dinsdag','afspraak']},
 {q:'mo',d:T('Maandag moet ik werken. Woensdag kan ik wel.'),r:'woensdag',v:['woensdag','moeten']},
 {q:'joris',d:T('Donderdag rijd ik de hele dag. Kan het een dag later?'),r:'vrijdag',v:['vrijdag']},
 {q:'lotte',d:T('Ik kan alleen in het weekend, maar zondag niet.'),r:'zaterdag',v:['zaterdag','zondag']},
 {q:'anna',d:T('Is vrijdag vol? Dan kom ik een dag eerder.'),r:'donderdag',v:['donderdag']},
 {q:'kees',d:T('Dan neem ik de dag voor dinsdag.'),r:'maandag',v:['maandag']}]};
