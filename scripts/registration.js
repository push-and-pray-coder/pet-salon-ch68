//Pet constructor
function pet(name, age, gender, service, breed){
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.service = service;
    this.breed = breed;
}

//Create 3 pets explicitly
let pet1 = {name: "Fluffy",age: 3,gender: "Male",service: "Wash",breed:"tabby"};
let pet2 = {name: "Cuddles",age: 12 ,gender: "Female",service: "Manicure", breed:"lion"};
let pet3 = {name: "Chewy",age: 10,gender: "Male",service: "Pedicure", breed:"grizzly"};

//Create 3 pets via constructor
const pet4 = new pet("Fido", 17, "Male", "Wash", "Poodle");
const pet5 = new pet("Chewy", 5, "Male","Manicure", "Husky");
const pet6 = new pet("Clawdia", 4, "Female", "Pedicure", "Tabby");

//Add the pets into an array
let petList = [pet1,pet2,pet3,pet4,pet5,pet6]

// Display area for displayPets(petList);
let body = document.getElementById("tableBody");

//List the pets already registered
for (i=0; i < petList.length; i++){
    displayPets(petList[i]);
}

//Display pets in a table
function displayPets(pet){
    let row = document.createElement("tr");
    row.innerHTML = `
    <tr>
    <td>${pet.name}</td>
    <td>${pet.age}</td>
    <td>${pet.gender}</td>
    <td>${pet.service}</td>
    <td>${pet.breed}</td>
    <td><button class="btn btn-danger">Delete</button></td>
    </tr>
    `;
    body.appendChild(row);
}

//Register a pet
function registerPet(){
    event.preventDefault();

    let petName = document.getElementById("petName").value;
    let petAge = document.getElementById("petAge").value;
    let petGender = document.getElementById("petGender").value;
    let service = document.getElementById("service").value;
    let petBreed = document.getElementById("petBreed").value;

    newPet = new pet(petName,petAge,petGender,service,petBreed);
    petList.push(newPet);
    
    displayPets(newPet);

}