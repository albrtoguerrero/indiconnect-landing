// Pago simulado para la demostración pública. Imita /api/checkout (docs/api/checkout.md de la
// aplicación) guardando los datos en este navegador; no cobra nada, no sustituye al servidor ni sirve
// para probarlo. El validador y el resumen son copias de la aplicación.
import { leerCarritoDemo, aceptarPreciosDemo, cerrarCarritoDemo, borrarCarritoDemo } from './carrito-demo.js';
import { cuentaVigente } from './servidor-demo.js';
import { crearPedidoDemo, pedidoDeCheckout } from './pedidos-demo.js';
import { validarContacto, PAIS } from './validador-checkout.js';
import { calcularResumen, metodoPredefinido, VENDEDOR, TEXTO_VENDEDOR } from './resumen-checkout.js';
import { METODOS_ENVIO, CONDICIONES_COMPRA } from './checkout-datos.js';
import { enviosDeMarcasNuevas, registrarFallo } from './gestion-estado.js';

const CLAVE = 'indiconnect-demo-checkout';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const RETARDO_PAGO_MS = 600; // deja ver «Procesando…»
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Errores de la API: código → [estado HTTP, mensaje].
const ERRORES = {
  'A3-E-01': [409, () => 'Tu carrito está vacío.'],
  'A3-E-02': [409, ({ producto }) => `Ya no queda stock suficiente de «${producto}».`],
  'A3-E-03': [409, ({ producto }) => `El precio de «${producto}» ha cambiado. Revisa el total antes de pagar.`],
  'A3-E-04': [400, ({ mensaje }) => mensaje],
  'A3-E-05': [400, ({ mensaje }) => mensaje],
  'A3-E-06': [409, ({ marca }) => `La ${marca} no tiene envío disponible. Quita sus artículos o inténtalo más tarde.`],
  'A3-E-08': [402, () => 'El pago simulado ha sido rechazado. No se ha creado ningún pedido.'],
  'A3-E-10': [402, () => 'Prueba de fallo: el pago simulado se ha rechazado a propósito.'],
  'A3-DATOS': [409, () => 'Completa tus datos de contacto y entrega antes de pagar.'],
  'A3-PAGADO': [409, () => 'Este pago ya está autorizado.'],
  'A3-CAMBIO': [409, () => 'Tu carrito ha cambiado. Revisa el total antes de pagar.'],
  // A4: una marca no confirma su parte (nada se confirma y el carrito se conserva) y el pago de esa clave se anula.
  'A4-E-02': [409, ({ marca }) => `La ${marca} no ha podido confirmar su parte. No se ha confirmado ninguna y tu carrito se conserva.`],
  'A3-ANULADO': [409, () => 'Algo ha fallado. No se ha realizado ningún cargo. Inténtalo de nuevo.'],
  'E-05': [400, () => 'Petición no válida: revisa el campo indicado.'],
  'E-06': [404, () => 'No se ha encontrado el recurso.'],
};

class Fallo extends Error {
  constructor(codigo, { campo, datos = {}, extra } = {}) {
    super(codigo);
    const [status, mensaje] = ERRORES[codigo];
    this.status = status;
    this.datos = { codigo, mensaje: mensaje(datos), ...(campo && { campo }), ...extra };
  }
}

// Mensaje de respaldo tras un pago autorizado (la aplicación redirige a la confirmación del pedido, RF-65).
const mensajeAutorizado = (ref) =>
  `Pago simulado autorizado. Referencia ${ref}. Tu pedido ya está creado.`;

let memoria = []; // si el navegador bloquea el almacenamiento, dura hasta recargar

function cargar() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return structuredClone(memoria);
  }
}

function persistir(checkouts) {
  memoria = checkouts;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(checkouts));
  } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}

function revisarStock(lineas) {
  const l = lineas.find((x) => !x.visible || x.cantidad > x.stock);
  if (l) {
    throw new Fallo('A3-E-02', {
      datos: { producto: l.nombre }, extra: { linea: { id: l.id, varianteId: l.variante_id } },
    });
  }
}

function preciosCambiados(lineas) {
  return lineas.filter((l) => l.precio_mostrado !== l.precio_vigente).map((l) => ({
    lineaId: l.id, producto: l.nombre, anterior: l.precio_mostrado, nuevo: l.precio_vigente,
    mensaje: new Fallo('A3-E-03', { datos: { producto: l.nombre } }).datos.mensaje,
  }));
}

