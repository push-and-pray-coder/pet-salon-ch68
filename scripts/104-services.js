function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
}

//Submit Action -> For Froms
$("#servicesForm").submit(function(){
    // alert("called");
    event.preventDefault();


    let name = $("#serviceName").val();
    let description = $("#serviceDescription").val();
    let price = $("#servicePrice").val();

    if (name == ""){
        $("#serviceName").css("border","red ,1px, solid");}
    if (description == ""){
        $("#serviceDescription").css("border","red ,1px, solid");}
    if (price == ""){
        $("#servicePrice").css("border","red ,1px, solid");}
    
    if (name !== "" && description !== "" && price != "" ){
        let newService = new Service(name, description,price);
        $("#serviceName").css("border","");
        $("#serviceDescription").css("border","");
        $("#servicePrice").css("border","");

    }
    
});
