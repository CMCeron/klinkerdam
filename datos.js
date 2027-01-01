// Vocabulario: id: [artículo, palabra, español, pronunciación aproximada, frase, traducción, zona]
const W={
huis:['het','huis','la casa','háuis','Dit is mijn huis.','Esta es mi casa.',0],
fiets:['de','fiets','la bicicleta','fits','Ik heb een fiets.','Tengo una bicicleta.',0],
boom:['de','boom','el árbol','bóom','De boom is groot.','El árbol es grande.',0],
hond:['de','hond','el perro','jont','De hond is lief.','El perro es cariñoso.',0],
kat:['de','kat','el gato','kat','De kat slaapt.','El gato duerme.',0],
bloem:['de','bloem','la flor','blum','De bloem is rood.','La flor es roja.',0],
bank:['de','bank','el banco','bank','Ik zit op de bank.','Estoy sentado en el banco.',0],
lantaarn:['de','lantaarn','la farola','lantáarn','De lantaarn is aan.','La farola está encendida.',0],
eend:['de','eend','el pato','éent','De eend zwemt.','El pato nada.',0],
water:['het','water','el agua','uáater','Het water is koud.','El agua está fría.',0],
bord:['het','bord','el letrero','bort','Ik lees het bord.','Leo el letrero.',0],
brug:['de','brug','el puente','brüj','Ik loop over de brug.','Camino por el puente.',0],
molen:['de','molen','el molino','móole','De molen draait.','El molino gira.',1],
school:['de','school','la escuela','sjóol','Ik ga naar school.','Voy a la escuela.',1],
kaas:['de','kaas','el queso','káas','Ik eet kaas.','Como queso.',1],
brood:['het','brood','el pan','bróot','Het brood is warm.','El pan está caliente.',1],
appel:['de','appel','la manzana','ápel','Ik eet een appel.','Como una manzana.',1],
vis:['de','vis','el pescado','fis','De vis is vers.','El pescado es fresco.',1],
melk:['de','melk','la leche','melk','Ik drink melk.','Bebo leche.',1],
ei:['het','ei','el huevo','éi','Ik wil een ei.','Quiero un huevo.',1],
koe:['de','koe','la vaca','ku','De koe eet gras.','La vaca come hierba.',1],
schaap:['het','schaap','la oveja','sjáap','Het schaap is wit.','La oveja es blanca.',1],
boot:['de','boot','el barco','bóot','De boot is klein.','El barco es pequeño.',1],
tulp:['de','tulp','el tulipán','tülp','De tulp is geel.','El tulipán es amarillo.',1]};
const NUM=[['één','uno','éen'],['twee','dos','tuée'],['drie','tres','dri'],['vier','cuatro','fir'],['vijf','cinco','féif'],['zes','seis','ses'],['zeven','siete','séefe'],['acht','ocho','ajt'],['negen','nueve','néeje'],['tien','diez','tin']];
const PHR=[['Hallo!','¡Hola!',1],['Ik ben Truus.','Soy Truus.',1],['Welkom!','¡Te doy la bienvenida!',1],['Dank je wel!','¡Muchas gracias!',3],['Ja','Sí',3],['Nee','No',3],['Waar is de kat?','¿Dónde está el gato?',3],['Dag!','¡Buenas! / ¡Adiós!',5],['Tot ziens!','¡Hasta luego!',5],['Goedemorgen!','¡Buenos días!',6],['Ik wil graag kaas.','Quisiera queso.',8],['alsjeblieft','por favor',8],['Gefeliciteerd!','¡Felicidades!',10]];

// Vecinos
const N={truus:{n:'Truus',x:304,y:500},kees:{n:'Kees',x:282,y:392},noor:{n:'Noor',x:296,y:252},anna:{n:'Anna',x:196,y:206}};

