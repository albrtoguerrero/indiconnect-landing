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

// Modelo de un producto de un solo color: «Camiseta oversize negra» → { clave: 'camiseta oversize', nombre: 'Camiseta oversize' }.
// null si el producto tiene varios colores o su nombre no acaba en el color.
export function modeloDeProducto(nombre, colores) {
  if (colores.length !== 1) return null;
  const clave = modeloSinColor(nombre, colores[0]);
  return clave === null ? null : { clave, nombre: nombre.slice(0, clave.length) };
}

// Listado agrupado por modelo: el mismo modelo en varios colores sale una sola vez (feedback del Hito 4).
// «filtrados» son los productos que cumplen los filtros, en el orden pedido; «catalogo», todos los visibles.
// Cada grupo ocupa el lugar de su primer producto filtrado y enseña el color que va primero por orden alfabético
// entre los filtrados. Los círculos de color son siempre todos los colores del modelo, haya o no filtro.
export function agruparPorModelo(filtrados, catalogo) {
  const claveDe = (p) => {
    const modelo = modeloDeProducto(p.nombre, p.colores);
    return modelo ? `${p.marca_id}|${p.categoria_id}|${modelo.clave}` : null;
  };
  const delModelo = new Map();
  for (const p of catalogo) {
    const clave = claveDe(p);
    if (clave) delModelo.set(clave, [...(delModelo.get(clave) ?? []), p]);
  }
  const grupos = new Map();
  for (const p of filtrados) {
    const clave = claveDe(p);
    const hermanos = clave ? delModelo.get(clave) : null;
    if (!hermanos || hermanos.length < 2) { grupos.set(p.id, { elegido: p, miembros: [p], colores: null }); continue; }
    const grupo = grupos.get(clave);
    if (grupo) { grupo.miembros.push(p); continue; }
    grupos.set(clave, { elegido: p, miembros: [p], colores: hermanos });
  }
  const porColor = (a, b) => a.colores[0].localeCompare(b.colores[0], 'es');
  return [...grupos.values()].map(({ elegido, miembros, colores }) => {
    if (!colores) return elegido;
    const primero = [...miembros].sort(porColor)[0];
    const precios = miembros.map((m) => m.precio_desde);
    return {
      ...primero,
      nombre: modeloDeProducto(primero.nombre, primero.colores).nombre,
      precio_desde: deCentimos(Math.min(...precios.map(aCentimos))),
      colores_modelo: [...colores].sort(porColor).map((c) => ({ id: c.id, color: c.colores[0] })),
    };
  });
}

// Número de modelos (no de colores) por marca, para el contador del filtro de marca.
export function modelosPorMarca(catalogo) {
  const marcas = new Map();
  for (const p of agruparPorModelo(catalogo, catalogo)) marcas.set(p.marca_id, (marcas.get(p.marca_id) ?? 0) + 1);
  return marcas;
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
