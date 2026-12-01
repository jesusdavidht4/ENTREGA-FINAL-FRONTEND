// Menú hamburguesa (móvil)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Cerrar el menú al hacer click en un enlace
const enlaces = document.querySelectorAll(".nav-links a");

enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// PRODUCTOS DESDE LA API
const API_URL = "https://fakestoreapi.com/products";
const listaProductos = document.getElementById("listaProductos");
const mensajeProductos = document.getElementById("mensajeProductos");

let productos = [];

function cargarProductos() {
    fetch(API_URL)
        .then(function (respuesta) {
            if (!respuesta.ok) {
                throw new Error("Error " + respuesta.status);
            }
            return respuesta.json();
        })
        .then(function (datos) {
            productos = datos;
            mensajeProductos.textContent = "";
            mostrarProductos();
        })
        .catch(function (error) {
            mensajeProductos.textContent = "No se pudieron cargar los productos. Intentá de nuevo más tarde.";
            console.log(error);
        });
}

function mostrarProductos() {
    listaProductos.innerHTML = "";

    productos.forEach(function (producto) {
        let tarjeta = document.createElement("article");
        tarjeta.className = "producto-card";

        let imagen = document.createElement("img");
        imagen.src = producto.image;
        imagen.alt = producto.title;

        let info = document.createElement("div");
        info.className = "producto-info";

        let titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        let precio = document.createElement("p");
        precio.className = "producto-precio";
        precio.textContent = "US$ " + producto.price.toFixed(2);

        let boton = document.createElement("button");
        boton.className = "btn-agregar";
        boton.textContent = "Agregar al carrito";
        boton.addEventListener("click", function () {
            agregarAlCarrito(producto.id);
        });

        info.appendChild(titulo);
        info.appendChild(precio);
        info.appendChild(boton);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(info);
        listaProductos.appendChild(tarjeta);
    });
}

// Se completa en el siguiente paso (carrito)
function agregarAlCarrito(id) {
    console.log("Producto agregado:", id);
}

cargarProductos();