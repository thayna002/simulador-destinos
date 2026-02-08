var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const postTitle = document.getElementById("post-title");
const btnBuscar = document.getElementById("btn-buscar");
const destinosDiv = document.getElementById("destinos");
const favoritosUl = document.getElementById("favoritos");
btnBuscar.addEventListener("click", buscarDestinos);
function gerarIdAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
}
function buscarDestinos() {
    return __awaiter(this, void 0, void 0, function* () {
        destinosDiv.innerHTML = ""; // limpa antes de mostrar novos
        for (let i = 0; i < 5; i++) {
            const id = gerarIdAleatorio();
            const response = yield fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
            const data = yield response.json();
            criarDestinoNaTela(data.title);
        }
    });
}
function criarDestinoNaTela(titulo) {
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
function adicionarFavorito(titulo) {
    const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
    favoritos.push(titulo);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    mostrarFavoritos();
}
function mostrarFavoritos() {
    favoritosUl.innerHTML = "";
    const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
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
function removerFavorito(titulo) {
    const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
    const novosFavoritos = favoritos.filter(fav => fav !== titulo);
    localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    mostrarFavoritos();
}
// geolocalizacao
const localizacao = document.getElementById("localizacao");
navigator.geolocation.getCurrentPosition((pos) => {
    localizacao.textContent = `Latitude: ${pos.coords.latitude}, Longitude: ${pos.coords.longitude}`;
});
export {};
//# sourceMappingURL=script.js.map