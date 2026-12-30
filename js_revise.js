// ternary operator

// condition?true:false 

// let age = 20
// let result= age>18?"adult" :age==15?"moyen":"agée"

// console.log(result)


// let emails = [
//   "aissam@example.com",
//   "marie@example.com",
//   "john@example.com",
//   "sara@example.com",
//   "adam@example.com",
//   "nora@example.com",
//   "youssef@example.com",
//   "leila@example.com",
//   "omar@example.com",
//   "maya@example.com"
// ];

// for (let i=0; i<emails.length; i++){
//   console.log("we sent the email to the "+emails[i]+" adress")
// }


// Exercise 

// let lastNames = [
//   "Smith",
//   "Johnson",
//   "Brown",
//   "Smith",
//   "Williams",
//   "Jones",
//   "Brown",
//   "Garcia",
//   "Miller",
//   "Smith"
// ];


// let nom = prompt("Saisir votre nom : ")
// let compteur = 0

// for(let i=0; i< lastNames.length; i++){
// if(nom===lastNames[i]){
//   compteur +=1;
// }
// }
// if(compteur>0){
//   alert("L'utilisateur "+nom+" est répetés "+compteur+" fois")
// }
// else{
//   alert("L'utilisateur avec le nom "+nom+" est Introuvable")
// }



// Exercise mdp 

// let mdp=[]
// let mdps;
// for(let i=0;i<=5;i++){
//    mdps=prompt(`Entrer votre mdp ${i} : `)
//   if(mdps.length>=8){
//      mdp[mdp.length]=mdps
//   }else{
//     alert("Erreur: votre mot de passe est trop court")
//   }
// }
// let liste = ""
// for (let a = 0; a < mdp.length; a++) {
//   liste = liste + mdp[a] + "\n"
// }

// alert("Mots de passe valides : \n" + liste)




// Product list

// const products = [
//   { id: 1, name: "Laptop", price: 899.99, category: "Electronics" },
//   { id: 2, name: "Smartphone", price: 599.99, category: "Electronics" },
//   { id: 3, name: "Headphones", price: 149.99, category: "Accessories" },
//   { id: 4, name: "Keyboard", price: 79.99, category: "Accessories" },
//   { id: 5, name: "Mouse", price: 49.99, category: "Accessories" },
//   { id: 6, name: "Monitor", price: 299.99, category: "Electronics" },
//   { id: 7, name: "Desk Chair", price: 229.99, category: "Furniture" },
//   { id: 8, name: "Backpack", price: 39.99, category: "Bags" },
//   { id: 9, name: "Water Bottle", price: 19.99, category: "Sports" },
//   { id: 10, name: "Desk Lamp", price: 34.99, category: "Furniture" }
// ];

// console.log(products);

// let list = ""
// for(let i=0; i< products.length ; i++){
//   list+=`${products[i].name} , `
// }
// console.log(`Product list : ${list}`);

// let user = "Karim"
// console.log("Hello"+user);

// const min= +prompt("Entrer le prix minimum : ")
// const max= +prompt("Entrer le prix maximum : ")

// let list =""
// for(let i=0 ; i<products.length ; i++){
//   if(products[i].price >=min && products[i].price <=max){
//     list+=`${products[i].name} : ${products[i].price} \n`
//   }
// }
// alert(`les produits qui sont incluts dans cette intervalle sont : \n ${list}`)


// let user= "omar1chaoukat@gmail.com"
// console.log(user.split(".")[1])

// let user="Omar"
// console.log(user.split(""))



// Mot de passe generator

// Taille_de_mdp = +prompt("Saisir la taille du mot de passe : ")
// const text = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
// let mdp=""
// for(let i=0 ; i<Taille_de_mdp; i++ ){
//   mdp+=text[Math.floor(Math.random()*text.length)];
// }
// console.log(mdp)



// game rock paper scissors 

// const choices=["rock", "paper", "scissor"]

// let player = prompt("Enter ur choice,rock, paper, scissor :")
// let bot = choices[Math.floor(Math.random()*choices.length)];

