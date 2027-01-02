// système banquaire


let comptes = [
  { numero: 1001, titulaire: "Sara", solde: 5000, historique: [] },
  { numero: 1002, titulaire: "Yassine", solde: 1200, historique: [] },
  { numero: 1003, titulaire: "Imane", solde: 300, historique: [] }
];

// partie 1 : gérer les comptes 

// step 1 : la fonction trouverCompte(numero)

function trouverCompte(numero){
  for(let i=0; i<comptes.length; i++) {
    if(comptes[i].numero === numero){
      return comptes[i]
    }
  }
  return undefined;
}

// console.log(trouverCompte(1002));
// console.log(trouverCompte(9999));

// step 2 : la fonction genererNumero()

function genererNumero() {
  let numero;

  do {
    numero = Math.floor(Math.random()*9000)+1000;
  }while( trouverCompte(numero) !== undefined);

  return numero;
}
// console.log(genererNumero())


// step 3 : la fonction creerCompte(titulaire, depotInitial)

function creerCompte(titulaire, depotInitial){
  if ( !titulaire || titulaire.trim() === "" ) {
    console.log("Nom vide : compte refusé");
    return;
  }

  if ( depotInitial < 100) {
    console.log("Dépôt minimum : 100 DH");
    return;
  }

  let nouveauCompte = {
    numero: genererNumero(),
    titulaire: titulaire.trim(),
    solde: depotInitial,
    historique: []
  };

  comptes.push(nouveauCompte);

}
// creerCompte("Omar", 100);
// creerCompte(" ", 500);
// creerCompte("Ali", 50);
// console.log(comptes);


// Step 4: la fonction afficherComptes()

function afficherComptes() {
  if ( comptes.length === 0) {
    console.log("Aucun compte");
    return;
  }

  for (let i = 0; i < comptes.length; i++) {
    console.log(`${comptes[i].numero} | ${ comptes[i].titulaire } | ${ comptes[i].solde } DH`);
  }
}
// afficherComptes();

// Step 5: la foncton modifierTitulaire(numero, nouveauNom)

function modifierTitulaire(numero, nouveauNom) {
  let compte = trouverCompte(numero);

  if ( compte === undefined) {
    console.log("Compte introuvable");
    return;
  }

  compte.titulaire = nouveauNom;
}

// modifierTitulaire(1003, "Imane B.");
// modifierTitulaire(9999, "Karim");
// afficherComptes();


// step 6 : la fonction fermerCompte(numero)

function fermerCompte(numero){
  let compte = trouverCompte(numero);

  if(compte === undefined) {
    console.log("account doesn't exist")
    return;
  }
   if(compte.solde !==0){
    console.log("Fermeture refusée")
    return;
   }

   let position = comptes.indexOf(compte);
   comptes.splice(position,1)
}

// fermerCompte(1001);
// fermerCompte(9999);
// creerCompte("Test", 100)
// afficherComptes();



// partie 2 : faire des opérations

// step 1: la fonction deposer(numero, montant)

function deposer(numero, montant) {
  let compte = trouverCompte(numero)

  if (compte === undefined){
    console.log("Compte introuvable")
    return;
  }
  if(!(typeof montant === "number" && montant >0)){
     console.log("Montant invalide");
     return;
  }
  compte.solde += montant;
  compte.historique.push( {type: "dépôt", montant: montant} );
}
// deposer(1001, 500);
// deposer(1001, -50);
// console.log(trouverCompte(1001));



// step 2: la fonction retirer(numero, montant)

function retirer(numero, montant){
  let compte = trouverCompte(numero)
  
  if (compte === undefined){
    console.log("Compte introuvable")
    return;
  }
   if(montant <= 0){
     console.log("Montant invalide");
     return;
  }
  if (montant>compte.solde){
    console.log("Solde insuffisant");
    return;
  }

  compte.solde-= montant;
  compte.historique.push({type: "retrait" , montant: montant});
  return true;
}
// retirer(1002, 2000);
// retirer(1002,200);
// console.log(trouverCompte(1002));


// step 3: la fonction transferer(source, destination, montant)

function transferer(source, destination, montant){
  if (trouverCompte(destination) === undefined) {
    console.log("compte destination introuvable");
    return;
  }

  if(retirer(source, montant)){
    deposer(destination, montant)
  }
}
// retirer(1001, 1000);
// deposer(1003, 1000)
// transferer(1001, 1003, 1000);
// console.log(trouverCompte(1001));
// console.log(trouverCompte(1003));



// step 4: la fonction afficherHistorique(numero)

function afficherHistorique(numero){
  let compte = trouverCompte(numero);

   if (compte === undefined) {
    console.log("Compte introuvable");
    return;
  }

  for (let i=0; i<compte.historique.length; i++){
    let operation=compte.historique[i];
     console.log(`${ i+1 }. ${operation.type} : ${ operation.montant} DH`);
  }
}

// deposer(1001, 500);
// retirer(1001, 1000);
// afficherHistorique(1001);



// partie 3 : calculer des statistiques

// step 1 : la fonction totalBanque()

function totalBanque(){
  let total=0;

  for(let i=0; i< comptes.length; i++){
    let compte = comptes[i];
    total += compte.solde
  }
  return total;
}
// console.log(totalBanque())

// step 2: la fonction comptesFaibles(seuil)

function comptesFaibles(seuil){
  let names = []
  for (let i=0; i<comptes.length; i++){
    let compte = comptes[i]

    if (compte.solde < seuil){
      names.push(compte.titulaire)
    }
  }
  return names;
}
// console.log(comptesFaibles(2000));

// step 3: la fonction classement()

function classement(){
  let copie = [...comptes];

  copie.sort(function(a,b){
    return b.solde - a.solde;
  });
  return copie;
}
// console.log(classement());


deposer(1001, 500);
retirer(1002, 2000);
transferer(1001, 1003, 1000);
modifierTitulaire(1003, "Imane B.");
retirer(1002, 1200);
fermerCompte(1002);
fermerCompte(1001);
afficherComptes();
afficherHistorique(1001);
console.log(totalBanque());
console.log(comptesFaibles(2000));
console.log(classement()[0].titulaire);












