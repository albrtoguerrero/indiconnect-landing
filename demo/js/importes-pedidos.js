// Copia de src/pedidos/dominio/importes.js de la aplicación.
// A4·IN-05 · RNF-76: importes en céntimos enteros, nunca en coma flotante.
export function aCentimos(texto) {
  const [enteros, decimales = ''] = String(texto).split('.');
  return Number.parseInt(enteros, 10) * 100 + Number.parseInt((decimales + '00').slice(0, 2), 10);
}
export const deCentimos = (c) => `${Math.trunc(c / 100)}.${String(c % 100).padStart(2, '0')}`;
