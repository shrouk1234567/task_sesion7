class Car{
    constructor(brand,model){
        this.brand=brand;
        this.model=model;
    }
 info(){
    console.log("brand :"+this.brand+"model : "+this.model)
 }
}
 
class ElectricCar extends Car{
     constructor(brand,model,battary){
        super(brand,model);
        this.battary=battary;
    }
    info(){
        
        console.log("brand :"+this.brand+"model : "+this.model+"battary : "+this.battary)
    }
}
const elecCar = new ElectricCar("tesla","X","99%");
elecCar.info();