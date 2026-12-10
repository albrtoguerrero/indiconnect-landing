// Pago simulado para la demostración pública. Imita /api/checkout (docs/api/checkout.md de la
// aplicación) guardando los datos en este navegador; no cobra nada, no sustituye al servidor ni sirve
// para probarlo. El validador y el resumen son copias de la aplicación.
import { leerCarritoDemo, aceptarPreciosDemo, cerrarCarritoDemo, borrarCarritoDemo } from './carrito-demo.js';
import { cuentaVigente } from './servidor-demo.js';
import { crearPedidoDemo, pedidoDeCheckout } from './pedidos-demo.js';
import { validarContacto, PAIS } from './validador-checkout.js';
import { calcularResumen, metodoPredefinido, VENDEDOR, TEXTO_VENDEDOR } from './resumen-checkout.js';
import { METODOS_ENVIO, CONDICIONES_COMPRA } from './checkout-datos.js';
import { aCentimos } from './importes-carrito.js';
import { costeEnvioCentimos, envioGratisAplica } from './envio-gratis.js';
import { enviosDeMarcasNuevas, registrarFallo, leer as leerGestion } from './gestion-estado.js';

const CLAVE = 'indiconnect-demo-checkout';
const CLAVE_DIRECCIONES = 'indiconnect-demo-direcciones'; // direcciones guardadas, por cuenta (RF-48)
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const RETARDO_PAGO_MS = 600; // deja ver «Procesando…»
const MENSAJE_E07 = 'Acepta las condiciones de compra para poder pagar.';
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Errores de la API: código → [estado HTTP, mensaje].
const ERRORES = {
  'A3-E-01': [409, () => 'Tu carrito está vacío.'],
  'A3-E-02': [409, ({ producto }) => `Ya no queda stock suficiente de «${producto}».`],
  'A3-E-03': [409, ({ producto }) => `El precio de «${producto}» ha cambiado. Revisa el total antes de pagar.`],
  'A3-E-04': [400, ({ mensaje }) => mensaje],
  'A3-E-05': [400, ({ mensaje }) => mensaje],
  'A3-E-06': [409, ({ marca }) => `La ${marca} no tiene envío disponible. Quita sus artículos o inténtalo más tarde.`],
  // Fase 2: condiciones de compra (RF-43), selección de envío (RF-39) y direcciones guardadas (RF-48)
  'A3-E-07': [409, () => MENSAJE_E07],
  'A3-ENVIO': [400, () => 'Elige un método de envío para cada marca.'],
  'A3-VERSION': [409, () => 'Las condiciones de compra han cambiado. Léelas y acéptalas de nuevo.'],
  'A3-SESION': [401, () => 'Tu sesión ha caducado. Inicia sesión para continuar.'],
  'A6-E-01': [403, () => 'No tienes acceso a esta sección.'],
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

const metodosDe = (marcaId) => [...METODOS_ENVIO, ...enviosDeMarcasNuevas()].filter((x) => x.marca_id === marcaId);

// A3·RN-04 · RF-39: un envío por marca presente; se conserva el método elegido si sigue siendo de esa marca y, si no,
// el predefinido. Devuelve también las marcas sin envío (E-06) y lo elegido.
function envios(c, lineas) {
  const marcas = new Map(lineas.map((l) => [l.marca_id, l.marca_nombre]));
  const selecciones = [];
  const sinEnvio = [];
  const elegidas = {};
  for (const [marcaId, nombre] of marcas) {
    const lista = metodosDe(marcaId);
    const m = lista.find((x) => x.id === c.selecciones?.[marcaId]) ?? metodoPredefinido(lista);
    if (m) {
      selecciones.push({ ...m, metodo: m.nombre, metodo_envio_id: m.id });
      elegidas[marcaId] = m.id;
    } else sinEnvio.push({ marcaId, marca: nombre, mensaje: new Fallo('A3-E-06', { datos: { marca: nombre } }).datos.mensaje });
  }
  if (c.estado !== 'pagado') c.selecciones = elegidas;
  return { selecciones, sinEnvio };
}

// W-A3-2 · U-06: un grupo por marca con sus métodos; «Envío total» calculado aquí.
function vistaEnvio(c, lineas, envioNoDisponible) {
  const marcas = new Map(lineas.map((l) => [l.marca_id, l.marca_nombre]));
  let total = 0;
  // CR-58: subtotal de cada marca (precio vigente, como el resumen) para decidir el envío gratis
  const subtotales = new Map();
  for (const l of lineas) subtotales.set(l.marca_id, (subtotales.get(l.marca_id) ?? 0) + aCentimos(l.precio_vigente) * l.cantidad);
  const grupos = [...marcas].sort((a, b) => (a[1] < b[1] ? -1 : 1)).map(([marcaId, nombre]) => {
    const lista = metodosDe(marcaId).sort((a, b) => Number(a.coste) - Number(b.coste));
    const elegido = c.selecciones?.[marcaId] ?? null;
    const e = lista.find((m) => m.id === elegido);
    const sub = subtotales.get(marcaId) ?? 0;
    if (e) total += costeEnvioCentimos(Math.round(Number(e.coste) * 100), sub, e.nombre);
    return {
      marca: { id: marcaId, nombre },
      metodos: lista.map((m) => {
        const gratis = envioGratisAplica(sub, m.nombre);
        return { id: m.id, nombre: m.nombre, coste: gratis ? '0.00' : m.coste, ...(gratis ? { gratis, costeHabitual: m.coste } : {}), plazo: { min: m.plazo_dias_min, max: m.plazo_dias_max } };
      }),
      elegido,
      unico: lista.length === 1,
    };
  });
  return {
    id: c.id, marcas: grupos, envioNoDisponible,
    envioTotal: envioNoDisponible.length ? null : `${Math.trunc(total / 100)}.${String(total % 100).padStart(2, '0')}`,
  };
}

// RF-43 · A3·RN-10: la versión aceptada tiene que ser la vigente.
const aceptada = (c) => c.aceptada === CONDICIONES_COMPRA.version;

// RF-48 · A3·RN-12: direcciones guardadas en la cuenta con sesión (en este navegador).
function direccionesDe(cuentaId) {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_DIRECCIONES) ?? '{}')[cuentaId] ?? [];
  } catch {
    return memoriaDirecciones[cuentaId] ?? [];
  }
}
let memoriaDirecciones = {};
function guardarDirecciones(cuentaId, lista) {
  let todas = {};
  try { todas = JSON.parse(localStorage.getItem(CLAVE_DIRECCIONES) ?? '{}'); } catch { todas = memoriaDirecciones; }
  todas[cuentaId] = lista;
  memoriaDirecciones = todas;
  try { localStorage.setItem(CLAVE_DIRECCIONES, JSON.stringify(todas)); } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}
