// UI2 · Cabecera con contador de artículos (RF-32 · U-02 · RNF-48).
// Se carga en todas las páginas. Si la cabecera no tiene el enlace (páginas del login), lo añade.

// Llamada a la API del carrito. Nunca lanza: devuelve { ok, status, datos }.
// Demostración: el carrito y el pago se guardan en este navegador (carrito-demo.js y checkout-demo.js).
import { consultarCarrito } from './carrito-demo.js';
import { consultarCheckout } from './checkout-demo.js';

export async function pedirCarrito(metodo, ruta, cuerpo) {
  if (ruta.startsWith('/api/checkout')) return consultarCheckout(metodo, ruta, cuerpo);
  return consultarCarrito(metodo, ruta, cuerpo);
}

function enlace() {
  let a = document.getElementById('enlace-carrito');
  if (!a) {
    a = document.createElement('a');
    a.id = 'enlace-carrito';
    a.href = 'carrito.html';
    a.className = 'enlace-carrito';
    const n = document.createElement('span');
    n.id = 'contador-carrito';
    n.textContent = '0';
    a.append('Carrito (', n, ')');
    document.querySelector('.cabecera-fila')?.append(a);
  }
  return a;
}

// Región oculta que anuncia el número a los lectores de pantalla.
function region() {
  let r = document.getElementById('anuncio-carrito');
  if (!r) {
    r = document.createElement('span');
    r.id = 'anuncio-carrito';
    r.setAttribute('role', 'status');
    Object.assign(r.style, { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' });
    document.body.append(r);
  }
  return r;
}

const texto = (n) => `${n} ${n === 1 ? 'artículo' : 'artículos'} en el carrito`;

// RF-32: actualiza el número sin recargar. «anunciar» = avisar al lector de pantalla.
export function actualizarContador(n, { anunciar = true } = {}) {
  const a = enlace();
  document.getElementById('contador-carrito').textContent = String(n);
  a.setAttribute('aria-label', `Carrito, ${texto(n)}`);
  if (anunciar) region().textContent = texto(n);
}

// Al volver con «Atrás», el navegador puede mostrar la página tal como la guardó, con el número antiguo.
// Si la consulta falla, se deja el que había.
window.addEventListener('pageshow', async (e) => {
  if (!e.persisted) return;
  const actual = await pedirCarrito('GET', '/api/carrito');
  if (actual.ok) actualizarContador(actual.datos.numeroArticulos, { anunciar: false });
});

// Al cargar la página: número real desde el servidor (no se anuncia).
const r = await pedirCarrito('GET', '/api/carrito');
actualizarContador(r.ok ? r.datos.numeroArticulos : 0, { anunciar: false });