// Un envío por marca presente con el método predefinido; devuelve también las marcas sin envío.
function envios(lineas) {
  const marcas = new Map(lineas.map((l) => [l.marca_id, l.marca_nombre]));
  const selecciones = [];
  const sinEnvio = [];
  for (const [marcaId, nombre] of marcas) {
    const m = metodoPredefinido([...METODOS_ENVIO, ...enviosDeMarcasNuevas()].filter((x) => x.marca_id === marcaId));
    if (m) selecciones.push({ ...m, metodo: m.nombre, metodo_envio_id: m.id });
    else sinEnvio.push({ marcaId, marca: nombre, mensaje: new Fallo('A3-E-06', { datos: { marca: nombre } }).datos.mensaje });
  }
  return { selecciones, sinEnvio };
}

const autorizado = (c) => c.intentos.findLast((i) => i.resultado === 'autorizado');

// Un checkout con cuenta solo es de esa cuenta; el de invitado, de quien tenga el carrito.
const delMismoComprador = (c, cuenta) => !c.cuentaId || c.cuentaId === cuenta?.id;

// Los checkouts sin pagar se cierran y pierden el contacto y la dirección.
function cerrarSinPagar(checkouts, carritoId) {
  for (const c of checkouts) {
    if (c.carritoId !== carritoId || (c.estado !== 'abierto' && c.estado !== 'fallido')) continue;
    Object.assign(c, { estado: 'cerrado', nombre: null, correo: null, direccion: null });
  }
}

// Lo que se revisa antes de pagar: variantes, cantidades, precios vigentes y total.
function huellaRevision(lineas, total) {
  return JSON.stringify([lineas.map((l) => `${l.variante_id}:${l.cantidad}:${l.precio_vigente}`).sort(), total]);
}

function vista(c, extra = {}) {
  const pago = c.estado === 'pagado' ? autorizado(c) : null;
  return {
    id: c.id,
    estado: c.estado,
    contacto: { nombre: c.nombre, correo: c.correo },
    direccion: c.direccion,
    contactoCompleto: Boolean(c.nombre && c.correo && c.direccion),
    pais: PAIS,
    modoDemo: true,
    preciosCambiados: [],
    envioNoDisponible: [],
    pago: pago ? { resultado: 'autorizado', referencia: pago.referencia, importe: pago.importe, mensaje: mensajeAutorizado(pago.referencia) } : null,
    ...extra,
  };
}

function iniciar(checkouts, carrito) {
  const cuenta = cuentaVigente();
  const pagadoPropio = () => checkouts.findLast((x) => x.carritoId === carrito.id && x.estado === 'pagado'
    && delMismoComprador(x, cuenta));
  // Carrito ya comprado: al recargar se vuelve a ver su pago autorizado.
  if (carrito.estado === 'convertido') {
    const pagado = pagadoPropio();
    if (pagado) return vista(pagado);
    throw new Fallo('A3-E-01');
  }
  if (!carrito.lineas.length) throw new Fallo('A3-E-01');
  revisarStock(carrito.lineas);
  let c = checkouts.findLast((x) => x.carritoId === carrito.id && (x.estado === 'abierto' || x.estado === 'fallido'));
  // El checkout de otra cuenta no se hereda.
  if (c && !delMismoComprador(c, cuenta)) {
    cerrarSinPagar(checkouts, carrito.id);
    c = null;
  }
  if (!c) {
    // Carrito pagado antes de que el pago lo cerrara: se cierra ahora y se muestra ese pago.
    const pagado = pagadoPropio();
    if (pagado) {
      cerrarCarritoDemo();
      return vista(pagado);
    }
    c = {
      id: crypto.randomUUID(), carritoId: carrito.id, estado: 'abierto', cuentaId: cuenta?.id ?? null,
      nombre: cuenta?.nombre ?? null, correo: cuenta?.correo ?? null, direccion: null, intentos: [],
    };
    checkouts.push(c);
  } else if (cuenta) {
    c.cuentaId ??= cuenta.id;
    c.nombre ??= cuenta.nombre;
    c.correo ??= cuenta.correo;
  }
  return vista(c, { preciosCambiados: preciosCambiados(carrito.lineas), envioNoDisponible: envios(carrito.lineas).sinEnvio });
}

