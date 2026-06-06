//Test
// $("p").hide();

//1. Trigger events - Calling function when click buttons

//With Vanilla Javascript
function myFunction(){
    alert("Hello class!");
}

//With jQuery
$("#triggerEventButton").click(function(){
    alert("Welcome Class!");
});

$("#hideButton").click(function(){
    $("p").hide();
});

$("#showButton").click(function(){
    $("p").show();
});

$("#toggleButton").click(function(){
    $("p").slideToggle();
});

$("#changeTextButton").click(function(){
    $("p").text("Text Changed");
});

$("#addCSSButton").click(function(){
    $("p")
        .css("color", "red")
        .css("padding", "10px")
        .css("border", "solid 1px red");
});

$("#applyCSSClassButton").click(function(){
    $("p").addClass("my-class");
});
