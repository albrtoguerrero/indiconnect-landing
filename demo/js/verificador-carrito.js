// Copia de src/carrito/dominio/verificador.js de la aplicación.
// DOM4 · Verificador de disponibilidad y precio (RF-26 · RF-27 · P5 · A2·RN-07 · RN-08 · AD-05 · S-A2-06).
// Función pura: compara cada línea con el catálogo vigente y devuelve su aviso. No cambia cantidades ni líneas.
import { aCentimos } from './importes-carrito.js';

// no_disponible (E-04): stock 0, producto inactivo, marca de baja o (PROVISIONAL) menos stock que la cantidad.
// precio_cambiado (E-05): precio vigente ≠ precio mostrado. Si se dan los dos, manda no_disponible.
export function avisoDeLinea(l) {
  if (!l.visible || l.stock <= 0 || l.stock < l.cantidad) return 'no_disponible';
  if (aCentimos(l.precio_vigente) !== aCentimos(l.precio_mostrado)) return 'precio_cambiado';
  return 'ninguno';
}

// Causa legible del no_disponible (para el aviso y la acción posible, F16)
export function causaNoDisponible(l) {
  if (!l.visible) return { causa: 'retirado', accion: 'quitar' };
  if (l.stock <= 0) return { causa: 'sin_stock', accion: 'quitar' };
  return { causa: 'stock_insuficiente', accion: 'ajustar', maximo: l.stock };
}
