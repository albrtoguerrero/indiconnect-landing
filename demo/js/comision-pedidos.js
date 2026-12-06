// Copia de src/pedidos/dominio/comision.js de la aplicación.
// DOM5 · Calculadora de comisión (RF-63 · A4·RN-11 · CA-07 · RNF-76).
// comisión = importe del subpedido (con su envío, RN-04) × porcentaje congelado al crearlo (AD-04).
// Céntimos enteros y redondeo de la mitad hacia arriba (W-A4-5: 9,485 → 9,49). PROVISIONAL.
import { aCentimos, deCentimos } from './importes-pedidos.js';

// Devuelve el importe de la comisión como texto «9.60», o null si no hay porcentaje (E-09).
export function calcularComision(importe, porcentaje) {
  if (porcentaje === null || porcentaje === undefined) return null;
  const centimos = aCentimos(importe);
  const centesimasDePunto = aCentimos(porcentaje); // 12.00 % → 1200
  return deCentimos(Math.floor((centimos * centesimasDePunto + 5000) / 10000));
}
