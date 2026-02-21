class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getInfo() {
    return `
        Id do Produto: ${this.id}; 
        Name do Produto: ${this.name}; 
        Preco do Produto: ${this.price}
        `;
  }
}

const createProduct = (id, name, price) => new Product(id, name, price);

module.exports = {
  Product,
  createProduct,
};
