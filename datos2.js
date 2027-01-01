// Capítulos 2 a 7. Cada línea: palabra|español|pronunciación|frase|traducción. La palabra es también su identificador.
const zona=(z,t)=>t.trim().split('\n').forEach(l=>{const[p,es,pr,a,b]=l.split('|'),m=p.match(/^(de|het) (.+)$/),w=m?m[2]:p;if(!W[w])W[w]=[m?m[1]:'',w,es,pr,a,b,z]});
// Con dibujo en el mapa: zonas '2'..'6' y '7vivir', '7trabajar', '7colegas'. Sin dibujo: letra al final.
zona('2',`de tafel|la mesa|táafel|De tafel is groot.|La mesa es grande.
de stoel|la silla|stul|De stoel is nieuw.|La silla es nueva.
het bed|la cama|bet|Het bed is zacht.|La cama es blanda.
de kast|el armario|kast|De jas hangt in de kast.|El abrigo está en el armario.
de lamp|la lámpara|lamp|De lamp is uit.|La lámpara está apagada.
de deur|la puerta|dör|De deur is dicht.|La puerta está cerrada.
het raam|la ventana|ráam|Het raam is open.|La ventana está abierta.
de koelkast|la nevera|kúlkast|De melk staat in de koelkast.|La leche está en la nevera.
het bad|la bañera|bat|Ik zit in bad.|Estoy en la bañera.
de plant|la planta|plant|De plant heeft water nodig.|La planta necesita agua.
het boek|el libro|buk|Ik lees een boek.|Leo un libro.
de klok|el reloj|klok|De klok hangt aan de muur.|El reloj cuelga de la pared.
de televisie|la televisión|televísi|De televisie is kapot.|La televisión está rota.
de spiegel|el espejo|spíjel|Ik kijk in de spiegel.|Me miro en el espejo.
de wc|el váter|ue-sé|Waar is de wc?|¿Dónde está el baño?
de sleutel|la llave|slötel|Ik zoek mijn sleutel.|Busco mi llave.`);
zona('2a',`de moeder|la madre|múder|Mijn moeder heet Els.|Mi madre se llama Els.
de vader|el padre|fáader|Mijn vader kookt.|Mi padre cocina.
de zus|la hermana|süs|Ik heb een zus.|Tengo una hermana.
de broer|el hermano|brur|Mijn broer is klein.|Mi hermano es pequeño.
de opa|el abuelo|óopa|Opa zit in de tuin.|El abuelo está en el jardín.
de oma|la abuela|óoma|Oma drinkt koffie.|La abuela bebe café.
het kind|el niño o la niña|kint|Het kind slaapt.|El niño duerme.
de familie|la familia|famíli|Dit is mijn familie.|Esta es mi familia.`);
zona('2b',`zijn|ser, estar|séin|Wij zijn thuis.|Estamos en casa.
hebben|tener|jébe|Wij hebben een hond.|Tenemos un perro.
wonen|vivir (en un sitio)|uóone|Ik woon in Klinkerdam.|Vivo en Klinkerdam.
slapen|dormir|sláape|Wij slapen boven.|Dormimos arriba.
koken|cocinar|kóoke|Ik kook vandaag.|Hoy cocino yo.
mijn|mi|méin|Dit is mijn kamer.|Esta es mi habitación.
jouw|tu|yáu|Is dit jouw boek?|¿Es este tu libro?`);
zona('2c',`groot|grande|jróot|Het huis is groot.|La casa es grande.
klein|pequeño|kléin|De keuken is klein.|La cocina es pequeña.
mooi|bonito|móoi|Wat mooi!|¡Qué bonito!
oud|viejo|áut|De klok is oud.|El reloj es viejo.
nieuw|nuevo|níu|Mijn bed is nieuw.|Mi cama es nueva.
hier|aquí|jir|Ik ben hier.|Estoy aquí.
daar|allí|dáar|De kat is daar.|El gato está allí.`);
zona('3',`de koffie|el café|kófi|Een koffie, alsjeblieft.|Un café, por favor.
de thee|el té|tée|De thee is heet.|El té está muy caliente.
het bier|la cerveza|bir|Twee bier, alsjeblieft.|Dos cervezas, por favor.
het sap|el zumo|sap|Ik drink sap.|Bebo zumo.
de taart|la tarta|táart|De taart is lekker.|La tarta está rica.
de soep|la sopa|sup|De soep is warm.|La sopa está caliente.
de friet|las patatas fritas|frit|Friet met mayonaise.|Patatas fritas con mayonesa.
de pannenkoek|la tortita|páne-kuk|Ik eet een pannenkoek.|Como una tortita.
de kassa|la caja (de pagar)|kása|Je betaalt bij de kassa.|Se paga en la caja.
het geld|el dinero|jelt|Ik heb geen geld.|No tengo dinero.
de tas|la bolsa, el bolso|tas|Wil je een tas?|¿Quieres una bolsa?
de aardappel|la patata|áard-apel|Een kilo aardappels.|Un kilo de patatas.
de tomaat|el tomate|tomáat|De tomaat is rood.|El tomate es rojo.
de banaan|el plátano|banáan|De banaan is geel.|El plátano es amarillo.
de broek|el pantalón|bruk|De broek is te lang.|El pantalón es demasiado largo.
de jas|el abrigo|yas|Ik koop een jas.|Compro un abrigo.
de schoen|el zapato|sjun|Mijn schoen is nat.|Mi zapato está mojado.
het shirt|la camiseta|shürt|Het shirt is blauw.|La camiseta es azul.`);
zona('3a',`eten|comer|éete|Wij eten om zes uur.|Comemos a las seis.
drinken|beber|drínke|Wat wil je drinken?|¿Qué quieres beber?
lekker|rico|léker|Lekker, die soep!|¡Qué rica, esa sopa!
met|con|met|Koffie met melk.|Café con leche.
zonder|sin|sónder|Thee zonder suiker.|Té sin azúcar.
niet|no (con verbos)|nit|Ik drink niet.|No bebo.
geen|ningún, no (con cosas)|jéen|Ik wil geen vis.|No quiero pescado.
de rekening|la cuenta|réekening|De rekening, alsjeblieft.|La cuenta, por favor.`);
zona('3b',`kopen|comprar|kóope|Ik wil een tas kopen.|Quiero comprar un bolso.
betalen|pagar|betáale|Kan ik hier betalen?|¿Puedo pagar aquí?
duur|caro|dür|Dat is duur!|¡Eso es caro!
goedkoop|barato|jut-kóop|De appels zijn goedkoop.|Las manzanas son baratas.
hoeveel|cuánto|jufée|Hoeveel kost dit?|¿Cuánto cuesta esto?
twaalf|doce|tuáalf|Dat is twaalf euro.|Son doce euros.
twintig|veinte|tuíntej|De broek kost twintig euro.|El pantalón cuesta veinte euros.
vijftig|cincuenta|féiftej|Vijftig euro is te duur.|Cincuenta euros es demasiado.
honderd|cien|jóndert|Ik heb honderd euro.|Tengo cien euros.`);
zona('3c',`rood|rojo|róot|Een rood shirt.|Una camiseta roja.
blauw|azul|bláu|De lucht is blauw.|El cielo es azul.
groen|verde|jrun|Het gras is groen.|La hierba es verde.
geel|amarillo|jéel|Mijn jas is geel.|Mi abrigo es amarillo.
zwart|negro|suart|Ik zoek zwarte schoenen.|Busco zapatos negros.
wit|blanco|uit|Het shirt is wit.|La camiseta es blanca.`);
zona('4',`de trein|el tren|tréin|De trein is laat.|El tren llega tarde.
de tram|el tranvía|trem|De tram stopt hier.|El tranvía para aquí.
de auto|el coche|áuto|De auto is rood.|El coche es rojo.
de bus|el autobús|büs|Ik neem de bus.|Cojo el autobús.
het station|la estación|stasión|Waar is het station?|¿Dónde está la estación?
het stoplicht|el semáforo|stóplijt|Het stoplicht is rood.|El semáforo está en rojo.
de kerk|la iglesia|kerk|De kerk is oud.|La iglesia es antigua.
het museum|el museo|müséiüm|Het museum is open.|El museo está abierto.
het hotel|el hotel|jotél|Ik slaap in een hotel.|Duermo en un hotel.
de halte|la parada|jálte|Ik wacht bij de halte.|Espero en la parada.
het kaartje|el billete|káartye|Een kaartje naar Utrecht.|Un billete a Utrecht.
de koffer|la maleta|kófer|Mijn koffer is zwaar.|Mi maleta pesa.
de winkel|la tienda|uínkel|De winkel is dicht.|La tienda está cerrada.
het zebrapad|el paso de cebra|séebra-pat|Ik loop over het zebrapad.|Cruzo por el paso de cebra.`);
zona('4a',`links|a la izquierda|links|Ga hier links.|Ve aquí a la izquierda.
rechts|a la derecha|rejts|Het hotel is rechts.|El hotel está a la derecha.
rechtdoor|todo recto|rejt-dóor|Ga rechtdoor.|Ve todo recto.
naast|al lado de|náast|De bank is naast de kerk.|El banco está junto a la iglesia.
op|encima de|op|Het boek ligt op de tafel.|El libro está en la mesa.
onder|debajo de|ónder|De kat zit onder de stoel.|El gato está bajo la silla.
achter|detrás de|ájter|Het park is achter het museum.|El parque está detrás del museo.
dichtbij|cerca|dijt-béi|Het station is dichtbij.|La estación está cerca.
ver|lejos|fer|Is het ver?|¿Está lejos?`);
zona('4b',`het uur|la hora|ür|Het is drie uur.|Son las tres.
half|media (hora antes)|jalf|Het is half drie.|Son las dos y media.
het kwartier|el cuarto de hora|kuartír|Ik kom over een kwartier.|Llego en un cuarto de hora.
vandaag|hoy|fandáaj|Vandaag is het maandag.|Hoy es lunes.
morgen|mañana|mórje|Tot morgen!|¡Hasta mañana!
gisteren|ayer|jístere|Gisteren was het koud.|Ayer hizo frío.
nu|ahora|nü|Ik ga nu.|Me voy ahora.
laat|tarde|láat|Hoe laat is het?|¿Qué hora es?
vroeg|temprano|fruj|Het is nog vroeg.|Todavía es temprano.`);
zona('4c',`gaan|ir|jáan|Wij gaan naar huis.|Vamos a casa.
komen|venir|kóome|Kom je ook?|¿Vienes tú también?
lopen|andar|lóope|Ik loop naar het werk.|Voy andando al trabajo.
rijden|conducir, circular|réide|De bus rijdt niet.|El autobús no circula.
wachten|esperar|uájte|Wacht even!|¡Espera un momento!
zoeken|buscar|súke|Ik zoek de halte.|Busco la parada.`);
zona('5',`de computer|el ordenador|kompyúter|De computer is traag.|El ordenador va lento.
de telefoon|el teléfono|telefóon|Mijn telefoon is leeg.|Mi teléfono no tiene batería.
de brief|la carta|brif|Ik krijg een brief.|Recibo una carta.
de pen|el bolígrafo|pen|Heb je een pen?|¿Tienes un boli?
het formulier|el formulario|formülír|Vul het formulier in.|Rellena el formulario.
het paspoort|el pasaporte|páspóort|Hier is mijn paspoort.|Aquí está mi pasaporte.
de dokter|el médico, la médica|dókter|Ik ga naar de dokter.|Voy al médico.
het bureau|el escritorio|büróo|Het bureau is vol.|El escritorio está lleno.
de printer|la impresora|prínter|De printer doet het niet.|La impresora no funciona.
de pil|la pastilla|pil|Neem twee pillen.|Toma dos pastillas.
de pleister|la tirita|pléister|Ik heb een pleister nodig.|Necesito una tirita.
de thermometer|el termómetro|térmo-méeter|De thermometer zegt 38.|El termómetro marca 38.
de agenda|la agenda|ajénda|Het staat in mijn agenda.|Está en mi agenda.`);
zona('5a',`de naam|el nombre|náam|Wat is je naam?|¿Cómo te llamas?
het adres|la dirección|adrés|Dit is mijn adres.|Esta es mi dirección.
het nummer|el número|nümer|Wat is je nummer?|¿Cuál es tu número?
de afspraak|la cita|áfspraak|Ik heb een afspraak.|Tengo una cita.
kunnen|poder, saber hacer|küne|Kun je me helpen?|¿Puedes ayudarme?
moeten|tener que|múte|Ik moet werken.|Tengo que trabajar.
mogen|poder (permiso)|móoje|Mag ik hier zitten?|¿Puedo sentarme aquí?
willen|querer|uíle|Ik wil naar huis.|Quiero ir a casa.
helpen|ayudar|jélpe|Kan ik u helpen?|¿Puedo ayudarle?`);
zona('5b',`het hoofd|la cabeza|jóoft|Mijn hoofd doet pijn.|Me duele la cabeza.
de buik|la barriga|báuk|Ik heb pijn in mijn buik.|Me duele la barriga.
de rug|la espalda|rüj|Mijn rug doet pijn.|Me duele la espalda.
de arm|el brazo|arm|Mijn arm is gebroken.|Tengo el brazo roto.
het been|la pierna|béen|Mijn been is moe.|Tengo la pierna cansada.
de hand|la mano|jant|Geef me je hand.|Dame la mano.
de keel|la garganta|kéel|Ik heb keelpijn.|Me duele la garganta.
ziek|enfermo|sik|Ik ben ziek.|Estoy enfermo.
de pijn|el dolor|péin|Waar heb je pijn?|¿Dónde te duele?`);
zona('5c',`maandag|lunes|máandaj|Maandag werk ik.|El lunes trabajo.
dinsdag|martes|dínsdaj|Tot dinsdag!|¡Hasta el martes!
woensdag|miércoles|uúnsdaj|Kan het woensdag?|¿Puede ser el miércoles?
donderdag|jueves|dónderdaj|Donderdag is de markt.|El jueves hay mercado.
vrijdag|viernes|fréidaj|Vrijdag ben ik vrij.|El viernes libro.
zaterdag|sábado|sáaterdaj|Zaterdag slaap ik lang.|El sábado duermo mucho.
zondag|domingo|sóndaj|Zondag is alles dicht.|El domingo está todo cerrado.`);
zona('6',`de zee|el mar|sée|De zee is koud.|El mar está frío.
de bal|la pelota|bal|Gooi de bal!|¡Lanza la pelota!
de parasol|la sombrilla|parasól|Ik zit onder de parasol.|Estoy bajo la sombrilla.
het ijs|el helado, el hielo|éis|Ik wil een ijsje.|Quiero un helado.
de schelp|la concha|sjelp|De schelp is wit.|La concha es blanca.
de vlieger|la cometa|flíjer|De vlieger is hoog.|La cometa está alta.
de zonnebril|las gafas de sol|sóne-bril|Waar is mijn zonnebril?|¿Dónde están mis gafas de sol?
de paraplu|el paraguas|paraplü|Neem een paraplu mee.|Llévate un paraguas.
de tent|la tienda de campaña|tent|Wij slapen in een tent.|Dormimos en una tienda.
het vuur|el fuego|für|Het vuur is warm.|El fuego calienta.
de gitaar|la guitarra|jitáar|Bram speelt gitaar.|Bram toca la guitarra.
de radio|la radio|ráadio|De radio staat aan.|La radio está puesta.
de ballon|el globo|balón|De ballon is rood.|El globo es rojo.
het cadeau|el regalo|kadóo|Dit cadeau is voor jou.|Este regalo es para ti.`);
zona('6a',`het weer|el tiempo (clima)|uéer|Mooi weer, hè?|Qué buen tiempo, ¿eh?
de zon|el sol|son|De zon schijnt.|Brilla el sol.
de regen|la lluvia|réeje|Ik hou niet van regen.|No me gusta la lluvia.
de wind|el viento|uint|Er is veel wind.|Hace mucho viento.
de sneeuw|la nieve|snéeu|De sneeuw is wit.|La nieve es blanca.
warm|caliente, calor|uarm|Het is warm vandaag.|Hoy hace calor.
koud|frío|káut|Ik heb het koud.|Tengo frío.`);
zona('6b',`spelen|jugar, tocar|spéele|De kinderen spelen buiten.|Los niños juegan fuera.
zwemmen|nadar|suéme|Ik zwem in de zee.|Nado en el mar.
dansen|bailar|dánse|Wil je dansen?|¿Quieres bailar?
lachen|reír|láje|Wij lachen veel.|Nos reímos mucho.
zingen|cantar|sínge|Zij zingt mooi.|Ella canta bien.
leuk|divertido, chulo|lök|Wat leuk!|¡Qué chulo!
moe|cansado|mu|Ik ben moe.|Estoy cansado.
blij|contento|bléi|Ik ben blij.|Estoy contento.`);
zona('6c',`gegeten|comido|jejéete|Ik heb friet gegeten.|He comido patatas fritas.
gedronken|bebido|jedrónke|Ik heb thee gedronken.|He bebido té.
gezien|visto|jesín|Ik heb de zee gezien.|He visto el mar.
gespeeld|jugado|jespéelt|Wij hebben gespeeld.|Hemos jugado.
gewerkt|trabajado|jeuérkt|Ik heb gisteren gewerkt.|Ayer trabajé.
geweest|estado, sido|jeuéest|Ik ben in Utrecht geweest.|He estado en Utrecht.
gekocht|comprado|jekójt|Ik heb een jas gekocht.|He comprado un abrigo.
altijd|siempre|áltéit|Hij is altijd laat.|Él siempre llega tarde.
nooit|nunca|nóoit|Ik ben nooit moe.|Nunca estoy cansado.`);
// Palabras propias de cada enfoque
zona('2vivir',`de woning|la vivienda|uóoning|Ik zoek een woning.|Busco vivienda.
huren|alquilar|hüre|Ik wil een kamer huren.|Quiero alquilar una habitación.
de huur|el alquiler|hür|De huur is hoog.|El alquiler es alto.
de verdieping|la planta (piso)|ferdíping|Ik woon op de eerste verdieping.|Vivo en la primera planta.
de buurman|el vecino|bürman|De buurman is aardig.|El vecino es majo.`);
zona('3vivir',`de boodschappen|la compra|bóot-sjape|Ik doe boodschappen.|Hago la compra.
de aanbieding|la oferta|áan-biding|De kaas is in de aanbieding.|El queso está de oferta.
de bon|el recibo|bon|Wilt u de bon?|¿Quiere el recibo?
het statiegeld|el depósito por envase|stáatsi-jelt|Er zit statiegeld op de fles.|La botella lleva depósito.
open|abierto|óope|De winkel is open.|La tienda está abierta.`);
zona('4vivir',`de buurt|el barrio|bürt|Een rustige buurt.|Un barrio tranquilo.
het fietspad|el carril bici|físpat|Niet op het fietspad lopen!|¡No andes por el carril bici!
het abonnement|el abono|abonemént|Ik heb een abonnement.|Tengo un abono.
inchecken|validar al entrar|ín-cheke|Vergeet niet in te checken.|No olvides validar al entrar.
uitchecken|validar al salir|áut-cheke|Vergeet niet uit te checken.|No olvides validar al salir.`);
zona('5vivir',`de gemeente|el ayuntamiento|jeméente|Ik ga naar de gemeente.|Voy al ayuntamiento.
de huisarts|el médico de cabecera|háus-arts|Mijn huisarts is dichtbij.|Mi médico está cerca.
de verzekering|el seguro|ferséekering|Een verzekering is verplicht.|Tener seguro es obligatorio.
inschrijven|inscribirse|ín-sjréife|Ik wil me inschrijven.|Quiero inscribirme.
de apotheek|la farmacia|apotéek|De apotheek is open.|La farmacia está abierta.`);
zona('6vivir',`de verjaardag|el cumpleaños|feryáardaj|Fijne verjaardag!|¡Feliz cumpleaños!
de buurvrouw|la vecina|bürfrau|De buurvrouw bakt taart.|La vecina hace tarta.
uitnodigen|invitar|áut-noodije|Ik nodig je uit.|Te invito.
samen|juntos|sáame|Wij eten samen.|Comemos juntos.
thuis|en casa|táus|Ik ben thuis.|Estoy en casa.`);
zona('2trabajar',`het werk|el trabajo|uerk|Ik ga naar mijn werk.|Voy al trabajo.
werken|trabajar|uérke|Waar werk je?|¿Dónde trabajas?
de baas|el jefe, la jefa|báas|Mijn baas heet Karin.|Mi jefa se llama Karin.
de collega|el compañero de trabajo|koléeja|Dit is mijn collega.|Este es mi compañero.
thuiswerken|teletrabajar|táus-uerke|Ik werk vandaag thuis.|Hoy trabajo en casa.`);
zona('3trabajar',`de lunch|el almuerzo|lunch|De lunch is om twaalf uur.|El almuerzo es a las doce.
de pauze|el descanso|páuse|Wij hebben pauze.|Tenemos descanso.
de kantine|el comedor|kantíne|Ik eet in de kantine.|Como en el comedor.
de boterham|el sándwich, la rebanada|bóoteram|Een boterham met kaas.|Un sándwich de queso.
snel|rápido|snel|Ik eet snel.|Como rápido.`);
zona('4trabajar',`op tijd|a tiempo|op téit|Ik ben op tijd.|Llego a tiempo.
de vertraging|el retraso|fertráajing|De trein heeft vertraging.|El tren lleva retraso.
de file|el atasco|fíle|Ik sta in de file.|Estoy en un atasco.
vertrekken|salir, partir|fertréke|De trein vertrekt om acht uur.|El tren sale a las ocho.
aankomen|llegar|áan-koome|Hoe laat kom je aan?|¿A qué hora llegas?`);
zona('5trabajar',`het contract|el contrato|kontrákt|Ik teken het contract.|Firmo el contrato.
het salaris|el sueldo|saláaris|Mijn salaris is goed.|Mi sueldo es bueno.
de vergadering|la reunión|ferjáadering|De vergadering begint om negen uur.|La reunión empieza a las nueve.
de e-mail|el correo|í-meil|Ik stuur een e-mail.|Mando un correo.
vrij|libre|fréi|Morgen ben ik vrij.|Mañana libro.`);
zona('6trabajar',`de vakantie|las vacaciones|fakánsi|Ik ga op vakantie.|Me voy de vacaciones.
de borrel|las copas con compañeros|bórel|Kom je naar de borrel?|¿Vienes a las copas?
het weekend|el fin de semana|uíkent|Fijn weekend!|¡Buen fin de semana!
het bedrijf|la empresa|bedréif|Het bedrijf is klein.|La empresa es pequeña.
klaar|listo, terminado|kláar|Ik ben klaar.|He terminado.`);
zona('2colegas',`de vriend|el amigo|frint|Sem is mijn vriend.|Sem es mi amigo.
de vriendin|la amiga|frindín|Mijn vriendin heet Lotte.|Mi amiga se llama Lotte.
het bericht|el mensaje|berijt|Stuur me een bericht.|Mándame un mensaje.
kletsen|charlar|klétse|Wij kletsen uren.|Charlamos durante horas.
gezellig|agradable, acogedor|jeséllej|Wat gezellig hier!|¡Qué bien se está aquí!`);
zona('3colegas',`proost|salud (al brindar)|próost|Proost allemaal!|¡Salud a todos!
trakteren|invitar (pagar tú)|traktéere|Ik trakteer!|¡Invito yo!
het rondje|la ronda|róntye|Dit rondje is van mij.|Esta ronda la pago yo.
de honger|el hambre|jónger|Ik heb honger.|Tengo hambre.
de dorst|la sed|dorst|Heb je dorst?|¿Tienes sed?`);
zona('4colegas',`afspreken|quedar|áf-spreeke|Zullen we afspreken?|¿Quedamos?
meegaan|acompañar, venirse|mée-jaan|Ga je mee?|¿Te vienes?
de plek|el sitio|plek|Dit is een leuke plek.|Este sitio está bien.
straks|luego, en un rato|straks|Tot straks!|¡Hasta luego!
onderweg|de camino|onderuéj|Ik ben onderweg.|Voy de camino.`);
zona('5colegas',`sorry|perdón|sóri|Sorry, ik ben te laat.|Perdón, llego tarde.
jammer|qué pena|yámer|Wat jammer!|¡Qué pena!
beterschap|que te mejores|béetersjap|Beterschap, hè?|Que te mejores, ¿eh?
geen probleem|no pasa nada|jéen probléem|Nee hoor, geen probleem.|Que no, no pasa nada.
natuurlijk|claro|natürlek|Ja, natuurlijk!|¡Sí, claro!`);
zona('6colegas',`het feest|la fiesta|féest|Het feest is zaterdag.|La fiesta es el sábado.
het lied|la canción|lit|Ken je dit lied?|¿Conoces esta canción?
het spel|el juego|spel|Wij spelen een spel.|Jugamos a un juego.
grappig|gracioso|jrápej|Jij bent grappig.|Eres gracioso.
verliefd|enamorado|ferlíft|Is Sem verliefd?|¿Sem está enamorado?`);
zona('7vivir',`de doos|la caja|dóos|De doos is zwaar.|La caja pesa.
de verf|la pintura|ferf|De verf is nog nat.|La pintura está fresca.
de ladder|la escalera (de mano)|láder|Ik sta op de ladder.|Estoy en la escalera.
de hamer|el martillo|jáamer|Mag ik je hamer lenen?|¿Me dejas tu martillo?
de brievenbus|el buzón|brífe-büs|Er zit post in de brievenbus.|Hay correo en el buzón.
de bezem|la escoba|béesem|Ik veeg met de bezem.|Barro con la escoba.
de wasmachine|la lavadora|uás-mashine|De wasmachine is kapot.|La lavadora está rota.
de verwarming|la calefacción|feruárming|De verwarming staat aan.|La calefacción está puesta.`);
zona('7vivirt',`verhuizen|mudarse|ferháuse|Wij verhuizen morgen.|Nos mudamos mañana.
tekenen|firmar, dibujar|téekene|Ik teken het contract.|Firmo el contrato.
de huurbaas|el casero, la casera|hürbaas|De huurbaas komt vandaag.|El casero viene hoy.
de borg|la fianza|borj|De borg is twee maanden huur.|La fianza son dos meses.
de rommel|el desorden|rómel|Wat een rommel!|¡Qué desorden!
schoon|limpio|sjóon|De keuken is schoon.|La cocina está limpia.
kapot|roto|kapót|Het raam is kapot.|La ventana está rota.
repareren|reparar|reparéere|Kun je dat repareren?|¿Puedes repararlo?`);
zona('7trabajar',`het scherm|la pantalla|sjerm|Kijk naar het scherm.|Mira la pantalla.
het toetsenbord|el teclado|tútse-bort|Mijn toetsenbord is nieuw.|Mi teclado es nuevo.
de muis|el ratón|máus|De muis werkt niet.|El ratón no funciona.
de map|la carpeta|map|Het zit in de map.|Está en la carpeta.
het whiteboard|la pizarra blanca|uáitbort|Schrijf het op het whiteboard.|Escríbelo en la pizarra.
de koffiemachine|la cafetera|kófi-mashine|De koffiemachine is leeg.|La cafetera está vacía.
de lift|el ascensor|lift|Neem de lift.|Coge el ascensor.
de prullenbak|la papelera|prüle-bak|Gooi het in de prullenbak.|Tíralo a la papelera.`);
zona('7trabajart',`het project|el proyecto|proyékt|Het project is klaar.|El proyecto está terminado.
de klant|el cliente|klant|De klant is blij.|El cliente está contento.
de planning|la planificación|pléning|De planning is krap.|El calendario va justo.
het idee|la idea|idée|Goed idee!|¡Buena idea!
de vraag|la pregunta|fráaj|Ik heb een vraag.|Tengo una pregunta.
het antwoord|la respuesta|ántuoort|Wat is het antwoord?|¿Cuál es la respuesta?
beginnen|empezar|bejíne|Zullen we beginnen?|¿Empezamos?
eindigen|terminar|éindije|De les eindigt om vijf uur.|La clase termina a las cinco.`);
zona('7colegas',`de microfoon|el micrófono|míkrofoon|Geef mij de microfoon!|¡Dame el micrófono!
de speaker|el altavoz|spíker|De speaker staat hard.|El altavoz está alto.
het glas|el vaso|jlas|Het glas is leeg.|El vaso está vacío.
de fles|la botella|fles|Een fles water.|Una botella de agua.
de pizza|la pizza|pídsa|Wie wil er pizza?|¿Quién quiere pizza?
de slinger|la guirnalda|slínger|Ik hang de slinger op.|Cuelgo la guirnalda.
de discobal|la bola de discoteca|dískobal|De discobal draait.|La bola de discoteca gira.
de camera|la cámara|káamera|Lach naar de camera!|¡Sonríe a la cámara!`);
zona('7colegast',`de gast|el invitado, el tío|jast|Er zijn twintig gasten.|Hay veinte invitados.
de grap|la broma|jrap|Dat was een grap!|¡Era broma!
meezingen|cantar a coro|mée-singe|Iedereen zingt mee.|Todos cantan.
uitslapen|dormir hasta tarde|áut-slaape|Morgen ga ik uitslapen.|Mañana duermo hasta tarde.
blijven|quedarse|bléife|Blijf nog even!|¡Quédate un rato más!
weggaan|irse|uéj-jaan|Ga je al weg?|¿Ya te vas?
gisteravond|anoche|jísteráafont|Gisteravond was leuk.|Anoche estuvo bien.
tof|guay|tof|Echt tof!|¡Muy guay!`);

