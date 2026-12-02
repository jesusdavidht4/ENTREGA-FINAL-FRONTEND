// Menú hamburguesa (móvil)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    let abierto = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", abierto);
});

// Cerrar el menú al hacer click en un enlace
const enlaces = document.querySelectorAll(".nav-links a");

enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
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

// CARRITO DE COMPRAS
const btnCarrito = document.getElementById("btnCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const panelCarrito = document.getElementById("carrito");
const carritoFondo = document.getElementById("carritoFondo");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const carritoItems = document.getElementById("carritoItems");
const carritoVacio = document.getElementById("carritoVacio");
const carritoTotal = document.getElementById("carritoTotal");
const btnVaciar = document.getElementById("btnVaciar");
const btnComprar = document.getElementById("btnComprar");
const mensajeCompra = document.getElementById("mensajeCompra");

let carrito = [];

function cargarCarrito() {
    try {
        let guardado = JSON.parse(localStorage.getItem("carrito"));
        if (Array.isArray(guardado)) {
            carrito = guardado;
        }
    } catch (error) {
        carrito = [];
    }
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
    let producto = productos.find(function (p) {
        return p.id === id;
    });
    if (!producto) {
        return;
    }

    let item = carrito.find(function (i) {
        return i.id === id;
    });

    if (item) {
        item.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            cantidad: 1
        });
    }

    mensajeCompra.textContent = "";
    guardarCarrito();
    mostrarCarrito();
}

function cambiarCantidad(id, cambio) {
    let item = carrito.find(function (i) {
        return i.id === id;
    });
    if (!item) {
        return;
    }

    item.cantidad = item.cantidad + cambio;
    if (item.cantidad < 1) {
        item.cantidad = 1;
    }

    guardarCarrito();
    mostrarCarrito();
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(function (i) {
        return i.id !== id;
    });
    guardarCarrito();
    mostrarCarrito();
}

function crearBoton(texto, clase, etiqueta, accion) {
    let boton = document.createElement("button");
    boton.className = clase;
    boton.textContent = texto;
    boton.setAttribute("aria-label", etiqueta);
    boton.addEventListener("click", accion);
    return boton;
}

function mostrarCarrito() {
    carritoItems.innerHTML = "";
    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach(function (item) {
        let subtotal = item.price * item.cantidad;
        total = total + subtotal;
        cantidadTotal = cantidadTotal + item.cantidad;

        let fila = document.createElement("article");
        fila.className = "carrito-item";

        let imagen = document.createElement("img");
        imagen.src = item.image;
        imagen.alt = item.title;

        let datos = document.createElement("div");
        datos.className = "carrito-item-datos";

        let titulo = document.createElement("p");
        titulo.className = "carrito-item-titulo";
        titulo.textContent = item.title;

        let precio = document.createElement("p");
        precio.textContent = "US$ " + item.price.toFixed(2) + " c/u";

        let controles = document.createElement("div");
        controles.className = "carrito-controles";

        let cantidad = document.createElement("span");
        cantidad.textContent = item.cantidad;

        controles.appendChild(crearBoton("−", "btn-cantidad", "Restar una unidad de " + item.title, function () {
            cambiarCantidad(item.id, -1);
        }));
        controles.appendChild(cantidad);
        controles.appendChild(crearBoton("+", "btn-cantidad", "Sumar una unidad de " + item.title, function () {
            cambiarCantidad(item.id, 1);
        }));

        let textoSubtotal = document.createElement("p");
        textoSubtotal.className = "carrito-subtotal";
        textoSubtotal.textContent = "Subtotal: US$ " + subtotal.toFixed(2);

        datos.appendChild(titulo);
        datos.appendChild(precio);
        datos.appendChild(controles);
        datos.appendChild(textoSubtotal);
        datos.appendChild(crearBoton("Eliminar", "btn-eliminar", "Eliminar " + item.title + " del carrito", function () {
            eliminarDelCarrito(item.id);
        }));

        fila.appendChild(imagen);
        fila.appendChild(datos);
        carritoItems.appendChild(fila);
    });

    contadorCarrito.textContent = cantidadTotal;
    carritoTotal.textContent = "US$ " + total.toFixed(2);
    carritoVacio.hidden = carrito.length > 0;
    btnVaciar.disabled = carrito.length === 0;
    btnComprar.disabled = carrito.length === 0;
}

function abrirPanelCarrito() {
    panelCarrito.classList.add("abierto");
    carritoFondo.classList.add("abierto");
    cerrarCarrito.focus();
}

function cerrarPanelCarrito() {
    panelCarrito.classList.remove("abierto");
    carritoFondo.classList.remove("abierto");
    btnCarrito.focus();
}

btnCarrito.addEventListener("click", abrirPanelCarrito);
cerrarCarrito.addEventListener("click", cerrarPanelCarrito);
carritoFondo.addEventListener("click", cerrarPanelCarrito);

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && panelCarrito.classList.contains("abierto")) {
        cerrarPanelCarrito();
    }
});

btnVaciar.addEventListener("click", function () {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
});

btnComprar.addEventListener("click", function () {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
    mensajeCompra.textContent = "¡Gracias por tu compra! (simulación, no se realizó ningún cobro)";
});

cargarCarrito();
mostrarCarrito();
cargarProductos();

// FORMULARIO DE CONTACTO
const formContacto = document.getElementById("formContacto");
const mensajeFormulario = document.getElementById("mensajeFormulario");

function mostrarError(idCampo, idError, texto) {
    let campo = document.getElementById(idCampo);
    document.getElementById(idError).textContent = texto;
    if (texto) {
        campo.setAttribute("aria-invalid", "true");
    } else {
        campo.removeAttribute("aria-invalid");
    }
}

function validarFormulario() {
    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valido = true;

    if (nombre.length < 2) {
        mostrarError("nombre", "errorNombre", "Ingresá tu nombre (mínimo 2 letras).");
        valido = false;
    } else {
        mostrarError("nombre", "errorNombre", "");
    }

    if (email === "") {
        mostrarError("email", "errorEmail", "Ingresá tu correo electrónico.");
        valido = false;
    } else if (!formatoEmail.test(email)) {
        mostrarError("email", "errorEmail", "El correo no tiene un formato válido.");
        valido = false;
    } else {
        mostrarError("email", "errorEmail", "");
    }

    if (mensaje.length < 10) {
        mostrarError("mensaje", "errorMensaje", "El mensaje debe tener al menos 10 caracteres.");
        valido = false;
    } else {
        mostrarError("mensaje", "errorMensaje", "");
    }

    return valido;
}

formContacto.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajeFormulario.textContent = "";

    if (!validarFormulario()) {
        return;
    }

    if (formContacto.action.includes("TU_ID_AQUI")) {
        mensajeFormulario.textContent = "Falta configurar el endpoint de Formspree en el formulario.";
        return;
    }

    fetch(formContacto.action, {
        method: "POST",
        body: new FormData(formContacto),
        headers: { Accept: "application/json" }
    })
        .then(function (respuesta) {
            if (respuesta.ok) {
                mensajeFormulario.textContent = "¡Gracias! Tu mensaje fue enviado.";
                formContacto.reset();
            } else {
                mensajeFormulario.textContent = "No se pudo enviar el mensaje. Intentá de nuevo.";
            }
        })
        .catch(function () {
            mensajeFormulario.textContent = "Error de conexión. Intentá de nuevo.";
        });
});