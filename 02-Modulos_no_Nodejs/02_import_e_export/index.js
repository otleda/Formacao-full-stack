const {createProduct, Product} = require("./products");
    
    const product_01 = createProduct(1, "Macbook pro", 4000);
const product_02 = new Product(2, "Iphone air", 2000);
    
console.log(product_01.getInfo(), "\n", product_02.getInfo());