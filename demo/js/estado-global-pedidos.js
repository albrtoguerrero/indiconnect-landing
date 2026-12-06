// Copia de src/pedidos/dominio/estadoGlobal.js de la aplicación.
// A4·RN-08 · AD-03 (regla propuesta en S-A4-03): estado global derivado de los subpedidos; nunca se edita a mano.
// RF-59 es de Fase 2: aquí solo la función pura. En Fase 1 todos nacen «pendiente» → «pendiente».
export function derivarEstadoGlobal(estados) {
  if (!estados.length) throw new Error('Un pedido tiene al menos un subpedido (RN-02)');
  if (estados.every((e) => e === 'pendiente')) return 'pendiente';
  if (estados.every((e) => e === 'cancelado')) return 'cancelado';
  if (estados.every((e) => e === 'enviado')) return 'completado';
  return 'en_preparacion';
}

// Etiquetas que se muestran (RF-59 · W-A4-3).
export const ETIQUETAS_GLOBAL = { pendiente: 'Pendiente', en_preparacion: 'En preparación', completado: 'Completado', cancelado: 'Cancelado' };
