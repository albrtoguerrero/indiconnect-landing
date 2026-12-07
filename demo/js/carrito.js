// Añadir al carrito desde la ficha (W-A2-1 · I-01 · RF-19 · RF-32).
// Sustituye a la función provisional del bloque A1. Misma firma: anadirAlCarrito(varianteId).
import { pedirCarrito, actualizarContador } from './cabecera-carrito.js';
import { el } from './ui.js';
import { formatearPrecio, imagen } from './catalogo-comun.js';

const OK_01 = 'Añadido al carrito.';
// PROVISIONAL: texto si falla la conexión (no está en el catálogo de mensajes)
const ERROR_RED = 'No hemos podido guardar tu carrito. Lo que ves no ha cambiado.';

function pintarAviso(tipo, ...contenido) {
  const aviso = document.getElementById('aviso-carrito');
  if (!aviso) return;
  aviso.className = `aviso-carrito aviso-${tipo}`;
  // Éxito → role=status; error → role=alert (se anuncian a los lectores de pantalla)
  aviso.setAttribute('role', tipo === 'ok' ? 'status' : 'alert');
  const icono = tipo === 'ok' ? [] : [el('span', { 'aria-hidden': 'true', class: 'icono-aviso' }, '!')];
  aviso.replaceChildren(...icono, ...contenido);
}

const enlace = (href, texto, clase) => el('a', { href, class: clase }, texto);

// Cierra el panel y, si el foco estaba dentro, lo devuelve al botón de añadir (RNF-39).
function cerrarAviso() {
  const aviso = document.getElementById('aviso-carrito');
  const teniaFoco = aviso.contains(document.activeElement);
  aviso.replaceChildren();
  aviso.className = 'aviso-carrito';
  if (teniaFoco) document.querySelector('[aria-describedby="ayuda-anadir"]')?.focus();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.querySelector('#aviso-carrito.aviso-ok')) cerrarAviso();
});

// Panel de confirmación: qué se ha añadido y qué hacer ahora.
function panelAnadido(linea) {
  const cerrar = el('button', { type: 'button', class: 'panel-cerrar', 'aria-label': 'Cerrar aviso' }, '×');
  cerrar.addEventListener('click', cerrarAviso);
  const foto = linea?.imagen ? imagen({ ruta: linea.imagen.ruta, texto_alternativo: '' }, 'panel-foto') : null;
  return [
    el('div', { class: 'panel-cabecera' }, el('p', {}, OK_01), cerrar),
    linea ? el('div', { class: 'panel-articulo' }, foto, el('div', {},
      el('p', { class: 'panel-nombre' }, linea.nombre),
      el('p', { class: 'panel-detalle' }, `Talla ${linea.talla} · ${linea.color}`),
      el('p', {}, formatearPrecio(linea.precio)))) : null,
    el('div', { class: 'acciones-aviso' }, enlace('carrito.html', 'Ver carrito', 'boton ancho'), enlace('catalogo.html', 'Seguir comprando', 'panel-seguir')),
  ].filter(Boolean);
}

// Devuelve true si se ha añadido.
export async function anadirAlCarrito(varianteId) {
  const r = await pedirCarrito('POST', '/api/carrito/lineas', { varianteId, cantidad: 1 });
  if (r.ok) {
    actualizarContador(r.datos.numeroArticulos);
    const linea = r.datos.marcas.flatMap((b) => b.lineas).find((l) => l.varianteId === varianteId);
    pintarAviso('ok', ...panelAnadido(linea));
    return true;
  }
  // E-01, E-02 o máximo por línea: el mensaje del servidor, junto al botón
  pintarAviso('error', r.datos?.mensaje ?? ERROR_RED);
  return false;
}
