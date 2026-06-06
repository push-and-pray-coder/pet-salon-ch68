function modify(){
    //Get html element by ID of "title"
    let title = document.getElementById("title");}

    //Change the inner text of title
    //innerHTML = add text + interpet html
    //textcontect add text
    title.textContent = "Hello Class";

    let paragraphs = document.getElementsByClassName("color-text");
    paragraphs[0].style.color = "red";
    paragraphs[1].style.color = "blue";

function add(){
        //alert("Add button clicked");
    let itemValue = document.getElementById("item").value;
    let myList = document.getElementById("list");
    let listItem = document.createElement("li");

    listItem.textContent = itemValue;
    myList.appendChild(listItem);
    
}