function guardarContacto(c, entrada) {
  if (c.estado === 'pagado') throw new Fallo('A3-PAGADO');
  const v = validarContacto(entrada);
  if (!v.ok) {
    const primero = v.errores[0];
    throw new Fallo(primero.codigo, {
      campo: primero.campo, datos: { mensaje: primero.mensaje },
      extra: { errores: v.errores.map(({ campo, mensaje }) => ({ campo, mensaje })), resumen: v.resumen },
    });
  }
  const { nombre, correo, calle, ciudad, codigoPostal, pais } = v.datos;
  Object.assign(c, { nombre, correo, direccion: { calle, ciudad, codigoPostal, pais } });
  return vista(c);
}

function resumen(c, carrito) {
  const pagado = c.estado === 'pagado';
  if (!pagado) {
    if (!carrito.lineas.length) throw new Fallo('A3-E-01');
    revisarStock(carrito.lineas);
  }
  const { selecciones, sinEnvio } = envios(carrito.lineas);
  const calculo = calcularResumen(carrito.lineas, selecciones);
  const cambiados = pagado ? [] : preciosCambiados(carrito.lineas);
  const base = vista(c, { preciosCambiados: cambiados, envioNoDisponible: pagado ? [] : sinEnvio });
  return {
    ...base,
    ...calculo,
    revision: huellaRevision(carrito.lineas, calculo.resumen.total),
    vendedor: VENDEDOR,
    textoVendedor: TEXTO_VENDEDOR,
    condicionesCompra: { version: CONDICIONES_COMPRA.version, enlace: 'condiciones.html' },
    puedePagar: !pagado && base.contactoCompleto && !cambiados.length && !base.envioNoDisponible.length
      && calculo.resumen.total !== null,
  };
}

function respuestaPago(c, intento) {
  if (intento.resultado === 'autorizado') {
    // Al repetir la clave se vuelve a entregar el pago a pedidos: devuelve el mismo pedido (A4·E-05).
    return {
      resultado: 'autorizado', referencia: intento.referencia, importe: intento.importe,
      checkoutId: c.id, estado: 'pagado', mensaje: mensajeAutorizado(intento.referencia),
      pedido: intento.pedido ?? pedidoDeCheckout(c.id),
    };
  }
  // El pedido no se pudo confirmar y el pago de esta clave se anuló: se reintenta con otra clave.
  if (intento.resultado === 'anulado') throw new Fallo('A3-ANULADO');
  throw new Fallo(intento.falloForzado ? 'A3-E-10' : 'A3-E-08', {
    extra: { resultado: 'rechazado', referencia: intento.referencia, importe: intento.importe },
  });
}

