// Pedidos de la demostración pública. Imitan src/pedidos de la aplicación (docs/api/pedidos.md): al autorizarse
// el pago se crea un pedido con un subpedido por marca, ordenados por nombre, y, si hubo sesión, queda en esa
// cuenta. Se guardan en este navegador; no sustituyen al servidor ni sirven para probarlo.
import { aCentimos } from './importes-carrito.js';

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
function aRespuesta(p, yaExistia = false) {
  return {
    id: p.id,
    numero: p.numero,
    importeTotal: dinero(p.importeTotal),
    estadoGlobal: p.estadoGlobal,
    vendedor: 'el grupo',
    creadoEn: p.creadoEn,
    subpedidos: p.subpedidos.map((s) => ({
      id: s.id,
      referencia: s.referencia,
      marca: s.marca,
      importe: dinero(s.importe),
      estado: s.estado,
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
    estadoGlobal: 'pendiente',
    subpedidos,
  };
  persistir([...pedidos, pedido]);
  return aRespuesta(pedido);
}

// El pedido ya creado de un checkout, para repetir la respuesta de un pago (E-05).
export function pedidoDeCheckout(checkoutId) {
  const p = cargar().find((x) => x.checkoutId === checkoutId);
  return p ? aRespuesta(p, true) : null;
}

// GET /api/pedidos/{id}: el de una cuenta, solo con su sesión; el de una compra sin sesión, desde este navegador.
export function consultarPedido(id, correo) {
  const p = cargar().find((x) => x.id === id);
  if (!p || (p.clienteCorreo && p.clienteCorreo !== correo)) {
    return { ok: false, status: 404, datos: { codigo: 'E-06', mensaje: 'No se ha encontrado el recurso.' } };
  }
  return { ok: true, status: 200, datos: aRespuesta(p) };
}

// Pedidos de una cuenta para «Mis pedidos» (los hechos sin sesión no aparecen en ninguna), con la forma de
// src/cuentas/datos/repositorioPedidosCombinado.js: importes en céntimos y estados con su etiqueta.
const ETIQUETAS = { pendiente: 'Pendiente' };
export const pedidosDe = (correo) => cargar().filter((p) => p.clienteCorreo === correo).map((p) => ({
  id: p.id,
  numero: p.numero,
  creadoEn: p.creadoEn,
  importeTotal: p.importeTotal,
  estadoGlobal: ETIQUETAS[p.estadoGlobal] ?? p.estadoGlobal,
  subpedidos: p.subpedidos.map((s) => ({
    id: s.id, marca: s.marca.nombre, importe: s.importe, envio: s.envio, estado: ETIQUETAS[s.estado] ?? s.estado,
    lineas: s.lineas,
  })),
}));
