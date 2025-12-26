let fs= require("node:fs");
let products = fs.readFileSync("./db/products.json");
products = JSON.parse(products);

let [,,name,price]= process.argv;
console.log(name,price)
if(name || price){
    newProduct = {
        id:products.length+1,
        name,
        price,
        time: new Date().toLocaleString()
    }
    products.push(newProduct);
    fs.writeFileSync("./db/products.json",JSON.stringify(products,null,2));
}else{
    console.log("malumotlarni to'liq kiriting!!");
}