// Pedidos de la demostración pública. Imitan src/pedidos de la aplicación (docs/api/pedidos.md): al autorizarse
// el pago se crea un pedido con un subpedido por marca, ordenados por nombre, y, si hubo sesión, queda en esa
// cuenta. Fase 2: estados del subpedido, comisión al confirmar y cancelaciones. Se guardan en este navegador;
// no sustituyen al servidor ni sirven para probarlo. El stock se reserva al crear el pedido y se libera al cancelar.
import { aCentimos } from './importes-carrito.js';
import { ETIQUETAS, esCancelable, puedeCambiar, siguientes, mensajeTransicion } from './maquina-estados-pedidos.js';
import { derivarEstadoGlobal, ETIQUETAS_GLOBAL } from './estado-global-pedidos.js';
import { calcularComision } from './comision-pedidos.js';
import { porcentajeVigente, moverStock } from './gestion-estado.js';

const CLAVE = 'indiconnect-demo-pedidos-a4'; // la forma de los pedidos cambió con A4: no se reutilizan los anteriores
let memoria = []; // si el navegador bloquea el almacenamiento, dura hasta recargar

function cargar() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return structuredClone(memoria);
  }
}

function persistir(pedidos) {
  memoria = pedidos;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(pedidos));
  } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}

const dinero = (centimos) => (centimos / 100).toFixed(2); // 1495 → «14.95»
const porNombre = (a, b) => (a.marca.nombre < b.marca.nombre ? -1 : a.marca.nombre > b.marca.nombre ? 1 : 0);

