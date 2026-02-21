const loadProduct = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = false;
      if (err) {
        reject("Error ao pegar a lista de produtos...", err);
      }
      resolve([{ id: "p01", name: "Macbook Pro", price: 4500 }]);
    }, 3000);
  });
};

const loadCategories = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = true;
      if (err) {
        reject("Error ao acessar as Categorias...", err);
      }
      resolve([{ id: "c01", name: "Notbooks" }]);
    }, 3000);
  });
};

const loadUser = () => {
  return new Promise((resolve, reject) => {
    const err = false;
    setTimeout(() => {
      if (err) {
        reject("Error ao consultar o Usuário ...", err);
      }
      resolve([{ id: "u1", name: "Adelto Oliveira" }]);
    }, 3000);
  });
};

const init = async () => {
  /*
    Dessa forma o node não opera simultâneamente, nesse exemplo levando 9 segundos de execuçao.
  */
  //const product = await loadProduct();
  //const categories = await loadCategories();
  //const user = await loadUser();

  /*
    Usando a *Promise.all()*, o node consegue operar simultâneamente, nesse exemplo levanod 3 segundos de execuçao, pois aqui ele não precisa para de executar um processo para executar outro.
  */
  // Promise.all, ele executa várias Promise simultaneamente.
  try {
    // const [product, categories, user] = await Promise.all([
    //   loadProduct(),
    //   loadCategories(),
    //   loadUser(),
    // ]);
    const result = await Promise.allSettled([
      loadProduct(),
      loadCategories(),
      loadUser(),
    ]);

    // Temos somente um problema, quando usamos a Promise.all, se houver algum tipo de error durante o processo, todo o resto do codigo falhará.
    // console.log({ product, categories, user });
    console.log(result);
  } catch (err) {
    console.log(err);
  }
};

init();
