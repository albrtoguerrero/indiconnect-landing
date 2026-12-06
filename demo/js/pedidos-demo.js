// Pedidos de la demostración pública. Imitan src/pedidos de la aplicación (docs/api/checkout.md y
// docs/api/pedidos.md): al autorizarse el pago se crea un pedido con un subpedido por marca y, si hubo sesión,
// queda en esa cuenta. Se guardan en este navegador; no sustituyen al servidor ni sirven para probarlo.
import { aCentimos } from './importes-carrito.js';

const CLAVE = 'indiconnect-demo-pedidos';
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

const refPedido = (p) => ({ id: p.id, numero: p.numero, guardado: p.clienteCorreo !== null });

/**
 * Crea el pedido de un checkout pagado. Repetir el mismo checkout devuelve el mismo pedido.
 * @param correo  correo de la cuenta con sesión, o null si se compró sin iniciar sesión
 * @param calculo resultado de calcularResumen (importes en texto «14.95»; aquí se guardan en céntimos)
 * @returns { id, numero, guardado }
 */
export function crearPedidoDemo({ checkoutId, correo, calculo }) {
  const pedidos = cargar();
  const existente = pedidos.find((p) => p.checkoutId === checkoutId);
  if (existente) return refPedido(existente);
  const pedido = {
    id: crypto.randomUUID(),
    numero: `IC-${String(pedidos.length + 1).padStart(6, '0')}`,
    checkoutId,
    clienteCorreo: correo,
    creadoEn: new Date().toISOString(),
    importeTotal: aCentimos(calculo.resumen.total),
    estadoGlobal: 'Pagado',
    subpedidos: calculo.marcas.map((b) => ({
      id: crypto.randomUUID(),
      marca: b.marca.nombre,
      importe: aCentimos(b.subtotal) + aCentimos(b.envio),
      envio: aCentimos(b.envio),
      estado: 'Pagado',
      lineas: b.lineas.map((l) => ({
        id: crypto.randomUUID(), varianteId: l.varianteId, producto: l.nombre, talla: l.talla, color: l.color,
        cantidad: l.cantidad, precioCompra: aCentimos(l.precio),
      })),
    })),
  };
  persistir([...pedidos, pedido]);
  return refPedido(pedido);
}

// Pedidos de una cuenta (los hechos sin sesión no aparecen en ninguna).
export const pedidosDe = (correo) => cargar().filter((p) => p.clienteCorreo === correo);
