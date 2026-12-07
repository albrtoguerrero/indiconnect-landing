// W-A1-1 · Página de inicio con marcas y destacados (RF-16). Estado I-01, error E-07.
import { el } from './ui.js';
import { TEXTOS_A1, pedir, imagen, tarjetaProducto, prepararCabecera } from './catalogo-comun.js';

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
