// W-A1-5 · Página pública de una marca: identidad sintética y su catálogo (RF-17).
import { el } from './ui.js';
import { TEXTOS_A1, pedir, prepararCabecera, crearPaginacion } from './catalogo-comun.js';

prepararCabecera();

const $ = (id) => document.getElementById(id);
const id = new URLSearchParams(location.search).get('id') ?? '';

function mostrarAviso(titulo, accion) {
  $('aviso').replaceChildren(el('div', { class: 'vacio' }, el('p', {}, titulo), accion));
}

function reintentarCon(accion) {
  const boton = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
  boton.addEventListener('click', () => { $('aviso').replaceChildren(); accion(); });
  return boton;
}

const paginacion = crearPaginacion({
  rejilla: $('rejilla'),
  zona: $('paginacion'),
  texto: $('pagina-actual'),
  boton: $('cargar-mas'),
  rutaDe: (pagina) => `/api/productos?marca=${encodeURIComponent(id)}&pagina=${pagina}`,
  alCargar: ({ total }) => {
    $('contador').textContent = `${total} ${total === 1 ? 'producto' : 'productos'}`;
    $('catalogo-marca').hidden = false;
  },
  alFallar: (r, pagina) => mostrarAviso(TEXTOS_A1['E-07'], reintentarCon(() => paginacion.reintentar(pagina))),
});

async function cargar() {
  $('cargando').hidden = false;
  const r = await pedir(`/api/productos/marcas/${encodeURIComponent(id)}`);
  $('cargando').hidden = true;
  if (r.status === 404) {
    document.title = 'Marca no encontrada · IndiConnect';
    mostrarAviso(r.datos?.mensaje ?? '', el('a', { class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo'));
    return;
  }
  if (!r.ok || !r.datos) {
    mostrarAviso(TEXTOS_A1['E-07'], reintentarCon(cargar));
    return;
  }
  const m = r.datos;
  document.title = `${m.nombre} · IndiConnect`;
  $('nombre-marca').textContent = m.nombre;
  if (m.logo) { // el logo sustituye al nombre a la vista; el título sigue ahí para lectores de pantalla
    $('logo').src = m.logo;
    $('logo').hidden = false;
    $('nombre-marca').classList.add('solo-lector');
  }
  $('lema').textContent = m.lema ?? '';
  $('categorias').textContent = m.categorias.join(' · ');
  $('descripcion').textContent = m.descripcion ?? '';
  if (m.color) $('identidad').style.borderTopColor = m.color; // U-16: el color de la marca, solo en el detalle
  $('identidad').hidden = false;
  paginacion.desdeElPrincipio();
}

cargar();