// A4·RN-12: IC-AAAA-NNNNNN, con una secuencia por año; el subpedido añade A, B, C…
const formatearNumero = (anio, secuencia) => `IC-${anio}-${String(secuencia).padStart(6, '0')}`;
function letra(indice) {
  let n = indice + 1;
  let s = '';
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

// Respuesta de GET /api/pedidos/{id}: importes como texto con dos decimales (docs/api/pedidos.md §11).
// Nunca lleva la comisión: solo la enseña el panel del operador.
function aRespuesta(p, yaExistia = false) {
  return {
    id: p.id,
    numero: p.numero,
    importeTotal: dinero(p.importeTotal),
    estadoGlobal: p.estadoGlobal,
    estadoGlobalEtiqueta: ETIQUETAS_GLOBAL[p.estadoGlobal],
    importeVigente: dinero(p.subpedidos.filter((s) => s.estado !== 'cancelado').reduce((t, s) => t + s.importe, 0)),
    vendedor: 'el grupo',
    creadoEn: p.creadoEn,
    subpedidos: p.subpedidos.map((s) => ({
      id: s.id,
      referencia: s.referencia,
      marca: s.marca,
      importe: dinero(s.importe),
      estado: s.estado,
      estadoEtiqueta: ETIQUETAS[s.estado],
      cancelable: esCancelable(s.estado),
      lineas: s.lineas.map((l) => ({
        varianteId: l.varianteId, nombre: l.producto, talla: l.talla, color: l.color,
        cantidad: l.cantidad, precioCompra: dinero(l.precioCompra),
      })),
    })),
    yaExistia,
    ...(yaExistia ? { aviso: 'Este pedido ya se había creado: te mostramos el mismo.' } : {}),
  };
}

/**
 * Crea el pedido de un checkout pagado. Repetir el mismo checkout devuelve el mismo pedido (E-05).
 * @param correo  correo de la cuenta con sesión, o null si se compró sin iniciar sesión
 * @param calculo resultado de calcularResumen (importes en texto «14.95»; aquí se guardan en céntimos)
 * @returns la respuesta del pedido (misma forma que GET /api/pedidos/{id})
 */
export function crearPedidoDemo({ checkoutId, correo, calculo }) {
  const pedidos = cargar();
  const existente = pedidos.find((p) => p.checkoutId === checkoutId);
  if (existente) return aRespuesta(existente, true);
  const anio = new Date().getFullYear();
  const numero = formatearNumero(anio, pedidos.filter((p) => p.numero.startsWith(`IC-${anio}-`)).length + 1);
  const subpedidos = calculo.marcas.map((b) => ({
    id: crypto.randomUUID(),
    marca: { id: b.marca.id, nombre: b.marca.nombre },
    importe: aCentimos(b.subtotal) + aCentimos(b.envio),
    envio: aCentimos(b.envio),
    estado: 'pendiente',
    historial: [{ instante: new Date().toISOString(), de: null, a: 'pendiente', por: 'sistema' }], // A6·RF-91
    comision: null,
    reservado: true, // los pedidos anteriores a este cambio no reservaron: no devuelven stock
    porcentaje: porcentajeVigente(b.marca.id), // se congela al crear el subpedido (A4·AD-04)
    lineas: b.lineas.map((l) => ({
      id: crypto.randomUUID(), varianteId: l.varianteId, producto: l.nombre, talla: l.talla, color: l.color,
      cantidad: l.cantidad, precioCompra: aCentimos(l.precio),
    })),
  })).sort(porNombre).map((s, i) => ({ ...s, referencia: `${numero}-${letra(i)}` }));
  const pedido = {
    id: crypto.randomUUID(),
    numero,
    checkoutId,
    clienteCorreo: correo,
    creadoEn: new Date().toISOString(),
    importeTotal: aCentimos(calculo.resumen.total),
    estadoGlobal: derivarEstadoGlobal(subpedidos.map(() => 'pendiente')),
    subpedidos,
  };
  moverStock(subpedidos.flatMap((s) => s.lineas), -1); // RF-61
  persistir([...pedidos, pedido]);
  return aRespuesta(pedido);
}

// El pedido ya creado de un checkout, para repetir la respuesta de un pago (E-05).
export function pedidoDeCheckout(checkoutId) {
  const p = cargar().find((x) => x.checkoutId === checkoutId);
  return p ? aRespuesta(p, true) : null;
}

const fallo = (status, codigo, mensaje) => ({ ok: false, status, datos: { codigo, mensaje } });
const noEncontrado = () => fallo(404, 'E-06', 'No se ha encontrado el recurso.');
// CA-A4-10: el de una cuenta, solo con su sesión; el de una compra sin sesión, desde este navegador.
const esAjeno = (p, correo) => Boolean(p.clienteCorreo) && p.clienteCorreo !== correo;
const recalcular = (p) => { p.estadoGlobal = derivarEstadoGlobal(p.subpedidos.map((s) => s.estado)); };
// Cambia el estado de un subpedido con sus efectos: comisión al confirmar con el porcentaje congelado (RF-63 ·
// CA-12), estado global y una fila de historial con quien lo hizo (A6·RF-91).
function aplicar(p, s, hacia, por) {
  s.historial = [...(s.historial ?? []), { instante: new Date().toISOString(), de: s.estado, a: hacia, por }];
  s.estado = hacia;
  if (hacia === 'confirmado') s.comision = calcularComision(dinero(s.importe), s.porcentaje);
  // RF-62: al cancelar se devuelve lo reservado, una sola vez; al enviar la reserva se consume.
  if (hacia === 'cancelado' && s.reservado) moverStock(s.lineas, 1);
  if (hacia === 'cancelado' || hacia === 'enviado') s.reservado = false;
  recalcular(p);
}
const guardar = (pedidos, p) => persistir(pedidos.map((x) => (x.id === p.id ? p : x)));

// GET /api/pedidos/{id}
export function consultarPedido(id, correo) {
  const p = cargar().find((x) => x.id === id);
  if (!p || esAjeno(p, correo)) return noEncontrado();
  return { ok: true, status: 200, datos: aRespuesta(p) };
}

// POST /api/subpedidos/{id}/cancelacion · RF-68 · RN-13 · RNF-14 (idempotente)
function cancelarSubpedido(id, correo) {
  const pedidos = cargar();
  const p = pedidos.find((x) => x.subpedidos.some((s) => s.id === id));
  if (!p || esAjeno(p, correo)) return noEncontrado();
  const s = p.subpedidos.find((x) => x.id === id);
  if (s.estado !== 'cancelado') {
    if (!esCancelable(s.estado)) return fallo(409, 'A4-E-06', 'Este subpedido ya está en preparación y no se puede cancelar.');
    aplicar(p, s, 'cancelado', 'cliente');
    guardar(pedidos, p);
  }
  return { ok: true, status: 200, datos: aRespuesta(p) };
}

// POST /api/pedidos/{id}/cancelacion · RF-67: cancela los subpedidos que aún se pueden cancelar
function cancelarPedido(id, correo) {
  const pedidos = cargar();
  const p = pedidos.find((x) => x.id === id);
  if (!p || esAjeno(p, correo)) return noEncontrado();
  const cancelables = p.subpedidos.filter((s) => esCancelable(s.estado));
  if (!cancelables.length) {
    if (p.subpedidos.every((s) => s.estado === 'cancelado')) return { ok: true, status: 200, datos: aRespuesta(p) };
    return fallo(409, 'A4-E-06', 'Este pedido ya está en preparación y no se puede cancelar.');
  }
  for (const s of cancelables) aplicar(p, s, 'cancelado', 'cliente');
  guardar(pedidos, p);
  return { ok: true, status: 200, datos: aRespuesta(p) };
}

// PATCH /api/subpedidos/{id}/estado · A6·RF-81: lo que hace una marca con SUS subpedidos. Lo de otra marca es
// «no encontrado» (A6-E-04); una transición fuera de la tabla no cambia nada (A6-E-03).
export function cambiarEstadoDeMarca(id, estado, marca) {
  const pedidos = cargar();
  const p = pedidos.find((x) => x.subpedidos.some((s) => s.id === id));
  const s = p?.subpedidos.find((x) => x.id === id);
  if (!s || s.marca.id !== marca.id) return fallo(404, 'A6-E-04', 'No hemos encontrado ese subpedido.');
  if (!puedeCambiar(s.estado, estado)) return fallo(409, 'A6-E-03', `${mensajeTransicion(s.estado, estado)}.`);
  aplicar(p, s, estado, marca.nombre);
  guardar(pedidos, p);
  return { ok: true, status: 200, datos: { subpedidoId: s.id, pedidoId: p.id, estado } };
}

const ESTADOS_EN_CURSO = ['pendiente', 'confirmado', 'preparado'];
const ESTADOS_VALIDOS = ['confirmado', 'preparado', 'enviado', 'entregado'];
const dentro = (iso, { desde, hasta }) => (!desde || iso.slice(0, 10) >= desde) && (!hasta || iso.slice(0, 10) <= hasta);
const masReciente = (a, b) => new Date(b.creadoEn) - new Date(a.creadoEn);

// GET /api/marca/subpedidos · A6·RF-80: solo los de la marca, más recientes primero, con la acción siguiente
export function subpedidosDeMarca(marcaId, { estado, desde, hasta }) {
  return cargar().sort(masReciente).flatMap((p) => p.subpedidos
    .filter((s) => s.marca.id === marcaId && (!estado || s.estado === estado) && dentro(p.creadoEn, { desde, hasta }))
    .map((s) => ({
      id: s.id, referencia: s.referencia, numeroPedido: p.numero, importe: dinero(s.importe), estado: s.estado,
      estadoEtiqueta: ETIQUETAS[s.estado], creadoEn: p.creadoEn,
      lineas: s.lineas.map((l) => ({ nombre: l.producto, talla: l.talla, color: l.color, cantidad: l.cantidad })),
      siguiente: siguientes(s.estado).filter((e) => e !== 'cancelado')[0] ?? null,
    })));
}

// Subpedidos sin terminar de una marca: la baja pide confirmación si hay alguno (A6·E-07)
export const contarEnCurso = (marcaId) => cargar()
  .flatMap((p) => p.subpedidos).filter((s) => s.marca.id === marcaId && ESTADOS_EN_CURSO.includes(s.estado)).length;

// GET /api/operador/pedidos · A6·RF-86
export function pedidosParaOperador({ estado, desde, hasta }) {
  return cargar().sort(masReciente)
    .filter((p) => (!estado || p.estadoGlobal === estado) && dentro(p.creadoEn, { desde, hasta }))
    .map((p) => ({
      id: p.id, numero: p.numero, creadoEn: p.creadoEn, importe: dinero(p.importeTotal),
      estadoGlobal: p.estadoGlobal, estadoGlobalEtiqueta: ETIQUETAS_GLOBAL[p.estadoGlobal],
      subpedidos: p.subpedidos.map((s) => ({
        id: s.id, referencia: s.referencia, marca: s.marca.nombre, importe: dinero(s.importe), estado: s.estado,
        estadoEtiqueta: ETIQUETAS[s.estado], letra: s.referencia.split('-').pop(),
      })),
    }));
}

export const estadosGlobalesValidos = () => Object.keys(ETIQUETAS_GLOBAL);

// GET /api/operador/subpedidos/{id}/historial · A6·RF-91: «por» es sistema, cliente o el nombre de la marca
export function historialDe(id) {
  for (const p of cargar()) {
    const s = p.subpedidos.find((x) => x.id === id);
    if (!s) continue;
    const filas = s.historial ?? [{ instante: p.creadoEn, de: null, a: 'pendiente', por: 'sistema' }];
    return {
      referencia: s.referencia,
      historial: filas.map((h) => ({
        instante: h.instante, de: h.de, deEtiqueta: h.de ? ETIQUETAS[h.de] : '—', a: h.a, aEtiqueta: ETIQUETAS[h.a],
        origen: ['sistema', 'cliente'].includes(h.por) ? h.por : 'marca', por: h.por,
      })),
    };
  }
  return null;
}

// GET /api/operador/ventas · A6·RF-87 · RF-88: solo subpedidos confirmados (confirmado, preparado, enviado o entregado)
export function resumenPorMarca({ desde, hasta }) {
  const resumen = new Map();
  for (const p of cargar()) {
    if (!dentro(p.creadoEn, { desde, hasta })) continue;
    for (const s of p.subpedidos.filter((x) => ESTADOS_VALIDOS.includes(x.estado))) {
      const r = resumen.get(s.marca.id) ?? { subpedidos: 0, ventas: 0, comision: 0, sinComision: 0 };
      r.subpedidos += 1;
      r.ventas += s.importe;
      if (s.comision === null || s.comision === undefined) r.sinComision += 1; else r.comision += aCentimos(s.comision);
      resumen.set(s.marca.id, r);
    }
  }
  return resumen;
}
export const aDinero = dinero;

/**
 * Atiende en el navegador las rutas de pedidos del comprador (confirmación y cancelaciones). Los cambios de
 * estado de la marca y las vistas del operador están en gestion-demo.js. Devuelve { ok, status, datos } y nunca lanza.
 */
export function atenderPedidos(metodo, ruta, correo, cuerpo) {
  const { pathname } = new URL(ruta, 'https://demo.invalid');
  let m;
  if (metodo === 'GET' && (m = pathname.match(/^\/api\/pedidos\/([^/]+)$/))) return consultarPedido(decodeURIComponent(m[1]), correo);
  if (metodo === 'POST' && (m = pathname.match(/^\/api\/pedidos\/([^/]+)\/cancelacion$/))) return cancelarPedido(decodeURIComponent(m[1]), correo);
  if (metodo === 'POST' && (m = pathname.match(/^\/api\/subpedidos\/([^/]+)\/cancelacion$/))) return cancelarSubpedido(decodeURIComponent(m[1]), correo);
  return noEncontrado();
}

// Pedidos de una cuenta para «Mis pedidos» (los hechos sin sesión no aparecen en ninguna), con la forma de
// src/cuentas/datos/repositorioPedidosCombinado.js: importes en céntimos y estados con su etiqueta.
export const pedidosDe = (correo) => cargar().filter((p) => p.clienteCorreo === correo).map((p) => ({
  id: p.id,
  numero: p.numero,
  creadoEn: p.creadoEn,
  importeTotal: p.importeTotal,
  estadoGlobal: ETIQUETAS_GLOBAL[p.estadoGlobal] ?? p.estadoGlobal,
  subpedidos: p.subpedidos.map((s) => ({
    id: s.id, marca: s.marca.nombre, importe: s.importe, envio: s.envio, estado: ETIQUETAS[s.estado] ?? s.estado,
    lineas: s.lineas,
  })),
}));
