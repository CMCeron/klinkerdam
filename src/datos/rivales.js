// Rivales: [nombre, vida, lo que dice]
// FOE queda como [nombre, traducción, vida, frase, traducción de la frase]
const FOE={
gans:['de gans',4,'Gak! Gak!'],
meeuw:['de meeuw',7,'Dat is van mij!'],
spin:['de spin',5,'Kom maar in mijn web!'],
stof:['het stofmonster',8,'Ik hou van rommel!'],
wesp:['de wesp',5,'Zzz! Is dat taart?'],
robot:['de robot',9,'Betalen! Nu!'],
duif:['de duif',5,'Roekoe! Heb je brood?'],
wolk:['de stormwolk',10,'Vandaag rijdt er niets!'],
mug:['de mug',5,'Ik heb honger!'],
draak:['de papierdraak',11,'Vul dit formulier in!'],
kwal:['de kwal',5,'Pas op!'],
krab:['de krab',11,'Dit is míjn strand!'],
dief:['de woordendief',14,'Alle woorden zijn van mij!']};
for(const k in FOE){const[n,v,f]=FOE[k];FOE[k]=[n,TXT.rivales[k],v,f,dic(f)]}
// Letras que se ganan al cerrar cada capítulo
const LET=['W','O','O','R','D','EN'];
