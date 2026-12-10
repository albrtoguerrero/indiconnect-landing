// Copia de src/carrito/dominio/calculadora.js de la aplicación.
// DOM2 · Calculadora de totales (función pura). RF-20 · RF-23 · RF-29 · RF-32 · A2·AD-02 · A2·AD-03
// Agrupa por marca y calcula subtotales, envíos, total y contador. No guarda nada (A2·IN-05).
import { aCentimos, deCentimos } from './importes-carrito.js';
import { costeEnvioCentimos, envioGratisAplica, faltaParaGratisCentimos } from './envio-gratis.js';

const porNombre = (a, b) => (a.marca.nombre < b.marca.nombre ? -1 : a.marca.nombre > b.marca.nombre ? 1 : 0);

/**
 * @param {Array} lineas  filas con marca_id, marca_nombre, cantidad, precio_mostrado, stock, …
 * @param {Map} condiciones  marca_id → { coste_envio, plazo_dias_min, plazo_dias_max, politica_devolucion, metodo? }
 */
export function calcularCarrito(lineas, condiciones = new Map()) {
  const grupos = new Map();
  for (const l of lineas) {
    if (!grupos.has(l.marca_id)) grupos.set(l.marca_id, { marca: { id: l.marca_id, nombre: l.marca_nombre }, lineas: [] });
    // A2 · Fase 2 · E-05 · W-A2-3: con «precio_cambiado» el total usa el precio VIGENTE (sin tocar precio_mostrado)
    const precio = l.aviso === 'precio_cambiado' ? l.precio_vigente : l.precio_mostrado;
    const importe = aCentimos(precio) * l.cantidad;
    grupos.get(l.marca_id).lineas.push({
      id: l.id,
      varianteId: l.variante_id,
      productoId: l.producto_id,
      nombre: l.nombre,
      talla: l.talla,
      color: l.color,
      imagen: l.imagen_ruta ? { ruta: l.imagen_ruta, textoAlternativo: l.imagen_alt } : null,
      cantidad: l.cantidad,
      precio: deCentimos(aCentimos(precio)),
      importe: deCentimos(importe),
      // RF-26 · RF-27: aviso de la línea y datos para mostrarlo
      aviso: l.aviso ?? 'ninguno',
      ...(l.aviso === 'precio_cambiado' ? { precioAnterior: deCentimos(aCentimos(l.precio_mostrado)), precioActual: deCentimos(aCentimos(l.precio_vigente)) } : {}),
      stockDisponible: l.visible === false ? 0 : l.stock,
      _importe: importe,
    });
  }

  let subtotalProductos = 0;
  let envioTotal = 0;
  let condicionesCompletas = true;
  const marcas = [...grupos.values()].sort(porNombre).map((g) => {
    // A2·RN-04: subtotal de marca = suma de cantidad × precio de sus líneas
    const subtotal = g.lineas.reduce((t, l) => t + l._importe, 0);
    subtotalProductos += subtotal;
    const c = condiciones.get(g.marca.id);
    let envio = null;
    let gratis = false;
    if (c) {
      // A2·RN-05 (CR-58): un coste de envío por marca; el estándar es gratis si el subtotal de la marca supera 40 €
      gratis = envioGratisAplica(subtotal, c.metodo);
      envio = costeEnvioCentimos(aCentimos(c.coste_envio), subtotal, c.metodo);
      envioTotal += envio;
    } else {
      condicionesCompletas = false; // A2·E-08
    }
    return {
      marca: g.marca,
      lineas: g.lineas.map(({ _importe, ...l }) => l),
      subtotal: deCentimos(subtotal),
      envio: envio === null ? null : deCentimos(envio),
      envioGratis: gratis, // CR-58
      faltaEnvioGratis: c && !gratis && (c.metodo ?? 'Estándar') === 'Estándar' ? deCentimos(faltaParaGratisCentimos(subtotal)) : null,
      plazo: c ? { min: c.plazo_dias_min, max: c.plazo_dias_max } : null, // RF-28
      condiciones: c ? { devolucion: c.politica_devolucion } : null, // RF-30
    };
  });

  return {
    marcas,
    resumen: {
      subtotalProductos: deCentimos(subtotalProductos),
      // Sin las condiciones de alguna marca, el envío y el total no se pueden calcular con seguridad.
      envioTotal: condicionesCompletas ? deCentimos(envioTotal) : null,
      total: condicionesCompletas ? deCentimos(subtotalProductos + envioTotal) : null,
      condicionesCompletas,
      // RF-26 · E-04: no se puede pagar con alguna línea no disponible
      puedePagar: lineas.length > 0 && lineas.every((l) => (l.aviso ?? 'ninguno') !== 'no_disponible'),
    },
    // RF-32 (PROVISIONAL): número de artículos = suma de cantidades
    numeroArticulos: lineas.reduce((t, l) => t + l.cantidad, 0),
  };
}
