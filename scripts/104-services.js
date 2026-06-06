function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
}

//Submit Action -> For Froms
$("#servicesForm").submit(function(){
    // alert("called");

    let name = $("#serviceName").val();
    let description = $("#serviceDescription").val();
    let price = $("#servicePrice").val();

    if (name == ""){
        $("#servicesForm").css("border","red" ,"1px", "solid");
    }else{
        let newService = new Service(name, description,price);
    }
});
S