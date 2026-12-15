// Catálogo simulado para la demostración pública. Imita /api/productos (docs/api/catalogo.md de la
// aplicación); no sustituye al servidor ni sirve para probarlo. Parte de los datos de la semilla y aplica lo que hayan
// cambiado los portales de marca y de operador (gestion-estado.js). La validación de los filtros es la de la aplicación.
import { catalogoPublico, marcasTodas } from './gestion-estado.js';
import { IDENTIDADES, DESTACADOS } from './catalogo-datos.js';
import { leerFiltros, normalizar, POR_PAGINA } from './filtros-catalogo.js';
import { aCentimos, compararTallas, agruparPorModelo, modelosPorMarca } from './reglas-catalogo.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const porNombre = (a, b) => (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0);
const precio = (p) => aCentimos(p.precio_desde);
// «novedad» es el orden en que ya llegan los productos.
const COMPARAR = {
  precio_asc: (a, b) => precio(a) - precio(b) || porNombre(a, b),
  precio_desc: (a, b) => precio(b) - precio(a) || porNombre(a, b),
  nombre: porNombre,
};

// Número de productos por cada valor de un filtro.
function contar(productos, valoresDe) {
  const cuenta = new Map();
  for (const p of productos) for (const v of new Set(valoresDe(p))) cuenta.set(v, (cuenta.get(v) ?? 0) + 1);
  return [...cuenta].map(([valor, n]) => ({ valor, productos: n }));
}

function opciones(productos, fichas) {
  const disponibles = (p, campo) => fichas[p.id].variantes.filter((v) => v.disponible).map((v) => v[campo]);
  const categorias = new Map(productos.map((p) => [p.categoria.id, p.categoria.nombre]));
  const precios = productos.map(precio);
  const euros = (c) => (c / 100).toFixed(2);
  return {
    categorias: contar(productos, (p) => [p.categoria.id])
      .map((c) => ({ id: c.valor, nombre: categorias.get(c.valor), productos: c.productos })).sort(porNombre),
    tallas: contar(productos, (p) => disponibles(p, 'talla')).sort((a, b) => compararTallas(a.valor, b.valor)),
    colores: contar(productos, (p) => disponibles(p, 'color')).sort((a, b) => a.valor.localeCompare(b.valor, 'es')),
    precio: precios.length ? { min: euros(Math.min(...precios)), max: euros(Math.max(...precios)) } : { min: null, max: null },
  };
}

function listar(parametros) {
  let f;
  try {
    const consulta = {};
    for (const clave of parametros.keys()) {
      const valores = parametros.getAll(clave);
      consulta[clave] = valores.length > 1 ? valores : valores[0];
    }
    f = leerFiltros(consulta);
  } catch (e) {
    return { status: 400, datos: { codigo: e.codigo, campo: e.campo } };
  }
  const { marcas, productos: todos, fichas } = catalogoPublico();
  const incluye = (lista, valor) => !lista.length || lista.includes(valor);
  const filtrados = todos.filter((p) => incluye(f.marcas, p.marca.id) && incluye(f.categorias, p.categoria.id)
    && (!(f.tallas.length || f.colores.length)
      || fichas[p.id].variantes.some((v) => v.disponible && incluye(f.tallas, v.talla) && incluye(f.colores, v.color)))
    && (f.precioMin === null || precio(p) >= aCentimos(f.precioMin))
    && (f.precioMax === null || precio(p) <= aCentimos(f.precioMax))
    && f.palabras.every((w) => normalizar(`${p.nombre} ${p.marca.nombre} ${p.categoria.nombre}`).includes(w)));
  if (COMPARAR[f.orden]) filtrados.sort(COMPARAR[f.orden]);
  // Un modelo en varios colores sale como una sola tarjeta (CR-59); el total y el contador por marca cuentan modelos.
  const grupable = (p) => ({ ...p, marca_id: p.marca.id, categoria_id: p.categoria.id,
    colores: [...new Set(fichas[p.id].variantes.map((v) => v.color))] });
  const tarjetas = agruparPorModelo(filtrados.map(grupable), todos.map(grupable))
    .map(({ marca_id, categoria_id, colores, colores_modelo, ...tarjeta }) => (colores_modelo ? { ...tarjeta, colores: colores_modelo } : tarjeta));
  const modelos = modelosPorMarca(todos.map(grupable));
  const salto = (f.pagina - 1) * POR_PAGINA;
  return {
    status: 200,
    datos: {
      productos: tarjetas.slice(salto, salto + POR_PAGINA), total: tarjetas.length, pagina: f.pagina,
      paginas: Math.ceil(tarjetas.length / POR_PAGINA), por_pagina: POR_PAGINA,
      marcas: marcas.map((m) => ({ ...m, productos: modelos.get(m.id) ?? 0 })), filtros: opciones(todos, fichas),
    },
  };
}

// RF-16: marcas con su identidad y una imagen, y los productos destacados.
function inicio() {
  const { marcas, productos } = catalogoPublico();
  const destacados = productos.filter((p) => DESTACADOS.includes(p.id));
  return {
    status: 200,
    datos: {
      marcas: marcas.map((m) => {
        const suyos = [...destacados, ...productos].filter((p) => p.marca.id === m.id && p.imagen);
        const { lema = null, color = null, logo = null } = IDENTIDADES[m.id] ?? {};
        return { ...m, lema, color, logo, imagen: suyos[0]?.imagen.ruta ?? null };
      }),
      destacados: destacados.slice(0, 8),
    },
  };
}

// RF-17
function marca(id) {
  const m = marcasTodas().find((x) => x.id === id.toLowerCase() && x.activa);
  if (!m) return { status: 404, datos: { codigo: 'A1-E-08', mensaje: 'No hemos encontrado esta marca.' } };
  const { descripcion = '', lema = null, color = null, logo = null } = IDENTIDADES[m.id] ?? {};
  const categorias = [...new Set(catalogoPublico().productos.filter((p) => p.marca.id === m.id).map((p) => p.categoria.nombre))].sort();
  return { status: 200, datos: { id: m.id, nombre: m.nombre, descripcion, lema, color, logo, categorias } };
}

// RF-15: hasta cuatro productos de la misma categoría y de otra marca.
function relacionados(id) {
  const { productos: todos } = catalogoPublico();
  const actual = todos.find((p) => p.id === id.toLowerCase());
  if (!UUID.test(id) || !actual) return { status: 404, datos: { codigo: 'A1-E-02' } };
  const productos = todos.filter((p) => p.categoria.id === actual.categoria.id && p.marca.id !== actual.marca.id).slice(0, 4);
  return { status: 200, datos: { productos } };
}

export function consultarCatalogo(ruta) {
  const { pathname, searchParams } = new URL(ruta, 'https://demo.invalid');
  if (pathname === '/api/productos') return listar(searchParams);
  if (pathname === '/api/productos/inicio') return inicio();
  const deMarca = pathname.match(/^\/api\/productos\/marcas\/([^/]+)$/);
  if (deMarca) return marca(decodeURIComponent(deMarca[1]));
  const relacionado = pathname.match(/^\/api\/productos\/([^/]+)\/relacionados$/);
  if (relacionado) return relacionados(decodeURIComponent(relacionado[1]));
  const id = decodeURIComponent(pathname.slice('/api/productos/'.length)).toLowerCase();
  const { fichas } = catalogoPublico();
  if (!Object.hasOwn(fichas, id)) return { status: 404, datos: { codigo: 'A1-E-02' } };
  return { status: 200, datos: fichas[id] };
}
