// Carrito simulado para la demostración pública. Imita /api/carrito (docs/api/carrito.md de la
// aplicación) guardando las líneas en este navegador; no sustituye al servidor ni sirve para probarlo.
// Las sumas las hace la misma calculadora que la aplicación (calculadora-carrito.js, copiada de ella).
import { calcularCarrito } from './calculadora-carrito.js';
import { avisoDeLinea, causaNoDisponible } from './verificador-carrito.js';
import { MAXIMO_POR_LINEA } from './carrito-datos.js';
import { stockDe, variantesConFicha, condicionesTodas } from './gestion-estado.js';

const CLAVE = 'indiconnect-demo-carrito';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Errores de la API: código → [estado HTTP, mensaje, campo].
const ERRORES = {
  'A2-E-01': [409, () => 'Ya no queda stock de esa talla.'],
  'A2-E-02': [409, (n) => (n === 1 ? 'Solo queda 1 unidad de este artículo.' : `Solo quedan ${n} unidades de este artículo.`)],
  'A2-E-03': [400, () => 'Escribe una cantidad entera mayor que 0.'],
  'A2-MAXIMO': [409, (n) => `Puedes añadir como máximo ${n} unidades de cada artículo.`],
  'E-06': [404, () => 'No se ha encontrado el recurso.'],
};

class Fallo extends Error {
  constructor(codigo, { campo, n } = {}) {
    super(codigo);
    const [status, mensaje] = ERRORES[codigo];
    this.status = status;
    this.datos = { codigo, mensaje: mensaje(n), ...(campo && { campo }) };
  }
}

// A6: el catálogo, el stock y las marcas pueden haber cambiado desde los portales de marca y de operador.
const VARIANTES = { get: (id) => variantesConFicha().get(id), has: (id) => variantesConFicha().has(id) };
const STOCK = new Proxy({}, { get: (_, id) => stockDe(id) });
const condicionesPorMarca = () => new Map(condicionesTodas().map((c) => [c.marca_id, c]));

const vacio = () => ({ id: null, lineas: [] });
let memoria = vacio(); // si el navegador bloquea el almacenamiento, dura hasta recargar

function cargar() {
  try {
    const guardado = { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
    // Un artículo que ya no esté en los datos de la demo se descarta.
    guardado.lineas = guardado.lineas.filter((l) => VARIANTES.has(l.varianteId));
    return guardado;
  } catch {
    return structuredClone(memoria);
  }
}

function persistir(carrito) {
  memoria = carrito;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(carrito));
  } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}

// Líneas con los datos del producto, con los mismos nombres que usa el servidor.
// Fase 2 (RF-26 · RF-27): cada línea lleva su aviso, que se recalcula en cada lectura con el catálogo vigente.
function filasDe(lineas) {
  return lineas.map((l) => {
    const { ficha, v, visible } = VARIANTES.get(l.varianteId);
    const imagen = ficha.imagenes[0];
    const fila = {
      id: l.id,
      variante_id: v.id,
      producto_id: ficha.id,
      nombre: ficha.nombre,
      talla: v.talla,
      color: v.color,
      imagen_ruta: imagen?.ruta ?? null,
      imagen_alt: imagen?.texto_alternativo ?? null,
      marca_id: ficha.marca.id,
      marca_nombre: ficha.marca.nombre,
      cantidad: l.cantidad,
      precio_mostrado: l.precio,
      precio_vigente: v.precio,
      stock: STOCK[v.id],
      visible,
    };
    return { ...fila, aviso: avisoDeLinea(fila) };
  });
}

// W-A2-3 · E-04: con una línea no disponible se dice la causa y la acción posible (F16).
function componer({ id, lineas }) {
  const filas = filasDe(lineas);
  const c = calcularCarrito(filas, condicionesPorMarca());
  const porId = new Map(filas.map((f) => [f.id, f]));
  for (const b of c.marcas) {
    for (const l of b.lineas) if (l.aviso === 'no_disponible') Object.assign(l, causaNoDisponible(porId.get(l.id)));
  }
  return { id, ...c };
}

// F16 · GET /api/carrito/avisos: solo las líneas con aviso, con su causa y la acción posible.
function avisosDe(carrito) {
  const c = componer(carrito);
  const lineas = c.marcas.flatMap((b) => b.lineas.map((l) => ({ ...l, marca: b.marca })));
  return {
    avisos: lineas.filter((l) => l.aviso !== 'ninguno').map((l) => ({
      lineaId: l.id, varianteId: l.varianteId, nombre: l.nombre, marca: l.marca, aviso: l.aviso,
      ...(l.aviso === 'no_disponible'
        ? { causa: l.causa, accion: l.accion, ...(l.maximo ? { maximo: l.maximo } : {}) }
        : { precioAnterior: l.precioAnterior, precioActual: l.precioActual, accion: 'revisar_total' }),
    })),
    puedePagar: c.resumen.puedePagar,
  };
}

