const botones = document.querySelectorAll('.filtros button');
const items = document.querySelectorAll('.galeria .item');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const filtro = boton.getAttribute('data-filter');

        items.forEach(item => {
            if (filtro === 'all' || item.classList.contains(filtro)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});