// Estado de gestión de la demostración pública (A6): sesión interna, marcas, comisión, catálogo editado, stock y
// fallos de confirmación. Todo se guarda en este navegador; no sustituye al servidor ni sirve para probarlo.
// Lo comparten el catálogo, el carrito, el pago, los pedidos y los portales de marca y de operador.
import { MARCAS, PRODUCTOS, FICHAS } from './catalogo-datos.js';
import { STOCK, CONDICIONES } from './carrito-datos.js';
import { COMISIONES } from './pedidos-datos.js';
import { CATEGORIAS } from './gestion-datos.js';
import { modeloSinColor } from './reglas-catalogo.js';

const CLAVE = 'indiconnect-demo-gestion';
const vacio = () => ({ sesion: null, usuarios: [], marcas: {}, productos: [], edicionesProducto: {}, edicionesVariante: {}, fallos: [] });
let memoria = vacio(); // si el navegador bloquea el almacenamiento, dura hasta recargar

export function leer() {
  try {
    return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return structuredClone(memoria);
  }
}

export function guardar(estado) {
  memoria = estado;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}

const porNombre = (a, b) => a.nombre.localeCompare(b.nombre, 'es');

// ---- Marcas -------------------------------------------------------------------------------------------------
// Las de la semilla (catalogo-datos.js) más las que da de alta el operador; «marcas[id]» guarda los cambios.
export function marcasTodas(estado = leer()) {
  const base = MARCAS.map((m) => ({ id: m.id, nombre: m.nombre, activa: true, porcentaje: COMISIONES[m.id] ?? null, altaEn: null, bajaEn: null, nueva: false }));
  const nuevas = Object.entries(estado.marcas).filter(([id]) => !MARCAS.some((m) => m.id === id))
    .map(([id, m]) => ({ id, nombre: m.nombre, activa: true, porcentaje: null, altaEn: null, bajaEn: null, nueva: true }));
  return [...base, ...nuevas].map((m) => ({ ...m, ...(estado.marcas[m.id] ?? {}) })).sort(porNombre);
}

export const marcaDe = (id, estado = leer()) => marcasTodas(estado).find((m) => m.id === id) ?? null;

// Porcentaje vigente de una marca: se congela en cada subpedido al crearlo (A4·AD-04).
export const porcentajeVigente = (marcaId) => marcaDe(marcaId)?.porcentaje ?? null;

// ---- Productos y stock --------------------------------------------------------------------------------------
// Productos con las ediciones aplicadas (activos o no). Forma de GET /api/marca/productos.
function productosCompletos(estado) {
  const semilla = PRODUCTOS.map((p) => {
    const f = FICHAS[p.id];
    return {
      id: p.id, marcaId: p.marca.id, nombre: f.nombre, descripcion: f.descripcion, categoriaId: f.categoria.id,
      activo: true, imagen: p.imagen, imagenes: f.imagenes,
      variantes: f.variantes.map((v) => ({ id: v.id, talla: v.talla, color: v.color, precio: v.precio, stock: STOCK[v.id] ?? 0 })),
    };
  });
  const nuevos = estado.productos.map((p) => ({ ...p, imagen: null, imagenes: [] }));
  // Orden por novedad, como la aplicación: primero lo dado de alta después y luego la semilla tal como llega.
  return [...nuevos.reverse(), ...semilla].map((p) => {
    const e = estado.edicionesProducto[p.id] ?? {};
    return {
      ...p, ...e,
      variantes: [...p.variantes, ...(e.variantesNuevas ?? [])].map((v) => ({ ...v, ...(estado.edicionesVariante[v.id] ?? {}) })),
    };
  });
}

const categoriaDe = (id) => CATEGORIAS.find((c) => c.id === id) ?? { id, nombre: '' };

export function productosDeMarca(marcaId, estado = leer()) {
  return productosCompletos(estado).filter((p) => p.marcaId === marcaId)
    .sort((a, b) => Number(b.activo) - Number(a.activo) || a.nombre.localeCompare(b.nombre, 'es'))
    .map((p) => ({
      id: p.id, nombre: p.nombre, descripcion: p.descripcion, categoria_id: p.categoriaId,
      categoria: categoriaDe(p.categoriaId).nombre, activo: p.activo,
      variantes: [...p.variantes].sort((a, b) => a.talla.localeCompare(b.talla, 'es') || a.color.localeCompare(b.color, 'es'))
        .map((v) => ({ id: v.id, talla: v.talla, color: v.color, precio: v.precio, stock: v.stock })),
    }));
}

export const todosLosProductos = (estado = leer()) => productosCompletos(estado);

