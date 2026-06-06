//Identify the table body container
let body = document.getElementById("tableBody");

function registerProduct(){
    //prevents brow
    event.preventDefault();

    //1. Get the input values
    let name = document.getElementById("productName").value;
    let pieces = document.getElementById("productPieces").value;

    //2. Use the values
    let row = document.createElement("tr");
    row.innerHTML += `<td>${name}</td><td>${pieces}</td><td><button class="btn btn-danger">Delete</button></td>`;
    body.appendChild(row);
    
}