const FOC={vivir:['Vivir allí','Buscar piso, hacer papeles, conocer el barrio'],trabajar:['Trabajar','Compañeros, reuniones, llegar a tiempo'],colegas:['Colegas','Quedar, salir y charlar con amigos']};
// Vecinos nuevos: [nombre, aspecto]
Object.assign(N,{els:{n:'Els'},daan:{n:'Daan'},henk:{n:'Opa Henk'},sanne:{n:'Sanne'},mo:{n:'Mo'},lotte:{n:'Lotte'},joris:{n:'Joris'},fatima:{n:'Fatima'},wit:{n:'De heer De Wit'},vos:{n:'Dokter Vos'},bram:{n:'Bram'},sofie:{n:'Sofie'},sem:{n:'Sem'},ria:{n:'Ria'},karin:{n:'Karin'},jip:{n:'Jip'}});

// Gramática: explicación corta y frases para ordenar
const GR={
2:['Mi, tu y los plurales','«Mijn» es mi y «jouw» es tu; no cambian nunca. Para el plural se añade casi siempre <b>-en</b> (boek, boeken) y a veces <b>-s</b> (tafel, tafels). En plural el artículo es siempre <b>de</b>: het boek, de boeken.',[['Dit is mijn familie','Esta es mi familia'],['Ik heb twee boeken','Tengo dos libros'],['Is dit jouw stoel','¿Es esta tu silla?'],['Wij hebben een grote tafel','Tenemos una mesa grande']]],
3:['Niet y geen','«Geen» niega cosas sin artículo o con «een»: ik wil <b>geen</b> soep. «Niet» niega lo demás: ik drink <b>niet</b>, het is <b>niet</b> duur. Para preguntar, el verbo va delante: <b>Wil je</b> koffie?',[['Ik wil geen koffie','No quiero café'],['De jas is niet duur','El abrigo no es caro'],['Hoeveel kost de broek','¿Cuánto cuesta el pantalón?'],['Wil je thee of sap','¿Quieres té o zumo?']]],
4:['El verbo va segundo y la hora','En una frase normal el verbo ocupa siempre el segundo sitio: <b>Vandaag ga</b> ik naar Utrecht. Y ojo con la hora: «half drie» no son las tres y media, son <b>las dos y media</b>, media hora antes de las tres.',[['Vandaag ga ik naar Utrecht','Hoy voy a Utrecht'],['Morgen neem ik de trein','Mañana cojo el tren'],['Het is half drie','Son las dos y media'],['Het hotel is naast het museum','El hotel está al lado del museo']]],
5:['Poder, querer y tener que','Con «kunnen», «moeten», «mogen» y «willen» el otro verbo se va <b>al final</b> de la frase y no cambia: ik <b>moet</b> morgen <b>werken</b>.',[['Ik moet morgen werken','Mañana tengo que trabajar'],['Ik wil een afspraak maken','Quiero pedir una cita'],['Kun je mij helpen','¿Puedes ayudarme?'],['Mag ik jouw pen gebruiken','¿Puedo usar tu boli?']]],
6:['Contar lo que hiciste','El pasado se hace con «hebben» y un participio, casi siempre con <b>ge-</b>, al final: ik <b>heb</b> friet <b>gegeten</b>. Con «geweest» y verbos de ir a un sitio se usa «zijn»: ik <b>ben</b> in Utrecht <b>geweest</b>.',[['Ik heb een ijsje gegeten','He comido un helado'],['Wij hebben veel gelachen','Nos hemos reído mucho'],['Ik ben op het strand geweest','He estado en la playa'],['Heb jij de zee gezien','¿Has visto el mar?']]],
'7vivir':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.',[['Ik wil deze woning huren','Quiero alquilar este piso'],['Morgen verhuizen wij','Mañana nos mudamos'],['Kun je de verwarming repareren','¿Puedes reparar la calefacción?']]],
'7trabajar':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.',[['Ik heb een vraag','Tengo una pregunta'],['Vandaag begin ik om negen uur','Hoy empiezo a las nueve'],['Wij moeten het project afmaken','Tenemos que terminar el proyecto']]],
'7colegas':['Repaso final','Verbo en segundo lugar, y el otro verbo al final.',[['Zullen we morgen afspreken','¿Quedamos mañana?'],['Gisteravond hebben wij gedanst','Anoche bailamos'],['Wil je nog even blijven','¿Quieres quedarte un rato más?']]]};