function guardarEnCuenta(cuentaId, d) {
  const lista = direccionesDe(cuentaId);
  const igual = (x) => x.calle === d.calle && x.ciudad === d.ciudad && x.codigoPostal === d.codigoPostal
    && x.pais === d.pais && x.destinatario === d.nombre;
  const previa = lista.find(igual);
  if (previa) return { id: previa.id, creada: false };
  const nueva = { id: crypto.randomUUID(), destinatario: d.nombre, calle: d.calle, ciudad: d.ciudad, codigoPostal: d.codigoPostal, pais: d.pais };
  guardarDirecciones(cuentaId, [...lista, nueva]);
  return { id: nueva.id, creada: true };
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
    aceptacion: c.aceptada ? { condicionId: c.aceptada, aceptadoEn: c.aceptadoEn } : null,
    invitado: !c.cuentaId, // RF-47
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
      nombre: cuenta?.nombre ?? null, correo: cuenta?.correo ?? null, direccion: null, intentos: [], selecciones: {},
      aceptada: null, aceptadoEn: null,
    };
    checkouts.push(c);
  } else if (cuenta) {
    c.cuentaId ??= cuenta.id;
    c.nombre ??= cuenta.nombre;
    c.correo ??= cuenta.correo;
  }
  return vista(c, { preciosCambiados: preciosCambiados(carrito.lineas), envioNoDisponible: envios(c, carrito.lineas).sinEnvio });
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
  // A3·RN-12: se guarda en la cuenta solo con sesión de cliente y si la persona lo pide
  if (entrada?.guardarDireccion === true && c.cuentaId) guardarEnCuenta(c.cuentaId, { nombre, calle, ciudad, codigoPostal, pais });
  return vista(c);
}