// console.log("You :" +player +", bot:" +bot )
// if (player !== "rock" && player !== "paper" && player !== "scissor"){
//   console.log("Invalid choices")
// }
// else if (player === bot){
//   console.log("it's a tie, you both choose"+ bot)
// }
// else if ( (player === "rock" && bot === "scissor") ||
// (player === "scissor" && bot === "paper") ||
// (player === "paper" && bot === "rock")){
//   console.log("you win, because you choose"+ bot)
// }
// else {
//   console.log("bot wins, because bot choose" + bot)
// }




// Exercise devine le nombre mystère


// const nombreMystère= Math.floor(Math.random()*100) + 1;
// let propositions = []
// let liste =""
// let compteur=0
// let gagne = false

// 7 tentatives
// while (compteur <7 && gagne==false ){
  // afficher les nombres proposés dans l array
//   if(compteur>0){
//   alert("Nombres déjà proposés : " + propositions.join(", "));
// }
//   let nombre = +prompt("Deviner un nombre entre 1 et 100 : ")
//   // pour chercher si le nombre existe ou pas
//   let existe = false
//   for (let i=0; i<compteur; i++){
//     if (propositions[i] == nombre){
//       existe = true
//     }
//   }
// Bonus 1 : nombre valide

// if (isNaN(nombre) || nombre % 1 !=0){
//   alert("Ce n'est pas un nombre valide")
// }

// Bonus 2 : Refusés les nombres inférieurs à 1 ou supérieurs à 100

// else if ( nombre <1 || nombre >100){
//   alert("le nombre doit être entre 1 et 100 ")
// }

// Bonus 3 : pas deux fois le même nombre

// else if (existe == true){
//   alert("Vous avez déjà proposé ce nombre")
// }
//   else{
    //  enregistrer les propositions
    // propositions[compteur] = nombre;
    // compteur++;

    // if(liste == ""){
    //   liste += nombre
    // }else{
    //   liste+= ", " + nombre
    // }

    // comparer les nombres 
//     if(nombre > nombreMystère){
//     alert("Le nombre mystère est plus petit")
//   }
//   else if(nombre< nombreMystère){
//     alert("Le nombre mystère est plus grand")
//   }else{
//     alert("Bravo ! Vous avez trouvé le nombre mystère !")
//     gagne=true
//   }
//   }
// }

// Fin du jeu
// if (gagne) {
//   alert("Victoire !")
// }else{
//   alert("Défaite !")
// }

// alert("le nombre mystère était : " + nombreMystère)
// alert("Vos propositions : " + propositions.join(", "))
// alert("Nombre de tentatives : " + compteur)



// Reg ex 

// let email = prompt("Enter ur email : ")

// const pattern = /^[A-Za-z0-9]+@[a-z]+\.(com|net|ma|fr)$/
// const value = pattern.test(email)

// if(pattern.test(email)){
//   alert("Email is valide")
// }else{
//   alert("Email is not valide")
// }





// function random(a,b){

//   if(isNaN(a) || isNaN(b)){
//     return "Please enter just numbers"
//   }
//   return Math.floor(Math.random()*(b-a+1))+a;
// }
// a= +prompt("Enter ur first number : ")
// b= +prompt("Enter ur last number : ")
// console.log(random(a,b))





//  Il faut créer un programme en se basant sur la partie des fonctions. Le programme doit afficher 4 options dans une alerte et l'utilisateur doit saisir une option parmi les options dans un prompt.

// Les propositions ou bien les options sont les suivantes. La première proposition, c'est d'afficher la liste des étudiants. La deuxième option, c'est de supprimer un étudiant. La troisième option, c'est de modifier la valeur d'un étudiant. Par exemple, modifier le nom. 
// L'utilisateur va entrer les options suivantes. La première option, c'est de lister la liste des étudiants. (bien fait)
// La deuxième option, c'est de insérer un nouveau étudiant. (bien fait)
// La troisième option C'est de modifier la valeur d'un étudiant, de modifier juste le nom et l'âge, ou bien juste le nom. (bien fait)
// La quatrième option, c'est de supprimer un étudiant avec son nom. (Bien fait)
// option que je n'ai pas intégrée, c'est vider le tableau ou bien vider la liste des étudiants.(bien fait)

