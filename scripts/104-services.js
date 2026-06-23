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
    let petRecords = JSON.parse(localStorage.getItem("petRecords")) || [];

    //Highlight fields with no values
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

        //Submit the record to local storage
        const petRecord = {name : name, description: description, price: price };
        petRecords.push(petRecord);
        localStorage.setItem("petRecords", JSON.stringify(petRecords));

        petRecords.forEach((petRecord) => {
            $(".service-list").append (`
            <h3>${petRecord.name}</h3>
            <p>${petRecord.description}</p>
            <p>${petRecord.price}</p>
            `);

        });

        $("#servicesForm")[0].reset();

    }
    
});


