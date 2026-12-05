const btnMenu = document.querySelector("#btnMenu");
const enlaces = document.querySelector("#enlaces");
btnMenu.addEventListener("click", () => {
    const abierto = enlaces.classList.toggle("abierto");
    btnMenu.textContent = abierto ? "✕" : "☰";
    btnMenu.setAttribute("aria-expanded", String(abierto));
});


enlaces.querySelectorAll("a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        enlaces.classList.remove("abierto");
        btnMenu.textContent = "☰";
        btnMenu.setAttribute("aria-expanded", "false");
    });
});


const modal = document.querySelector("#modalServicio");
modal.showModal(); // Abre la ventana
modal.close(); // Cierra la ventana
/* CSS para el fondo: */


const modalServicio = document.querySelector("#modalServicio");
const modalTitulo = document.querySelector("#modalTitulo");
const modalTexto = document.querySelector("#modalTexto");
document.querySelectorAll(".ver-detalle").forEach(boton => {
    boton.addEventListener("click", () => {
        modalTitulo.textContent = boton.dataset.titulo;
        modalTexto.textContent = boton.dataset.descripcion;
        modalServicio.showModal();
    });
});


document.querySelector("#cerrarModal")
    .addEventListener("click", () => {
        modalServicio.close();
    });
document.querySelector("#entendido")
    .addEventListener("click", () => {
        modalServicio.close();
    });