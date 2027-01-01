// Ingredientes: [artículo, palabra, precio]. ING queda como [artículo, palabra, traducción, precio]
const ING={kaas:['de','kaas',2],brood:['het','brood',2],boter:['de','boter',2],bloem2:['de','bloem',2],melk:['de','melk',2],ei:['het','ei',1],erwten:['de','erwten',2],wortel:['de','wortel',1],worst:['de','worst',3],appel:['de','appel',1],suiker:['de','suiker',1],aardappel:['de','aardappel',1],kip:['de','kip',3],ui:['de','ui',1],vis:['de','vis',3]};
for(const k in ING){const[a,n,p]=ING[k];ING[k]=[a,n,TXT.ingredientes[k],p]}
// Verbos de cocina: [traducción, imperativo]
const GESTO={snijden:[TXT.cocina.verbos.snijden,'Snijd'],bakken:[TXT.cocina.verbos.bakken,'Bak'],koken:[TXT.cocina.verbos.koken,'Kook'],roeren:[TXT.cocina.verbos.roeren,'Roer']};
// Recetas. q: vecino que ha olvidado el nombre; tienda: dónde se vende; cap: desde qué capítulo; cura: corazones.
// Pasos: [frase, respuesta: ingrediente o verbo]. REC añade la traducción (es) y la pista de cada paso.
const REC={
tosti:{a:'de',n:'tosti',q:'kees',cap:1,ing:['brood','kaas','boter'],cura:2,
 d:[T('Ik heb zo’n honger! Maar ik weet het woord niet meer…'),T('Het is warm, met brood en gesmolten kaas.')],
 p:[['Snijd het brood.','brood'],['Snijd de kaas.','kaas'],['Pak de boter.','boter'],['Bak de tosti.','bakken']]},
pannenkoek:{a:'de',n:'pannenkoek',q:'daan',cap:2,ing:['bloem2','melk','ei'],cura:2,
 d:[T('Mama maakt altijd iets heel lekkers. Hoe heet het ook alweer?'),T('Het is groot, rond en plat.')],
 p:[['Pak de bloem.','bloem2'],['Pak het ei.','ei'],['Pak de melk.','melk'],['Roer alles goed door.','roeren'],['Bak de pannenkoek.','bakken']]},
erwtensoep:{a:'de',n:'erwtensoep',q:'henk',cap:2,ing:['erwten','wortel','worst'],cura:3,
 d:[T('In de winter maakte oma altijd iets lekkers. Maar wat?'),T('Het is warm en groen, met worst erin.')],
 p:[['Snijd de wortel.','wortel'],['Kook de erwten.','koken'],['Pak de worst.','worst'],['Roer de soep.','roeren']]},
appeltaart:{a:'de',n:'appeltaart',tienda:'sanne',cap:3,ing:['appel','bloem2','suiker','boter'],cura:3,
 p:[['Snijd de appel.','appel'],['Pak de suiker.','suiker'],['Pak de boter.','boter'],['Roer de bloem.','roeren'],['Bak de taart.','bakken']]},
stamppot:{a:'de',n:'stamppot',tienda:'mo',cap:3,ing:['aardappel','wortel','worst'],cura:3,
 p:[['Snijd de aardappel.','aardappel'],['Snijd de wortel.','wortel'],['Kook alles gaar.','koken'],['Pak de worst.','worst'],['Roer alles goed door.','roeren']]},
poffertjes:{a:'de',n:'poffertjes',q:'joris',cap:4,ing:['bloem2','melk','ei','suiker'],cura:3,
 d:[T('Na mijn werk neem ik altijd iets lekkers. Ik kom niet op de naam!'),T('Ze zijn klein, rond en lekker zoet.')],
 p:[['Pak de bloem.','bloem2'],['Pak de melk.','melk'],['Pak het ei.','ei'],['Roer alles goed door.','roeren'],['Bak de poffertjes.','bakken'],['Pak de suiker.','suiker']]},
kippensoep:{a:'de',n:'kippensoep',q:'vos',cap:5,ing:['kip','wortel','ui'],cura:4,
 d:[T('Zelfs een dokter is weleens ziek. Dan eet ik altijd… eh…'),T('Het is warm, met kip en wortel.')],
 p:[['Snijd de ui.','ui'],['Snijd de wortel.','wortel'],['Kook de kip.','koken'],['Roer de soep.','roeren']]},
kibbeling:{a:'de',n:'kibbeling',tienda:'kiki',cap:6,ing:['vis','bloem2','ei'],cura:4,
 p:[['Snijd de vis.','vis'],['Pak het ei.','ei'],['Pak de bloem.','bloem2'],['Bak de vis.','bakken']]},
oliebol:{a:'de',n:'oliebol',q:'willem',cap:8,ing:['bloem2','melk','suiker'],cura:4,
 d:[T('Mijn eerste winter hier kreeg ik iets lekkers. Hoe heette het nou?'),T('Het is rond en warm, met poedersuiker.')],
 p:[['Pak de bloem.','bloem2'],['Pak de melk.','melk'],['Roer alles goed door.','roeren'],['Bak de oliebol.','bakken'],['Pak de suiker.','suiker']]}};
for(const k in REC){const r=REC[k],[es,pistas]=TXT.recetas[k];r.es=es;r.p=r.p.map(([nl,b],i)=>[nl,pistas[i],b])}
