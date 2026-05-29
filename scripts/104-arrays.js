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


//Movie List
let favoriteMovies =  ["Batman", "Top Gun", "Matrix", "Star Wars", "Superman"];
console.log(favoriteMovies);
console.log(favoriteMovies[0]);
console.log(favoriteMovies[4]);
favoriteMovies[2] = "Matrix 2";
favoriteMovies.push("Top Gun 2");
favoriteMovies.unshift ("Spider Noir");
favoriteMovies.pop();
console.log(favoriteMovies);

//average grades
let grades = [1.2,3.4,4.0,3.5,2.8];
let total_gpa = 0;

for (let i = 0; i < grades.length;i++){
    total_gpa += grades[i];
    // total_gpa = total_gpa + grades[i];
}

let gpa_average = (total_gpa / grades.length);
console.log(gpa_average);