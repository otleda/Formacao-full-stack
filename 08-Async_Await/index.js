// Promise()  async  await  try() catch()

// Logando no DB
const loginUser = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = false;
      if (err) {
        return reject("Conexão ao banco negado ...", err);
      }
      resolve({ email, password });
    }, 3000);
  });
};

// Pegando os Videos do DB, depois de logado
const getUserVideos = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = false;
      if (err) {
        return reject("Error ao buscar os videos no DB ...", err);
      }
      resolve([
        "☠️ Strange things",
        "🤖 Lord of the Rings",
        "🧐 Game of Thrones",
      ]);
    }, 2000);
  });
};

// Pegando os Detalhes do Videos
const getInfoVideos = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const err = false;
      if (err) {
        reject("Error ao pegar os Detalhes dos Videos", err);
      }
      resolve([
        { id: 1, name: "Strange things", duration: 1.45 },
        { id: 2, name: "Lord of the Rings", duration: 2.45 },
        { id: 3, name: "Game of Thrones", duration: 3.45 },
      ]);
    }, 1000);
  });
};

// Criando uma fn assíncona
const getUserData = async () => {
  const user = await loginUser("adto@doman.co", "092345");
  console.log(user);

  const videos = await getUserVideos();
  console.log(videos);

  const detailsVideos = await getInfoVideos();
  console.log(detailsVideos);
};

getUserData();
