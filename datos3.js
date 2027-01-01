// Textos del comienzo, historia, recetas, tiendas y mercado
const CIF=['nul','één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien','twintig'];
N.kiki={n:'Kiki'};N.willem={n:'Willem'};SMALL.kiki=['Hoi! Heb je al gezwommen?','¡Hola! ¿Ya te has bañado?'];SMALL.willem=['Fijn om hier te wonen.','Qué gusto vivir aquí.'];

// {a} se cambia por «a» u «o» según lo que elija el jugador
const LLEGADA=[['','Es de noche. El último autobús te deja en Klinkerdam. No sabes ni una palabra de holandés.'],['','De pronto, las letras se despegan de los letreros y salen volando hacia el cielo.'],['','Todas las palabras del pueblo desaparecen en la oscuridad.']];
const BIENVENIDA=[T('Hé, hallo! Gaat het?','¡Eh, hola! ¿Estás bien?','Una mujer mayor se te acerca y te habla. No entiendes nada.'),T('Wat ben je laat! Kom maar mee, hoor.','¡Qué tarde llegas! Anda, ven conmigo.','Te hace un gesto para que la sigas.')];
const PUERTA=[T('Kijk, dit is jouw huis.','Mira, esta es tu casa.','Señala la puerta que tenéis delante y luego a ti.'),T('Je mag hier slapen. Welterusten!','Puedes dormir aquí. ¡Buenas noches!','Te da una llave y junta las manos bajo la mejilla. Eso sí lo entiendes: a dormir.')];
// Al cerrar cada capítulo, De Tolk recibe un mensaje
const MENSAJE={1:T('Wie ben jij?','¿Quién eres?'),2:T('Stop met zoeken. Nu.','Deja de buscar. Ya.'),3:T('Ik weet waar je bent.','Sé dónde estás.'),4:T('Ik praat al jaren alleen met dit apparaat.','Llevo años hablando solo con este aparato.'),5:T('Ik heb De Tolk zelf gemaakt. Ik heet Willem.','De Tolk lo construí yo. Me llamo Willem.'),6:T('Ik was ook ooit nieuw hier. Niemand had geduld met mij.','Yo también fui nuevo aquí una vez. Nadie tuvo paciencia conmigo.')};
const FINAL=[T('Welkom? Dat heeft nog nooit iemand tegen me gezegd.','¿Bienvenido? Nadie me lo había dicho nunca.'),T('Ik wilde alleen de taal leren.','Yo solo quería aprender el idioma.'),T('Ik bewaarde een paar woorden. En toen nog een paar. En toen alles.','Guardé unas cuantas palabras. Y luego otras cuantas. Y luego todas.'),T('Hier zijn jullie woorden terug. Het spijt me.','Aquí tenéis vuestras palabras. Lo siento.'),Q('Dile que se quede:','Blijf bij ons!','¡Quédate con nosotros!','Ga weg!','¡Vete!','Le han dicho eso muchas veces.'),T('Meen je dat? Dank je wel. Heel graag.','¿Lo dices en serio? Muchas gracias. Con mucho gusto.')];

