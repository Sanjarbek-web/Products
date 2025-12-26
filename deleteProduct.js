let fs = require("node:fs");
let products = fs.readFileSync("./db/products.json", "utf-8");
products = JSON.parse(products);
let productId = process.argv[2];

newProducts = []
isId = false;
if (products) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id == productId) {
            isId=true;
            continue;
        }
        else{
            newProducts.push(products[i]);
        }
    }
    if(!isId){
        console.log("bunaqa id mavjud emas!");
    }
} else {
    console.log("Malumotlar mavjud emas!!")
}
fs.writeFileSync("./db/products.json", JSON.stringify(newProducts, null, 2));
