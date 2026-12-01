// Copia de src/carrito/dominio/importes.js de la aplicación.
// Importes exactos en céntimos enteros (A2·RN-06 · RNF-76). Nunca coma flotante.
export function aCentimos(texto) {
  const [enteros, decimales = ''] = String(texto).split('.');
  return Number.parseInt(enteros, 10) * 100 + Number.parseInt((decimales + '00').slice(0, 2), 10);
}

export function deCentimos(c) {
  return `${Math.trunc(c / 100)}.${String(c % 100).padStart(2, '0')}`;
}
