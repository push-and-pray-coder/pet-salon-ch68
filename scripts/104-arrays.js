//array
let names = ["Titan","Tim","Cole"];

//2. Acess the values -> by index/position
names[2]
console.log(names[1]);

//3. Modifying values -> 
names[0] = "Titan Chen"
console.log(names[0]);

//4. Adding values
names.push("Fluffy");
console.log(names);

let myList = document.getElementById("list");

for (let i=0; i < names.length; i++){
    // console.log(names[i]);
    // document.getElementById("list").innerHTML += `<li>${names[i]} </li>`;

    let li = document.createElement("li");
    li.textContent = names[i];

    myList.appendChild(li);
}

names.unshift("noodles");