// Para el pago simulado (checkout-demo.js).
export function leerCarritoDemo() {
  const { id, lineas, estado = 'activo' } = cargar();
  return { id, estado, lineas: filasDe(lineas) };
}

// Pago autorizado: el carrito queda comprado y la siguiente compra empieza en otro.
export function cerrarCarritoDemo() {
  persistir({ ...cargar(), estado: 'convertido' });
}

// Cierre de sesión con un carrito ya comprado: deja de estar en este navegador.
export function borrarCarritoDemo() {
  persistir(vacio());
}

export function aceptarPreciosDemo() {
  const carrito = cargar();
  for (const l of carrito.lineas) l.precio = VARIANTES.get(l.varianteId).v.precio;
  persistir(carrito);
}

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) throw new Fallo('A2-E-03', { campo: 'cantidad' });
}

function comprobarLimites(total, stock) {
  const maximo = MAXIMO_POR_LINEA;
  if (stock <= 0) throw new Fallo('A2-E-01');
  if (total > stock && stock <= maximo) throw new Fallo('A2-E-02', { n: stock });
  if (total > maximo) throw new Fallo('A2-MAXIMO', { n: maximo });
  if (total > stock) throw new Fallo('A2-E-02', { n: stock });
}

function lineaDe(carrito, id) {
  const linea = carrito.lineas.find((l) => l.id === id);
  if (!linea) throw new Fallo('E-06');
  return linea;
}

function resolver(carrito, metodo, ruta, cuerpo) {
  if (ruta === '/api/carrito/avisos' && metodo === 'GET') return 200;
  if (ruta === '/api/carrito') {
    if (metodo === 'DELETE') carrito.lineas = [];
    return 200;
  }
  if (ruta === '/api/carrito/lineas' && metodo === 'POST') {
    const { varianteId, cantidad } = cuerpo ?? {};
    if (typeof varianteId !== 'string' || !UUID.test(varianteId)) throw new Fallo('A2-E-03', { campo: 'varianteId' });
    validarCantidad(cantidad);
    if (!VARIANTES.has(varianteId)) throw new Fallo('E-06');
    const linea = carrito.lineas.find((l) => l.varianteId === varianteId);
    comprobarLimites((linea?.cantidad ?? 0) + cantidad, STOCK[varianteId]);
    carrito.id ??= crypto.randomUUID();
    if (linea) linea.cantidad += cantidad;
    // El precio que se muestra es el del primer «añadir».
    else carrito.lineas.push({ id: crypto.randomUUID(), varianteId, cantidad, precio: VARIANTES.get(varianteId).v.precio });
    return 201;
  }
  const id = ruta.startsWith('/api/carrito/lineas/') ? ruta.slice('/api/carrito/lineas/'.length) : '';
  if (id && metodo === 'PATCH') {
    validarCantidad(cuerpo?.cantidad);
    const linea = lineaDe(carrito, id);
    comprobarLimites(cuerpo.cantidad, STOCK[linea.varianteId]);
    linea.cantidad = cuerpo.cantidad;
    return 200;
  }
  if (id && metodo === 'DELETE') {
    const linea = lineaDe(carrito, id);
    carrito.lineas = carrito.lineas.filter((l) => l !== linea);
    return 200;
  }
  throw new Fallo('E-06');
}

// Devuelve { ok, status, datos } como pedirCarrito() en la aplicación y nunca lanza.
export function consultarCarrito(metodo, ruta, cuerpo) {
  const guardado = cargar();
  // Un carrito comprado se ve vacío; al añadir un artículo se empieza otro.
  const carrito = guardado.estado === 'convertido' ? vacio() : guardado;
  try {
    const status = resolver(carrito, metodo, ruta, cuerpo);
    if (metodo !== 'GET') persistir(carrito); // consultar no escribe
    return { ok: true, status, datos: ruta === '/api/carrito/avisos' ? avisosDe(carrito) : componer(carrito) };
  } catch (e) {
    if (!(e instanceof Fallo)) throw e;
    return { ok: false, status: e.status, datos: e.datos };
  }
}