// Ingredientes: [artículo, palabra, español, precio]
const ING={kaas:['de','kaas','el queso',2],brood:['het','brood','el pan',2],boter:['de','boter','la mantequilla',2],bloem2:['de','bloem','la harina',2],melk:['de','melk','la leche',2],ei:['het','ei','el huevo',1],erwten:['de','erwten','los guisantes',2],wortel:['de','wortel','la zanahoria',1],worst:['de','worst','la salchicha',3],appel:['de','appel','la manzana',1],suiker:['de','suiker','el azúcar',1],aardappel:['de','aardappel','la patata',1],kip:['de','kip','el pollo',3],ui:['de','ui','la cebolla',1],vis:['de','vis','el pescado',3]};
const GESTO={snijden:['Cortar','Snijd'],bakken:['Freír u hornear','Bak'],koken:['Hervir','Kook'],roeren:['Remover','Roer']};
// Pasos: [frase, pista en español, respuesta: ingrediente o verbo]
const REC={
tosti:{a:'de',n:'tosti',es:'el sándwich caliente de queso',q:'kees',cap:1,ing:['brood','kaas','boter'],cura:2,
 d:[T('Ik heb zo’n honger! Maar ik weet het woord niet meer…','¡Tengo un hambre! Pero ya no me acuerdo de la palabra…'),T('Het is warm, met brood en gesmolten kaas.','Está caliente, y lleva pan y queso fundido.')],
 p:[['Snijd het brood.','Corta… ¿qué hay que cortar?','brood'],['Snijd de kaas.','Ahora corta… ¿el qué?','kaas'],['Pak de boter.','Coge…','boter'],['Bak de tosti.','¿Qué hay que hacer con la tosti?','bakken']]},
pannenkoek:{a:'de',n:'pannenkoek',es:'la tortita grande',q:'daan',cap:2,ing:['bloem2','melk','ei'],cura:2,
 d:[T('Mama maakt altijd iets heel lekkers. Hoe heet het ook alweer?','Mamá siempre hace una cosa muy rica. ¿Cómo se llamaba?'),T('Het is groot, rond en plat.','Es grande, redonda y plana.')],
 p:[['Pak de bloem.','Coge… (en la cocina, «bloem» no es una flor: es harina)','bloem2'],['Pak het ei.','Coge…','ei'],['Pak de melk.','Coge…','melk'],['Roer alles goed door.','¿Qué toca ahora?','roeren'],['Bak de pannenkoek.','¿Y para terminar?','bakken']]},
erwtensoep:{a:'de',n:'erwtensoep',es:'la sopa de guisantes',q:'henk',cap:2,ing:['erwten','wortel','worst'],cura:3,
 d:[T('In de winter maakte oma altijd iets lekkers. Maar wat?','En invierno la abuela siempre hacía algo rico. ¿Pero qué era?'),T('Het is warm en groen, met worst erin.','Está caliente, es verde y lleva salchicha.')],
 p:[['Snijd de wortel.','Corta…','wortel'],['Kook de erwten.','¿Qué hay que hacer con los guisantes?','koken'],['Pak de worst.','Coge…','worst'],['Roer de soep.','¿Qué toca ahora?','roeren']]},
appeltaart:{a:'de',n:'appeltaart',es:'la tarta de manzana',tienda:'sanne',cap:3,ing:['appel','bloem2','suiker','boter'],cura:3,
 p:[['Snijd de appel.','Corta…','appel'],['Pak de suiker.','Coge…','suiker'],['Pak de boter.','Coge…','boter'],['Roer de bloem.','¿Qué hay que hacer con la harina?','roeren'],['Bak de taart.','¿Y para terminar?','bakken']]},
stamppot:{a:'de',n:'stamppot',es:'el puré con verdura',tienda:'mo',cap:3,ing:['aardappel','wortel','worst'],cura:3,
 p:[['Snijd de aardappel.','Corta…','aardappel'],['Snijd de wortel.','Corta…','wortel'],['Kook alles gaar.','¿Qué toca ahora?','koken'],['Pak de worst.','Coge…','worst'],['Roer alles goed door.','¿Y para terminar?','roeren']]},
poffertjes:{a:'de',n:'poffertjes',es:'las tortitas pequeñas',q:'joris',cap:4,ing:['bloem2','melk','ei','suiker'],cura:3,
 d:[T('Na mijn werk neem ik altijd iets lekkers. Ik kom niet op de naam!','Después del trabajo siempre me tomo algo rico. ¡No me sale el nombre!'),T('Ze zijn klein, rond en lekker zoet.','Son pequeñas, redondas y muy dulces.')],
 p:[['Pak de bloem.','Coge…','bloem2'],['Pak de melk.','Coge…','melk'],['Pak het ei.','Coge…','ei'],['Roer alles goed door.','¿Qué toca ahora?','roeren'],['Bak de poffertjes.','¿Y ahora?','bakken'],['Pak de suiker.','Para terminar, coge…','suiker']]},
kippensoep:{a:'de',n:'kippensoep',es:'la sopa de pollo',q:'vos',cap:5,ing:['kip','wortel','ui'],cura:4,
 d:[T('Zelfs een dokter is weleens ziek. Dan eet ik altijd… eh…','Hasta una doctora se pone enferma. Entonces siempre como… eh…'),T('Het is warm, met kip en wortel.','Está caliente, y lleva pollo y zanahoria.')],
 p:[['Snijd de ui.','Corta…','ui'],['Snijd de wortel.','Corta…','wortel'],['Kook de kip.','¿Qué hay que hacer con el pollo?','koken'],['Roer de soep.','¿Y para terminar?','roeren']]},
kibbeling:{a:'de',n:'kibbeling',es:'el pescado frito',tienda:'kiki',cap:6,ing:['vis','bloem2','ei'],cura:4,
 p:[['Snijd de vis.','Corta…','vis'],['Pak het ei.','Coge…','ei'],['Pak de bloem.','Coge…','bloem2'],['Bak de vis.','¿Y para terminar?','bakken']]},
oliebol:{a:'de',n:'oliebol',es:'el buñuelo',q:'willem',cap:8,ing:['bloem2','melk','suiker'],cura:4,
 d:[T('Mijn eerste winter hier kreeg ik iets lekkers. Hoe heette het nou?','Mi primer invierno aquí me dieron una cosa muy rica. ¿Cómo se llamaba?'),T('Het is rond en warm, met poedersuiker.','Es redondo, está caliente y lleva azúcar glas.')],
 p:[['Pak de bloem.','Coge…','bloem2'],['Pak de melk.','Coge…','melk'],['Roer alles goed door.','¿Qué toca ahora?','roeren'],['Bak de oliebol.','¿Y ahora?','bakken'],['Pak de suiker.','Para terminar, coge…','suiker']]}};