// Rivales: [nombre, español, vida, frase, traducción]
const FOE={gans:['de gans','el ganso',4,'Gak! Gak!','¡Cuac! ¡Cuac!'],meeuw:['de meeuw','la gaviota',7,'Dat is van mij!','¡Eso es mío!'],spin:['de spin','la araña',5,'Kom maar in mijn web!','¡Ven, ven a mi telaraña!'],stof:['het stofmonster','el monstruo de polvo',8,'Ik hou van rommel!','¡Me encanta el desorden!'],wesp:['de wesp','la avispa',5,'Zzz! Is dat taart?','¡Bzz! ¿Eso es tarta?'],robot:['de robot','el robot',9,'Betalen! Nu!','¡A pagar! ¡Ya!'],duif:['de duif','la paloma',5,'Roekoe! Heb je brood?','¡Cucurrú! ¿Tienes pan?'],wolk:['de stormwolk','la nube de tormenta',10,'Vandaag rijdt er niets!','¡Hoy no circula nada!'],mug:['de mug','el mosquito',5,'Ik heb honger!','¡Tengo hambre!'],draak:['de papierdraak','el dragón de papel',11,'Vul dit formulier in!','¡Rellena este formulario!'],kwal:['de kwal','la medusa',5,'Pas op!','¡Cuidado!'],krab:['de krab','el cangrejo',11,'Dit is míjn strand!','¡Esta es mi playa!'],dief:['de woordendief','el ladrón de palabras',14,'Alle woorden zijn van mij!','¡Todas las palabras son mías!']};
const LET=['W','O','O','R','D','EN'];

