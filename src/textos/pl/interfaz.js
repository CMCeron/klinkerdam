// Menús, avisos y preguntas en polaco.
// Algunos textos son funciones porque llevan un número o un nombre: así cada idioma ordena la frase y hace los plurales a su manera.
// Los nombres propios van en nominativo siempre que se puede, para no tener que declinarlos.
{// Plural polaco: 1 moneta, 2 monety, 5 monet, 12 monet, 22 monety
const plural=(n,uno,pocos,muchos)=>n==1?uno:n%10>1&&n%10<5&&(n%100<10||n%100>20)?pocos:muchos;
const monedas=n=>`${n} ${plural(n,'moneta','monety','monet')}`,monedasAc=n=>`${n} ${plural(n,'monetę','monety','monet')}`,serca=n=>`${n} ${plural(n,'serce','serca','serc')}`,pon={cesta:'do koszyka',bandeja:'na tacę',tarima:'na podest'},de={cesta:'w koszyku',bandeja:'na tacy',tarima:'na podeście'};
idioma('pl',{
genero:(s,chica,nombre)=>segunPersonaje(s,chica,nombre||(chica?'nowa sąsiadka':'nowy sąsiad')),
// En polaco no hay artículos: solo se quita lo que va entre paréntesis
sinArticulo:s=>s.replace(/ \(.*/,''),
portada:{
mapa:'Mapa gry. Poruszaj się strzałkami, naciśnij spację, żeby rozmawiać lub wejść, i T, żeby tłumaczyć.',
lema:'Ktoś ukradł słowa z miasteczka. Odzyskaj je i naucz się niderlandzkiego od zera.',
jugar:'Graj',continuar:'Kontynuuj',nueva:'Nowa gra',ayuda:'Dotknij miejsca, żeby tam pójść, albo przeciągnij palcem.',
deCero:'Zacząć od zera?',seBorra:'Słowa, monety i rozdziały z tej gry zostaną usunięte.',borrar:'Usuń i zacznij',conservar:'Zachowaj moją grę'},
comun:{
escuchar:'Posłuchaj',seguir:'Dalej',siguiente:'Następne',anterior:'Poprzednie',volver:'Wróć',salir:'Wyjdź',saltar:'Pomiń',guardar:'Zapisz',listo:'Gotowe',cerrar:'Zamknij',cancelar:'Anuluj',ahoraNo:'Nie teraz',
si:'Tak',no:'Nie',bien:'Dobrze!',tu:'Ty',hueco:'brakujące słowo',
de:(n,total)=>`${n} z ${total}`,suena:p=>`Brzmi jak „${p}”`},
accion:{
monedas:'Monety i plecak',menu:'Menu',
hablar:'Mów',retar:'Walcz',viajar:'Podróż',entrar:'Wejdź',cocina:'Gotuj',nevera:'Otwórz',recetas:'Przepisy',espejo:'Przejrzyj się',retos:'Wyzwania',
coger:'Weź',dejar:'Odłóż',traducir:'Tłumacz',recordar:'Przypomnij',esEsto:'To jest to!'},
objetivo:{
salir:'Wyjdź na ulicę drzwiami na dole',ganso:'Znajdź gęś między straganami',
terminada:'To już koniec historii. Zostały wyzwania, przepisy i inne ścieżki',bien:'Bardzo dobrze!',
habla:quien=>`${quien} czeka na rozmowę`,bici:'Podejdź do roweru i naciśnij Tłumacz',
pueblo:'Tłumacz rzeczy w miasteczku',canal:'Tłumacz rzeczy po tej stronie kanału',nuevas:donde=>'Tłumacz nowe rzeczy'+(donde?': '+donde:''),
busca:que=>`Znajdź: ${que}`,quedan:s=>s?`Zostało sekund: ${s}.`:'Zrobiło się późno, ale graj dalej.',
lleva:quien=>`Zanieś jedzenie. Czeka ${quien}`,cocina:falta=>'Ugotuj to u siebie w domu'+(falta.length?'. Brakuje: '+falta.join(', '):'')},
avisos:{
seApagan:'Niektóre słowa zaczynają ci uciekać z pamięci. Szukaj dymku ze znakiem zapytania.',
palabras:(n,quien)=>`Liczba słów: ${n}! Teraz czeka ${quien}.`,
buscaLoPedido:'Znajdź to, o co cię poproszono. Jeśli nie pamiętasz, spójrz na górę ekranu.',
sinTolk:'Nie wiesz, jak to się nazywa. Nie masz jeszcze tłumacza.',acercateBusca:'Podejdź bliżej do tego, czego szukasz.',acercate:'Podejdź bliżej do czegoś, żeby to przetłumaczyć.',
sinVoz:'Nie udało się wczytać tego głosu. Sprawdź połączenie i spróbuj jeszcze raz.',
stroopwafel:(n,nl,es,suena)=>`${n} ${nl}: ${es}. Brzmi jak „${suena}”. Stroopwafel trafia do plecaka.`,
crecido:'Gra urosła! Twoje słowa nadal są z tobą.',yaEsDeDia:'Jest już dzień. Możesz wyjść z domu.'},
tolk:{
nueva:'Nowe słowo!',olvidada:'To słowo ci ucieka',recordada:'Pamiętasz! Jedna moneta.',conocida:'Już je znasz',oirFrase:'Posłuchaj zdania',esoEs:'To jest to!',noEs:(nl,es)=>`Dat is ${nl}. To jest: ${es}.`,
objeto:'Nowy przedmiot',explica:'„Tłumacz”. Tłumaczy to, co mówią ludzie, i rzeczy, które widzisz. Podejdź do czegoś i naciśnij „Tłumacz”.',encender:'Włącz'},
vecinos:{
comprar:'Kup',deNoor:'Stroopwafle, kawa i składniki',mercado:['Pomóż na targu','Zadania z nagrodą'],repaso:['Powtórz 8 słów','Te, których najdłużej nie było'],enfoque:'Zmień ścieżkę',adios:'Do widzenia'},
puertas:{winkelbeek:'Droga do Winkelbeek otworzy się w rozdziale 3.',enfoque:'Te drzwi należą do innej ścieżki albo otworzą się później.',cerrada:'Jeszcze nie możesz tu wejść.'},
tren:{
noCircula:'Pociągi jeszcze nie jeżdżą: tablice są puste.',masAdelante:'Pociągiem można jeździć od rozdziału 4.',adonde:'Dokąd chcesz jechać?',aqui:'Jesteś tutaj',sinDuinzand:'Pociąg do Duinzand jeszcze nie jeździ.',
pueblos:{klinkerdam:'Kanał, targ i twój dom',winkelbeek:'Sklepy',spoordrecht:'Miasto',duinzand:'Plaża'}},
tiendas:{
yaTienes:'To już masz.',sinBici:'Najpierw potrzebujesz roweru.',yaEnCesta:'To już bierzesz.',unColor:'Możesz wybrać tylko jeden kolor.',
tienes:n=>`Masz ${monedasAc(n)}. Więcej zdobędziesz w wyzwaniach, walkach i zadaniach.`,mejorNo:'Jednak nie',cifra:(nl,n)=>`„${nl}” to ${n}.`,
paraCocinar:es=>es+', do gotowania',enCasa:'To stoi już w twoim domu w Klinkerdam.',
// En acusativo, como piden «Poproszę…» y «Oddajesz…»
pides:{wafel:'stroopwafla',koffie:'kawę',kaas:'kawałek sera',brood:'chleb',boter:'kostkę masła',bloem2:'paczkę mąki',melk:'butelkę mleka',ei:'jajko',erwten:'torebkę groszku',wortel:'marchewkę',worst:'kiełbasę',appel:'jabłko',suiker:'paczkę cukru',aardappel:'ziemniaka',kip:'kawałek kurczaka',ui:'cebulę',vis:'kawałek ryby',
appeltaart:'przepis na szarlotkę',paraplu:'parasolkę',tolk:'podpowiedź',plant:'roślinę',lamp:'lampę',klok:'zegar',televisie:'telewizor',stamppot:'przepis na purée z warzywami','jas:#f4f0ea':'biały płaszcz','jas:#2f3a5c':'granatowy płaszcz','jas:#e4702e':'pomarańczowy płaszcz','gorro:#1c4fa8':'niebieską czapkę z daszkiem','gorro:#f0d08a':'kapelusz','jas:#8a55ab':'pelerynę',
'bici:#e4572e':'rower','bici:#2f74d0':'niebieski rower','bici:#3fae5a':'zielony rower','bici:#e87fa0':'różowy rower',zonnebril:'okulary przeciwsłoneczne',vlieger:'latawiec',kibbeling:'przepis na smażoną rybę'},
// Lo mismo en nominativo, para decir «to…», y lo que significa solo la palabra
palabras:{wafel:'stroopwafel',koffie:'kawa',boter:'kostka masła',bloem2:'paczka mąki',melk:'butelka mleka',erwten:'torebka groszku',wortel:'marchewka',worst:'kiełbasa',suiker:'paczka cukru',aardappel:'ziemniak',ui:'cebula',paraplu:'parasolka',tolk:'podpowiedź',plant:'roślina',lamp:'lampa',appeltaart:'szarlotka',stamppot:'purée z warzywami',kibbeling:'smażona ryba','jas:#f4f0ea':'biały','jas:#2f3a5c':'granatowy','jas:#e4702e':'pomarańczowy','gorro:#1c4fa8':'czapka z daszkiem','gorro:#f0d08a':'kapelusz','jas:#8a55ab':'peleryna','bici:#e4572e':'rower','bici:#2f74d0':'niebieski','bici:#3fae5a':'zielony','bici:#e87fa0':'różowy',bel:'dzwonek',band:'opona'},
meDa:que=>`Poproszę ${que}.`,sonMonedas:n=>n==1?'To jedna moneta.':'Przetłumacz liczbę i zapłać.',
toca:'Dotknij tego, co chcesz kupić.',completa:precio=>`Jakiego słowa brakuje? Cena: ${precio}.`,esOtra:(nl,es)=>`„${nl}” to ${es}.`,
aLaCesta:(que,lugar)=>`Przenieś ${que} ${pon[lugar]}.`,cestaLlena:'Więcej się nie zmieści. Najpierw zapłać.',mucho20:quien=>`${quien} przyjmuje najwyżej dwadzieścia monet naraz. Najpierw zapłać.`,
devuelve:lugar=>`Dotknij czegoś ${de[lugar]}, żeby to oddać.`,devuelto:que=>`Oddajesz ${que}.`,
pagar:'Zapłać',yaEsta:'Gotowe',volver:'Oglądaj dalej',
monedas:'Przenieś monety na talerzyk. Dotknij ich, żeby je zabrać.',hasPuesto:nl=>`Na talerzyku jest <b lang="nl">${nl}</b>.`,moneda:n=>`Moneta o wartości ${n}`,enPlatillo:n=>`Zabierz monetę o wartości ${n}`,
faltaDinero:'Nie masz więcej monet.',gracias:'Dokładnie tyle!',llevas:'Bierzesz',mochila:'Schowaj do plecaka',mas:'Więcej rzeczy',teclado:'Na klawiaturze: strzałki, żeby wybrać, i spacja, żeby wziąć.'},
cafe:{
servir:'Podaj',que:'Dotknij tego, co podajesz z tacy:',met:'z mlekiem',zonder:'bez mleka',voy:'Już się robi!',llena:'Na tacy nie ma już miejsca. Zanieś coś albo odstaw na bar.',dejas:que=>`Odstawiasz na bar: ${que}.`,propina:n=>`Napiwek: ${monedas(n)}.`,
objetivo:(n,total,lleva)=>`Klienci: ${n} z ${total}. `+(lleva.length?`Na tacy: ${lleva.join(', ')}`:'Zapytaj ich, czego chcą, i weź to z baru')},
recados:{
pagaTarta:'Sanne płaci ci za ciasto: 5 monet.',lista:'Lista od Sanne',dinero:cuanto=>`Na wszystko masz ${cuanto}.`,toca:'Dotknij czegoś, żeby zapytać o cenę.',
cosas:{'de nieuwe lamp':'nowa lampa','de oude lamp':'stara lampa','de mooie stoel':'ładne krzesło','de oude stoel':'stare krzesło','de grote klok':'duży zegar','de kleine klok':'mały zegar'},
miraLista:'Przeczytaj jeszcze raz listę od Sanne.',miraPrecios:'To za dużo. Zamień coś na tańszą rzecz.',cifras:'<b lang="nl">twaalf</b> to 12, <b lang="nl">twintig</b> to 20, <b lang="nl">vijftig</b> to 50, a <b lang="nl">honderd</b> to 100.',
elige:'Wybierz kolor i dotknij ubrania.',antesColor:'Najpierw wybierz kolor.',tocaPrenda:'Teraz dotknij ubrania.',es:(nl,es)=>`Szukaj „${nl}”: ${es}.`},
llevar:{
manosLlenas:'Już coś niesiesz. Najpierw zanieś to na miejsce.',noAqui:que=>`To nie tutaj: to jest ${que}. Spójrz na górę ekranu, tam jest wskazówka.`,entregado:'Na swoim miejscu!',vuelve:quien=>`Gotowe! Wróć, czeka ${quien}`,
faltan:n=>n==1?'Jedna rzecz nie jest na swoim miejscu':`Rzeczy nie na swoim miejscu: ${n}`,llevas:(que,quien)=>`Niesiesz: ${que}. Czeka ${quien}`},
tekening:{ayuda:'Wybierz słowo i dotknij na rysunku tego, co oznacza.',no:'Tam pasuje inne słowo.',lista:'Rysunek ma już wszystkie słowa!'},
senalar:{
sitio:n=>`Miejsce ${n}`,
ayuda:{raadsel:'Dotknij na rysunku tego, co widzi Anna.',foto:'Dotknij na zdjęciu osoby, o której mowa.',mesa:'Dotknij zamówionego naleśnika.',trenes:'Dotknij pociągu dla tej walizki. Czerwona wskazówka zegara pokazuje godzinę.',cura:'Weź to, czego potrzeba, i dotknij miejsca, które boli.',agenda:'Dotknij dnia, który pasuje.'},
no:{raadsel:'Ona widzi coś innego.',foto:'To nie ta osoba.',mesa:'To nie ten naleśnik.',trenes:'To nie ten pociąg.',cura:'Tam nie boli.',agenda:'Ten dzień nie pasuje.'},
pista:(nl,es)=>`Podpowiedź: <b lang="nl">${nl}</b> to ${es}.`,ayudaMano:'Teraz dotknij miejsca, które boli.',antesMano:'Najpierw weź coś z tacy.',noMano:'Miejsce się zgadza, ale prośba była o coś innego.'},
papeleo:{ayuda:'Wysłuchaj wszystkiego, dotknij pola i wybierz właściwą odpowiedź.',repasa:'Sprawdź pola na czerwono.',entregar:'Oddaj',mas:(n,total)=>`Co jeszcze? (${n} z ${total})`},
cancion:{estrofa:(n,total)=>`Zwrotka ${n} z ${total}`,oir:n=>`Posłuchaj wersu ${n}`,ayuda:'Dotknij wersu, żeby go usłyszeć, i wstaw po kolei brakujące słowa.',cantar:'Śpiewamy!',todos:'Wszyscy razem!',no:'Jedno słowo nie pasuje. Posłuchaj wersu jeszcze raz.',pista:(nl,es)=>`Podpowiedź: tu pasuje <b lang="nl">${nl}</b>, ${es}.`},
contestar:{correo:'Co odpowiesz?',gasten:'Co powiesz?',no:'To nie pasuje do tej wypowiedzi.',es:(nl,es)=>`<b lang="nl">${nl}</b> ${es}`},
pagar:{puesto:n=>`Kładziesz: ${n}`,moneda:n=>`Dodaj ${monedasAc(n)}`,ayuda:n=>`Posłuchaj, ile to kosztuje, i połóż tę kwotę. Zostało ci: ${n}.`,pagar:'Zapłać',poco:'To za mało.',mucho:'To za dużo.',pista:(nl,n)=>`<b lang="nl">${nl}</b> to ${n}.`},
ayer:{pregunta:quien=>`${quien}: co się działo wczoraj?`,cartas:{gitaar:'Granie na gitarze',kassa:'Praca w sklepie',vlieger:'Kupno latawca',ijs:'Jedzenie lodów',taart:'Zjedzenie ciasta'}},
mercado:{
misiones:{carteles:'Pomieszane tabliczki',puesto:'Obsłuż stragan',cuenta:'Rachunek',ganso:'Gęś z targu'},
premio:'Każde zadanie daje 5 monet, a za pierwszym razem także składnik.',hecha:'Zrobione. Można powtórzyć',hechaSinPremio:'Zrobione. Można powtórzyć bez nagrody',recibes:(n,ademas)=>`Dostajesz ${monedasAc(n)}${ademas?'. Dodatkowo: '+ademas:''}.`,
noEsEso:'To nie to. Spróbuj jeszcze raz.',queCartel:'Jaka tabliczka pasuje do tego straganu?',cartelBien:nl=>`Tabliczka na miejscu: <b lang="nl">${nl}</b>.`,
quePide:'Czego chce klient?',esoEs:nl=>`Zgadza się, <b lang="nl">${nl}</b>.`,cuantos:'Ile?',cifra:(nl,n)=>`<b lang="nl">${nl}</b> to ${n}.`,cuantoCobras:'Ile to kosztuje razem?'},
cocina:{
verbos:{snijden:'Kroić',bakken:'Smażyć lub piec',koken:'Gotować',roeren:'Mieszać',stampen:'Tłuc'},
favorita:'Jakie to ulubione danie?',noParece:'Chyba nie to. Spójrz jeszcze raz na wskazówki.',
apuntas:(nl,ingredientes,tosti)=>`To musi być <b lang="nl">${nl}</b>. Zapisujesz przepis: ${ingredientes.join(', ')}. ${tosti?'Masło jest w lodówce u ciebie w domu.':'Składniki można kupić na targu, sprzedaje je Noor.'}`,
asiSeLlama:plato=>`${plato}! Tak, to się tak nazywa! Dziękuję!`,premio:'Zostaje ci przepis i 10 monet.',
cocinaEnCasa:(plato,falta)=>`Ugotuj u siebie w domu: ${plato}${falta.length?'. Brakuje: '+falta.join(', '):''}.`,
enNevera:'W lodówce jest',mantequilla:'masło. Bierzesz je ze sobą.',sinIngredientes:'Nie masz już składników. Można je kupić na targu w Klinkerdam.',
misRecetas:(n,platos)=>`Moje przepisy: ${n} z 9. Możesz nosić 3 dania naraz (masz ${platos}).`,devuelve:(plato,n)=>`${plato}. Przywraca ${serca(n)}`,
seVende:donde=>`Do kupienia: ${donde}`,noRecuerda:quien=>`${quien} nie pamięta nazwy`,ninguna:'Nie znasz jeszcze żadnego przepisu.',
otroVerbo:(nl,es)=>`To jest do „${nl}”, ${es.toLowerCase()}.`,otroIngrediente:(nl,es)=>`To „${nl}”, ${es}.`,
resultado:['Da się zjeść','Bardzo dobrze ci wyszło!','Wyszło ci znakomicie!'],estrellas:n=>`Gwiazdki: ${n} z 3`,record:'Twoje najlepsze danie do tej pory!',
notas:['Może być lepiej','Dobra robota!','Idealnie!'],queCoges:'Przeczytaj zdanie i dotknij tego, czego potrzeba.',teclado:'Na klawiaturze: przytrzymaj spację.',
gestos:{
cortar:'Przesuń palcem po kropkowanej linii, z góry na dół.',pelar:'Pocieraj skórkę, aż nic nie zostanie.',untar:'Pocieraj chleb, żeby pokryć go masłem.',
colocar:'Przeciągnij każdy plaster na środek chleba.',echar:'Przeciągnij na miejsce i puść.',verter:'Przytrzymaj, żeby nalać. Puść, gdy dojdzie do linii.',
romper:'Dotknij, gdy strzałka będzie w zielonej strefie.',remover:'Mieszaj kółkami, bez pośpiechu.',voltear:'Poczekaj, aż się zarumieni, i przesuń w górę, żeby odwrócić.',
dorar:'Dotknij każdego kawałka, gdy się zarumieni.',hornear:'Dotknij piekarnika, gdy ciasto się zarumieni.',hervir:'Przytrzymaj, żeby zwiększyć ogień. Strzałka ma zostać na zielonym.',
machacar:'Dotykaj kawałków, żeby je utłuc.',espolvorear:'Przesuwaj nad całością, aż wszystko będzie pokryte.'},
pasos:{
'Snijd het brood.':['Pokrój… co trzeba pokroić?','Pokrój chleb.'],
'Smeer de boter op het brood.':['Posmaruj czymś chleb. Czym?','Posmaruj chleb masłem.'],
'Snijd de kaas.':['Teraz pokrój… co?','Pokrój ser.'],
'Leg de kaas op het brood.':['Połóż coś na chlebie. Co?','Połóż ser na chlebie.'],
'Bak de tosti.':['Czego potrzebujesz, żeby zrobić tosta?','Usmaż tosta.'],
'Doe de bloem in de kom.':['Wsyp coś do miski. Tutaj „bloem” to nie kwiat','Wsyp mąkę do miski.'],
'Breek het ei.':['Rozbij… co?','Rozbij jajko.'],
'Giet de melk in de kom.':['Wlej coś do miski. Co?','Wlej mleko do miski.'],
'Roer alles goed door.':['Czego teraz potrzebujesz?','Wymieszaj wszystko dobrze.'],
'Bak de pannenkoek.':['A na koniec?','Usmaż naleśnik.'],
'Schil de wortel.':['Obierz… co?','Obierz marchewkę.'],
'Snijd de wortel.':['Pokrój… co?','Pokrój marchewkę.'],
'Doe de erwten in de pan.':['Wrzuć coś do garnka. Co?','Wrzuć groszek do garnka.'],
'Kook de soep.':['W czym robi się zupę?','Ugotuj zupę.'],
'Snijd de worst.':['Pokrój… co?','Pokrój kiełbasę.'],
'Roer de soep.':['Czego teraz potrzebujesz?','Zamieszaj zupę.'],
'Schil de appel.':['Obierz… co?','Obierz jabłko.'],
'Snijd de appel.':['Pokrój… co?','Pokrój jabłko.'],
'Doe de boter in de kom.':['Włóż coś do miski. Co?','Włóż masło do miski.'],
'Strooi de suiker over de taart.':['Posyp czymś ciasto. Czym?','Posyp ciasto cukrem.'],
'Bak de taart.':['„Bakken” mówi się i o patelni, i o piekarniku. Co bierzesz?','Upiecz ciasto.'],
'Schil de aardappel.':['Obierz… co?','Obierz ziemniaka.'],
'Snijd de aardappel.':['Pokrój… co?','Pokrój ziemniaka.'],
'Kook alles gaar.':['W czym się to wszystko gotuje?','Gotuj wszystko do miękkości.'],
'Stamp alles fijn.':['Czego potrzebujesz, żeby zrobić purée?','Utłucz wszystko dokładnie.'],
'Leg de worst erop.':['Połóż coś na wierzchu. Co?','Połóż kiełbasę na wierzchu.'],
'Bak de poffertjes.':['Czego teraz potrzebujesz?','Usmaż małe naleśniczki.'],
'Strooi de suiker erover.':['Posyp je czymś. Czym?','Posyp je cukrem.'],
'Snijd de ui.':['Pokrój… co?','Pokrój cebulę.'],
'Doe de kip in de pan.':['Wrzuć coś do garnka. Co?','Wrzuć kurczaka do garnka.'],
'Snijd de vis.':['Pokrój… co?','Pokrój rybę.'],
'Strooi de bloem over de vis.':['Posyp czymś rybę. Czym?','Posyp rybę mąką.'],
'Bak de vis.':['A na koniec?','Usmaż rybę.'],
'Bak de oliebollen.':['Czego teraz potrzebujesz?','Usmaż pączki.']},
aLaMochila:'Schowaj do plecaka'},
retos:{
titulo:'Wyzwania',
lista:{reloj:['Na czas','Jak najwięcej odpowiedzi w 60 sekund'],memoria:['Memory','Dopasuj obrazki i słowa'],dehet:['De czy het','Seria, która kończy się przy pierwszym błędzie'],frases:['Zdania','Ułóż 5 zdań'],dia:['Wyzwanie dnia','Codziennie 10 innych pytań, z podwójną nagrodą']},
cerrados:'Wyzwania otworzą się po rozdziale 1.',hechoHoy:'Na dziś zrobione. Wróć jutro',record:(n,intentos)=>`Rekord: ${n}${intentos?' (liczba prób)':''}`,nuevoRecord:'Nowy rekord!',ganas:n=>`Wygrywasz ${monedasAc(n)}.`,otraVez:'Spróbuj jeszcze raz.',mas:'Więcej wyzwań',
aciertos:n=>`Dobre odpowiedzi: ${n}`,racha:n=>`Seria: ${n}`,rachaDe:n=>`Seria: ${n}`,es:nl=>`To <b lang="nl">${nl}</b>.`,era:'Poprawnie:',aLaPrimera:(n,total)=>`Za pierwszym razem: ${n} z ${total}`,frase:(n,total)=>`Zdanie ${n} z ${total}`,
intentos:n=>`${n} ${plural(n,'próba','próby','prób')}`,carta:n=>`Karta ${n}`,resuelto:n=>`Rozwiązane. Liczba prób: ${n}`,superado:'Wyzwanie dnia zaliczone!'},
parejas:{ayuda:'Połącz każde słowo z jego znaczeniem.',no:(nl,es)=>`${nl} to nie „${es}”.`},
preguntas:{
queForma:'Jakiego słowa brakuje?',
comoSeDice:es=>`Jak powiedzieć „${es}”?`,queEs:nl=>`Co to jest ${nl}?`,queSignifica:nl=>`Co znaczy ${nl}?`,escucha:'Posłuchaj i wybierz.',otraVez:'Posłuchaj jeszcze raz',deOHet:(de,het)=>`${de} czy ${het}?`,
escribe:es=>`Napisz „${es}”`,ordena:'Ułóż zdanie:',borrar:'Usuń',comprobar:'Sprawdź',casi:'Prawie. Poprawnie:',repaso:'Powtórka',repasoHecho:'Powtórka skończona!',palabraDe:(tema,n,total)=>`${tema}: słowo ${n} z ${total}`,truco:'Wskazówka',practicar:'Ćwicz'},
personaje:{comoEres:'Jak wyglądasz?',chica:'Dziewczyna',chico:'Chłopak',nombre:'Twoje imię',escribelo:'Wpisz je tutaj',piel:'Skóra',peinado:'Fryzura',color:'Kolor włosów',abrigo:'Płaszcz',abajo:'Dół',extra:'Dodatek',azar:'Losowo'},
enfoque:{
ahora:'Na czym chcesz się teraz skupić?',alDormir:'Przed zaśnięciem myślisz o tym, co cię tu przywiodło. Po co chcesz uczyć się niderlandzkiego?',conseguido:'. Zakończenie zdobyte',cambiable:'Możesz to zmienić w każdej chwili i nic nie stracisz.',
empieza7:foco=>`${foco}: zaczyna się rozdział 7 tej ścieżki.`,elegido:foco=>`Ścieżka: ${foco}.`},
menu:{
titulo:'Menu',alJuego:'Wróć do gry',capitulo:(n,titulo)=>`Rozdział ${n}: ${titulo}`,
registro:'Notatnik',palabras:(n,olvidos)=>`${n} ${plural(n,'słowo','słowa','słów')}${olvidos?`. Prawie zapomniane: ${olvidos}`:''}`,mochila:'Plecak',enMochila:n=>`${monedas(n)}, jedzenie i przepisy`,
retos:'Krótkie próby z nagrodą',retosCerrados:'Po ukończeniu rozdziału 1',viajar:'Podróż',tren:'Pociągiem, do każdej miejscowości',trenCerrado:'Pociągiem, od rozdziału 4',
enfoque:'Ścieżka',ajustes:'Ustawienia',deAjustes:'Język, głos, dźwięk i przyciski',bici:'Rower',aPie:'Idziesz pieszo. Naciśnij, żeby wsiąść',enBici:'Jedziesz rowerem. Naciśnij, żeby zsiąść'},
ajustes:{idioma:'Język',voz:'Głos niderlandzki',fx:'Efekty',mus:'Muzyka',zur:'Przyciski po lewej',mov:'Wiatr i animacje',nota:'Głos za pierwszym razem wymaga połączenia. Gra zapisuje się sama.'},
mochila:{
monedas:'monety',wafel:n=>`× ${n}. Jedno serce`,koffie:n=>`× ${n}. Podwójny cios`,paraplu:n=>`× ${n}. Zatrzymuje cios`,hint:n=>`× ${n}. Usuwa dwie odpowiedzi`,corazones:n=>serca(n),
ingredientes:'Składniki',seCompran:'Można je kupić na targu w Klinkerdam.',verRecetas:'Zobacz moje przepisy',seCocina:'Gotuje się w twoim domu w Klinkerdam.'},
registro:{
apartados:['Miasteczko','Druga strona kanału','Dom','Jedzenie i zakupy','W drodze','Sprawy do załatwienia','Czas wolny'],
colores:(de,het)=>`Słowa z ${de} są niebieskie, a słowa z ${het} pomarańczowe. Nie ma łatwej reguły: ucz się ich razem.`,olvidos:n=>`<b>Prawie zapomniane: ${n}.</b> Powtórka zaczyna się od nich.`,dominio:n=>`Poziom ${n} z 5`,porDescubrir:'Do odkrycia',
contar:'Liczenie',numero:(es,suena)=>`${es}, brzmi jak „${suena}”`,stroopwafels:'W Klinkerdam ukryto 10 stroopwafli. Każdy uczy jednej liczby.',frases:'Zdania',sinFrases:'Rozmawiaj z sąsiadami, żeby zapełnić tę część.',trucos:'Wskazówki'},
combate:{
sinNombre:'Bez imienia',fuerza:'Siła przeciwnika',corazones:(n,total)=>`Serca: ${n} z ${total}`,jefe:'Imię zniknęło i wszystko wymknęło się spod kontroli.',rival:'Imię zniknęło. Możesz uspokoić przeciwnika albo zostawić go w spokoju.',luchar:'Walcz',
teToca:'Twoja kolej. Odpowiedz dobrze na pytanie, żeby osłabić przeciwnika.',conCafe:'Kawa działa: twój następny cios liczy się podwójnie.',queHaces:'Co robisz?',
rapido:['Szybki cios','Łatwe pytanie. Zabiera 1 albo 2 przy szybkiej odpowiedzi'],fuerte:['Mocny cios','Napisz albo ułóż. Zabiera 2'],usaAlgo:'Zjedz coś albo czegoś użyj',vacia:'Jest pusty',dejarlo:['Odpuść','Nic nie tracisz'],loDejas:'Zostawiasz to na inny raz.',
quitas:(n,rapido)=>`Dobrze! ${rapido?'Ale szybko! ':''}Zabierasz ${n} ${plural(n,'punkt','punkty','punktów')}.`,paraguas:era=>`Parasolka zatrzymuje cios. Poprawnie: ${era}`,pierdes:era=>`Tracisz serce. Poprawnie: ${era}`,
tuMochila:'Twój plecak',
saco:{wafel:n=>`Odzyskujesz jedno serce. Masz: ${n}`,plato:n=>`Odzyskujesz ${serca(n)}`,koffie:n=>`Twój następny cios liczy się podwójnie. Masz: ${n}`,paraplu:n=>`Zatrzymuje następny cios. Masz: ${n}`,hint:n=>`Usuwa dwie złe odpowiedzi przy szybkim ciosie. Masz: ${n}`},
usas:{wafel:'Lekker! Odzyskujesz jedno serce.',plato:n=>`Pycha! Odzyskujesz ${serca(n)}.`,koffie:'Następny cios liczy się podwójnie.',paraplu:'Otwierasz parasolkę.',hint:'De Tolk da ci podpowiedź przy następnym szybkim ciosie.'},
ladron:'Złodziej pada na kolana. Spada mu maska: to zmęczony mężczyzna z takim samym tłumaczem jak twój. Co mu powiesz?',pistaLadron:'Przypomnij sobie, co powiedziała nauczycielka Anna na powitanie: „… op school”.',
ganas:'Wygrywasz!',devuelves:(nl,es)=>`Imię wraca: ${nl}, ${es}. Znowu jest spokojnie.`,letra:'Znajdujesz literę',seAleja:'Przeciwnik spokojnie odchodzi.',
sinCorazones:'Nie masz już serc',caen:n=>`${n?`Gubisz ${monedasAc(n)}. `:''}Nie tracisz żadnego słowa i możesz spróbować znowu, kiedy chcesz.`,masTarde:'Później',otraVez:'Jeszcze raz'},
final:{
diploma:'Dyplom z Klinkerdam',completado:n=>`Rozdział ${n} ukończony`,capitulo:n=>`Rozdział ${n}`,ver:'Zobacz zakończenie',retos:'Otwierają się wyzwania: krótkie próby z nagrodą. Znajdziesz je w menu i w szkole.',tren:'Pociąg znowu jeździ.',
fin:'Koniec historii',titulo:'Słowa wróciły',resumen:n=>`Na początku nie było w twojej głowie ani jednego słowa, a teraz znasz ich ${n}. Willem zostaje w Klinkerdam i nikt już nie jest sam z nowym językiem.`,quedan:'Zostały jeszcze: przepis Willema, wyzwania, meble od Mo do twojego domu i zakończenia innych ścieżek.',pasear:'Spaceruj dalej'}
})}
