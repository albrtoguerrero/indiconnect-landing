// Copia de src/pedidos/dominio/maquinaEstados.js de la aplicación.
// DOM6 · Máquina de estados del subpedido (RF-60 · A4·RN-09 · S-A4-04 · A6·AD-03).
// ÚNICA definición de transiciones: A6 la reutiliza tal cual y no tiene reglas propias.
// PROVISIONAL (deducido de RN-09 y RN-13): solo se avanza y no se saltan estados.

export const ESTADOS = ['pendiente', 'confirmado', 'preparado', 'enviado', 'entregado', 'cancelado'];

export const TRANSICIONES = Object.freeze({
  pendiente: ['confirmado', 'cancelado'],
  confirmado: ['preparado', 'cancelado'],
  preparado: ['enviado'],
  enviado: ['entregado'], // CR-36: «Entregado» solo se alcanza desde «Enviado» y es final
  entregado: [],
  cancelado: [],
});

export const ETIQUETAS = { pendiente: 'Pendiente', confirmado: 'Confirmado', preparado: 'Preparado', enviado: 'Enviado', entregado: 'Entregado', cancelado: 'Cancelado' };

export const puedeCambiar = (desde, hacia) => (TRANSICIONES[desde] ?? []).includes(hacia);
export const siguientes = (desde) => [...(TRANSICIONES[desde] ?? [])];

// A4·RN-13: solo se cancela antes de la preparación.
export const esCancelable = (estado) => puedeCambiar(estado, 'cancelado');

// CA-10 (A6): «No se puede pasar de «Enviado» a «Preparado»».
export const mensajeTransicion = (desde, hacia) =>
  `No se puede pasar de «${ETIQUETAS[desde] ?? desde}» a «${ETIQUETAS[hacia] ?? hacia}»`;