function pagar(c, carrito, { clave, forzarFallo, forzarRechazoMarca, revision } = {}) {
  if (typeof clave !== 'string' || !UUID.test(clave)) throw new Fallo('E-05', { campo: 'Idempotency-Key' });
  if (forzarFallo !== undefined && typeof forzarFallo !== 'boolean') throw new Fallo('E-05', { campo: 'forzarFallo' });
  // A4 · control de la demo «Forzar que una marca no confirme»: el id de una marca del pedido.
  if (forzarRechazoMarca !== undefined && forzarRechazoMarca !== null
    && (typeof forzarRechazoMarca !== 'string' || !UUID.test(forzarRechazoMarca))) {
    throw new Fallo('E-05', { campo: 'forzarRechazoMarca' });
  }
  // Repetir la clave devuelve el mismo resultado, sin un segundo pago.
  let intento = c.intentos.find((i) => i.clave === clave);
  if (!intento) {
    if (c.estado === 'pagado') throw new Fallo('A3-PAGADO');
    if (!carrito.lineas.length) throw new Fallo('A3-E-01');
    revisarStock(carrito.lineas);
    const cambiados = preciosCambiados(carrito.lineas);
    if (cambiados.length) {
      throw new Fallo('A3-E-03', { datos: { producto: cambiados[0].producto }, extra: { preciosCambiados: cambiados } });
    }
    if (!vista(c).contactoCompleto) throw new Fallo('A3-DATOS');
    const { selecciones, sinEnvio } = envios(carrito.lineas);
    if (sinEnvio.length) throw new Fallo('A3-E-06', { datos: { marca: sinEnvio[0].marca } });
    const calculo = calcularResumen(carrito.lineas, selecciones);
    const { total } = calculo.resumen;
    // Solo se cobra lo que se ha revisado (otra pestaña puede cambiar el carrito).
    if (revision !== huellaRevision(carrito.lineas, total)) throw new Fallo('A3-CAMBIO');
    const referencia = `SIM-${[...crypto.getRandomValues(new Uint8Array(8))].map((b) => LETRAS[b % LETRAS.length]).join('')}`;
    intento = {
      clave, referencia, importe: total,
      falloForzado: forzarFallo === true, resultado: forzarFallo === true ? 'rechazado' : 'autorizado',
    };
    c.intentos.push(intento);
    if (intento.resultado === 'autorizado') {
      // A4·E-02: si una marca no confirma, no se confirma ninguna, el pago se anula y el carrito se conserva.
      const marcas = calculo.marcas.map((b) => ({ marcaId: b.marca.id, marca: b.marca.nombre }))
        .sort((a, b) => (a.marca < b.marca ? -1 : a.marca > b.marca ? 1 : 0));
      const rechaza = marcas.find((m) => m.marcaId === forzarRechazoMarca);
      if (rechaza) {
        Object.assign(intento, { resultado: 'anulado' });
        c.estado = 'fallido';
        registrarFallo({ marca: rechaza.marca, causa: 'La marca no confirmó' }); // A6·RF-89: lo ve el operador
        throw new Fallo('A4-E-02', {
          datos: { marca: rechaza.marca },
          extra: { marcas: marcas.map((m) => ({ ...m, confirmo: m !== rechaza })) },
        });
      }
    }
    c.estado = intento.resultado === 'autorizado' ? 'pagado' : 'fallido';
    if (c.estado === 'pagado') {
      // El pedido queda en la cuenta con sesión; sin sesión se crea igualmente, pero sin cuenta.
      intento.pedido = crearPedidoDemo({ checkoutId: c.id, correo: cuentaVigente()?.correo ?? null, calculo });
      cerrarCarritoDemo();
    }
  }
  return intento;
}

function resolver(checkouts, metodo, ruta, cuerpo) {
  if (ruta === '/api/checkout/condiciones' && metodo === 'GET') return { ...CONDICIONES_COMPRA };
  const carrito = leerCarritoDemo();
  if (ruta === '/api/checkout' && metodo === 'POST') return iniciar(checkouts, carrito);

  const [, id, accion] = ruta.match(/^\/api\/checkout\/([^/]+)\/([^/]+)$/) ?? [];
  // Un checkout solo se ve desde su carrito.
  const c = checkouts.find((x) => x.id === id && x.carritoId === carrito.id && x.estado !== 'cerrado');
  if (!c) throw new Fallo('E-06');
  if (accion === 'contacto' && metodo === 'PUT') return guardarContacto(c, cuerpo);
  if (accion === 'resumen' && metodo === 'GET') return resumen(c, carrito);
  if (accion === 'confirmar-precios' && metodo === 'POST') {
    if (c.estado === 'pagado') throw new Fallo('A3-PAGADO');
    aceptarPreciosDemo();
    return vista(c, { preciosCambiados: preciosCambiados(leerCarritoDemo().lineas) });
  }
  if (accion === 'pago' && metodo === 'POST') return respuestaPago(c, pagar(c, carrito, cuerpo));
  throw new Fallo('E-06');
}

// Cierre de sesión: el pago olvida contacto y dirección; un carrito ya comprado se descarta.
export function olvidarComprador() {
  const { id, estado } = leerCarritoDemo();
  if (!id) return;
  const checkouts = cargar();
  cerrarSinPagar(checkouts, id);
  persistir(checkouts);
  if (estado === 'convertido') borrarCarritoDemo();
}

// Devuelve { ok, status, datos } como pedirCarrito() en la aplicación y nunca lanza.
export async function consultarCheckout(metodo, ruta, cuerpo) {
  if (ruta.endsWith('/pago')) await new Promise((r) => setTimeout(r, RETARDO_PAGO_MS));
  const checkouts = cargar();
  try {
    const datos = resolver(checkouts, metodo, ruta, cuerpo);
    persistir(checkouts);
    return { ok: true, status: 200, datos };
  } catch (e) {
    if (!(e instanceof Fallo)) throw e;
    persistir(checkouts); // un pago rechazado también queda registrado
    return { ok: false, status: e.status, datos: e.datos };
  }
}
