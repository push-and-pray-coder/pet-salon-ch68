
//Save Data
$("#saveButton").click(function(e){
    e.preventDefault();


    const user = {
    userName : $("#userName").val().trim(),
    name : $("#name").val().trim(),
    age : $("#age").val().trim(),
    password : $("#password").val().trim()
    };

    let users = JSON.parse(localStorage.getItem("user")) || [];
    
    users.push(user);
    localStorage.setItem("user", JSON.stringify(users));

    // const userName = $("#name").val().trim();
    // const name = $("#userName").val().trim();
    // const age = $("#age").val().trim();
    // const password = $("#password").val().trim();
    
    // localStorage.setItem("userName", name);
    // localStorage.setItem("name", name);
    // localStorage.setItem("age", age);
    // localStorage.setItem("password", password);

    $("form").get(0).reset();
    //document.querySelector("form").reset();

});

//Retrieve the data
$("#loadButton").click(function (e){
    e.preventDefault();

    //const storedUser
    const users = JSON.parse (localStorage.getItem("user")) || [];


    // const storedName = localStorage.getItem("name");
    // const storedUserName = localStorage.getItem("userName");
    // const storedAge = localStorage.getItem("age");
    // const storedPassword = localStorage.getItem("password");

    //$("#result").text(!storedName ? "No data found" : storedName);

    if (isSecureContext.length===0){
        $("#results").text("No data found");
    }

    let cards = "";
    users.forEach((user, index) => {
        cards += `
        <div class="card-body">
            <h5 class="card-title">User Information</h5>
            <p class="card-text"><strong>Name:</strong> ${user.name}</p>
            <p class="card-text"><strong>User Name:</strong> ${user.userName}</p>
            <p class="card-text"><strong>Age:</strong> ${user.age}</p>
            <p class="card-text"><strong>Password:</strong> ${user.password}</p>
        </div>
        `;
    })
    $("#resultContainer").html(cards);

    // if (userName && storedName && storedAge && storedPassword){
    //     const cardHTML = `
    //     <div class="card-body">
    //         <h5 class="card-title">User Information</h5>
    //         <p class="card-text"><strong>User Name:</strong> ${storedUserName}</p>
    //         <p class="card-text"><strong>Name:</strong> ${name}</p>
    //         <p class="card-text"><strong>Age:</strong> ${age}</p>
    //         <p class="card-text"><strong>Password:</strong> ${password}</p>
    //     </div>
    //     `;
    //     $("#result").text(userName);}
    // else{
    //         $("#result").text("No data found");
    //     }
});

//Clear Data
$("#clearButton").click(function (e) {
    e.preventDefault();

    const confirmation = confirm("Are you sure you want to clear the data?");

    if (confirmation) {
        //One Item
        localStorage.removeItem("userName");
        location.reload()
        //All
        localStorage.clear();
    }
});