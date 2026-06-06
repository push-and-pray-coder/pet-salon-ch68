let pet1 = {name: "Fluffy",age: 3,gender: "Male",service: "wash",breed:"tabby"};
let pet2 = {name: "Cuddles",age: 12 ,gender: "Female",service: "manicure", breed:"lion"};
let pet3 = {name: "Chewy",age: 10,gender: "Male",service: "pedicure", breed:"grizzly"};

let petList = [pet1,pet2,pet3];
let myList = document.getElementById("list");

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

