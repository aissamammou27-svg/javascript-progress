// Exercise: Library management

// Create a program based on functions. It must display a menu of options, and the user enters the chosen option in a prompt. The menu repeats until the user quits.

// The options are:

// List all the books.
// Add a new book.
// Change the price of a book, searching by its title.
// Delete a book by its title.
// Borrow or return a book.
// List only the available books.
// Quit the program.

// A book follows this format:


// {
//   id: 1,
//   title: "The Little Prince",
//   author: "Antoine de Saint-Exupéry",
//   price: 60,
//   available: true
// }

// The goal is to create a function for each option and bring them all together in a function called manageLibrary.

// Bonus:
// Handle an empty list.
// Reject an empty title or author, and an invalid price.


// Step 1: we create the data

let books = [
  {
    id: 1,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    price: 60,
    available: true
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 45,
    available: false
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    price: 75,
    available: true
  }
];

// Step 2: We list the books

function listebooks(){
        let message="List of books :\n"
        for(let i=0; i<books.length; i++){
                    let status;
                if(books[i].available){
                        status="Available";
                }else{
                        status="Borrowed"
                }
                message+=books[i].title+" - "+books[i].author+" - "+books[i].price+" - "+status+"\n"
        }
        alert(message)
}

// Step 3: We add a new book

function addBook(){
        // Asks for the title, author and price with prompt.
        let title= prompt("Enter the title of the book : ")
        let author= prompt("Enter the author's book name : ")
        let price= +prompt("Enter the price of the book : ")
        // Creates a book object with those values.
        let newBook={
                id :  books.length === 0 ? 1 : books[books.length - 1].id + 1,
                title: title,
                author: author ,
                price: price,
                available: true ,
        }
        books.push(newBook)
}

// Step 4: We change the book's price

function changePrice(){
        let title= prompt("Enter the books title : ")
        for(let i=0; i<books.length; i++){
                if(books[i].title === title){
                        books[i].price= +prompt("Enter the new price : ")
                        alert("Price modified succesfully!")
                        return;
                }
        }
        alert("Book doesn't exist")
}


// Step 5: We delete a book by title

function deleteBook(){
        let delBook= prompt("Enter the name of the book u wanna delete : ")
        for(let i=0; i<books.length; i++){
                if(books[i].title === delBook){
                        books.splice(i,1)
                        alert("Book is deleted!")
                        return;
                }
        }
        alert("Book not found.")
}


// Step 6: We borrow or return a book


function toggleBook(){
        let nameOfBook= prompt("Enter the books title : ")
        for(let i=0; i<books.length; i++){
                if(books[i].title === nameOfBook){
                        books[i].available = !books[i].available;

                        if(books[i].available){
                                alert("The book was returned")
                        }else{
                                alert("The book was borrowed")
                        }
                        return;
                }
        }
        alert("Book not found.")
}


// Step 7: We show only the available books

function showAvailableBooks() {
  let message = "Available books :\n";

  for (let i = 0; i < books.length; i++) {
    if ( books[i].available) {
      message += `${books[i].title} - ${books[i].author}\n` ;
    }
  }

  alert(message);
}

// step 8: Delete all books

function clearBooks(){
  if(confirm("Do you really want to delete all the books?")){
    books = [];
    alert("All books are deleted.");
  }
}

// Step 9: the menu

function manageLibrary() {
  let choice;
  let menu = "1 - List books\n2 - Add a book\n3 - Change a price\n4 - Delete a book\n5 - Borrow or return\n6 - Available books\n7 - Delete all books\n0 - Quit";

  do {
    choice = prompt(`${menu}\n\nEnter your choice :`);

    switch (choice) {
      case "1":
        listebooks();
        break;
      case "2":
        addBook();
        break;
      case "3":
        changePrice();
        break;
       case "4":
        deleteBook();
        break;
       case "5":
        toggleBook();
        break;
       case "6":
        showAvailableBooks();
        break;
      case "7":
        clearBooks();
        break;  
       case "0":
        case null :
                alert("Goodbye!")
                break;       
      default :
        alert("Invalid choice")
        break; 
    }
  } while ( choice !=="0" && choice !==null)
}

manageLibrary();




