// Copia de src/catalogo/dominio/reglas.js de la aplicación.
// Reglas puras del catálogo (sin BD), probadas con pruebas unitarias.

// A1·RN-02: visible si el producto está activo, su marca está activa y tiene al menos una variante.
export function esVisible({ activo, marcaActiva, numVariantes }) {
  return activo === true && marcaActiva === true && numVariantes > 0;
}

// "19.95" → 1995 céntimos, sin coma flotante (RNF-76).
export function aCentimos(precio) {
  const [enteros, decimales = ''] = String(precio).split('.');
  return Number.parseInt(enteros, 10) * 100 + Number.parseInt((decimales + '00').slice(0, 2), 10);
}

// 1995 → "19.95"
export function deCentimos(c) {
  return `${Math.trunc(c / 100)}.${String(c % 100).padStart(2, '0')}`;
}

// A1·RN-06: precio «desde» = el de la variante más barata. Sin variantes → null.
export function precioDesde(precios) {
  if (!precios.length) return null;
  return deCentimos(Math.min(...precios.map(aCentimos)));
}

// RN-07: una talla está disponible si su variante tiene stock > 0.
export const estaDisponible = (stock) => Number.isInteger(stock) && stock > 0;

// Nombre del modelo sin su color («Camiseta oversize negra» → «camiseta oversize»), o null si el nombre no acaba en él.
export function modeloSinColor(nombre, color) {
  const entero = nombre.toLowerCase();
  const tono = color.toLowerCase();
  const formas = /[oa]$/.test(tono) ? [`${tono.slice(0, -1)}o`, `${tono.slice(0, -1)}a`] : [tono]; // negro / negra
  const forma = formas.find((f) => entero.endsWith(` ${f}`));
  return forma ? entero.slice(0, -forma.length - 1) : null;
}

// Orden lógico de tallas para la ficha: letras de menor a mayor, luego números, luego el resto.
const LETRAS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
export function compararTallas(a, b) {
  const ia = LETRAS.indexOf(a);
  const ib = LETRAS.indexOf(b);
  if (ia >= 0 && ib >= 0) return ia - ib;
  if (ia >= 0 || ib >= 0) return ia >= 0 ? -1 : 1;
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return a.localeCompare(b, 'es');
}
