// Cierra el banner de bienvenida
function cerrarBanner() {
    const banner = document.getElementById("welcome-banner");
    banner.style.display = "none";
}

// Muestra u oculta el menú en móviles
function toggleMenu() {
    const navItems = document.getElementById("nav-items");
    navItems.classList.toggle("open");
}

// Muestra u oculta la sección de info extra del about
function toggleInfo() {
    const extraInfo = document.getElementById("extra-info");
    const btn = document.querySelector(".btn-toggle-info");

    if (extraInfo.style.display === "none") {
        extraInfo.style.display = "block";
        btn.innerHTML = '<i class="fa-solid fa-circle-info"></i> Ocultar info';
    } else {
        extraInfo.style.display = "none";
        btn.innerHTML = '<i class="fa-solid fa-circle-info"></i> Mostrar más info';
    }
}

// Muestra mensaje de confirmación al enviar el formulario
function mostrarConfirmacion(event) {
    event.preventDefault();
    const confirmacion = document.getElementById("form-confirm");
    confirmacion.style.display = "block";

    setTimeout(function () {
        confirmacion.style.display = "none";
    }, 4000);
}

// Cierra el menú móvil al hacer clic en un enlace del nav
document.querySelectorAll(".nav-items li a").forEach(function (link) {
    link.addEventListener("click", function () {
        const navItems = document.getElementById("nav-items");
        navItems.classList.remove("open");
    });
});