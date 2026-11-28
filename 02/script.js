const btn = document.getElementById('modo');

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    btn.textContent = 'Cambiar a Modo Claro';
  } else {
    btn.textContent = 'Cambiar a Modo Oscuro';
  }
});
