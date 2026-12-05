const productos = [
    {
        nombre: "Laptop Asus",
        precio: 2800,
        categoria: "Laptops",
        stock: 12
    },
    {
        nombre: "Laptop HP",
        precio: 3000,
        categoria: "Laptops",
        stock: 20
    },
    {
        nombre: "Laptop Lenovo",
        precio: 3500,
        categoria: "Laptops",
        stock: 10
    }
];

const listaProductos = document.getElementById("listaProductos");
for (let i = 0; i < productos.length; i++) {

    const producto = document.createElement("p");

    producto.textContent = `${productos[i].nombre} - S/ ${productos[i].precio}`;
    listaProductos.appendChild(producto);
}

function mostrarPorCategoria(categoria) {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].categoria === categoria) {
            console.log(productos[i].nombre);
        }
    }
}

mostrarPorCategoria("Mouse");


