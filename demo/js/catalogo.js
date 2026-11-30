// W-A1-2 · UI1 · Listado y filtros (RF-01 · RF-02 · RF-03). Estados I-02 e I-03, errores E-01 y E-07.
import { el } from './ui.js';
import { TEXTOS_A1, formatearPrecio, pedir, imagen, prepararCabecera } from './catalogo-comun.js';

prepararCabecera();

const fieldsetMarca = document.getElementById('filtro-marca');
const contador = document.getElementById('contador');
const chips = document.getElementById('chips');
const aviso = document.getElementById('aviso');
const cargando = document.getElementById('cargando');
const rejilla = document.getElementById('rejilla');
const botonFiltros = document.getElementById('abrir-filtros');
const panel = document.getElementById('panel-filtros');

let marcasConocidas = new Map(); // id → nombre (para las etiquetas de los chips)

// Los filtros viven en la URL (?marca=id1,id2) para compartir y recargar.
const marcasDeUrl = () => (new URLSearchParams(location.search).get('marca') ?? '')
  .split(',').map((m) => m.trim()).filter(Boolean);

function guardarEnUrl(marcas) {
  const url = new URL(location.href);
  if (marcas.length) url.searchParams.set('marca', marcas.join(','));
  else url.searchParams.delete('marca');
  history.pushState(null, '', url);
}

function cambiarFiltros(marcas) {
  guardarEnUrl(marcas);
  cargar();
}

// U-05: una casilla por marca con su número de productos.
function pintarFiltroMarca(marcas, elegidas) {
  const opciones = marcas.map((m) => {
    const id = `marca-${m.id}`;
    const casilla = el('input', { type: 'checkbox', id, value: m.id });
    casilla.checked = elegidas.includes(m.id);
    casilla.addEventListener('change', () => {
      const actuales = marcasDeUrl();
      cambiarFiltros(casilla.checked ? [...actuales, m.id] : actuales.filter((x) => x !== m.id));
    });
    return el('div', { class: 'opcion-filtro' }, casilla,
      el('label', { for: id }, m.nombre, ' ', el('span', { class: 'numero' }, `(${m.productos})`)));
  });
  fieldsetMarca.replaceChildren(el('legend', {}, 'Marca'), ...opciones);
}

// Chips de las marcas elegidas, que se pueden quitar.
function pintarChips(elegidas) {
  chips.replaceChildren(...elegidas.map((id) => {
    const nombre = marcasConocidas.get(id) ?? 'Marca no disponible';
    const quitar = el('button', { type: 'button', class: 'chip', 'aria-label': `Quitar filtro: ${nombre}` },
      nombre, el('span', { 'aria-hidden': 'true' }, ' ×'));
    quitar.addEventListener('click', () => cambiarFiltros(marcasDeUrl().filter((x) => x !== id)));
    return el('li', {}, quitar);
  }));
}

// U-07: tarjetas idénticas para todas las marcas (RNF-47). Toda la tarjeta enlaza a la ficha.
function tarjeta(p) {
  return el('li', {},
    el('a', { class: 'tarjeta-producto', href: `producto.html?id=${p.id}` },
      imagen(p.imagen ?? { ruta: null, texto_alternativo: p.nombre }, 'imagen-tarjeta'),
      el('span', { class: 'tarjeta-nombre' }, p.nombre),
      el('span', { class: 'tarjeta-marca' }, p.marca.nombre), // RF-02 · A1·RN-01
      el('span', { class: 'tarjeta-precio' }, `desde ${formatearPrecio(p.precio_desde)}`))); // A1·RN-06
}

function mostrarAviso(texto, boton) {
  aviso.replaceChildren(el('div', { class: 'vacio' }, el('p', {}, texto), boton));
}

async function cargar() {
  const elegidas = marcasDeUrl();
  aviso.replaceChildren();
  cargando.hidden = false;
  rejilla.setAttribute('aria-busy', 'true');

  const query = elegidas.length ? `?marca=${encodeURIComponent(elegidas.join(','))}` : '';
  const r = await pedir(`/api/productos${query}`);
  cargando.hidden = true;
  rejilla.setAttribute('aria-busy', 'false');

  if (r.status === 400) {
    // Filtro de la URL no válido: se descarta y se recarga sin él.
    cambiarFiltros([]);
    return;
  }
  if (!r.ok || !r.datos) {
    // E-07: sin datos a medias.
    rejilla.replaceChildren();
    contador.textContent = '';
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', cargar);
    mostrarAviso(TEXTOS_A1['E-07'], reintentar);
    return;
  }

  const { productos, total, marcas } = r.datos;
  marcasConocidas = new Map(marcas.map((m) => [m.id, m.nombre]));
  pintarFiltroMarca(marcas, elegidas);
  pintarChips(elegidas);
  contador.textContent = `${total} ${total === 1 ? 'resultado' : 'resultados'}`; // U-06
  rejilla.replaceChildren(...productos.map(tarjeta));

  if (total === 0) {
    // E-01 · I-03
    const quitar = el('button', { type: 'button', class: 'boton' }, 'Quitar filtros');
    quitar.addEventListener('click', () => cambiarFiltros([]));
    mostrarAviso(TEXTOS_A1['E-01'], quitar);
  }
}

// Móvil: panel de filtros plegable.
botonFiltros.addEventListener('click', () => {
  const abierto = botonFiltros.getAttribute('aria-expanded') !== 'true';
  botonFiltros.setAttribute('aria-expanded', String(abierto));
  panel.classList.toggle('abierto', abierto);
});

window.addEventListener('popstate', cargar);
cargar();