// Catálogo que ve el comprador (RN-02 de A1): productos activos, de marcas activas y con alguna variante.
export function catalogoPublico(estado = leer()) {
  const activas = new Map(marcasTodas(estado).filter((m) => m.activa).map((m) => [m.id, m]));
  const visibles = productosCompletos(estado).filter((p) => p.activo && activas.has(p.marcaId) && p.variantes.length);
  const marcaPublica = (p) => ({ id: p.marcaId, nombre: activas.get(p.marcaId).nombre });
  const precioDesde = (p) => p.variantes.map((v) => Number(v.precio)).reduce((a, b) => Math.min(a, b)).toFixed(2);
  const productos = visibles.map((p) => ({
    id: p.id, nombre: p.nombre, marca: marcaPublica(p), categoria: categoriaDe(p.categoriaId),
    precio_desde: precioDesde(p), imagen: p.imagen, imagen_secundaria: p.imagenes[1]?.ruta ?? null,
  }));
  // RF-12 · RF-18: las mismas condiciones que usa el carrito de la demo.
  const condiciones = new Map(condicionesTodas(estado).map((c) => [c.marca_id, {
    envio: c.coste_envio, plazo: { min: c.plazo_dias_min, max: c.plazo_dias_max }, devolucion: c.politica_devolucion,
  }]));
  // CR-54: el mismo modelo en otro color, como en la ficha de la aplicación.
  const modelo = (p) => {
    const colores = [...new Set(p.variantes.map((v) => v.color))];
    return colores.length === 1 ? modeloSinColor(p.nombre, colores[0]) : null;
  };
  const otrosColores = (p) => (modelo(p) === null ? [] : visibles
    .filter((o) => o.id !== p.id && o.marcaId === p.marcaId && o.categoriaId === p.categoriaId && modelo(o) === modelo(p))
    .map((o) => ({ id: o.id, nombre: o.nombre, color: o.variantes[0].color, imagen: o.imagenes[0]?.ruta ?? null }))
    .sort((a, b) => a.color.localeCompare(b.color, 'es')));
  const fichas = Object.fromEntries(visibles.map((p) => [p.id, {
    otros_colores: otrosColores(p),
    condiciones: condiciones.get(p.marcaId) ?? null,
    id: p.id, nombre: p.nombre, descripcion: p.descripcion, marca: marcaPublica(p),
    categoria: categoriaDe(p.categoriaId), precio_desde: precioDesde(p), imagenes: p.imagenes,
    variantes: p.variantes.map((v) => ({ id: v.id, talla: v.talla, color: v.color, precio: v.precio, disponible: v.stock > 0 })),
  }]));
  const marcas = [...activas.values()].map((m) => ({ id: m.id, nombre: m.nombre, productos: productos.filter((p) => p.marca.id === m.id).length }))
    .filter((m) => m.productos > 0);
  return { marcas, productos, fichas };
}

// Stock disponible de una variante: el de la semilla o el fijado por la marca, menos lo reservado por los pedidos.
export function stockDe(varianteId, estado = leer()) {
  const v = productosCompletos(estado).flatMap((p) => p.variantes).find((x) => x.id === varianteId);
  return v?.stock ?? 0;
}

// RF-61 · RF-62, como en la aplicación: reservar descuenta (signo -1) y liberar devuelve (signo 1).
export function moverStock(lineas, signo) {
  const estado = leer();
  for (const { varianteId, cantidad } of lineas) {
    const stock = Math.max(0, stockDe(varianteId, estado) + signo * cantidad);
    estado.edicionesVariante[varianteId] = { ...(estado.edicionesVariante[varianteId] ?? {}), stock };
  }
  guardar(estado);
}

// Variantes de todo el catálogo con su ficha, para el carrito (también las de productos nuevos o retirados).
export function variantesConFicha(estado = leer()) {
  const mapa = new Map();
  for (const p of productosCompletos(estado)) {
    const marca = marcaDe(p.marcaId, estado);
    const ficha = {
      id: p.id, nombre: p.nombre, marca: { id: p.marcaId, nombre: marca?.nombre ?? '' },
      categoria: categoriaDe(p.categoriaId), imagenes: p.imagenes,
    };
    for (const v of p.variantes) mapa.set(v.id, { ficha, v: { ...v, disponible: v.stock > 0 }, visible: p.activo && Boolean(marca?.activa) });
  }
  return mapa;
}

// Condiciones de envío de cada marca: las de la semilla y las que escribe el operador al dar de alta una nueva.
export function condicionesTodas(estado = leer()) {
  const nuevas = Object.entries(estado.marcas).filter(([, m]) => m.condiciones).map(([id, m]) => ({ marca_id: id, ...m.condiciones }));
  return [...CONDICIONES, ...nuevas];
}

// ---- Fallos de confirmación (RF-89) -------------------------------------------------------------------------
export function registrarFallo({ marca, causa }) {
  const estado = leer();
  estado.fallos = [...estado.fallos, { id: crypto.randomUUID(), instante: new Date().toISOString(), marca, causa }];
  guardar(estado);
}

// Método de envío de las marcas nuevas (el operador solo da coste y plazos al darlas de alta).
export function enviosDeMarcasNuevas(estado = leer()) {
  return Object.entries(estado.marcas).filter(([, m]) => m.condiciones).map(([id, m]) => ({
    id: `envio-${id}`, marca_id: id, nombre: 'Envío estándar', coste: m.condiciones.coste_envio,
    plazo_dias_min: m.condiciones.plazo_dias_min, plazo_dias_max: m.condiciones.plazo_dias_max,
  }));
}
