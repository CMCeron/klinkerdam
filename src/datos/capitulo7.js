// Capítulo 7: contestar a la gente y lo que se paga en cada enfoque
// q: quién habla; d: lo que dice; o: lo que puedes contestar; r: cuál es la buena; v: palabras que se practican
const SIGUE_=T('Gezellig! Blijf lekker.'),VETE_=T('Tot ziens! Kom goed thuis.');
const CONTESTA={
// Trabajar: los mensajes de la mañana
correo:[
 {q:'wit',d:T('Wanneer begint het project?'),o:[T('Het project begint maandag.'),T('Het project is in de lift.'),T('Het project heet Karin.')],r:0,v:['project','beginnen']},
 {q:'fatima',d:T('Ik heb een vraag: hoe laat eindigt de vergadering?'),o:[T('Om half vier.'),T('Met melk, graag.'),T('Naast de printer.')],r:0,v:['eindigen','vraag']},
 {q:'sem',d:T('De klant zoekt een nieuwe naam. Heb jij een idee?'),o:[T('Ja, ik heb een goed idee!'),T('Ja, ik heb een oude muis!'),T('Nee, ik ben geen klant.')],r:0,v:['idee','klant']},
 {q:'karin',d:T('De klant wacht al drie dagen op een antwoord!'),o:[T('Sorry! Ik bel hem nu.'),T('Lekker! Met kaas, graag.'),T('Ja, drie dagen is snel.')],r:0,v:['antwoord','klant']},
 {q:'karin',d:T('Wat staat er vandaag op de planning?'),o:[T('Eerst de vergadering, dan het project.'),T('Een kop koffie en een koekje.'),T('Gisteren, om negen uur.')],r:0,v:['planning','project']}],
// Colegas: quién se queda y quién se va
gasten:[
 {q:'sem',d:T('Ik moet morgen vroeg werken. Waar is mijn jas?'),r:1,v:['weggaan','gast']},
 {q:'bram',d:T('Naar huis? Nee hoor, morgen kan ik uitslapen!'),r:0,v:['uitslapen','blijven']},
 {q:'kiki',d:T('Gisteravond was ik ook al zo laat. Ik ben echt moe.'),r:1,v:['gisteravond','weggaan']},
 {q:'sofie',d:T('Wat een tof feest! Ik wil straks nog meezingen.'),r:0,v:['tof','meezingen']},
 {q:'lotte',d:T('Nog één grap, en dan neem ik de laatste trein.'),r:1,v:['grap','weggaan']},
 {q:'els',d:T('De laatste trein is al weg! Mag ik hier slapen?'),r:0,v:['blijven','gast']}].map(x=>({...x,o:[SIGUE_,VETE_]}))};
// Lo que se paga. cifra: el número que hay que entender. Si no te llega, no pasa nada: se sigue sin pagar
const PAGOS={
borg:{q:'ria',n:50,cifra:'vijftig',d:T('Dan krijg ik nog vijftig munten voor de borg.')},
taart:{q:'karin',n:50,cifra:'vijftig',d:T('Taart voor het hele team, dat is vijftig munten.')},
rondje:{q:'jip',n:50,cifra:'vijftig',d:T('Een rondje voor iedereen, dat is vijftig munten.')}};
