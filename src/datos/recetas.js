// Ingredientes: [artículo, palabra, precio]. ING queda como [artículo, palabra, traducción, precio]
const ING={kaas:['de','kaas',2],brood:['het','brood',2],boter:['de','boter',2],bloem2:['de','bloem',2],melk:['de','melk',2],ei:['het','ei',1],erwten:['de','erwten',2],wortel:['de','wortel',1],worst:['de','worst',3],appel:['de','appel',1],suiker:['de','suiker',1],aardappel:['de','aardappel',1],kip:['de','kip',3],ui:['de','ui',1],vis:['de','vis',3]};
for(const k in ING){const[a,n,p]=ING[k];ING[k]=[a,n,TXT.ingredientes[k],p]}
// Verbos de cocina: [traducción, utensilio que los representa]
const GESTO={snijden:[TXT.cocina.verbos.snijden,'mes'],bakken:[TXT.cocina.verbos.bakken,'pan'],koken:[TXT.cocina.verbos.koken,'kookpan'],roeren:[TXT.cocina.verbos.roeren,'lepel'],stampen:[TXT.cocina.verbos.stampen,'stamper']};
// Recetas. q: vecino que ha olvidado el nombre; tienda: dónde se vende; cap: desde qué capítulo; cura: corazones.
// Pasos: [frase, qué hay que coger (ingrediente o verbo), minijuego, opciones del minijuego]. Los minijuegos están en GESTOS (gestos-cocina.js).
// REC añade la traducción (es). La pista y la traducción de cada paso están en TXT.cocina.pasos, con la frase como clave.
const REC={
tosti:{a:'de',n:'tosti',q:'kees',cap:1,ing:['brood','kaas','boter'],cura:2,
 d:[T('Ik heb zo’n honger! Maar ik weet het woord niet meer…'),T('Het is warm, met brood en gesmolten kaas.')],
 p:[['Snijd het brood.','brood','cortar',{que:'brood',cortes:3}],['Smeer de boter op het brood.','boter','untar'],['Snijd de kaas.','kaas','cortar',{que:'kaas',cortes:3}],['Leg de kaas op het brood.','kaas','colocar'],['Bak de tosti.','bakken','voltear',{que:'tosti'}]]},
pannenkoek:{a:'de',n:'pannenkoek',q:'daan',cap:2,ing:['bloem2','melk','ei'],cura:2,
 d:[T('Mama maakt altijd iets heel lekkers. Hoe heet het ook alweer?'),T('Het is groot, rond en plat.')],
 p:[['Doe de bloem in de kom.','bloem2','verter',{que:'bloem2'}],['Breek het ei.','ei','romper'],['Giet de melk in de kom.','melk','verter',{que:'melk'}],['Roer alles goed door.','roeren','remover',{en:'cuenco'}],['Bak de pannenkoek.','bakken','voltear',{que:'pannenkoek'}]]},
erwtensoep:{a:'de',n:'erwtensoep',q:'henk',cap:2,ing:['erwten','wortel','worst'],cura:3,
 d:[T('In de winter maakte oma altijd iets lekkers. Maar wat?'),T('Het is warm en groen, met worst erin.')],
 p:[['Schil de wortel.','wortel','pelar',{que:'wortel'}],['Snijd de wortel.','wortel','cortar',{que:'wortelPelada',cortes:5}],['Doe de erwten in de pan.','erwten','echar',{que:'erwten',veces:4}],['Kook de soep.','koken','hervir',{caldo:'verde'}],['Snijd de worst.','worst','cortar',{que:'worst',cortes:5}],['Roer de soep.','roeren','remover',{en:'cazo',caldo:'verde'}]]},
appeltaart:{a:'de',n:'appeltaart',tienda:'sanne',cap:3,ing:['appel','bloem2','suiker','boter'],cura:3,
 p:[['Schil de appel.','appel','pelar',{que:'appel'}],['Snijd de appel.','appel','cortar',{que:'appelPelada',cortes:4}],['Doe de bloem in de kom.','bloem2','verter',{que:'bloem2'}],['Doe de boter in de kom.','boter','echar',{que:'boter',veces:3,en:'cuenco'}],['Roer alles goed door.','roeren','remover',{en:'cuenco'}],['Strooi de suiker over de taart.','suiker','espolvorear',{que:'suiker',sobre:'appeltaart',crudo:1}],['Bak de taart.','bakken','hornear',{que:'appeltaart'}]]},
stamppot:{a:'de',n:'stamppot',tienda:'mo',cap:3,ing:['aardappel','wortel','worst'],cura:3,
 p:[['Schil de aardappel.','aardappel','pelar',{que:'aardappel'}],['Snijd de aardappel.','aardappel','cortar',{que:'aardappelPelada',cortes:4}],['Snijd de wortel.','wortel','cortar',{que:'wortelPelada',cortes:5}],['Kook alles gaar.','koken','hervir',{caldo:'agua'}],['Stamp alles fijn.','stampen','machacar'],['Leg de worst erop.','worst','echar',{que:'worst',veces:1,en:'plato'}]]},
poffertjes:{a:'de',n:'poffertjes',q:'joris',cap:4,ing:['bloem2','melk','ei','suiker'],cura:3,
 d:[T('Na mijn werk neem ik altijd iets lekkers. Ik kom niet op de naam!'),T('Ze zijn klein, rond en lekker zoet.')],
 p:[['Doe de bloem in de kom.','bloem2','verter',{que:'bloem2'}],['Giet de melk in de kom.','melk','verter',{que:'melk'}],['Breek het ei.','ei','romper'],['Roer alles goed door.','roeren','remover',{en:'cuenco'}],['Bak de poffertjes.','bakken','dorar',{que:'poffertje',en:'bandeja'}],['Strooi de suiker erover.','suiker','espolvorear',{que:'suiker',sobre:'poffertjes'}]]},
kippensoep:{a:'de',n:'kippensoep',q:'vos',cap:5,ing:['kip','wortel','ui'],cura:4,
 d:[T('Zelfs een dokter is weleens ziek. Dan eet ik altijd… eh…'),T('Het is warm, met kip en wortel.')],
 p:[['Snijd de ui.','ui','cortar',{que:'ui',cortes:4}],['Schil de wortel.','wortel','pelar',{que:'wortel'}],['Snijd de wortel.','wortel','cortar',{que:'wortelPelada',cortes:5}],['Doe de kip in de pan.','kip','echar',{que:'kip',veces:3}],['Kook de soep.','koken','hervir',{caldo:'dorado'}],['Roer de soep.','roeren','remover',{en:'cazo',caldo:'dorado'}]]},
kibbeling:{a:'de',n:'kibbeling',tienda:'kiki',cap:6,ing:['vis','bloem2','ei'],cura:4,
 p:[['Snijd de vis.','vis','cortar',{que:'vis',cortes:4}],['Breek het ei.','ei','romper',{solo:1}],['Strooi de bloem over de vis.','bloem2','espolvorear',{que:'bloem2',sobre:'kibbeling',crudo:1}],['Bak de vis.','bakken','dorar',{que:'kibbeling',en:'sarten'}]]},
oliebol:{a:'de',n:'oliebol',q:'willem',cap:8,ing:['bloem2','melk','suiker'],cura:4,
 d:[T('Mijn eerste winter hier kreeg ik iets lekkers. Hoe heette het nou?'),T('Het is rond en warm, met poedersuiker.')],
 p:[['Doe de bloem in de kom.','bloem2','verter',{que:'bloem2'}],['Giet de melk in de kom.','melk','verter',{que:'melk'}],['Roer alles goed door.','roeren','remover',{en:'cuenco'}],['Bak de oliebollen.','bakken','dorar',{que:'oliebol',en:'sarten'}],['Strooi de suiker erover.','suiker','espolvorear',{que:'suiker',sobre:'oliebol'}]]}};
for(const k in REC)REC[k].es=TXT.recetas[k];
// Lo que se oye y se lee al terminar un paso, de mejor a peor
const NOTAS=['Het kan beter.','Goed zo!','Perfect!'];
