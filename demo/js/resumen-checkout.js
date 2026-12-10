// Copia de src/checkout/dominio/resumen.js de la aplicación.
// DOM5 · Generador de resumen (RF-40 · RF-44 · RF-45 · A3·AD-03).
// Reutiliza la calculadora del carrito (DOM2 de A2): un único cálculo para carrito y checkout (RA-04).
import { calcularCarrito } from './calculadora-carrito.js';

export const VENDEDOR = 'el grupo'; // A3·RN-06
export const TEXTO_VENDEDOR = 'Vendedor: el grupo';

// A3·RN-04: método predefinido = «Estándar»; si no hay, el más barato; si empatan, por nombre.
export function metodoPredefinido(metodos) {
  if (!metodos.length) return null;
  const estandar = metodos.find((m) => m.nombre === 'Estándar');
  if (estandar) return estandar;
  const centimos = (c) => Number.parseInt(String(c).replace('.', ''), 10);
  return [...metodos].sort((a, b) => centimos(a.coste) - centimos(b.coste) || (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0))[0];
}

/**
 * A3·RN-05: total = subtotales (precio VIGENTE, ya confirmado) + envíos (copia en ENVIO_SELECCION).
 * @param lineas  filas de DATA4 (con precio_vigente)
 * @param selecciones  filas de ENVIO_SELECCION con plazo y nombre del método
 */
export function calcularResumen(lineas, selecciones) {
  const filas = lineas.map((l) => ({ ...l, precio_mostrado: l.precio_vigente }));
  const porMarca = new Map(selecciones.map((s) => [s.marca_id, s]));
  const condiciones = new Map(selecciones.map((s) => [s.marca_id, {
    coste_envio: s.coste, plazo_dias_min: s.plazo_dias_min, plazo_dias_max: s.plazo_dias_max, politica_devolucion: null,
    metodo: s.metodo, // CR-58: solo el estándar puede salir gratis
  }]));
  const c = calcularCarrito(filas, condiciones);
  return {
    // RF-45 · U-07: un bloque por marca, igual para todas (RNF-47)
    marcas: c.marcas.map((b) => ({
      marca: b.marca,
      lineas: b.lineas.map(({ id, productoId, nombre, talla, color, cantidad, precio, importe }) => ({
        id, productoId, nombre, talla, color, cantidad, precio, importe,
      })),
      subtotal: b.subtotal,
      envio: b.envio,
      envioGratis: b.envioGratis, // CR-58
      metodoEnvio: porMarca.get(b.marca.id)?.metodo ?? null,
      plazo: b.plazo,
    })),
    resumen: {
      subtotalProductos: c.resumen.subtotalProductos,
      envioTotal: c.resumen.envioTotal,
      total: c.resumen.total, // null si alguna marca no tiene envío (E-06)
    },
    numeroArticulos: c.numeroArticulos,
  };
}
