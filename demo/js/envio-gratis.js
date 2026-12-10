// Copia de src/carrito/dominio/envioGratis.js de la aplicación.
// A2·RN-05 (CR-58): el envío ESTÁNDAR de una marca es gratis cuando su subtotal SUPERA el umbral (> 40,00 €).
// Se aplica por subpedido de marca; el envío exprés se paga siempre. Importes en céntimos (RNF-76).
import { aCentimos } from './importes-carrito.js';

export const UMBRAL_ENVIO_GRATIS = '40.00';
export const METODO_ESTANDAR = 'Estándar';
const UMBRAL = aCentimos(UMBRAL_ENVIO_GRATIS);

// metodo: nombre del método elegido; en el carrito (sin elegir) cuenta como «Estándar» (A3·RN-04)
export const envioGratisAplica = (subtotalCentimos, metodo = METODO_ESTANDAR) =>
  metodo === METODO_ESTANDAR && subtotalCentimos > UMBRAL;

// Coste a cobrar en céntimos: 0 si aplica el envío gratis, si no el del método
export const costeEnvioCentimos = (costeCentimos, subtotalCentimos, metodo) =>
  (envioGratisAplica(subtotalCentimos, metodo) ? 0 : costeCentimos);

// Céntimos que faltan para superar el umbral (0 si ya lo supera)
export const faltaParaGratisCentimos = (subtotalCentimos) => Math.max(0, UMBRAL + 1 - subtotalCentimos);
