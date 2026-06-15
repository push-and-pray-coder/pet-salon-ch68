//Pet constructor
function pet(name, age, breed, service, gender){
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.service = service;
    this.gender = gender;
}

//Create 3 pets explicitly
let pet1 = {name: "Fluffy",age: 3,gender: "Male",service: "wash",breed:"tabby"};
let pet2 = {name: "Cuddles",age: 12 ,gender: "Female",service: "manicure", breed:"lion"};
let pet3 = {name: "Chewy",age: 10,gender: "Male",service: "pedicure", breed:"grizzly"};

//Create 3 pets via constructor
const pet4 = new pet("Fido", 17, "poodle", "wash", "M");
const pet5 = new pet("Chewy", 5, "husky","manicure", "M");
const pet6 = new pet("Clawdia", 4, "tabby", "pedicure", "F");

// displayPets(petList);
let body = document.getElementById("tableBody");

function registerPet(){
    event.preventDefault();

    let petName = document.getElementById("petName").value;
    let petAge = document.getElementById("petAge").value;
    let petGender = document.getElementById("petGender").value;
    let service = document.getElementById("service").value;
    let petBreed = document.getElementById("petBreed").value;

    let row = document.createElement("tr");
    row.innerHTML = `
    <tr>
    <td>${petName}</td>
    <td>${petAge}</td>
    <td>${petGender}</td>
    <td>${service}</td>
    <td>${petBreed}</td>
    <td><button class="btn btn-danger">Delete</button></td>
    </tr>
    `;
    body.appendChild(row);
}

//test
/*dte */