const T=(...a)=>a,Q=(q,ok,oke,no,noe,why)=>({q,o:[[ok,oke],[no,noe,why]]});
// Charla de Sem en los capítulos 2 a 6, según el enfoque
const SEM={
vivir:{
2:[T('Hoi! Jij bent nieuw hier, toch? Ik ben Sem.','¡Hola! Eres nuev{a} aquí, ¿no? Soy Sem.'),T('Zoek je een kamer?','¿Buscas habitación?'),Q('Dile que buscas una vivienda:','Ja, ik zoek een woning.','Sí, busco una vivienda.','Nee, ik zoek mijn kat.','No, busco a mi gato.','Eso es un gato.'),T('Dat is niet makkelijk, hoor. Maar ik help je wel.','No es fácil, ¿eh? Pero yo te ayudo.')],
3:[T('Hé, ga je boodschappen doen?','¡Eh! ¿Vas a hacer la compra?'),Q('Pregúntale si la tienda está abierta:','Ja. Is de winkel nog open?','Sí. ¿La tienda sigue abierta?','Ja. Is de winkel ver?','Sí. ¿La tienda está lejos?','«Ver» es lejos. Abierto es «open».'),T('Ja, tot acht uur. En de kaas is in de aanbieding!','Sí, hasta las ocho. ¡Y el queso está de oferta!')],
4:[T('Ga je met de trein? Vergeet niet in te checken!','¿Vas en tren? ¡No olvides validar al entrar!'),Q('Dile que tienes un abono:','Ik heb een abonnement.','Tengo un abono.','Ik heb een koffer.','Tengo una maleta.','Eso es una maleta.'),T('Handig! Maar je moet nog steeds in- en uitchecken.','¡Qué práctico! Pero tienes que validar igualmente, al entrar y al salir.')],
5:[T('Ben je al bij de gemeente geweest?','¿Ya has ido al ayuntamiento?'),Q('Dile que quieres inscribirte:','Nee, ik wil me nog inschrijven.','No, todavía quiero inscribirme.','Nee, ik wil nog slapen.','No, todavía quiero dormir.','«Slapen» es dormir.'),T('Doe dat snel. Daarna kun je een huisarts zoeken.','Hazlo pronto. Después puedes buscar médico de cabecera.')],
6:[T('De buurvrouw is jarig vandaag. Ga je mee?','Hoy es el cumpleaños de la vecina. ¿Te vienes?'),Q('¿Qué le dirás a la vecina?','Gefeliciteerd met je verjaardag!','¡Felicidades por tu cumpleaños!','Beterschap!','¡Que te mejores!','Eso se le dice a quien está enfermo.'),T('Perfect. En er is taart!','Perfecto. ¡Y hay tarta!')]},
trabajar:{
2:[T('Hoi! Ik ben Sem. Ik werk bij Karin op kantoor.','¡Hola! Soy Sem. Trabajo con Karin, en la oficina.'),T('Zoek je werk?','¿Buscas trabajo?'),Q('Dile que sí y pregúntale por su jefa:','Ja! Is Karin een leuke baas?','¡Sí! ¿Karin es una jefa maja?','Ja! Is Karin een leuke hond?','¡Sí! ¿Karin es una perra maja?','«Hond» es perro. Mejor que no lo oiga.'),T('Heel leuk! Je krijgt ook aardige collega’s.','¡Muy maja! Y tendrás compañeros simpáticos.')],
3:[T('Hè hè, eindelijk pauze! Wat eet jij?','¡Uf, por fin un descanso! ¿Tú qué comes?'),Q('Dile lo típico de aquí:','Een boterham met kaas.','Un sándwich de queso.','Een schoen met kaas.','Un zapato con queso.','«Schoen» es zapato.'),T('Ik ook, elke dag. Eet smakelijk!','Yo también, todos los días. ¡Que aproveche!')],
4:[T('De trein heeft weer vertraging. Ben je op tijd?','El tren vuelve a llevar retraso. ¿Llegas a tiempo?'),Q('Dile que no, que llegas tarde:','Nee, ik kom te laat.','No, llego tarde.','Nee, ik kom te vroeg.','No, llego demasiado pronto.','«Vroeg» es pronto. Tarde es «laat».'),T('Bel Karin even. Dan is het geen probleem.','Llama un momento a Karin. Así no hay problema.')],
5:[T('Heb je je contract al getekend?','¿Ya has firmado tu contrato?'),Q('Dile que quieres leerlo antes:','Nog niet. Ik wil het eerst lezen.','Todavía no. Primero quiero leerlo.','Nog niet. Ik wil het eerst eten.','Todavía no. Primero quiero comérmelo.','«Eten» es comer.'),T('Slim! Morgen hebben we een vergadering, om negen uur.','¡Buena idea! Mañana tenemos una reunión, a las nueve.')],
6:[T('Vrijdagmiddag! Ga je mee naar de borrel?','¡Viernes por la tarde! ¿Te vienes a tomar algo con los compañeros?'),Q('Apúntate:','Ja, gezellig!','¡Sí, qué buen plan!','Nee, ik ben ziek.','No, estoy enferm{a}.','Con eso le dices que no vas.'),T('Leuk! Eentje, en dan is het weekend.','¡Bien! Una copita, y ya es fin de semana.')]},
colegas:{
2:[T('Hoi! Ik ben Sem. Ken je hier al mensen?','¡Hola! Soy Sem. ¿Ya conoces a gente aquí?'),Q('Dile que todavía no:','Nee, nog niet.','No, todavía no.','Nee, nooit meer.','No, nunca más.','Suena muy dramático.'),T('Nou, dan ken je mij nu! Kom, we gaan kletsen.','Bueno, ¡pues ya me conoces a mí! Ven, vamos a charlar.')],
3:[T('Ik heb dorst. Zullen we iets drinken?','Tengo sed. ¿Tomamos algo?'),Q('Invita tú:','Goed idee! Ik trakteer.','¡Buena idea! Invito yo.','Goed idee! Jij betaalt.','¡Buena idea! Pagas tú.','Así le haces pagar a él.'),T('Top! Dan is het volgende rondje voor mij.','¡Genial! Entonces la próxima ronda es mía.')],
4:[T('Hé, waar blijf je? Ik ben er al!','¡Eh! ¿Dónde estás? ¡Yo ya he llegado!'),Q('Dile que vas de camino:','Sorry, ik ben onderweg!','¡Perdona, voy de camino!','Sorry, ik ben thuis!','¡Perdona, estoy en casa!','Mejor que no lo sepa.'),T('Oké, tot zo!','¡Vale, hasta ahora!')],
5:[T('Sorry, ik kan vanavond niet. Ik ben ziek.','Perdona, esta noche no puedo. Estoy enfermo.'),Q('Dile que lo sientes y que se mejore:','Wat jammer! Beterschap!','¡Qué pena! ¡Que te mejores!','Wat leuk! Proost!','¡Qué bien! ¡Salud!','Eso es para brindar.'),T('Dank je. Volgende week weer, oké?','Gracias. La semana que viene otra vez, ¿vale?')],
6:[T('Zaterdag geeft Jip een feest. Kom je ook?','El sábado Jip da una fiesta. ¿Vienes tú también?'),Q('Apúntate y pregunta qué llevas:','Leuk! Wat zal ik meenemen?','¡Qué bien! ¿Qué llevo?','Leuk! Wie ben jij?','¡Qué bien! ¿Quién eres tú?','A Sem ya lo conoces.'),T('Iets te drinken. En je mooiste stem!','Algo de beber. ¡Y tu mejor voz!')]}};

