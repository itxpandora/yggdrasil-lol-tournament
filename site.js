// Busca la imagen de cada slot [data-img] probando varias extensiones
const EXT = ['png', 'jpg', 'jpeg', 'webp'];
document.querySelectorAll('[data-img]').forEach(box => {
  let i = 0;
  const img = new Image();
  img.alt = box.dataset.alt || '';
  img.onload = () => { box.append(img); box.classList.add('loaded'); };
  img.onerror = () => { if (++i < EXT.length) img.src = `${box.dataset.img}.${EXT[i]}`; };
  img.src = `${box.dataset.img}.${EXT[0]}`;
});
// Transición suave al elegir perfil
document.querySelectorAll('a.profile').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(() => (location.href = a.href), 350);
}));
