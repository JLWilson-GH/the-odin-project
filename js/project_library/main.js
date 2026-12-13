const myLibrary = [];

function book(title, author, pages) {
    const id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;

    this.info = function() {
        return `${this.title} ny ${this.author} has ${this.pages} pages.`;
    };
}

addBookToLibrary("The Wonderful Story of Henry Sugar", "Rolad Dahl", 200);


function addBookToLibrary(title, author, pages) {
    myLibrary.push(new book(title, author, pages));

    displayBooks(myLibrary);
}

function displayBooks(myLibrary){
    for(let i=0; i<myLibrary.length;i++){
        displayBook(myLibrary[i]);
    }
}

function displayBook(book){
    const tableBody = document.getElementById("bookTableBody");

    const row = tableBody.insertRow();

    row.insertCell().textContent = book.title;
    console.log("program has got to this point");
    row.insertCell().textContent = book.author;
    row.insertCell().textContent = book.pages;
}