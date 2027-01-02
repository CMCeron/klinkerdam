// Menús, avisos y preguntas en español.
// Algunos textos son funciones porque llevan un número o un nombre: así cada idioma ordena la frase y hace los plurales a su manera.
idioma('es',{
// Cambia {a}, {el} y {n} según el personaje: «Eres nuev{a}», «{el} nuev{a}», «Soy {n}»
genero:(s,chica,nombre)=>s.replace(/\{a\}/g,chica?'a':'o').replace(/\{el\}/g,chica?'la':'el').replace('{n}',nombre||(chica?'la nueva vecina':'el nuevo vecino')),
// Quita el artículo de una traducción: «la casa» es «casa»
sinArticulo:s=>s.replace(/^(el|la|los|las|un|una) /i,''),
portada:{
mapa:'El mapa del juego. Muévete con las flechas, pulsa espacio para hablar o entrar y T para traducir.',
lema:'Alguien ha robado las palabras del pueblo. Recupéralas y aprende holandés desde cero.',
jugar:'Jugar',continuar:'Continuar',nueva:'Partida nueva',ayuda:'Toca un sitio para caminar hasta allí, o arrastra el dedo.',
deCero:'¿Empezar de cero?',seBorra:'Se borran las palabras, las monedas y los capítulos de esta partida.',borrar:'Borrar y empezar',conservar:'Seguir con la mía'},
comun:{
escuchar:'Escuchar',seguir:'Seguir',siguiente:'Siguiente',anterior:'Anterior',volver:'Volver',salir:'Salir',saltar:'Saltar',guardar:'Guardar',listo:'Listo',cerrar:'Cerrar',cancelar:'Cancelar',ahoraNo:'Ahora no',
si:'Sí',no:'No',bien:'¡Bien!',tu:'Tú',hueco:'palabra que falta',
de:(n,total)=>`${n} de ${total}`,suena:p=>`Suena «${p}»`},
// Botones de arriba y de abajo
accion:{
monedas:'Monedas y mochila',menu:'Menú',
hablar:'Hablar',retar:'Retar',viajar:'Viajar',entrar:'Entrar',cocina:'Cocinar',nevera:'Abrir',recetas:'Recetas',espejo:'Mirarte',retos:'Retos',
coger:'Coger',dejar:'Dejar',traducir:'Traducir',recordar:'Recordar',esEsto:'¡Es esto!'},
objetivo:{
salir:'Sal a la calle por la puerta de abajo',ganso:'Busca al ganso entre los puestos del mercado',
terminada:'Has terminado la historia. Quedan retos, recetas y otros enfoques',bien:'¡Muy bien!',
habla:quien=>`Habla con ${quien}`,bici:'Acércate a la bicicleta y pulsa Traducir',
pueblo:'Traduce cosas del pueblo',canal:'Traduce cosas de este lado del canal',nuevas:donde=>'Traduce cosas nuevas'+(donde?': '+donde:''),
busca:que=>`Busca: ${que}`,quedan:s=>s?`Te quedan ${s} segundos.`:'Se ha hecho tarde, pero sigue.',
lleva:quien=>`Lleva la comida a ${quien}`,cocina:falta=>'Cocínala en tu casa'+(falta.length?'. Te falta: '+falta.join(', '):'')},
avisos:{
seApagan:'Hay palabras que se te están olvidando. Busca el globo con la interrogación.',
palabras:(n,quien)=>`¡${n} palabras! Sigue con ${quien}.`,
buscaLoPedido:'Busca lo que te han pedido. Mira arriba si no te acuerdas.',
sinTolk:'No sabes cómo se llama esto. Todavía no tienes traductor.',acercateBusca:'Acércate a lo que buscas.',acercate:'Acércate más a algo para traducirlo.',
sinVoz:'No se ha podido cargar esta voz. Comprueba la conexión y prueba otra vez.',
stroopwafel:(n,nl,es,suena)=>`${n} ${nl}: ${es}. Suena «${suena}». Te guardas el stroopwafel.`,
crecido:'¡El juego ha crecido! Tus palabras siguen contigo.',yaEsDeDia:'Ya es de día. Estás list{a} para salir.'},
tolk:{
nueva:'¡Palabra nueva!',olvidada:'Se te está olvidando',recordada:'¡Te acuerdas! Una moneda.',conocida:'Ya la conoces',oirFrase:'Oír la frase',esoEs:'¡Eso es!',noEs:(nl,es)=>`Dat is ${nl}. Eso es ${es}.`,
objeto:'Objeto nuevo',explica:'«El intérprete». Traduce lo que dice la gente y las cosas que ves. Acércate a algo y pulsa «Traducir».',encender:'Encenderlo'},
// Lo que ofrece un vecino: [título, explicación]
vecinos:{
comprar:'Comprar',deNoor:'Stroopwafels, café e ingredientes',mercado:['Ayudar en el mercado','Misiones con premio'],repaso:['Repasar 8 palabras','Las que llevas más tiempo sin ver'],enfoque:'Cambiar de enfoque',adios:'Adiós'},
puertas:{winkelbeek:'El camino a Winkelbeek se abre en el capítulo 3.',enfoque:'Esta puerta es de otro enfoque o de más adelante.',cerrada:'Todavía no puedes entrar aquí.'},
tren:{
noCircula:'Los trenes no circulan todavía: los carteles están en blanco.',masAdelante:'Podrás viajar en tren a partir del capítulo 4.',adonde:'¿Adónde quieres ir?',aqui:'Estás aquí',sinDuinzand:'El tren a Duinzand no sale todavía.',
pueblos:{klinkerdam:'El canal, el mercado y tu casa',winkelbeek:'Las tiendas',spoordrecht:'La ciudad',duinzand:'La playa'}},
tiendas:{
yaTienes:'Eso ya lo tienes.',sinBici:'Primero necesitas la bici.',yaEnCesta:'Eso ya lo llevas.',unColor:'Solo puedes elegir un color.',
tienes:n=>`Tienes ${n} ${n==1?'moneda':'monedas'}. Gana más con retos, combates y misiones.`,mejorNo:'Mejor no',cifra:(nl,n)=>`«${nl}» es ${n}.`,
paraCocinar:es=>es+', para cocinar',enCasa:'Ya está en tu casa de Klinkerdam.',
pides:{wafel:'un stroopwafel',koffie:'un café',kaas:'un trozo de queso',brood:'un pan',boter:'un paquete de mantequilla',bloem2:'un paquete de harina',melk:'una botella de leche',ei:'un huevo',erwten:'una bolsa de guisantes',wortel:'una zanahoria',worst:'una salchicha',appel:'una manzana',suiker:'un paquete de azúcar',aardappel:'una patata',kip:'un trozo de pollo',ui:'una cebolla',vis:'un trozo de pescado',
appeltaart:'la receta de la tarta de manzana',paraplu:'un paraguas',tolk:'una pista',plant:'una planta',lamp:'una lámpara',klok:'un reloj',televisie:'un televisor',stamppot:'la receta del puré con verdura','jas:#f4f0ea':'el abrigo blanco','jas:#2f3a5c':'el abrigo azul oscuro','jas:#e4702e':'el abrigo naranja','gorro:#1c4fa8':'la gorra azul','gorro:#f0d08a':'el sombrero','jas:#8a55ab':'la capa',
'bici:#e4572e':'la bici','bici:#2f74d0':'la bici azul','bici:#3fae5a':'la bici verde','bici:#e87fa0':'la bici rosa',zonnebril:'unas gafas de sol',vlieger:'una cometa',kibbeling:'la receta del pescado frito'},
// Qué significa solo la palabra, cuando pedirla es decir algo más
palabras:{appeltaart:'tarta de manzana',stamppot:'puré con verdura',kibbeling:'pescado frito','jas:#f4f0ea':'blanco','jas:#2f3a5c':'azul oscuro','jas:#e4702e':'naranja','gorro:#1c4fa8':'una gorra','gorro:#f0d08a':'un sombrero','jas:#8a55ab':'una capa','bici:#e4572e':'una bici','bici:#2f74d0':'azul','bici:#3fae5a':'verde','bici:#e87fa0':'rosa',bel:'un timbre',band:'un neumático'},
meDa:que=>`¿Me das ${que}, por favor?`,sonMonedas:n=>n==1?'Es una moneda.':'Traduce el número y paga.',
toca:'Toca lo que quieras comprar.',completa:precio=>`¿Qué palabra falta? Cuesta ${precio}.`,esOtra:(nl,es)=>`«${nl}» es ${es}.`,
aLaCesta:(que,lugar)=>`Lleva ${que} a ${lugar=='cesta'?'tu cesta':'la '+lugar}.`,cestaLlena:'No te cabe nada más. Paga antes de seguir.',mucho20:quien=>`${quien} cobra hasta veinte monedas de una vez. Paga antes de seguir.`,
devuelve:lugar=>`Toca algo de la ${lugar} para devolverlo.`,devuelto:que=>`Devuelves ${que}.`,
pagar:'Pagar',yaEsta:'Ya está',volver:'Seguir mirando',
monedas:'Lleva monedas al platillo. Tócalas para recogerlas.',hasPuesto:nl=>`Has puesto <b lang="nl">${nl}</b>.`,moneda:n=>`Moneda de ${n}`,enPlatillo:n=>`Recoger la moneda de ${n}`,
faltaDinero:'No te quedan más monedas.',gracias:'¡Cuenta justa!',llevas:'Te llevas',mochila:'Guardar en la mochila',mas:'Más cosas',teclado:'Con teclado: flechas para elegir y espacio para coger.'},
// Servir en el café (capítulo 3)
cafe:{
servir:'Servir',que:'Toca lo que le das de tu bandeja:',met:'con leche',zonder:'sin leche',voy:'¡Marchando!',llena:'No te cabe nada más en la bandeja. Lleva algo o devuélvelo a la barra.',dejas:que=>`Dejas ${que}.`,propina:n=>`Propina: ${n} ${n==1?'moneda':'monedas'}.`,
objetivo:(n,total,lleva)=>`Clientes: ${n} de ${total}. `+(lleva.length?`Llevas ${lleva.join(', ')}`:'Pregúntales qué quieren y cógelo de la barra')},
// Encargos de Sanne y de Lotte (capítulo 3)
recados:{
pagaTarta:'Sanne te paga la tarta: 5 monedas.',lista:'La lista de Sanne',dinero:cuanto=>`Para todo tienes ${cuanto}.`,toca:'Toca algo para preguntar cuánto cuesta.',
cosas:{'de nieuwe lamp':'una lámpara nueva','de oude lamp':'una lámpara vieja','de mooie stoel':'una silla bonita','de oude stoel':'una silla vieja','de grote klok':'un reloj grande','de kleine klok':'un reloj pequeño'},
miraLista:'Vuelve a leer la lista de Sanne.',miraPrecios:'Te has pasado. Cambia algo por otra cosa más barata.',cifras:'<b lang="nl">twaalf</b> es 12, <b lang="nl">twintig</b> es 20, <b lang="nl">vijftig</b> es 50 y <b lang="nl">honderd</b> es 100.',
elige:'Elige un color y toca la prenda.',antesColor:'Elige primero un color.',tocaPrenda:'Ahora toca la prenda.',es:(nl,es)=>`Busca «${nl}»: ${es}.`},
// Encargos en el mapa: llevar y dejar cosas
llevar:{
manosLlenas:'Ya llevas algo. Déjalo primero en su sitio.',noAqui:que=>`Aquí no va: esto es ${que}. Mira arriba lo que te han dicho.`,entregado:'¡En su sitio!',vuelve:quien=>`¡Listo! Vuelve con ${quien}`,
faltan:n=>n==1?'Queda una cosa fuera de su sitio':`Quedan ${n} cosas fuera de su sitio`,llevas:(que,quien)=>`Llevas ${que}. Habla con ${quien}`},
tekening:{ayuda:'Elige una palabra y toca en el dibujo lo que nombra.',no:'Ahí va otra palabra.',lista:'¡El dibujo ya tiene todas sus palabras!'},
// Entender una frase y señalar en un dibujo
senalar:{
sitio:n=>`Sitio ${n}`,
ayuda:{raadsel:'Toca en el dibujo lo que ve Anna.',foto:'Toca en la foto a la persona de la que habla.',mesa:'Toca la tortita que pide.',trenes:'Toca el tren de su maleta. En el reloj, la aguja roja marca la hora.',cura:'Coge lo que necesita y toca dónde le duele.',agenda:'Toca el día que le viene bien.'},
no:{raadsel:'No es eso lo que ve.',foto:'No es esa persona.',mesa:'Esa no es la que ha pedido.',trenes:'Ese no es su tren.',cura:'Ahí no le duele.',agenda:'Ese día no le viene bien.'},
pista:(nl,es)=>`Pista: <b lang="nl">${nl}</b> es ${es}.`,ayudaMano:'Ahora toca dónde le duele.',antesMano:'Primero coge algo de la bandeja.',noMano:'El sitio es ese, pero ha pedido otra cosa.'},
papeleo:{ayuda:'Escucha todo lo que dice, toca una casilla y elige el dato.',repasa:'Repasa las casillas en rojo.',entregar:'Entregar',mas:(n,total)=>`¿Qué más? (${n} de ${total})`},
cancion:{estrofa:(n,total)=>`Estrofa ${n} de ${total}`,oir:n=>`Oír el verso ${n}`,ayuda:'Toca un verso para oírlo y pon las palabras que faltan, en orden.',cantar:'¡A cantar!',todos:'¡Todos a cantar!',no:'Hay una palabra que no encaja. Escucha el verso otra vez.',pista:(nl,es)=>`Pista: aquí va <b lang="nl">${nl}</b>, ${es}.`},
contestar:{correo:'¿Qué contestas?',gasten:'¿Qué le dices?',no:'No encaja con lo que ha dicho.',es:(nl,es)=>`<b lang="nl">${nl}</b> ${es}`},
pagar:{puesto:n=>`Pones: ${n}`,moneda:n=>n==1?'Añadir 1 moneda':`Añadir ${n} monedas`,ayuda:n=>`Escucha cuánto es y pon esa cantidad. Te quedan ${n}.`,pagar:'Pagar',poco:'Eso es poco.',mucho:'Eso es demasiado.',pista:(nl,n)=>`<b lang="nl">${nl}</b> es ${n}.`},
ayer:{pregunta:quien=>`¿Qué hizo ${quien} ayer?`,cartas:{gitaar:'Tocar la guitarra',kassa:'Trabajar en la tienda',vlieger:'Comprar una cometa',ijs:'Comer un helado',taart:'Comerse la tarta'}},
mercado:{
misiones:{carteles:'Los carteles cambiados',puesto:'Atiende el puesto',cuenta:'La cuenta',ganso:'El ganso del mercado'},
premio:'Cada misión da 5 monedas, y un ingrediente la primera vez.',hecha:'Hecha. Se puede repetir',hechaSinPremio:'Hecha. Puedes repetirla sin premio',recibes:(n,ademas)=>`Recibes ${n} monedas${ademas?' y '+ademas:''}.`,
noEsEso:'No es eso. Prueba otra vez.',queCartel:'¿Qué cartel va en este puesto?',cartelBien:nl=>`Cartel en su sitio: <b lang="nl">${nl}</b>.`,
quePide:'¿Qué te pide?',esoEs:nl=>`Eso es, <b lang="nl">${nl}</b>.`,cuantos:'¿Cuántos?',cifra:(nl,n)=>`<b lang="nl">${nl}</b> es ${n}.`,cuantoCobras:'¿Cuánto cobras en total?'},
cocina:{
verbos:{snijden:'Cortar',bakken:'Freír u hornear',koken:'Hervir',roeren:'Remover',stampen:'Machacar'},
favorita:'¿Cuál es su comida favorita?',noParece:'No parece eso. Mira otra vez las pistas.',
apuntas:(nl,ingredientes,tosti)=>`Tiene que ser <b lang="nl">${nl}</b>. Te apuntas la receta: ${ingredientes.join(', ')}. ${tosti?'La mantequilla está en la nevera de tu casa.':'Los ingredientes se compran en el mercado de Noor.'}`,
asiSeLlama:plato=>`¡${plato}! ¡Sí, así se llama! ¡Muchas gracias!`,premio:'Te quedas la receta y 10 monedas.',
cocinaEnCasa:(plato,falta)=>`Cocina en tu casa ${plato}${falta.length?'. Te falta: '+falta.join(', '):''}.`,
enNevera:'En la nevera hay',mantequilla:'la mantequilla. Te la guardas.',sinIngredientes:'No te queda ningún ingrediente. Se compran en el mercado de Klinkerdam.',
misRecetas:(n,platos)=>`Mis recetas: ${n} de 9. Puedes llevar 3 platos a la vez (tienes ${platos}).`,devuelve:(plato,n)=>`${plato}. Devuelve ${n} corazones`,
seVende:donde=>`Se vende en ${donde}`,noRecuerda:quien=>`${quien} no recuerda el nombre`,ninguna:'Todavía no conoces ninguna receta.',
otroVerbo:(nl,es)=>`Eso es para «${nl}», ${es.toLowerCase()}.`,otroIngrediente:(nl,es)=>`Eso es «${nl}», ${es}.`,
resultado:['Se puede comer','¡Te ha salido muy bien!','¡Te ha salido de maravilla!'],estrellas:n=>`${n} de 3 estrellas`,record:'¡Tu mejor plato hasta ahora!',
// Al terminar un paso, de peor a mejor
notas:['Puede salir mejor','¡Bien hecho!','¡Perfecto!'],queCoges:'Lee la frase y toca lo que pide.',teclado:'Con teclado: mantén pulsado espacio.',
// Cómo se hace cada minijuego
gestos:{
cortar:'Recorre la línea de puntos, de arriba abajo.',pelar:'Frota la piel hasta que no quede nada.',untar:'Frota el pan para cubrirlo de mantequilla.',
colocar:'Arrastra cada loncha hasta el centro del pan.',echar:'Arrástralo hasta su sitio y suéltalo.',verter:'Mantén pulsado para echar. Suelta al llegar a la línea.',
romper:'Toca cuando la flecha esté en la zona verde.',remover:'Remueve en círculos, sin prisa.',voltear:'Espera a que se dore y desliza hacia arriba para darle la vuelta.',
dorar:'Toca cada pieza cuando esté dorada.',hornear:'Toca el horno cuando la tarta esté dorada.',hervir:'Mantén pulsado para subir el fuego. Que la flecha siga en lo verde.',
machacar:'Toca los trozos para machacarlos.',espolvorear:'Pásalo por encima hasta cubrirlo todo.'},
// Cada paso: [pista antes de elegir, traducción después]
pasos:{
'Snijd het brood.':['Corta… ¿qué hay que cortar?','Corta el pan.'],'Smeer de boter op het brood.':['Unta algo en el pan. ¿El qué?','Unta la mantequilla en el pan.'],
'Snijd de kaas.':['Ahora corta… ¿el qué?','Corta el queso.'],'Leg de kaas op het brood.':['Pon algo encima del pan. ¿El qué?','Pon el queso encima del pan.'],'Bak de tosti.':['¿Qué necesitas para hacer la tosti?','Haz la tosti en la sartén.'],
'Doe de bloem in de kom.':['Echa algo en el cuenco. Aquí «bloem» no es una flor','Echa la harina en el cuenco.'],'Breek het ei.':['Rompe… ¿el qué?','Rompe el huevo.'],'Giet de melk in de kom.':['Vierte algo en el cuenco. ¿El qué?','Vierte la leche en el cuenco.'],
'Roer alles goed door.':['¿Qué necesitas ahora?','Remuévelo todo bien.'],'Bak de pannenkoek.':['¿Y para terminar?','Haz la tortita en la sartén.'],
'Schil de wortel.':['Pela… ¿el qué?','Pela la zanahoria.'],'Snijd de wortel.':['Corta… ¿el qué?','Corta la zanahoria.'],'Doe de erwten in de pan.':['Echa algo en la cazuela. ¿El qué?','Echa los guisantes en la cazuela.'],'Kook de soep.':['¿Dónde se hace la sopa?','Hierve la sopa.'],
'Snijd de worst.':['Corta… ¿el qué?','Corta la salchicha.'],'Roer de soep.':['¿Qué necesitas ahora?','Remueve la sopa.'],
'Schil de appel.':['Pela… ¿el qué?','Pela la manzana.'],'Snijd de appel.':['Corta… ¿el qué?','Corta la manzana.'],'Doe de boter in de kom.':['Echa algo en el cuenco. ¿El qué?','Echa la mantequilla en el cuenco.'],
'Strooi de suiker over de taart.':['Espolvorea algo sobre la tarta. ¿El qué?','Espolvorea el azúcar sobre la tarta.'],'Bak de taart.':['«Bakken» vale para la sartén y para el horno. ¿Qué coges?','Hornea la tarta.'],
'Schil de aardappel.':['Pela… ¿el qué?','Pela la patata.'],'Snijd de aardappel.':['Corta… ¿el qué?','Corta la patata.'],'Kook alles gaar.':['¿Dónde se cuece todo?','Cuécelo todo hasta que esté tierno.'],'Stamp alles fijn.':['¿Qué necesitas para hacerlo puré?','Machácalo todo bien.'],'Leg de worst erop.':['Pon algo encima. ¿El qué?','Pon la salchicha encima.'],
'Bak de poffertjes.':['¿Qué necesitas ahora?','Haz las tortitas en la plancha.'],'Strooi de suiker erover.':['Espolvorea algo por encima. ¿El qué?','Espolvorea el azúcar por encima.'],
'Snijd de ui.':['Corta… ¿el qué?','Corta la cebolla.'],'Doe de kip in de pan.':['Echa algo en la cazuela. ¿El qué?','Echa el pollo en la cazuela.'],
'Snijd de vis.':['Corta… ¿el qué?','Corta el pescado.'],'Strooi de bloem over de vis.':['Espolvorea algo sobre el pescado. ¿El qué?','Espolvorea la harina sobre el pescado.'],'Bak de vis.':['¿Y para terminar?','Fríe el pescado.'],
'Bak de oliebollen.':['¿Qué necesitas ahora?','Fríe los buñuelos.']},
aLaMochila:'Guardar en la mochila'},
retos:{
titulo:'Retos',
lista:{reloj:['Contrarreloj','Todas las respuestas que puedas en 60 segundos'],memoria:['Memoria','Empareja dibujos y palabras'],dehet:['De o het','Una racha que termina al primer fallo'],frases:['Frases','Ordena 5 frases'],dia:['Reto del día','10 preguntas distintas cada día, con premio doble']},
cerrados:'Los retos se abren al terminar el capítulo 1.',hechoHoy:'Ya lo has hecho hoy. Vuelve mañana',record:(n,intentos)=>`Récord: ${n}${intentos?' intentos':''}`,nuevoRecord:'¡Nuevo récord!',ganas:n=>`Ganas ${n} monedas.`,otraVez:'Inténtalo otra vez.',mas:'Más retos',
aciertos:n=>`${n} aciertos`,racha:n=>`Racha: ${n}`,rachaDe:n=>`Racha de ${n}`,es:nl=>`Es <b lang="nl">${nl}</b>.`,era:'Era:',aLaPrimera:(n,total)=>`${n} de ${total} a la primera`,frase:(n,total)=>`Frase ${n} de ${total}`,
intentos:n=>n+(n==1?' intento':' intentos'),carta:n=>`Carta ${n}`,resuelto:n=>`Resuelto en ${n} intentos`,superado:'¡Reto del día superado!'},
parejas:{ayuda:'Une cada palabra con lo que significa.',no:(nl,es)=>`${nl} no es «${es}».`},
preguntas:{
queForma:'¿Qué palabra falta?',
comoSeDice:es=>`¿Cómo se dice «${es}»?`,queEs:nl=>`¿Qué es ${nl}?`,queSignifica:nl=>`¿Qué significa ${nl}?`,escucha:'Escucha y elige.',otraVez:'Escuchar otra vez',deOHet:(de,het)=>`¿${de} o ${het}?`,
escribe:es=>`Escribe «${es}»`,ordena:'Ordena la frase:',borrar:'Borrar',comprobar:'Comprobar',casi:'Casi. Es',repaso:'Repaso',repasoHecho:'¡Repaso terminado!',palabraDe:(tema,n,total)=>`${tema}: palabra ${n} de ${total}`,truco:'Un truco',practicar:'Practicar'},
personaje:{comoEres:'¿Cómo eres?',chica:'Chica',chico:'Chico',nombre:'Tu nombre',escribelo:'Escríbelo aquí',piel:'Piel',peinado:'Peinado',color:'Color del pelo',abrigo:'Abrigo',abajo:'Abajo',extra:'Accesorio',azar:'Al azar'},
enfoque:{
ahora:'¿En qué quieres centrarte ahora?',alDormir:'Antes de dormirte, piensas en lo que te ha traído hasta aquí. ¿Para qué quieres aprender holandés?',conseguido:'. Final conseguido',cambiable:'Puedes cambiarlo cuando quieras sin perder nada.',
empieza7:foco=>`${foco}: empieza el capítulo 7 de este enfoque.`,elegido:foco=>`Enfoque: ${foco}.`},
menu:{
titulo:'Menú',alJuego:'Volver al juego',capitulo:(n,titulo)=>`Capítulo ${n}: ${titulo}`,
registro:'Registro',palabras:(n,olvidos)=>`${n} palabras${olvidos?`. ${olvidos} a punto de olvidarse`:''}`,mochila:'Mochila',enMochila:n=>`${n} monedas, comida y recetas`,
retos:'Pruebas cortas con premio',retosCerrados:'Al terminar el capítulo 1',viajar:'Viajar',tren:'En tren, a cualquier pueblo',trenCerrado:'En tren, desde el capítulo 4',
enfoque:'Enfoque',ajustes:'Ajustes',deAjustes:'Idioma, voz, sonido y botones',bici:'Bicicleta',aPie:'Ahora vas a pie. Pulsa para montar',enBici:'Ahora vas en bici. Pulsa para bajar'},
ajustes:{idioma:'Idioma',voz:'Voz neerlandesa',fx:'Efectos',mus:'Música',zur:'Botones a la izquierda',mov:'Viento y animaciones',nota:'La voz necesita conexión la primera vez. La partida se guarda sola.'},
mochila:{
monedas:'monedas',wafel:n=>`× ${n}. Un corazón`,koffie:n=>`× ${n}. Golpe doble`,paraplu:n=>`× ${n}. Para un golpe`,hint:n=>`× ${n}. Quita dos respuestas`,corazones:n=>`${n} corazones`,
ingredientes:'Ingredientes',seCompran:'Se compran en el mercado de Klinkerdam.',verRecetas:'Ver mis recetas',seCocina:'Se cocina en tu casa de Klinkerdam.'},
registro:{
apartados:['El pueblo','El otro lado del canal','La casa','Comer y comprar','Moverse','Gestiones','Tiempo libre'],
colores:(de,het)=>`Las palabras con ${de} van en azul y las de ${het}, en naranja. No hay regla fácil: apréndelas juntas.`,olvidos:n=>`<b>${n} a punto de olvidarse.</b> El repaso empieza por ellas.`,dominio:n=>`Dominio ${n} de 5`,porDescubrir:'Por descubrir',
contar:'Contar',numero:(es,suena)=>`${es}, suena «${suena}»`,stroopwafels:'Hay 10 stroopwafels escondidos por Klinkerdam. Cada uno enseña un número.',frases:'Frases',sinFrases:'Habla con los vecinos para llenar esta parte.',trucos:'Trucos'},
combate:{
sinNombre:'Ha perdido su nombre',fuerza:'Fuerza del rival',corazones:(n,total)=>`${n} corazones de ${total}`,jefe:'Ha perdido su nombre y está fuera de control.',rival:'Ha perdido su nombre. Puedes calmarlo o dejarlo en paz.',luchar:'Luchar',
teToca:'Te toca. Acierta una pregunta para debilitarlo.',conCafe:'El café hace efecto: tu próximo golpe vale doble.',queHaces:'¿Qué haces?',
rapido:['Golpe rápido','Pregunta fácil. Quita 1, o 2 si contestas enseguida'],fuerte:['Golpe fuerte','Escribe u ordena. Quita 2'],usaAlgo:'Come o usa algo',vacia:'Está vacía',dejarlo:['Dejarlo','No pierdes nada'],loDejas:'Lo dejas para otro momento.',
quitas:(n,rapido)=>`¡Bien! ${rapido?'¡Qué rapidez! ':''}Le quitas ${n} ${n==1?'punto':'puntos'}.`,paraguas:era=>`El paraguas para el golpe. Era ${era}`,pierdes:era=>`Pierdes un corazón. Era ${era}`,
tuMochila:'Tu mochila',
saco:{wafel:n=>`Recuperas un corazón. Tienes ${n}`,plato:n=>`Recuperas ${n} corazones`,koffie:n=>`Tu próximo golpe vale doble. Tienes ${n}`,paraplu:n=>`Para el próximo golpe. Tienes ${n}`,hint:n=>`Quita dos respuestas malas en un golpe rápido. Tienes ${n}`},
usas:{wafel:'Lekker! Recuperas un corazón.',plato:n=>`¡Qué rico! Recuperas ${n} corazones.`,koffie:'El próximo golpe vale doble.',paraplu:'Abres el paraguas.',hint:'De Tolk te dará una pista en el próximo golpe rápido.'},
ladron:'El ladrón cae de rodillas. Se le cae la máscara: es un hombre cansado, con un traductor igual que el tuyo. ¿Qué le dices?',pistaLadron:'Piensa en lo que te dijo la maestra Anna al llegar: «… op school».',
ganas:'¡Has ganado!',devuelves:(nl,es)=>`Le devuelves su nombre: ${nl}, ${es}. Se queda en calma.`,letra:'Encuentras una letra',seAleja:'Se aleja tan tranquilo.',
sinCorazones:'Te quedas sin corazones',caen:n=>`${n?`Se te caen ${n} monedas. `:''}No pierdes ninguna palabra, y puedes volver a intentarlo cuando quieras.`,masTarde:'Más tarde',otraVez:'Otra vez'},
final:{
diploma:'Diploma de Klinkerdam',completado:n=>`Capítulo ${n} completado`,capitulo:n=>`Capítulo ${n}`,ver:'Ver el final',retos:'Se abren los retos: pruebas cortas con premio. Están en el menú y en la escuela.',tren:'El tren vuelve a circular.',
fin:'Fin de la historia',titulo:'Las palabras han vuelto',resumen:n=>`Llegaste sin saber una palabra y ahora conoces ${n}. Willem se queda en Klinkerdam y ya nadie está solo con un idioma nuevo.`,quedan:'Te quedan la receta de Willem, los retos, los muebles de Mo para tu casa y los finales de los otros enfoques.',pasear:'Seguir paseando'}
});
