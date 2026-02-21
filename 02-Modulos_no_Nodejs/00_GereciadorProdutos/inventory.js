const inventory = [];

function addProduct(prod) {
  inventory.push(prod);
}

function listProducts() {
  return inventory
    .map((prod) => prod.getInfo())
    .join("\n");
}

module.exports = { addProduct, listProducts };