// Diálogos: [neerlandés, español, gesto] habla el vecino, siempre en neerlandés; el español es la traducción literal de De Tolk y el gesto es lo que ves mientras aún no lo tienes.
// {q, o:[[neerlandés, español, por qué no]]} elige el jugador (la 1ª es la buena). {tolk:1} entrega De Tolk. {a}: a/o; {n}: nombre.
const D={
hola:[['Goedemorgen! Heb je goed geslapen?','¡Buenos días! ¿Has dormido bien?','Truus te sonríe y te pregunta algo. No entiendes ni una palabra.'],['Kijk, dit is voor jou. Het heet De Tolk.','Mira, esto es para ti. Se llama De Tolk.','Te pone en la mano un aparato con pantalla y te señala el botón.'],{tolk:1},
 ['Zo. Versta je me nu?','Ya está. ¿Ahora me entiendes?'],{q:'Dile que sí y dale las gracias:',o:[['Ja, dank je wel!','¡Sí, muchas gracias!'],['Nee, tot ziens!','¡No, hasta luego!','Aún no te vayas.']]},
 ['Mooi! Ik ben Truus. En wie ben jij?','¡Qué bien! Yo soy Truus. ¿Y tú quién eres?'],{q:'Preséntate:',o:[['Ik ben {n}.','Soy {n}.'],['Ik ben Truus.','Soy Truus.','Truus es ella.']]},
 ['Leuk je te ontmoeten!','¡Me alegro de conocerte!'],['Er is vannacht iets raars gebeurd. Alle woorden zijn weg!','Esta noche ha pasado algo raro. ¡Han desaparecido todas las palabras!'],['Kijk maar naar de borden. Ze zijn helemaal leeg.','Mira los letreros. Están completamente vacíos.'],['Help je ons zoeken?','¿Nos ayudas a buscar?'],{q:'Acepta:',o:[['Ja, natuurlijk!','¡Sí, claro!'],['Nee, dank je.','No, gracias.','Así le dices que no.']]},
 ['Wat lief! Begin maar met de fiets, hier naast het huis.','¡Qué amable! Empieza por la bicicleta, aquí al lado de la casa.']],
gracias:[['Zes woorden al! Wat knap!','¡Ya van seis palabras! ¡Qué bien!'],{q:'Dale las gracias:',o:[['Dank je wel!','¡Muchas gracias!'],['Goedemorgen!','¡Buenos días!','Eso es para saludar.']]},['Eens kijken wat je nog weet. Ik vraag, jij zoekt.','A ver qué recuerdas. Yo pregunto y tú buscas.'],{q:'Dile que vale:',o:[['Is goed!','¡Vale!'],['Nee, dank je.','No, gracias.','Así le dices que no.']]}],
puente:[['Hoi! Ik ben Kees. Ik werk hier bij de brug.','¡Hola! Soy Kees. Trabajo aquí, en el puente.'],['Wil je naar de overkant? Dan moet je eerst de woorden kennen.','¿Quieres ir al otro lado? Entonces primero tienes que saber las palabras.']],
faltan:[['Je mist er nog een paar. Kom straks maar terug!','Todavía te faltan algunas. ¡Vuelve luego!']],
prueba:[['Zullen we het proberen?','¿Lo intentamos?']],
cruza:[['Goed zo! Loop maar door.','¡Muy bien! Pasa, pasa.'],{q:'Despídete:',o:[['Tot ziens!','¡Hasta luego!'],['Hallo!','¡Hola!','Eso es para saludar.']]},['Doei! Fijne dag nog!','¡Adiós! ¡Que tengas un buen día!']],
mercado:[['Goedemorgen! Stukje kaas proeven?','¡Buenos días! ¿Quieres probar un trocito de queso?'],{q:'Salúdala:',o:[['Goedemorgen!','¡Buenos días!'],['Welterusten!','¡Que duermas bien!','Eso se dice al irse a la cama.']]},['Ik ben Noor. Ik sta hier elke dag op de markt.','Soy Noor. Estoy aquí en el mercado todos los días.'],['Kijk rustig rond en kom straks even terug.','Mira con calma y vuelve luego un momento.']],
pedir:[['Zeg het maar!','¡Dime! ¿Qué te pongo?'],{q:'Pide queso con educación:',o:[['Ik wil graag kaas, alsjeblieft.','Quisiera queso, por favor.'],['Kaas! Nu!','¡Queso! ¡Ya!','Se entiende, pero suena muy mal.']]},['Alsjeblieft! Zeg, het is druk. Kun je me even helpen?','¡Aquí tienes! Oye, hay mucha gente. ¿Me ayudas un momento?']],
escuela:[['Hoi! Welkom op school. Ik ben juf Anna.','¡Hola! Te doy la bienvenida a la escuela. Soy la maestra Anna.'],['Ik heb een kleine toets voor je. Je kunt het, hoor!','Tengo un pequeño examen para ti. ¡Seguro que puedes!']]};
const SMALL={truus:['Lekker weertje, hè?','Qué buen tiempo, ¿eh?'],kees:['Alles rustig op het water.','Todo tranquilo en el agua.'],noor:['Alles is vers vandaag!','¡Hoy está todo fresco!'],anna:['Hoi! Lekker aan het leren?','¡Hola! ¿Qué tal va ese estudio?']};
const FIND1=[['kat','Waar is de kat?','¿Dónde está el gato?'],['fiets','Waar is de fiets?','¿Dónde está la bicicleta?'],['boom','Waar is de boom?','¿Dónde está el árbol?'],['eend','Zie jij de eend?','¿Ves el pato?']];
const FIND2=[['kaas','Mag ik een stukje kaas?','¿Me pones un trozo de ___?'],['brood','Ik wil graag een brood.','Quisiera un ___.'],['appel','Doe mij maar een appel.','A mí ponme una ___.'],['vis','Heb je ook verse vis?','¿Tienes también ___ fresco?']];
