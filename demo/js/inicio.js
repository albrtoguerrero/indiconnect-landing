// W-A1-1 · Página de inicio con marcas y destacados (RF-16). Estado I-01, error E-07.
import { el } from './ui.js';
import { TEXTOS_A1, pedir, imagen, tarjetaProducto, fotoCinta, prepararCabecera } from './catalogo-comun.js';

prepararCabecera();

const $ = (id) => document.getElementById(id);

// U-02: cada marca con su logo o, si no lo tiene, con una de sus imágenes; la línea superior lleva su color.
function tarjetaMarca(m) {
  const enlace = el('a', { class: 'tarjeta-marca-inicio', href: `marca-publica.html?id=${m.id}` },
    ...(m.logo
      ? [imagen({ ruta: m.logo, texto_alternativo: m.nombre }, 'logo-marca')] // el logo ya lleva el nombre
      : [imagen({ ruta: m.imagen, texto_alternativo: m.nombre }, 'imagen-tarjeta'), el('span', { class: 'marca-nombre' }, m.nombre)]),
    ...(m.lema ? [el('span', { class: 'marca-lema' }, m.lema)] : []));
  if (m.color) enlace.style.borderTopColor = m.color; // por CSSOM: la política de contenido no admite estilos en línea
  return el('li', {}, enlace);
}

// Los productos más recientes, en una cinta que avanza sola. Si falla, la portada sigue sin ella.
async function cargarCinta() {
  const r = await pedir('/api/productos');
  const fotos = (r.datos?.productos ?? []).filter((p) => p.imagen);
  if (!r.ok || fotos.length < 6) return;
  $('cinta').replaceChildren(...fotos.map((p) => fotoCinta(p)), ...fotos.map((p) => fotoCinta(p, true)));
  $('seccion-cinta').hidden = false;
}

// Carrusel de la portada: cambia solo cada 5 s, espera mientras se mira y se queda en la foto que se elija.
function prepararCarrusel() {
  const carrusel = $('carrusel');
  const fotos = [...carrusel.querySelectorAll('.portada-imagen')];
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  let actual = 0;
  let reloj;

  const puntos = fotos.map((_, i) => {
    const b = el('button', { type: 'button', 'aria-label': `Foto ${i + 1} de ${fotos.length}` });
    b.addEventListener('click', () => { clearInterval(reloj); ver(i); });
    return b;
  });
  $('carrusel-puntos').replaceChildren(...puntos);

  function ver(n) {
    actual = n;
    fotos.forEach((f, i) => {
      f.classList.toggle('activa', i === n);
      f.setAttribute('aria-hidden', String(i !== n));
    });
    puntos.forEach((b, i) => b.setAttribute('aria-current', String(i === n)));
  }
  ver(0);

  reloj = setInterval(() => {
    if (quieto.matches || carrusel.matches(':hover') || carrusel.querySelector(':focus-visible')) return;
    ver((actual + 1) % fotos.length);
  }, 5000);
}
prepararCarrusel();

async function cargar() {
  $('aviso').replaceChildren();
  $('cargando').hidden = false;
  const r = await pedir('/api/productos/inicio');
  $('cargando').hidden = true;
  if (!r.ok || !r.datos) {
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', cargar);
    $('aviso').replaceChildren(el('div', { class: 'vacio' }, el('p', {}, TEXTOS_A1['E-07']), reintentar));
    return;
  }
  const { marcas, destacados } = r.datos;
  $('marcas').replaceChildren(...marcas.map(tarjetaMarca));
  $('seccion-marcas').hidden = !marcas.length;
  $('destacados').replaceChildren(...destacados.map(tarjetaProducto)); // U-03
  $('seccion-destacados').hidden = !destacados.length;
}

cargar();
cargarCinta();
