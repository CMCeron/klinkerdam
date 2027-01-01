// Ingredientes, gestos de cocina y recetas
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