// Tiendas. Cada artículo: [identificador, precio, dibujo, nombre holandés, qué es]
const TIENDA={
noor:{nl:'De kraam van Noor',l:[['wafel',3,'wafel','de stroopwafel','Recuperas un corazón en un combate'],['koffie',5,'koffie','de koffie','Tu siguiente golpe vale doble'],...Object.entries(ING).map(([k,v])=>['ing:'+k,v[3],k,v[0]+' '+v[1],v[2]+', para cocinar'])]},
sanne:{nl:'Het café van Sanne',l:[['wafel',3,'wafel','de stroopwafel','Recuperas un corazón en un combate'],['koffie',5,'koffie','de koffie','Tu siguiente golpe vale doble'],['rec:appeltaart',12,'appeltaart','het recept: appeltaart','La receta de la tarta de manzana']]},
mo:{nl:'De winkel van Mo',l:[['paraplu',6,'paraplu','de paraplu','Para un golpe del rival'],['hint',4,'tolk','de hint','Quita dos respuestas malas'],['rec:stamppot',12,'stamppot','het recept: stamppot','La receta del puré con verdura']]},
lotte:{nl:'De winkel van Lotte',l:[['ab:8',8,'jas:#f4f0ea','de witte jas','El abrigo blanco'],['ab:9',8,'jas:#2f3a5c','de donkerblauwe jas','El abrigo azul oscuro'],['ab:10',10,'jas:#e4702e','de oranje jas','El abrigo naranja'],['ex:gorra',6,'gorro:#1c4fa8','de blauwe pet','La gorra azul'],['ex:sombrero',9,'gorro:#f0d08a','de hoed','El sombrero de paja'],['ex:capa',14,'jas:#8a55ab','de cape','La capa morada']]},
fatima:{nl:'De fietsenmaker',l:[['bici',20,'bici:#e4572e','de fiets','Tu bicicleta: vas mucho más rápido'],['col:#2f74d0',5,'bici:#2f74d0','de blauwe fiets','La bici, en azul'],['col:#3fae5a',5,'bici:#3fae5a','de groene fiets','La bici, en verde'],['col:#e87fa0',5,'bici:#e87fa0','de roze fiets','La bici, en rosa']]},
kiki:{nl:'De strandwinkel',l:[['ex:sol',8,'zonnebril','de zonnebril','Gafas de sol para tu personaje'],['vlieger',10,'vlieger','de vlieger','Una cometa para colgar en tu casa'],['rec:kibbeling',14,'kibbeling','het recept: kibbeling','La receta del pescado frito']]}};
YO.abrigo.push('#f4f0ea','#2f3a5c','#e4702e');
Object.assign(YO.extra,{gorra:{hat:'#1c4fa8',hat2:'#153c82'},sombrero:{hat:'#f0d08a',hat2:'#c89a4e'},capa:{capa:'#8a55ab'},sol:{gafas:'#d8203c'}});
const NOMBRES={peinado:{corto:'Corto',lado:'De lado',rizado:'Rizado',rapado:'Rapado',melena:'Melena',coleta:'Coleta',media:'Media melena',trenza:'Trenza',mono:'Moño'},abajo:{vaquero:'Vaquero',negro:'Negro',falda:'Falda',corto:'Corto'},extra:{nada:'Nada',gafas:'Gafas',gorro:'Gorro',cascos:'Cascos',mochila:'Mochila',flor:'Flor',gorra:'Gorra azul',sombrero:'Sombrero',capa:'Capa',sol:'Gafas de sol'}};

// Mercado: cuatro misiones de Noor
const PLURAL={kaas:['stuk kaas','stukken kaas'],brood:['brood','broden'],appel:['appel','appels'],vis:['vis','vissen'],melk:['fles melk','flessen melk'],ei:['ei','eieren']};
const MERCADO={carteles:['Los carteles cambiados','Alle bordjes staan verkeerd! Wil jij ze goed zetten?','¡Todos los carteles están mal puestos! ¿Los colocas tú bien?'],puesto:['Atiende el puesto','Ik moet even weg. Wil jij de klanten helpen?','Tengo que irme un momento. ¿Atiendes tú a los clientes?'],cuenta:['La cuenta','Ik ben niet zo goed in rekenen. Hoeveel is het samen?','No se me da muy bien calcular. ¿Cuánto es todo junto?'],ganso:['El ganso del mercado','Hé! Die gans pikt mijn brood weer!','¡Eh! ¡Ese ganso me está robando el pan otra vez!']};
