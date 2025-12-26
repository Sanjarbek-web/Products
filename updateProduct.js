let fs = require("node:fs");
let products = fs.readFileSync("./db/products.json", "utf-8");
products = JSON.parse(products);
let [,,productId,productName,productPrice]= process.argv;

let isId = false;
if (products) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id == productId) {
            isId=true;
            products[i].name=productName;
            products[i].price = productPrice;
        }
    }
    if(!isId) console.log("Bunaqa ID mavjud emas!!");
} else {
    console.log("Malumotlar mavjud emas!!")
}
fs.writeFileSync("./db/products.json", JSON.stringify(products, null, 2));
