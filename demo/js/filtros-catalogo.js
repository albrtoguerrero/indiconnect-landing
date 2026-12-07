// Copia de src/catalogo/dominio/filtros.js de la aplicación.
// DOM2 · Motor de filtros y orden (AD-01: un solo endpoint de listado con parámetros).
// Valida y normaliza; la consulta la hace el repositorio (AD-02, en servidor).
class ErrorApi extends Error {
  constructor(codigo, extra = {}) { super(codigo); Object.assign(this, { codigo }, extra); }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PRECIO = /^\d{1,6}(\.\d{1,2})?$/;

export const ORDENES = ['novedad', 'precio_asc', 'precio_desc', 'nombre']; // RF-09 · A1·RN-04
export const POR_PAGINA = 12; // A1·RN-05 · RF-13
const MAXIMO_TEXTO = 80;
const MAXIMO_VALOR = 30;

const invalido = (campo) => new ErrorApi('E-05', { campo });

// Uno o varios valores separados por comas, o el parámetro repetido. Varias opciones = O (A1·RN-03).
function leerLista(valor, campo, esValido) {
  if (valor === undefined) return [];
  const partes = (Array.isArray(valor) ? valor : [valor])
    .flatMap((v) => String(v).split(','))
    .map((v) => v.trim())
    .filter(Boolean);
  if (!partes.every(esValido)) throw invalido(campo);
  return [...new Set(partes)];
}

// Un solo valor opcional; repetido o con otra forma → E-05.
function leerUno(valor, campo) {
  if (valor === undefined) return '';
  if (typeof valor !== 'string') throw invalido(campo);
  return valor.trim();
}

function leerPrecio(valor, campo) {
  const texto = leerUno(valor, campo);
  if (!texto) return null;
  if (!PRECIO.test(texto)) throw invalido(campo);
  return texto;
}

// Minúsculas y sin acentos: la misma transformación que hace el repositorio en SQL.
export const normalizar = (texto) => texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function leerFiltros(query = {}) {
  const uuids = (campo) => leerLista(query[campo], campo, (v) => UUID.test(v)).map((v) => v.toLowerCase());
  const valores = (campo) => leerLista(query[campo], campo, (v) => v.length <= MAXIMO_VALOR && !v.includes('\0'));

  const marcas = uuids('marca'); // RF-03
  const categorias = uuids('categoria'); // RF-04
  const tallas = valores('talla'); // RF-05
  const colores = valores('color'); // RF-06

  // RF-07
  const precioMin = leerPrecio(query.precio_min, 'precio_min');
  const precioMax = leerPrecio(query.precio_max, 'precio_max');
  if (precioMin !== null && precioMax !== null && Number(precioMin) > Number(precioMax)) throw invalido('precio_max');

  // RF-08: cada palabra debe aparecer (Y)
  const texto = leerUno(query.q, 'q');
  if (texto.length > MAXIMO_TEXTO || texto.includes('\0')) throw invalido('q');
  const palabras = normalizar(texto).split(/\s+/).filter(Boolean);

  const orden = leerUno(query.orden, 'orden') || ORDENES[0]; // RF-09
  if (!ORDENES.includes(orden)) throw invalido('orden');

  const pagina = leerUno(query.pagina, 'pagina') || '1'; // RF-13
  if (!/^[1-9]\d{0,3}$/.test(pagina)) throw invalido('pagina');

  return { marcas, categorias, tallas, colores, precioMin, precioMax, palabras, orden, pagina: Number(pagina) };
}
