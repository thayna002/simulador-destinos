const postTitle = document.getElementById("post-title") as HTMLParagraphElement;
const btnBuscar = document.getElementById("btn-buscar") as HTMLButtonElement;
const destinosDiv = document.getElementById("destinos") as HTMLDivElement;
const favoritosUl = document.getElementById("favoritos") as HTMLUListElement;

btnBuscar.addEventListener("click", buscarDestinos);

function gerarIdAleatorio(): number {
  return Math.floor(Math.random() * 100) + 1;
}

async function buscarDestinos() {
  destinosDiv.innerHTML = ""; // limpa antes de mostrar novos

  for (let i = 0; i < 5; i++) {
    const id = gerarIdAleatorio();
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );
    const data = await response.json();

    criarDestinoNaTela(data.title);
  }
}

function criarDestinoNaTela(titulo: string) {
  const container = document.createElement("div");

  const span = document.createElement("span");
  span.textContent = titulo;

  const btnFavorito = document.createElement("button");
  btnFavorito.textContent = "+";

  btnFavorito.addEventListener("click", () => {
    adicionarFavorito(titulo);
  });

  container.appendChild(span);
  container.appendChild(btnFavorito);

  destinosDiv.appendChild(container);
}

function adicionarFavorito(titulo: string) {
  const favoritos: string[] = JSON.parse(
    localStorage.getItem("favoritos") || "[]"
  );

  favoritos.push(titulo);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));

  mostrarFavoritos();
}

function mostrarFavoritos() {
  favoritosUl.innerHTML = "";

  const favoritos: string[] = JSON.parse(
    localStorage.getItem("favoritos") || "[]"
  );

  favoritos.forEach(fav => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = fav;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "-";

    btnRemover.addEventListener("click", () => {
      removerFavorito(fav);
    });

    li.appendChild(span);
    li.appendChild(btnRemover);

    favoritosUl.appendChild(li);
  });
}



mostrarFavoritos();

function removerFavorito(titulo: string) {
  const favoritos: string[] = JSON.parse(
    localStorage.getItem("favoritos") || "[]"
  );

  const novosFavoritos = favoritos.filter(fav => fav !== titulo);

  localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));

  mostrarFavoritos();
}



// geolocalizacao
const localizacao = document.getElementById("localizacao") as HTMLParagraphElement;
navigator.geolocation.getCurrentPosition((pos) => {
    localizacao.textContent = `Latitude: ${pos.coords.latitude}, Longitude: ${pos.coords.longitude}`;
});

