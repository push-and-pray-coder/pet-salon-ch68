let user1 = {
    name: "Titan", 
    age: 23,
    email:"titan@sdgku.edu"
};

let user2 = {
    name: "Fernanda",
    age: 33,
    age: "fmurillo@sdgku.edu"
};

let user3 = {
    name: "Tato",
    age: 4,
    email: "tato@sdgku.edu"
}
console.log(`Hello, my name is ${user1.name}, and I am ${user1.age} years old.`);

let userList = [user1, user2, user3];

console.log(userList[0].name);