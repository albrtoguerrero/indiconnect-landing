// Condiciones de compra vigentes, solo para leerlas (A3·RN-10; aceptarlas es RF-43, Fase 2).
import { prepararCabecera } from './catalogo-comun.js';
import { pedirCarrito } from './cabecera-carrito.js';

prepararCabecera();
const r = await pedirCarrito('GET', '/api/checkout/condiciones');
document.getElementById('cargando').hidden = true;
if (r.ok) {
  document.getElementById('titulo').textContent = `Condiciones de compra (versión ${r.datos.version})`;
  document.getElementById('texto').textContent = r.datos.texto;
} else {
  document.getElementById('texto').textContent = 'Las condiciones de compra no están disponibles ahora.'; // PROVISIONAL
}
