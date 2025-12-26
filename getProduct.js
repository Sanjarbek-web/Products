let fs = require("node:fs");
let products = fs.readFileSync("./db/products.json","utf-8");
products = JSON.parse(products);
let productId = process.argv[2];
let isId = false;
if (products) {
    for(let i =0;i<products.length;i++){
        if(products[i].id==productId){
            isId=true;
            console.table(products[i]);
            break;
        } 
    }
    if(!isId){
        console.log("Bunaqa ID mavjud emas");
    }
} else {
    console.log("Malumotlar mavjud emas")
}