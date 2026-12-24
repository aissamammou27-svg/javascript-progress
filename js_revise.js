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


const nombreMystère= Math.floor(Math.random()*100) + 1;
let propositions = []
// let liste =""
let compteur=0
let gagne = false

// 7 tentatives
while (compteur <7 && gagne==false ){
  // afficher les nombres proposés dans l array
  if(compteur>0){
  alert("Nombres déjà proposés : " + propositions.join(", "));
}
  let nombre = +prompt("Deviner un nombre entre 1 et 100 : ")
  // pour chercher si le nombre existe ou pas
  let existe = false
  for (let i=0; i<compteur; i++){
    if (propositions[i] == nombre){
      existe = true
    }
  }
// Bonus 1 : nombre valide

if (isNaN(nombre) || nombre % 1 !=0){
  alert("Ce n'est pas un nombre valide")
}

// Bonus 2 : Refusés les nombres inférieurs à 1 ou supérieurs à 100

else if ( nombre <1 || nombre >100){
  alert("le nombre doit être entre 1 et 100 ")
}

// Bonus 3 : pas deux fois le même nombre

else if (existe == true){
  alert("Vous avez déjà proposé ce nombre")
}
  else{
    //  enregistrer les propositions
    propositions[compteur] = nombre;
    compteur++;

    // if(liste == ""){
    //   liste += nombre
    // }else{
    //   liste+= ", " + nombre
    // }

    // comparer les nombres 
    if(nombre > nombreMystère){
    alert("Le nombre mystère est plus petit")
  }
  else if(nombre< nombreMystère){
    alert("Le nombre mystère est plus grand")
  }else{
    alert("Bravo ! Vous avez trouvé le nombre mystère !")
    gagne=true
  }
  }
}

// Fin du jeu
if (gagne) {
  alert("Victoire !")
}else{
  alert("Défaite !")
}

alert("le nombre mystère était : " + nombreMystère)
alert("Vos propositions : " + propositions.join(", "))
alert("Nombre de tentatives : " + compteur)

















