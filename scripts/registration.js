// let pet1 = {name: "Fluffy",age: 3,gender: "Male",service: "wash",breed:"tabby"};
// let pet2 = {name: "Cuddles",age: 12 ,gender: "Female",service: "manicure", breed:"lion"};
// let pet3 = {name: "Chewy",age: 10,gender: "Male",service: "pedicure", breed:"grizzly"};

// let petList = [pet1,pet2,pet3];
// let myList = document.getElementById("list").value;

//Traverses pet list and prints the output to the site
// function displayPets(petList){
//     for (i=0; i < petList.length; i++){
//         let li = document.createElement("li");
//         li.textContent = petList[i].name;
//         myList.appendChild(li);
//         console.log("test");
//     }
// }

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

