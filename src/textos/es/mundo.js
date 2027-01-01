// El mundo en español: capítulos, lugares, recetas, tiendas, rivales y gramática
idioma('es',{
enfoques:{
vivir:['Vivir allí','Buscar piso, hacer papeles, conocer el barrio'],
trabajar:['Trabajar','Compañeros, reuniones, llegar a tiempo'],
colegas:['Colegas','Quedar, salir y charlar con amigos']},
// Capítulos: [título, de qué va, pista con la que termina]. El 7 cambia con el enfoque.
capitulos:{
1:['El pueblo','Saludar, pedir algo y contar hasta diez','Alguien está robando las palabras del pueblo. La pista lleva a casa de Els.'],
2:['La casa','Hablar de tu familia y de lo que tienes','El monstruo guardaba otra letra y un recibo del café de Sanne.'],
3:['Comer y comprar','Pedir en un café, preguntar precios y colores','Dentro del robot había una letra y un billete de tren.'],
4:['Moverse','Preguntar el camino, coger el tren y decir la hora','Al irse la nube cayó una letra y un sobre del ayuntamiento.'],
5:['Gestiones','Dar tus datos, pedir cita y decir qué te duele','Entre los papeles había una letra y una postal de la playa.'],
6:['Tiempo libre','Hablar del tiempo y contar lo que hiciste','El cangrejo escondía las últimas letras. Juntas forman WOORDEN: palabras. Ya sabes adónde ha ido el ladrón.'],
'7vivir':['Tu propia casa','Mudarte y dejar el piso a punto','Has recuperado todas las palabras. Klinkerdam vuelve a tener letreros, y ahora sabes leerlos.'],
'7trabajar':['La oficina','Tu primer día con el equipo','Has recuperado todas las palabras. Klinkerdam vuelve a tener letreros, y ahora sabes leerlos.'],
'7colegas':['La fiesta','Una noche con los amigos del pueblo','Has recuperado todas las palabras. Klinkerdam vuelve a tener letreros, y ahora sabes leerlos.']},
llegada:[
'Es de noche. El último autobús te deja en Klinkerdam. No sabes ni una palabra de holandés.',
'De pronto, las letras se despegan de los letreros y salen volando hacia el cielo.',
'Todas las palabras del pueblo desaparecen en la oscuridad.'],
// Interiores
lugares:{micasa:'Tu casa', els:'La casa de Els', aula:'La escuela', cafe:'El café de Sanne', modas:'La tienda de Lotte', momo:'La tienda de Mo', taller:'El taller de bicis', gemeente:'El ayuntamiento', consulta:'La consulta', playa:'La tienda de la playa', piso:'Tu piso nuevo', kantoor:'La oficina', feest:'La fiesta'},
// Dónde están las palabras de cada zona
pistas:{2:'en casa de Els', 3:'en la calle y en las tiendas de Winkelbeek', 4:'por las calles de Spoordrecht', 5:'en el ayuntamiento y la consulta', 6:'en la playa', '7vivir':'en tu piso', '7trabajar':'en la oficina', '7colegas':'en la fiesta'},
rivales:{gans:'el ganso', meeuw:'la gaviota', spin:'la araña', stof:'el monstruo de polvo', wesp:'la avispa', robot:'el robot', duif:'la paloma', wolk:'la nube de tormenta', mug:'el mosquito', draak:'el dragón de papel', kwal:'la medusa', krab:'el cangrejo', dief:'el ladrón de palabras'},
ingredientes:{kaas:'el queso', brood:'el pan', boter:'la mantequilla', bloem2:'la harina', melk:'la leche', ei:'el huevo', erwten:'los guisantes', wortel:'la zanahoria', worst:'la salchicha', appel:'la manzana', suiker:'el azúcar', aardappel:'la patata', kip:'el pollo', ui:'la cebolla', vis:'el pescado'},
// Recetas: [traducción, pista de cada paso]
recetas:{
tosti:['el sándwich caliente de queso',['Corta… ¿qué hay que cortar?','Ahora corta… ¿el qué?','Coge…','¿Qué hay que hacer con la tosti?']],
pannenkoek:['la tortita grande',['Coge… (en la cocina, «bloem» no es una flor: es harina)','Coge…','Coge…','¿Qué toca ahora?','¿Y para terminar?']],
erwtensoep:['la sopa de guisantes',['Corta…','¿Qué hay que hacer con los guisantes?','Coge…','¿Qué toca ahora?']],
appeltaart:['la tarta de manzana',['Corta…','Coge…','Coge…','¿Qué hay que hacer con la harina?','¿Y para terminar?']],
stamppot:['el puré con verdura',['Corta…','Corta…','¿Qué toca ahora?','Coge…','¿Y para terminar?']],
poffertjes:['las tortitas pequeñas',['Coge…','Coge…','Coge…','¿Qué toca ahora?','¿Y ahora?','Para terminar, coge…']],
kippensoep:['la sopa de pollo',['Corta…','Corta…','¿Qué hay que hacer con el pollo?','¿Y para terminar?']],
kibbeling:['el pescado frito',['Corta…','Coge…','Coge…','¿Y para terminar?']],
oliebol:['el buñuelo',['Coge…','Coge…','¿Qué toca ahora?','¿Y ahora?','Para terminar, coge…']]},
// Artículos de las tiendas
articulos:{
wafel:'Recuperas un corazón en un combate',
koffie:'Tu siguiente golpe vale doble',
'rec:appeltaart':'La receta de la tarta de manzana',
paraplu:'Para un golpe del rival',
hint:'Quita dos respuestas malas',
'rec:stamppot':'La receta del puré con verdura',
'ab:8':'El abrigo blanco',
'ab:9':'El abrigo azul oscuro',
'ab:10':'El abrigo naranja',
'ex:gorra':'La gorra azul',
'ex:sombrero':'El sombrero de paja',
'ex:capa':'La capa morada',
bici:'Tu bicicleta: vas mucho más rápido',
'col:#2f74d0':'La bici, en azul',
'col:#3fae5a':'La bici, en verde',
'col:#e87fa0':'La bici, en rosa',
'ex:sol':'Gafas de sol para tu personaje',
vlieger:'Una cometa para colgar en tu casa',
'rec:kibbeling':'La receta del pescado frito'},
// Opciones al crear el personaje
aspecto:{
peinado:{corto:'Corto', lado:'De lado', rizado:'Rizado', rapado:'Rapado', melena:'Melena', coleta:'Coleta', media:'Media melena', trenza:'Trenza', mono:'Moño'},
abajo:{vaquero:'Vaquero', negro:'Negro', falda:'Falda', corto:'Corto'},
extra:{nada:'Nada', gafas:'Gafas', gorro:'Gorro', cascos:'Cascos', mochila:'Mochila', flor:'Flor', gorra:'Gorra azul', sombrero:'Sombrero', capa:'Capa', sol:'Gafas de sol'}},
// Gramática: [título, explicación]
gramatica:{
2:['Mi, tu y los plurales','«Mijn» es mi y «jouw» es tu; no cambian nunca. Para el plural se añade casi siempre <b>-en</b> (boek, boeken) y a veces <b>-s</b> (tafel, tafels). En plural el artículo es siempre <b>de</b>: het boek, de boeken.'],
3:['Niet y geen','«Geen» niega cosas sin artículo o con «een»: ik wil <b>geen</b> soep. «Niet» niega lo demás: ik drink <b>niet</b>, het is <b>niet</b> duur. Para preguntar, el verbo va delante: <b>Wil je</b> koffie?'],
4:['El verbo va segundo y la hora','En una frase normal el verbo ocupa siempre el segundo sitio: <b>Vandaag ga</b> ik naar Utrecht. Y ojo con la hora: «half drie» no son las tres y media, son <b>las dos y media</b>, media hora antes de las tres.'],
5:['Poder, querer y tener que','Con «kunnen», «moeten», «mogen» y «willen» el otro verbo se va <b>al final</b> de la frase y no cambia: ik <b>moet</b> morgen <b>werken</b>.'],
6:['Contar lo que hiciste','El pasado se hace con «hebben» y un participio, casi siempre con <b>ge-</b>, al final: ik <b>heb</b> friet <b>gegeten</b>. Con «geweest» y verbos de ir a un sitio se usa «zijn»: ik <b>ben</b> in Utrecht <b>geweest</b>.'],
'7vivir':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.'],
'7trabajar':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.'],
'7colegas':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.']}
});
