class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
  getInfo() {
    return `
        Id do produto: ${this.id};
        Nome do Produto: ${this.name};
        Preço do Produto: ${this.price}
        `;
  }
}

module.exports = Product;
