// Añadir al carrito desde la ficha (W-A2-1 · I-01 · RF-19 · RF-32).
// Sustituye a la función provisional del bloque A1. Misma firma: anadirAlCarrito(varianteId).
import { pedirCarrito, actualizarContador } from './cabecera-carrito.js';

const OK_01 = 'Añadido al carrito.';
// PROVISIONAL: texto si falla la conexión (no está en el catálogo de mensajes)
const ERROR_RED = 'No hemos podido guardar tu carrito. Lo que ves no ha cambiado.';

function pintarAviso(tipo, ...contenido) {
  const aviso = document.getElementById('aviso-carrito');
  if (!aviso) return;
  aviso.className = `aviso-carrito aviso-${tipo}`;
  // Éxito → role=status; error → role=alert (se anuncian a los lectores de pantalla)
  aviso.setAttribute('role', tipo === 'ok' ? 'status' : 'alert');
  const icono = document.createElement('span');
  icono.setAttribute('aria-hidden', 'true');
  icono.className = 'icono-aviso';
  icono.textContent = tipo === 'ok' ? '✓' : '!';
  aviso.replaceChildren(icono, ...contenido);
}

function enlace(href, texto) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = texto;
  return a;
}

// Devuelve true si se ha añadido.
export async function anadirAlCarrito(varianteId) {
  const r = await pedirCarrito('POST', '/api/carrito/lineas', { varianteId, cantidad: 1 });
  if (r.ok) {
    actualizarContador(r.datos.numeroArticulos);
    const acciones = document.createElement('span');
    acciones.className = 'acciones-aviso';
    acciones.append(enlace('carrito.html', 'Ver carrito'), ' · ', enlace('catalogo.html', 'Seguir comprando'));
    pintarAviso('ok', OK_01, ' ', acciones);
    return true;
  }
  // E-01, E-02 o máximo por línea: el mensaje del servidor, junto al botón
  pintarAviso('error', r.datos?.mensaje ?? ERROR_RED);
  return false;
}
