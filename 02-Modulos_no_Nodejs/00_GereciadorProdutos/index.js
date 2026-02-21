const Product = require("./products");
const { addProduct, listProducts } = require("./inventory");

const prod1 = new Product(1, "Macbook", 4500);
const prod2 = new Product(2, "Iphone 16e", 5500);
const prod3 = new Product(3, "Airpods Pro", 1200);
const prod4 = new Product(4, "iPad Pro", 3500);

addProduct(prod1);
addProduct(prod2);
addProduct(prod3);
addProduct(prod4);

console.log("Lista de Produtos Apple: \n", listProducts());
