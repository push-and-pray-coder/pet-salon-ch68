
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

let myList = document.getElementById("list");
let petList = [pet1,pet2,pet3,pet4,pet5,pet6];

// Traverses pet list and prints the output to the site
function displayPets(petList){
    for (i=0; i < petList.length; i++){
        let li = document.createElement("li");
        li.textContent = petList[i].name;
        myList.appendChild(li);
        console.log("test");
    }
}

displayPets(petList);