const lee=(n,z,...d)=>({t:'lesson',n,z,d}),hab=(n,...d)=>({t:'talk',n,d}),pal=(z,k,n)=>({t:'words',z,k,n}),bus=(...l)=>({t:'find',l}),gra=(n,k,...d)=>({t:'gram',n,k,d}),jefe=(n,e,d,z)=>({t:'boss',n,e,d,z}),foco={t:'focus',n:'sem'},fin={t:'end'};
const CH={
1:{name:'El pueblo',sub:'Saludar, pedir algo y contar hasta diez',steps:[hab('truus',...D.hola),pal(0,6,'truus'),hab('truus',...D.gracias),{t:'find',l:FIND1,end:['truus',T('Heel goed! Ga nu maar naar Kees, bij de brug.','¡Muy bien! Ahora ve a ver a Kees, junto al puente.')]},{t:'quiz',n:'kees',z:[0],k:8,need:0,d:[...D.puente,...D.prueba],early:[...D.puente,...D.faltan],after:D.cruza},hab('noor',...D.mercado),pal(1,8,'noor'),hab('noor',...D.pedir),{t:'find',l:FIND2,end:['noor',T('Bedankt! Hier, brood en kaas voor jou.','¡Gracias! Toma, pan y queso para ti.'),T('Ga je even bij Kees langs? Hij heeft honger.','¿Te pasas un momento a ver a Kees? Tiene hambre.')],da:['brood','kaas']},{t:'dish',n:'kees',r:'tosti',end:T('Heerlijk! Ga nu maar naar juf Anna, bij de school.','¡Riquísimo! Ahora ve con la maestra Anna, junto a la escuela.')},{t:'quiz',n:'anna',z:[0,1],k:12,need:1,d:D.escuela,early:[T('Hoi! Je mist nog een paar woorden aan deze kant. Kom je straks terug?','¡Hola! Te faltan todavía algunas palabras de este lado. ¿Vuelves luego?')],after:[T('Geslaagd! Hier is je diploma… Hé!','¡Has aprobado! Aquí tienes tu diploma… ¡Eh!')]},jefe('anna','meeuw',[T('O nee, die meeuw heeft je diploma!','¡Ay, no! ¡Esa gaviota tiene tu diploma!'),T('Kom op, je kunt het!','¡Vamos, tú puedes!')],[0,1]),fin],clue:'Alguien está robando las palabras del pueblo. La pista lleva a casa de Els.'},
2:{name:'La casa',sub:'Hablar de tu familia y de lo que tienes',steps:[
 hab('els',T('Hoi, kom binnen! Ik ben Els, de dochter van Truus.','¡Hola, pasa! Soy Els, la hija de Truus.'),Q('Dile algo bonito de la casa:','Wat een mooi huis!','¡Qué casa tan bonita!','Wat een klein huis!','¡Qué casa tan pequeña!','No es muy amable.'),T('Dank je! Kijk maar rond. Doe of je thuis bent.','¡Gracias! Mira lo que quieras. Como si estuvieras en tu casa.')),pal('2',8,'els'),
 lee('els','2a',T('Kijk, een foto van mijn familie. Zal ik ze even voorstellen?','Mira, una foto de mi familia. ¿Te los presento?')),
 bus(['sleutel','Ik ben mijn sleutel kwijt!','¡He perdido mi ___!'],['klok','Hoe laat is het? Kijk eens op de klok.','¿Qué hora es? Mira el ___.'],['koelkast','Is er nog melk? Kijk even in de koelkast.','¿Queda leche? Mira en la ___.'],['spiegel','Hoe zit mijn haar? Waar is de spiegel?','¿Cómo llevo el pelo? ¿Dónde está el ___?']),
 lee('henk','2b',T('Dag! Ik ben opa Henk. Kom er gezellig bij zitten.','¡Buenas! Soy el abuelo Henk. Ven, siéntate con nosotros.'),T('Vertel eens, waar woon jij?','Cuéntame, ¿dónde vives?')),gra('daan',2,T('Hé, dit is mijn kamer!','¡Eh, esta es mi habitación!'),T('Nou ja, je mag wel even kijken.','Bueno, puedes mirar un momento.')),pal('2',16,'daan'),foco,lee('daan','2c',T('Mijn bed is klein, maar mijn kast is heel groot!','Mi cama es pequeña, ¡pero mi armario es muy grande!')),
 jefe('els','stof',[T('Getver, wat een rommel! Er zit iets onder het bed!','¡Puaj, qué desorden! ¡Hay algo debajo de la cama!'),T('Help je me even?','¿Me ayudas?')],['2','2a','2b','2c']),fin],clue:'El monstruo guardaba otra letra y un recibo del café de Sanne.'},
3:{name:'Comer y comprar',sub:'Pedir en un café, preguntar precios y colores',steps:[
 hab('sanne',T('Hoi! Wat wil je drinken?','¡Hola! ¿Qué quieres beber?'),Q('Pide un café:','Een koffie, alsjeblieft.','Un café, por favor.','Een kast, alsjeblieft.','Un armario, por favor.','Un armario no se bebe.'),T('Komt eraan! Kijk ondertussen maar even in de straat.','¡Ahora mismo! Mientras, date una vuelta por la calle.')),pal('3',8,'sanne'),
 lee('sanne','3a',T('Alsjeblieft, je koffie. Wil je er iets bij eten?','Aquí tienes tu café. ¿Quieres comer algo con él?')),
 bus(['soep','Ik heb het koud. Doe mij maar soep.','Tengo frío. Ponme una ___.'],['jas','Brr! Ik zoek een warme jas.','¡Brr! Busco un ___ que abrigue.'],['banaan','Mag ik een banaan?','¿Me das un ___?'],['schoen','Hé, ik ben mijn schoen kwijt!','¡Eh, he perdido mi ___!']),
 lee('mo','3b',T('Hallo! Kom binnen, alles is lekker goedkoop!','¡Hola! ¡Entra, está todo muy barato!')),gra('mo',3,T('Korting? Nee joh, het is al zo goedkoop!','¿Descuento? ¡Qué va, si ya está baratísimo!')),pal('3',18,'lotte'),foco,lee('lotte','3c',T('Hoi! Zoek je iets speciaals?','¡Hola! ¿Buscas algo en especial?'),T('Welke kleur vind je mooi?','¿Qué color te gusta?')),
 jefe('mo','robot',[T('Help! De kassa is gek geworden!','¡Socorro! ¡La caja se ha vuelto loca!'),T('Hij wil steeds meer geld!','¡Quiere cada vez más dinero!')],['3','3a','3b','3c']),fin],clue:'Dentro del robot había una letra y un billete de tren.'},
4:{name:'Moverse',sub:'Preguntar el camino, coger el tren y decir la hora',steps:[
 hab('joris',T('Goedemiddag! Mag ik je kaartje even zien?','¡Buenas tardes! ¿Me enseñas tu billete?'),Q('Dáselo y pregunta por el hotel:','Alsjeblieft. Waar is het hotel?','Aquí tienes. ¿Dónde está el hotel?','Alsjeblieft. Waar is het bad?','Aquí tienes. ¿Dónde está la bañera?','«Bad» es bañera. En el hotel habrá una.'),T('In het centrum. Loop maar een rondje door de stad!','En el centro. ¡Date una vuelta por la ciudad!')),pal('4',7,'joris'),
 lee('fatima','4a',T('Hoi! Ben je de weg kwijt?','¡Hola! ¿Te has perdido?'),T('Geen probleem, ik leg het even uit.','No pasa nada, te lo explico.')),
 bus(['museum','Ga hier rechtdoor, naar het museum.','Ve todo recto, hasta el ___.'],['halte','Ik sta bij de halte. Waar ben jij?','Estoy en la ___. ¿Dónde estás tú?'],['koffer','Heb jij mijn koffer gezien?','¿Has visto mi ___?'],['kerk','We zien elkaar bij de kerk.','Nos vemos en la ___.']),
 lee('joris','4b',T('Weet je hoe laat het is? De trein wacht niet!','¿Sabes qué hora es? ¡El tren no espera!')),gra('joris',4,T('Rustig maar, je hebt nog vijf minuten.','Tranquil{a}, te quedan cinco minutos.')),pal('4',14,'fatima'),foco,lee('fatima','4c',T('Ik ga naar huis. Loop je een stukje mee?','Me voy a casa. ¿Me acompañas un trozo?')),
 jefe('joris','wolk',[T('Dames en heren, er rijden geen treinen door de storm.','Señoras y señores, no circulan trenes por la tormenta.'),T('Kun jij die wolk wegjagen?','¿Puedes espantar tú esa nube?')],['4','4a','4b','4c']),fin],clue:'Al irse la nube cayó una letra y un sobre del ayuntamiento.'},
5:{name:'Gestiones',sub:'Dar tus datos, pedir cita y decir qué te duele',steps:[
 hab('wit',T('Goedemorgen. Heeft u een afspraak?','Buenos días. ¿Tiene cita?'),Q('Dile que sí:','Ja, ik heb een afspraak om tien uur.','Sí, tengo cita a las diez.','Ja, ik heb een pannenkoek om tien uur.','Sí, tengo una tortita a las diez.','«Pannenkoek» es tortita.'),T('Een momentje, alstublieft. U kunt hier wachten.','Un momento, por favor. Puede esperar aquí.')),pal('5',7,'wit'),
 lee('wit','5a',T('Zegt u het maar. Wat is uw naam?','Usted dirá. ¿Cómo se llama?')),
 bus(['paspoort','Mag ik uw paspoort even zien?','¿Me enseña su ___?'],['pen','Wilt u hier tekenen? Hier is een pen.','¿Puede firmar aquí? Tenga un ___.'],['pleister','Au! Heeft iemand een pleister?','¡Ay! ¿Alguien tiene una ___?'],['agenda','Volgende week? Even in mijn agenda kijken.','¿La semana que viene? Voy a mirar mi ___.']),
 lee('vos','5b',T('Hallo, ik ben dokter Vos. Wat is er aan de hand?','Hola, soy la doctora Vos. ¿Qué te pasa?'),T('Waar heb je pijn?','¿Dónde te duele?')),gra('vos',5,T('Je moet een paar dagen rusten. En veel water drinken!','Tienes que descansar unos días. ¡Y beber mucha agua!')),pal('5',13,'wit'),foco,lee('vos','5c',T('Kun je volgende week terugkomen? Maandag misschien?','¿Puedes volver la semana que viene? ¿El lunes, quizás?')),
 jefe('wit','draak',[T('O jee, er zijn veel te veel formulieren!','¡Ay, madre, hay demasiados formularios!'),T('Pas op, ze bewegen!','¡Cuidado, se mueven!')],['5','5a','5b','5c']),fin],clue:'Entre los papeles había una letra y una postal de la playa.'},
6:{name:'Tiempo libre',sub:'Hablar del tiempo y contar lo que hiciste',steps:[
 hab('sofie',T('Hé, hoi! Lekker weertje, hè?','¡Eh, hola! Qué buen tiempo, ¿eh?'),Q('Dale la razón:','Ja, heerlijk!','¡Sí, buenísimo!','Ja, jammer!','¡Sí, qué pena!','«Jammer» es una pena.'),T('Kom, we gaan lekker naar het strand!','¡Venga, vamos a la playa!')),pal('6',7,'sofie'),
 lee('sofie','6a',T('Zie je die wolken? Straks gaat het regenen.','¿Ves esas nubes? Dentro de un rato va a llover.')),
 bus(['paraplu','Het regent! Heb jij een paraplu?','¡Está lloviendo! ¿Tienes un ___?'],['gitaar','Bram, waar is je gitaar?','Bram, ¿dónde está tu ___?'],['ijs','Ik heb zin in ijs!','¡Me apetece un ___!'],['cadeau','Sst! Dit cadeau is voor Sofie.','¡Chis! Este ___ es para Sofie.']),
 lee('bram','6b',T('Ken je dit liedje? Zing maar mee!','¿Conoces esta canción? ¡Canta conmigo!')),gra('bram',6,T('Wat heb je gisteren gedaan?','¿Qué hiciste ayer?')),pal('6',14,'sofie'),foco,lee('bram','6c',T('Ik heb de hele dag gitaar gespeeld. En jij?','He estado todo el día tocando la guitarra. ¿Y tú?')),
 jefe('sofie','krab',[T('Au, mijn teen! Wat een enorme krab!','¡Ay, mi dedo! ¡Qué cangrejo más enorme!')],['6','6a','6b','6c']),fin],clue:'El cangrejo escondía las últimas letras. Juntas forman WOORDEN: palabras. Ya sabes adónde ha ido el ladrón.'}};
