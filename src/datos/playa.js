// Capítulo 6: la canción de Bram y lo que hizo ayer cada uno
// En la canción faltan las palabras entre corchetes
const CANCION=[
[T('De zon is warm, de zee is blauw,'),T('wij [zingen] een liedje, speciaal voor jou.'),T('Wij [dansen] samen op het strand'),T('en [spelen] met een bal in het zand.')],
[T('Wij [zwemmen] ver, wij [lachen] veel,'),T('tot ik pijn heb in mijn keel.'),T('Nu ben ik [moe], maar ook zo [blij],'),T('want jij zingt lekker mee met mij!')]];
// Lo que se oye: la frase entera
const sinCorchetes=s=>s.replace(/[[\]]/g,'');
// Quién hizo qué: cada uno cuenta lo suyo, y a veces lo de otro. Sobra la tarta.
const AYER={cartas:['gitaar','kassa','vlieger','ijs','taart'],
gente:[
 {q:'bram',d:T('Ik heb de hele dag gitaar gespeeld. Ik heb niets gegeten.'),r:'gitaar',v:['gespeeld','gegeten']},
 {q:'sem',d:T('Ik ben in een winkel geweest. En Kiki? Die werkt altijd!'),r:'vlieger',v:['geweest','altijd']},
 {q:'kiki',d:T('Ik heb gisteren gewerkt. Sem heeft iets leuks gekocht, voor de wind!'),r:'kassa',v:['gewerkt','gekocht']},
 {q:'sofie',d:T('Ik heb een ijsje gegeten en de zee gezien. Taart? Nooit!'),r:'ijs',v:['gezien','nooit']}],
mal:T('Nee, dat klopt niet. Luister nog eens goed!'),bien:T('Klopt! Maar wie heeft de taart dan gegeten?')};
