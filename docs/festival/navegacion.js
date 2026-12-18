const sections = ['Portada', 'Inicio', '+ Info', 'Cartel', 'Artistas', 'Entradas', 'Cómo llegar', 'Multimedia', 'Galería', 'Contacto'];
const pages = document.querySelectorAll('.page');
const nav = document.querySelector('nav');
let photo = 0;

function changePhoto(step) {
  photo = (photo + step + 15) % 15;
  go(9);
}

function go(section) {
  if (section !== 3) document.getElementById('clip').pause();
  const active = section === 9 && photo ? 9 + photo : section - 1;
  pages.forEach((page, index) => {
    page.style.display = index === active ? '' : 'none';
  });
  nav.innerHTML = sections.map((label, index) =>
    `<button class="${index + 1 === section ? 'on' : ''}" onclick="go(${index + 1})">${label}</button>`
  ).join('');
  if (section === 9) {
    nav.innerHTML += '<button aria-label="Anterior" onclick="changePhoto(-1)">❮</button><button aria-label="Siguiente" onclick="changePhoto(1)">❯</button>';
  }
}
go(2);