const fin7=(n,d1,d2,f,F,d3)=>[hab(n,...d1),pal('7'+f,8,n),lee(n,'7'+f+'t',d2),bus(...F),gra(n,'7'+f,d3),jefe(n,'dief',[T('Kijk, daar! Dat is de woordendief!','¡Mira, ahí! ¡Es el ladrón de palabras!'),T('Jij kunt hem stoppen. Jij kent alle woorden!','Tú puedes pararlo. ¡Te sabes todas las palabras!')],null),fin];
const CH7={
vivir:{name:'Tu propia casa',sub:'Mudarte y dejar el piso a punto',steps:fin7('ria',[T('Gefeliciteerd met je nieuwe woning! Ik ben Ria, de huurbaas.','¡Felicidades por tu nueva casa! Soy Ria, la casera.'),Q('Pregunta por el alquiler:','Dank je! Hoeveel is de huur?','¡Gracias! ¿Cuánto es el alquiler?','Dank je! Hoeveel is de buurman?','¡Gracias! ¿Cuánto cuesta el vecino?','«Buurman» es vecino.'),T('Dat staat in het contract. Pak eerst je dozen maar uit!','Está en el contrato. ¡Primero desempaqueta tus cajas!')],T('Hier is het contract. Lees het rustig door.','Aquí está el contrato. Léelo con calma.'),'vivir',[['hamer','Ik wil een lamp ophangen. Heb je een hamer?','Quiero colgar una lámpara. ¿Tienes un ___?'],['bezem','Wat een rommel! Waar staat de bezem?','¡Qué desorden! ¿Dónde está la ___?'],['verwarming','Koud, hè? Zet de verwarming maar aan.','Hace frío, ¿eh? Enciende la ___.'],['brievenbus','Er is post voor je! Kijk maar in de brievenbus.','¡Tienes correo! Mira en el ___.']],T('Het begint al op een echt thuis te lijken!','¡Ya empieza a parecer un hogar de verdad!'))},
trabajar:{name:'La oficina',sub:'Tu primer día con el equipo',steps:fin7('karin',[T('Goedemorgen! Jij bent vast de nieuwe collega. Ik ben Karin.','¡Buenos días! Seguro que eres {el} nuev{a} del equipo. Soy Karin.'),Q('Preséntate:','Ja, dat klopt! Ik ben {n}.','¡Sí, exacto! Soy {n}.','Nee, ik ben de printer.','No, soy la impresora.','«Printer» es impresora.'),T('Welkom! Loop even rond, dan leer je het kantoor kennen.','¡Te doy la bienvenida! Date una vuelta y así conoces la oficina.')],T('Over vijf minuten hebben we een vergadering. Kom je ook?','Dentro de cinco minutos tenemos una reunión. ¿Vienes?'),'trabajar',[['koffiemachine','Eerst koffie! Waar is de koffiemachine?','¡Primero, café! ¿Dónde está la ___?'],['whiteboard','Goed idee! Schrijf het maar op het whiteboard.','¡Buena idea! Escríbela en la ___.'],['prullenbak','Dit is oud. Gooi maar in de prullenbak.','Esto es viejo. Tíralo a la ___.'],['map','Je contract zit in die map.','Tu contrato está en esa ___.']],T('Je doet het hartstikke goed!','¡Lo estás haciendo genial!'))},
colegas:{name:'La fiesta',sub:'Una noche con los amigos del pueblo',steps:fin7('jip',[T('Hé, daar ben je! Kom binnen! Ik ben Jip.','¡Eh, ya estás aquí! ¡Pasa! Soy Jip.'),Q('Dile que te gusta la fiesta:','Hoi! Wat een tof feest!','¡Hola! ¡Qué fiesta tan guay!','Hoi! Wat een saai feest!','¡Hola! ¡Qué fiesta tan aburrida!','«Saai» es aburrido.'),T('Leuk, hè? Pak lekker wat te drinken!','Está bien, ¿eh? ¡Coge algo de beber!')],T('Ken je iedereen al? Kom, ik stel je voor!','¿Ya conoces a todos? ¡Ven, te los presento!'),'colegas',[['microfoon','Karaoke! Wie heeft de microfoon?','¡Karaoke! ¿Quién tiene el ___?'],['pizza','Ik heb honger. Is er nog pizza?','Tengo hambre. ¿Queda ___?'],['speaker','Ik hoor niks! Zet de speaker eens harder.','¡No oigo nada! Sube el ___.'],['camera','Even een foto! Waar is de camera?','¡Una foto! ¿Dónde está la ___?']],T('Je blijft toch nog wel even?','Te quedas un rato más, ¿no?'))}};
for(const k in CH7)CH7[k].clue='Has recuperado todas las palabras. Klinkerdam vuelve a tener letreros, y ahora sabes leerlos.';
Object.assign(SMALL,{els:['Hoi! Wil je een kopje thee?','¡Hola! ¿Quieres una taza de té?'],daan:['Zullen we voetballen?','¿Jugamos al fútbol?'],henk:['Ah, daar ben je weer!','¡Ah, ya estás aquí otra vez!'],sanne:['Hoi! Nog een koffie?','¡Hola! ¿Otro café?'],mo:['Hallo! Zeg het maar.','¡Hola! Dime.'],lotte:['Leuke jas heb je aan!','¡Qué chulo el abrigo que llevas!'],joris:['Goede reis!','¡Buen viaje!'],fatima:['Hé! Doet je fiets het nog?','¡Eh! ¿Te funciona la bici?'],wit:['Goedemiddag. Kan ik u helpen?','Buenas tardes. ¿Puedo ayudarle?'],vos:['Hoi! Voel je je al beter?','¡Hola! ¿Ya te encuentras mejor?'],bram:['Heb je een verzoeknummer?','¿Quieres pedir alguna canción?'],sofie:['Heerlijk, dat zonnetje!','¡Qué gusto, este solecito!'],sem:['Hé, alles goed?','¡Eh! ¿Todo bien?'],ria:['En, bevalt het huis?','¿Qué, te gusta la casa?'],karin:['Lukt het allemaal?','¿Te vas apañando?'],jip:['Kom op, dansen!','¡Venga, a bailar!']});