function resumen(c, carrito) {
  const pagado = c.estado === 'pagado';
  if (!pagado) {
    if (!carrito.lineas.length) throw new Fallo('A3-E-01');
    revisarStock(carrito.lineas);
  }
  const { selecciones, sinEnvio } = envios(c, carrito.lineas);
  const calculo = calcularResumen(carrito.lineas, selecciones);
  const cambiados = pagado ? [] : preciosCambiados(carrito.lineas);
  // RF-39 (PROVISIONAL): explica por qué el total puede ser mayor que el del carrito
  const notasEnvio = calculo.marcas.filter((b) => b.metodoEnvio && b.metodoEnvio !== 'Estándar')
    .map((b) => `Incluye envío ${b.metodoEnvio.toLowerCase()} de la ${b.marca.nombre}`);
  const base = vista(c, { preciosCambiados: cambiados, envioNoDisponible: pagado ? [] : sinEnvio });
  return {
    ...base,
    ...calculo,
    revision: huellaRevision(carrito.lineas, calculo.resumen.total),
    vendedor: VENDEDOR,
    textoVendedor: TEXTO_VENDEDOR,
    condicionesCompra: { version: CONDICIONES_COMPRA.version, enlace: 'condiciones.html', aceptadas: aceptada(c) },
    notasEnvio,
    // E-07: sin aceptación vigente no se puede pagar (motivo junto al botón, I-05)
    motivoNoPagar: aceptada(c) ? null : MENSAJE_E07,
    puedePagar: !pagado && base.contactoCompleto && !cambiados.length && !base.envioNoDisponible.length
      && calculo.resumen.total !== null && aceptada(c),
  };
}

// RF-39 · P4 · F14 · F15: un método por marca presente, que tiene que ser de esa marca.
function elegirEnvio(c, carrito, entrada) {
  const lista = Array.isArray(entrada?.selecciones) ? entrada.selecciones : null;
  if (!lista || lista.some((x) => !x || !UUID.test(String(x.marcaId)) || !UUID.test(String(x.metodoEnvioId)))) {
    throw new Fallo('E-05', { campo: 'selecciones' });
  }
  if (c.estado === 'pagado') throw new Fallo('A3-PAGADO');
  if (!carrito.lineas.length) throw new Fallo('A3-E-01');
  const marcas = new Map(carrito.lineas.map((l) => [l.marca_id, l.marca_nombre]));
  const sinEnvio = [...marcas].find(([m]) => !metodosDe(m).length);
  if (sinEnvio) throw new Fallo('A3-E-06', { datos: { marca: sinEnvio[1] } });
  const elegidas = new Map(lista.map((x) => [x.marcaId, x.metodoEnvioId]));
  const nuevas = {};
  for (const marcaId of marcas.keys()) {
    const m = metodosDe(marcaId).find((x) => x.id === elegidas.get(marcaId));
    if (!m) throw new Fallo('A3-ENVIO', { campo: 'selecciones' });
    nuevas[marcaId] = m.id;
  }
  if ([...elegidas.keys()].some((m) => !marcas.has(m))) throw new Fallo('A3-ENVIO', { campo: 'selecciones' });
  c.selecciones = nuevas;
  return vistaEnvio(c, carrito.lineas, []);
}

