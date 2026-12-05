const botonMenu = document.getElementById("botonMenu");

const menuNavegacion = document.getElementById("menuNavegacion");

botonMenu.addEventListener("click", function () {
    menuNavegacion.classList.toggle("menu-visible");
});