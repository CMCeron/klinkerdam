// Vocabulario: todas las palabras del juego, por zonas. Cada línea: palabra|frase de ejemplo. La palabra es también su identificador.
// Su traducción y cómo suena están en src/textos/<idioma>/palabras.js.
// W: identificador: [artículo, palabra, traducción, cómo suena, frase, traducción de la frase, zona]
const W={};
const zona=(z,t)=>t.trim().split('\n').forEach(l=>{const[p,a]=l.split('|'),m=p.match(/^(de|het) (.+)$/),w=m?m[2]:p,[es,pr,b]=TXT.palabras[w];W[w]=[m?m[1]:'',w,es,pr,a,b,z]});
// Con dibujo en el mapa: zonas 0 y 1 (capítulo 1), '2' a '6' y '7vivir', '7trabajar', '7colegas'. Sin dibujo: letra al final. Por enfoque: '2vivir' a '6colegas'.
zona(0,`het huis|Dit is mijn huis.
de fiets|Ik heb een fiets.
de boom|De boom is groot.
de hond|De hond is lief.
de kat|De kat slaapt.
de bloem|De bloem is rood.
de bank|Ik zit op de bank.
de lantaarn|De lantaarn is aan.
de eend|De eend zwemt.
het water|Het water is koud.
het bord|Ik lees het bord.
de brug|Ik loop over de brug.`);
zona(1,`de molen|De molen draait.
de school|Ik ga naar school.
de kaas|Ik eet kaas.
het brood|Het brood is warm.
de appel|Ik eet een appel.
de vis|De vis is vers.
de melk|Ik drink melk.
het ei|Ik wil een ei.
de koe|De koe eet gras.
het schaap|Het schaap is wit.
de boot|De boot is klein.
de tulp|De tulp is geel.`);
zona('2',`de tafel|De tafel is groot.
de stoel|De stoel is nieuw.
het bed|Het bed is zacht.
de kast|De jas hangt in de kast.
de lamp|De lamp is uit.
de deur|De deur is dicht.
het raam|Het raam is open.
de koelkast|De melk staat in de koelkast.
het bad|Ik zit in bad.
de plant|De plant heeft water nodig.
het boek|Ik lees een boek.
de klok|De klok hangt aan de muur.
de televisie|De televisie is kapot.
de spiegel|Ik kijk in de spiegel.
de wc|Waar is de wc?
de sleutel|Ik zoek mijn sleutel.`);
zona('2a',`de moeder|Mijn moeder heet Els.
de vader|Mijn vader kookt.
de zus|Ik heb een zus.
de broer|Mijn broer is klein.
de opa|Opa zit in de tuin.
de oma|Oma drinkt koffie.
het kind|Het kind slaapt.
de familie|Dit is mijn familie.`);
zona('2b',`zijn|Wij zijn thuis.
hebben|Wij hebben een hond.
wonen|Ik woon in Klinkerdam.
slapen|Wij slapen boven.
koken|Ik kook vandaag.
mijn|Dit is mijn kamer.
jouw|Is dit jouw boek?`);
zona('2c',`groot|Het huis is groot.
klein|De keuken is klein.
mooi|Wat mooi!
oud|De klok is oud.
nieuw|Mijn bed is nieuw.
hier|Ik ben hier.
daar|De kat is daar.`);
zona('3',`de koffie|Een koffie, alsjeblieft.
de thee|De thee is heet.
het bier|Twee bier, alsjeblieft.
het sap|Ik drink sap.
de taart|De taart is lekker.
de soep|De soep is warm.
de friet|Friet met mayonaise.
de pannenkoek|Ik eet een pannenkoek.
de kassa|Je betaalt bij de kassa.
het geld|Ik heb geen geld.
de tas|Wil je een tas?
de aardappel|Een kilo aardappels.
de tomaat|De tomaat is rood.
de banaan|De banaan is geel.
de broek|De broek is te lang.
de jas|Ik koop een jas.
de schoen|Mijn schoen is nat.
het shirt|Het shirt is blauw.`);
zona('3a',`eten|Wij eten om zes uur.
drinken|Wat wil je drinken?
lekker|Lekker, die soep!
met|Koffie met melk.
zonder|Thee zonder suiker.
niet|Ik drink niet.
geen|Ik wil geen vis.
de rekening|De rekening, alsjeblieft.`);
zona('3b',`kopen|Ik wil een tas kopen.
betalen|Kan ik hier betalen?
duur|Dat is duur!
goedkoop|De appels zijn goedkoop.
hoeveel|Hoeveel kost dit?
twaalf|Dat is twaalf euro.
twintig|De broek kost twintig euro.
vijftig|Vijftig euro is te duur.
honderd|Ik heb honderd euro.`);
zona('3c',`rood|Een rood shirt.
blauw|De lucht is blauw.
groen|Het gras is groen.
geel|Mijn jas is geel.
zwart|Ik zoek zwarte schoenen.
wit|Het shirt is wit.`);
zona('4',`de trein|De trein is laat.
de tram|De tram stopt hier.
de auto|De auto is rood.
de bus|Ik neem de bus.
het station|Waar is het station?
het stoplicht|Het stoplicht is rood.
de kerk|De kerk is oud.
het museum|Het museum is open.
het hotel|Ik slaap in een hotel.
de halte|Ik wacht bij de halte.
het kaartje|Een kaartje naar Utrecht.
de koffer|Mijn koffer is zwaar.
de winkel|De winkel is dicht.
het zebrapad|Ik loop over het zebrapad.`);
zona('4a',`links|Ga hier links.
rechts|Het hotel is rechts.
rechtdoor|Ga rechtdoor.
naast|De bank is naast de kerk.
op|Het boek ligt op de tafel.
onder|De kat zit onder de stoel.
achter|Het park is achter het museum.
dichtbij|Het station is dichtbij.
ver|Is het ver?`);
zona('4b',`het uur|Het is drie uur.
half|Het is half drie.
het kwartier|Ik kom over een kwartier.
vandaag|Vandaag is het maandag.
morgen|Tot morgen!
gisteren|Gisteren was het koud.
nu|Ik ga nu.
laat|Hoe laat is het?
vroeg|Het is nog vroeg.`);
zona('4c',`gaan|Wij gaan naar huis.
komen|Kom je ook?
lopen|Ik loop naar het werk.
rijden|De bus rijdt niet.
wachten|Wacht even!
zoeken|Ik zoek de halte.`);
zona('5',`de computer|De computer is traag.
de telefoon|Mijn telefoon is leeg.
de brief|Ik krijg een brief.
de pen|Heb je een pen?
het formulier|Vul het formulier in.
het paspoort|Hier is mijn paspoort.
de dokter|Ik ga naar de dokter.
het bureau|Het bureau is vol.
de printer|De printer doet het niet.
de pil|Neem twee pillen.
de pleister|Ik heb een pleister nodig.
de thermometer|De thermometer zegt 38.
de agenda|Het staat in mijn agenda.`);
zona('5a',`de naam|Wat is je naam?
het adres|Dit is mijn adres.
het nummer|Wat is je nummer?
de afspraak|Ik heb een afspraak.
kunnen|Kun je me helpen?
moeten|Ik moet werken.
mogen|Mag ik hier zitten?
willen|Ik wil naar huis.
helpen|Kan ik u helpen?`);
zona('5b',`het hoofd|Mijn hoofd doet pijn.
de buik|Ik heb pijn in mijn buik.
de rug|Mijn rug doet pijn.
de arm|Mijn arm is gebroken.
het been|Mijn been is moe.
de hand|Geef me je hand.
de keel|Ik heb keelpijn.
ziek|Ik ben ziek.
de pijn|Waar heb je pijn?`);
zona('5c',`maandag|Maandag werk ik.
dinsdag|Tot dinsdag!
woensdag|Kan het woensdag?
donderdag|Donderdag is de markt.
vrijdag|Vrijdag ben ik vrij.
zaterdag|Zaterdag slaap ik lang.
zondag|Zondag is alles dicht.`);
zona('6',`de zee|De zee is koud.
de bal|Gooi de bal!
de parasol|Ik zit onder de parasol.
het ijs|Ik wil een ijsje.
de schelp|De schelp is wit.
de vlieger|De vlieger is hoog.
de zonnebril|Waar is mijn zonnebril?
de paraplu|Neem een paraplu mee.
de tent|Wij slapen in een tent.
het vuur|Het vuur is warm.
de gitaar|Bram speelt gitaar.
de radio|De radio staat aan.
de ballon|De ballon is rood.
het cadeau|Dit cadeau is voor jou.`);
zona('6a',`het weer|Mooi weer, hè?
de zon|De zon schijnt.
de regen|Ik hou niet van regen.
de wind|Er is veel wind.
de sneeuw|De sneeuw is wit.
warm|Het is warm vandaag.
koud|Ik heb het koud.`);
zona('6b',`spelen|De kinderen spelen buiten.
zwemmen|Ik zwem in de zee.
dansen|Wil je dansen?
lachen|Wij lachen veel.
zingen|Zij zingt mooi.
leuk|Wat leuk!
moe|Ik ben moe.
blij|Ik ben blij.`);
zona('6c',`gegeten|Ik heb friet gegeten.
gedronken|Ik heb thee gedronken.
gezien|Ik heb de zee gezien.
gespeeld|Wij hebben gespeeld.
gewerkt|Ik heb gisteren gewerkt.
geweest|Ik ben in Utrecht geweest.
gekocht|Ik heb een jas gekocht.
altijd|Hij is altijd laat.
nooit|Ik ben nooit moe.`);
zona('2vivir',`de woning|Ik zoek een woning.
huren|Ik wil een kamer huren.
de huur|De huur is hoog.
de verdieping|Ik woon op de eerste verdieping.
de buurman|De buurman is aardig.`);
zona('3vivir',`de boodschappen|Ik doe boodschappen.
de aanbieding|De kaas is in de aanbieding.
de bon|Wilt u de bon?
het statiegeld|Er zit statiegeld op de fles.
open|De winkel is open.`);
zona('4vivir',`de buurt|Een rustige buurt.
het fietspad|Niet op het fietspad lopen!
het abonnement|Ik heb een abonnement.
inchecken|Vergeet niet in te checken.
uitchecken|Vergeet niet uit te checken.`);
zona('5vivir',`de gemeente|Ik ga naar de gemeente.
de huisarts|Mijn huisarts is dichtbij.
de verzekering|Een verzekering is verplicht.
inschrijven|Ik wil me inschrijven.
de apotheek|De apotheek is open.`);
zona('6vivir',`de verjaardag|Fijne verjaardag!
de buurvrouw|De buurvrouw bakt taart.
uitnodigen|Ik nodig je uit.
samen|Wij eten samen.
thuis|Ik ben thuis.`);
zona('2trabajar',`het werk|Ik ga naar mijn werk.
werken|Waar werk je?
de baas|Mijn baas heet Karin.
de collega|Dit is mijn collega.
thuiswerken|Ik werk vandaag thuis.`);
zona('3trabajar',`de lunch|De lunch is om twaalf uur.
de pauze|Wij hebben pauze.
de kantine|Ik eet in de kantine.
de boterham|Een boterham met kaas.
snel|Ik eet snel.`);
zona('4trabajar',`op tijd|Ik ben op tijd.
de vertraging|De trein heeft vertraging.
de file|Ik sta in de file.
vertrekken|De trein vertrekt om acht uur.
aankomen|Hoe laat kom je aan?`);
zona('5trabajar',`het contract|Ik teken het contract.
het salaris|Mijn salaris is goed.
de vergadering|De vergadering begint om negen uur.
de e-mail|Ik stuur een e-mail.
vrij|Morgen ben ik vrij.`);
zona('6trabajar',`de vakantie|Ik ga op vakantie.
de borrel|Kom je naar de borrel?
het weekend|Fijn weekend!
het bedrijf|Het bedrijf is klein.
klaar|Ik ben klaar.`);
zona('2colegas',`de vriend|Sem is mijn vriend.
de vriendin|Mijn vriendin heet Lotte.
het bericht|Stuur me een bericht.
kletsen|Wij kletsen uren.
gezellig|Wat gezellig hier!`);
zona('3colegas',`proost|Proost allemaal!
trakteren|Ik trakteer!
het rondje|Dit rondje is van mij.
de honger|Ik heb honger.
de dorst|Heb je dorst?`);
zona('4colegas',`afspreken|Zullen we afspreken?
meegaan|Ga je mee?
de plek|Dit is een leuke plek.
straks|Tot straks!
onderweg|Ik ben onderweg.`);
zona('5colegas',`sorry|Sorry, ik ben te laat.
jammer|Wat jammer!
beterschap|Beterschap, hè?
geen probleem|Nee hoor, geen probleem.
natuurlijk|Ja, natuurlijk!`);
zona('6colegas',`het feest|Het feest is zaterdag.
het lied|Ken je dit lied?
het spel|Wij spelen een spel.
grappig|Jij bent grappig.
verliefd|Is Sem verliefd?`);
zona('7vivir',`de doos|De doos is zwaar.
de verf|De verf is nog nat.
de ladder|Ik sta op de ladder.
de hamer|Mag ik je hamer lenen?
de brievenbus|Er zit post in de brievenbus.
de bezem|Ik veeg met de bezem.
de wasmachine|De wasmachine is kapot.
de verwarming|De verwarming staat aan.`);
zona('7vivirt',`verhuizen|Wij verhuizen morgen.
tekenen|Ik teken het contract.
de huurbaas|De huurbaas komt vandaag.
de borg|De borg is twee maanden huur.
de rommel|Wat een rommel!
schoon|De keuken is schoon.
kapot|Het raam is kapot.
repareren|Kun je dat repareren?`);
zona('7trabajar',`het scherm|Kijk naar het scherm.
het toetsenbord|Mijn toetsenbord is nieuw.
de muis|De muis werkt niet.
de map|Het zit in de map.
het whiteboard|Schrijf het op het whiteboard.
de koffiemachine|De koffiemachine is leeg.
de lift|Neem de lift.
de prullenbak|Gooi het in de prullenbak.`);
zona('7trabajart',`het project|Het project is klaar.
de klant|De klant is blij.
de planning|De planning is krap.
het idee|Goed idee!
de vraag|Ik heb een vraag.
het antwoord|Wat is het antwoord?
beginnen|Zullen we beginnen?
eindigen|De les eindigt om vijf uur.`);
zona('7colegas',`de microfoon|Geef mij de microfoon!
de speaker|De speaker staat hard.
het glas|Het glas is leeg.
de fles|Een fles water.
de pizza|Wie wil er pizza?
de slinger|Ik hang de slinger op.
de discobal|De discobal draait.
de camera|Lach naar de camera!`);
zona('7colegast',`de gast|Er zijn twintig gasten.
de grap|Dat was een grap!
meezingen|Iedereen zingt mee.
uitslapen|Morgen ga ik uitslapen.
blijven|Blijf nog even!
weggaan|Ga je al weg?
gisteravond|Gisteravond was leuk.
tof|Echt tof!`);