// RF-43 · P5 · F19 · F20: registra la aceptación de la versión vigente.
function aceptar(c, entrada) {
  if (typeof entrada?.version !== 'string' || !entrada.version) throw new Fallo('E-05', { campo: 'version' });
  if (c.estado === 'pagado') throw new Fallo('A3-PAGADO');
  if (entrada.version !== CONDICIONES_COMPRA.version) throw new Fallo('A3-VERSION', { campo: 'version' });
  Object.assign(c, { aceptada: CONDICIONES_COMPRA.version, aceptadoEn: new Date().toISOString() });
  return { version: CONDICIONES_COMPRA.version, aceptadoEn: c.aceptadoEn };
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
    const { selecciones, sinEnvio } = envios(c, carrito.lineas);
    if (sinEnvio.length) throw new Fallo('A3-E-06', { datos: { marca: sinEnvio[0].marca } });
    // RF-43 · A3·RN-10 · E-07: hay que haber aceptado la versión VIGENTE de las condiciones de compra
    if (!aceptada(c)) throw new Fallo('A3-E-07');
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
      // El resumen no lleva la variante de cada línea y el pedido la necesita para reservar stock (RF-61).
      const variantes = new Map(carrito.lineas.map((l) => [l.id, l.variante_id]));
      for (const l of calculo.marcas.flatMap((b) => b.lineas)) l.varianteId = variantes.get(l.id);
      intento.pedido = crearPedidoDemo({ checkoutId: c.id, correo: cuentaVigente()?.correo ?? null, calculo });
      cerrarCarritoDemo();
    }
  }
  return intento;
}

// RF-48 · P3 · A3·RN-12: solo clientes con sesión; marca u operador → E-01 del control de acceso (A6).
function atenderDirecciones(metodo, cuerpo) {
  const interna = leerGestion().sesion;
  if (interna && interna.caducaEn > Date.now()) throw new Fallo('A6-E-01');
  const cuenta = cuentaVigente();
  if (!cuenta) throw new Fallo('A3-SESION');
  if (metodo === 'GET') return { direcciones: direccionesDe(cuenta.id) };
  if (metodo !== 'POST') throw new Fallo('E-06');
  // F10: misma validación que el paso 1 (país España, CP 01000–52999); sin duplicados exactos
  const e = cuerpo ?? {};
  const v = validarContacto({ ...e, nombre: e.destinatario, correo: 'direccion@indiconnect.test' });
  if (!v.ok) {
    const primero = v.errores[0];
    const campo = (x) => (x === 'nombre' ? 'destinatario' : x);
    throw new Fallo(primero.codigo, {
      campo: campo(primero.campo), datos: { mensaje: primero.mensaje },
      extra: { errores: v.errores.map((x) => ({ campo: campo(x.campo), mensaje: x.mensaje })) },
    });
  }
  const r = guardarEnCuenta(cuenta.id, v.datos);
  return { id: r.id, creada: r.creada, _status: r.creada ? 201 : 200 };
}

function resolver(checkouts, metodo, ruta, cuerpo) {
  if (ruta === '/api/direcciones') return atenderDirecciones(metodo, cuerpo);
  if (ruta === '/api/checkout/condiciones' && metodo === 'GET') return { ...CONDICIONES_COMPRA };
  const carrito = leerCarritoDemo();
  if (ruta === '/api/checkout' && metodo === 'POST') return iniciar(checkouts, carrito);

  const [, id, accion] = ruta.match(/^\/api\/checkout\/([^/]+)\/([^/]+)$/) ?? [];
  // Un checkout solo se ve desde su carrito.
  const c = checkouts.find((x) => x.id === id && x.carritoId === carrito.id && x.estado !== 'cerrado');
  if (!c) throw new Fallo('E-06');
  if (accion === 'contacto' && metodo === 'PUT') return guardarContacto(c, cuerpo);
  if (accion === 'resumen' && metodo === 'GET') return resumen(c, carrito);
  if (accion === 'envio' && metodo === 'GET') {
    const pagado = c.estado === 'pagado';
    if (!pagado && !carrito.lineas.length) throw new Fallo('A3-E-01');
    return vistaEnvio(c, carrito.lineas, pagado ? [] : envios(c, carrito.lineas).sinEnvio);
  }
  if (accion === 'envio' && metodo === 'PUT') return elegirEnvio(c, carrito, cuerpo);
  if (accion === 'aceptacion' && metodo === 'POST') return aceptar(c, cuerpo);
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
    const { _status: status = 200, ...datos } = resolver(checkouts, metodo, ruta, cuerpo);
    persistir(checkouts);
    return { ok: true, status, datos };
  } catch (e) {
    if (!(e instanceof Fallo)) throw e;
    persistir(checkouts); // un pago rechazado también queda registrado
    return { ok: false, status: e.status, datos: e.datos };
  }
}
