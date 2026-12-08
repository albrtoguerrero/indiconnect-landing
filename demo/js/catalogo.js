// W-A1-2 · W-A1-3 · UI1 · Listado y filtros (RF-01 … RF-09 · RF-13). Estados I-02 e I-03, errores E-01 y E-07.
import { el } from './ui.js';
import { TEXTOS_A1, formatearPrecio, tarjetaProducto, prepararCabecera, crearPaginacion } from './catalogo-comun.js';

prepararCabecera();

const $ = (id) => document.getElementById(id);
const contador = $('contador');
const chips = $('chips');
const aviso = $('aviso');
const cargando = $('cargando');
const rejilla = $('rejilla');
const botonFiltros = $('abrir-filtros');
const panel = $('panel-filtros');
const campoTexto = $('q');
const campoMin = $('precio-min');
const campoMax = $('precio-max');
const errorPrecio = $('error-precio');
const selectorOrden = $('orden');

// Filtros de varias opciones: parámetro de la URL, su grupo de casillas y las opciones que da la API.
const GRUPOS = [
  { parametro: 'marca', titulo: 'Marca', numerado: true, opciones: (d) => d.marcas.map((m) => ({ valor: m.id, nombre: m.nombre, productos: m.productos })) },
  { parametro: 'categoria', titulo: 'Categoría', opciones: (d) => d.filtros.categorias.map((c) => ({ valor: c.id, nombre: c.nombre, productos: c.productos })) },
  { parametro: 'talla', titulo: 'Talla', opciones: (d) => d.filtros.tallas.map((t) => ({ valor: t.valor, nombre: t.valor, productos: t.productos })) },
  { parametro: 'color', titulo: 'Color', opciones: (d) => d.filtros.colores.map((c) => ({ valor: c.valor, nombre: c.valor, productos: c.productos })) },
];
const PARAMETROS = ['marca', 'categoria', 'talla', 'color', 'precio_min', 'precio_max', 'q'];

const nombres = new Map(); // «parametro:valor» → nombre, para las etiquetas de los chips
let opcionesPintadas = false;
let paginasCargadas = 1;
let vuelta = null; // punto al que regresar tras ver una ficha: { y, paginas }

// Los filtros y el orden viven en la URL para compartir, recargar y usar «Atrás».
const deUrl = () => new URLSearchParams(location.search);
const listaDeUrl = (parametro) => (deUrl().get(parametro) ?? '').split(',').map((v) => v.trim()).filter(Boolean);

function cambiar(cambios) {
  const url = new URL(location.href);
  for (const [parametro, valor] of Object.entries(cambios)) {
    const texto = Array.isArray(valor) ? valor.join(',') : valor;
    if (texto) url.searchParams.set(parametro, texto);
    else url.searchParams.delete(parametro);
  }
  history.pushState(null, '', url);
  cargar();
}

const quitarTodos = () => cambiar(Object.fromEntries(PARAMETROS.map((p) => [p, ''])));

