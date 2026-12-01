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