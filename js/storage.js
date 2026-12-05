localStorage.setItem("nombreUsuario", "Carlos");

const nombre = localStorage.getItem("nombreUsuario");

const mensajeUsuario = document.getElementById("mensajeUsuario");

mensajeUsuario.textContent = `Bienvenido a Tech Store, ${nombre}`;

const productoInput = document.getElementById("productoInput");
const guardarBtn = document.getElementById("guardarBtn");
const listaFavoritos = document.getElementById("listaFavoritos");

let favoritos2 = JSON.parse(localStorage.getItem("favoritos2")) || [];

for (let i = 0; i < favoritos2.length; i++) {
    const elemento = document.createElement("li");
    elemento.textContent = favoritos2[i];
    listaFavoritos.appendChild(elemento);
}

guardarBtn.addEventListener("click", function () {
    const producto = productoInput.value.trim();

    if (producto === "") {
        return;
    }

    favoritos2.push(producto);

    localStorage.setItem("favoritos2", JSON.stringify(favoritos2));

    const elemento = document.createElement("li");

    elemento.textContent = producto;
    listaFavoritos.appendChild(elemento);
    productoInput.value = "";
});