// U-05: una casilla por opción con su número de productos. Se pintan una vez para no perder el foco.
function pintarOpciones(datos) {
  for (const grupo of GRUPOS) {
    const opciones = grupo.opciones(datos);
    const filas = opciones.map((o, i) => {
      nombres.set(`${grupo.parametro}:${o.valor}`, o.nombre);
      const id = `${grupo.parametro}-${i}`;
      const casilla = el('input', { type: 'checkbox', id, value: o.valor, name: grupo.parametro });
      casilla.addEventListener('change', () => {
        const actuales = listaDeUrl(grupo.parametro);
        cambiar({ [grupo.parametro]: casilla.checked ? [...actuales, o.valor] : actuales.filter((x) => x !== o.valor) });
      });
      return el('div', { class: 'opcion-filtro' }, casilla,
        el('label', { for: id },
          ...(grupo.numerado ? [el('span', { class: 'orden', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0'))] : []),
          o.nombre, ' ', el('span', { class: 'numero' }, `(${o.productos})`)));
    });
    $(`filtro-${grupo.parametro}`).replaceChildren(el('legend', {}, grupo.titulo), ...filas);
  }
  const { min, max } = datos.filtros.precio;
  if (min !== null) {
    campoMin.placeholder = min.replace('.', ',');
    campoMax.placeholder = max.replace('.', ',');
  }
  opcionesPintadas = true;
}

// Los controles reflejan lo que dice la URL.
function sincronizar() {
  for (const grupo of GRUPOS) {
    const elegidas = listaDeUrl(grupo.parametro);
    for (const casilla of document.querySelectorAll(`input[name="${grupo.parametro}"]`)) casilla.checked = elegidas.includes(casilla.value);
  }
  const url = deUrl();
  campoTexto.value = url.get('q') ?? '';
  campoMin.value = url.get('precio_min') ?? '';
  campoMax.value = url.get('precio_max') ?? '';
  selectorOrden.value = url.get('orden') ?? 'novedad';
  errorPrecio.textContent = '';
}

// Un chip por filtro aplicado, y «Quitar todos».
function pintarChips() {
  const url = deUrl();
  const lista = [];
  const chip = (etiqueta, alQuitar) => {
    const boton = el('button', { type: 'button', class: 'chip', 'aria-label': `Quitar filtro: ${etiqueta}` },
      etiqueta, el('span', { 'aria-hidden': 'true' }, ' ×'));
    boton.addEventListener('click', alQuitar);
    lista.push(el('li', {}, boton));
  };
  if (url.get('q')) chip(`«${url.get('q')}»`, () => cambiar({ q: '' }));
  for (const grupo of GRUPOS) {
    for (const valor of listaDeUrl(grupo.parametro)) {
      const nombre = nombres.get(`${grupo.parametro}:${valor}`) ?? (grupo.parametro === 'marca' ? 'Marca no disponible' : valor);
      chip(grupo.parametro === 'talla' ? `Talla ${nombre}` : nombre,
        () => cambiar({ [grupo.parametro]: listaDeUrl(grupo.parametro).filter((x) => x !== valor) }));
    }
  }
  const min = url.get('precio_min');
  const max = url.get('precio_max');
  if (min || max) {
    const etiqueta = min && max ? `${formatearPrecio(min)} – ${formatearPrecio(max)}`
      : min ? `Desde ${formatearPrecio(min)}` : `Hasta ${formatearPrecio(max)}`;
    chip(etiqueta, () => cambiar({ precio_min: '', precio_max: '' }));
  }
  if (lista.length > 1) {
    const todos = el('button', { type: 'button', class: 'chip chip-todos' }, 'Quitar todos');
    todos.addEventListener('click', quitarTodos);
    lista.push(el('li', {}, todos));
  }
  chips.replaceChildren(...lista);
}

function mostrarAviso(texto, boton) {
  aviso.replaceChildren(el('div', { class: 'vacio' }, el('p', {}, texto), boton));
}

const paginacion = crearPaginacion({
  rejilla,
  zona: $('paginacion'),
  texto: $('pagina-actual'),
  boton: $('cargar-mas'),
  rutaDe: (pagina) => {
    const consulta = deUrl();
    consulta.set('pagina', String(pagina));
    return `/api/productos?${consulta}`;
  },
  alCargar: (datos, numero) => {
    paginasCargadas = numero;
    cargando.hidden = true;
    aviso.replaceChildren();
    if (!opcionesPintadas) pintarOpciones(datos);
    sincronizar();
    pintarChips();
    const { total } = datos;
    contador.textContent = `${total} ${total === 1 ? 'resultado' : 'resultados'}`; // U-06
    if (total === 0) {
      // E-01 · I-03 · CA-17: los filtros siguen activos hasta que se quiten
      const quitar = el('button', { type: 'button', class: 'boton' }, 'Quitar filtros');
      quitar.addEventListener('click', quitarTodos);
      mostrarAviso(TEXTOS_A1['E-01'], quitar);
    }
    if (vuelta && numero < vuelta.paginas && numero < datos.paginas) paginacion.reintentar(numero + 1);
    else if (vuelta) {
      window.scrollTo(0, vuelta.y);
      vuelta = null;
    }
  },
  alFallar: (r, pagina) => {
    cargando.hidden = true;
    if (r.status === 400) {
      // Dirección con un filtro no válido: se descarta todo y se recarga.
      history.replaceState(null, '', location.pathname);
      cargar();
      return;
    }
    // E-07: sin datos a medias.
    if (pagina === 1) contador.textContent = '';
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', () => { aviso.replaceChildren(); paginacion.reintentar(pagina); });
    mostrarAviso(TEXTOS_A1['E-07'], reintentar);
  },
});

function cargar() {
  aviso.replaceChildren();
  cargando.hidden = false;
  vuelta = history.state?.vuelta ?? null;
  paginacion.desdeElPrincipio();
}

// RF-08
$('buscar').addEventListener('submit', (e) => {
  e.preventDefault();
  cambiar({ q: campoTexto.value.trim() });
});

// RF-07: el error se muestra junto a los campos y se conserva lo escrito.
$('filtro-precio').addEventListener('submit', (e) => {
  e.preventDefault();
  const [min, max] = [campoMin, campoMax].map((c) => c.value.trim().replace(',', '.'));
  if ([min, max].some((v) => v && !/^\d{1,6}(\.\d{1,2})?$/.test(v))) {
    errorPrecio.textContent = 'Escribe un importe, por ejemplo 20 o 19,95.'; // PROVISIONAL · pendiente PO
    return;
  }
  if (min && max && Number(min) > Number(max)) {
    errorPrecio.textContent = '«Desde» no puede ser mayor que «Hasta».'; // PROVISIONAL · pendiente PO
    return;
  }
  errorPrecio.textContent = '';
  cambiar({ precio_min: min, precio_max: max });
});

// RF-09
selectorOrden.addEventListener('change', () => cambiar({ orden: selectorOrden.value === 'novedad' ? '' : selectorOrden.value }));

// Vista de 2, 3 o 4 productos por fila (se recuerda en este navegador; en móvil manda la hoja de estilos).
const CLAVE_VISTA = 'indiconnect-vista-catalogo';
const botonesVista = [...document.querySelectorAll('.vista-boton')];
function fijarVista(columnas) {
  rejilla.style.setProperty('--columnas', columnas);
  for (const b of botonesVista) b.setAttribute('aria-pressed', String(b.dataset.columnas === String(columnas)));
}
let vistaGuardada = '4';
try { vistaGuardada = localStorage.getItem(CLAVE_VISTA) ?? '4'; } catch { /* almacenamiento bloqueado: vista por defecto */ }
fijarVista(['2', '3', '4'].includes(vistaGuardada) ? vistaGuardada : '4');
for (const b of botonesVista) {
  b.addEventListener('click', () => {
    fijarVista(b.dataset.columnas);
    try { localStorage.setItem(CLAVE_VISTA, b.dataset.columnas); } catch { /* sin almacenamiento: dura hasta recargar */ }
  });
}

// Al abrir una ficha se guarda la posición y se anota que se sale del catálogo, para volver a este punto.
rejilla.addEventListener('click', (e) => {
  if (!e.target.closest('a[href^="producto.html"]')) return;
  history.replaceState({ vuelta: { y: window.scrollY, paginas: paginasCargadas } }, '');
  try { sessionStorage.setItem('indiconnect-camino-catalogo', '0'); } catch { /* sin almacenamiento */ }
});

// Móvil: panel de filtros plegable.
botonFiltros.addEventListener('click', () => {
  const abierto = botonFiltros.getAttribute('aria-expanded') !== 'true';
  botonFiltros.setAttribute('aria-expanded', String(abierto));
  panel.classList.toggle('abierto', abierto);
});

window.addEventListener('popstate', cargar);
cargar();