// un etudiant est présenter
// {
//   id:45345465456,
//   name:"l3issmi",
//   age:22,
//   formation : "software developer bootcamp",
//   note:18
// }

// L'objectif de l'exercice, c'est de créer pour chaque option une fonctionnalité ou bien une fonction et de les rassembler toutes dans une fonction qui s'appelle gestion des étudiants.



// la liste des étudiants 

let students = [
  {
    id:45345465456,
    name:"l3issmi",
    age:22,
    formation:"software developer bootcamp",
    note:18
  },
  {
    id:45345465457,
    name:"Motawakil",
    age:21,
    formation:"software developer bootcamp",
    note:16
  },
  {
    id:45345465458,
    name:"jawad",
    age:24,
    formation:"software developer bootcamp",
    note:17
  }
];

// 1er fonction : pour afficher les étudiants que existe déjà
function listeEtudiants(){
  let message = "liste des étudiants :\n"

  for(let i=0 ; i<students.length; i++){
    message+= "ID : " + students[i].id+ " - "+ students[i].name + " - " + students[i].age + "ans - note : " + students[i].note+ " - formation : "+students[i].formation+"\n";
  }
  alert(message)
}

// 2 ème fonction : pour ajouter les étudiants

function ajoutEtudiants(){
  // 1-pour demander les informations 
  let name=prompt("Entrer le nom de l'étudiants : ")
  let age= +prompt("Entrer l'age de l'étudiants : ")
  let formation= prompt("Entrer la formation de l'étudiants : ")
  let note= +prompt("Entrer la not le l'étudiants : ")

  // 2-où on va stocker les données de l'étudiant
  let newEtudiant={
    id : Math.floor(Math.random() * 99999),
    name : name,
    age : age,
    formation : formation,
    note : note,
  }
  // 3-On va l'ajouter au tableau
  students.push(newEtudiant)
}


// 3 ème fonction : de modifier les données d'un étudiants 

function modifNom(){
  let ancienNom= prompt("Nom de l'étudiants à modifier : ")
  for(let i=0; i<students.length; i++){
    if(students[i].name === ancienNom){
      students[i].name = prompt("Entrer le nouveau nom : ")
      alert("Nom modifié !")
      return;
    }
  }
  alert("Etudiant introuvable")
}


// 4ème fonction : pour supprimer un etudiant avec son nom 

function deleteStudent(){
  let nom= prompt("Nom de l'étudiant à supprimer : ")
  for(let i=0; i<students.length; i++){
    if(students[i].name === nom){
      students.splice(i,1)
      alert("Etudiant supprimer!")
      return;
    }
  }
  alert("Etudiant introuvable")
}

// Dernière fonction est de vider vider la liste des étudiants

function viderLaListe(){
  if(confirm("Voulez-vous vraiment supprimer la liste des étudiants ?")){
    students=[]
    alert("La liste des étudiants et vidée.")
  }
}

// créer pour chaque option une fonctionnalité ou bien une fonction et de les rassembler toutes dans une fonction qui s'appelle gestion des étudiants.

function gestionEtudiants(){
  let choix;
  let menu ="1 - Lister\n2 - Ajouter\n3 - Modifier\n4 - Supprimer\n5 - Vider la liste\n0 - Quitter";
  do{
    choix = prompt(`${menu}\n\nEntrer votre choix :`);
    switch(choix){
      case "1":
        listeEtudiants();
        break;
      case "2":
        ajoutEtudiants();
        break;
      case "3":
        modifNom();
        break;
      case "4":
        deleteStudent();
        break;
      case "5":
        viderLaListe();
        break;
      case "0":
        case null:
          alert("A bientot!");
          break;
      default:
        alert("Choix invalide.")

    }

  }while(choix !=="0" && choix !== null )

}
gestionEtudiants();





































