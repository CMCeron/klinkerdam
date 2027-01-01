// Mercado: lo que pide Noor en cada misión. MERCADO queda como [título, frase, traducción]
const MERCADO={
carteles:'Alle bordjes staan verkeerd! Wil jij ze goed zetten?',
puesto:'Ik moet even weg. Wil jij de klanten helpen?',
cuenta:'Ik ben niet zo goed in rekenen. Hoeveel is het samen?',
ganso:'Hé! Die gans pikt mijn brood weer!'};
for(const k in MERCADO)MERCADO[k]=[TXT.mercado.misiones[k],MERCADO[k],dic(MERCADO[k])];
// Productos del mercado
const PU=['kaas','brood','appel','vis','melk','ei'];
