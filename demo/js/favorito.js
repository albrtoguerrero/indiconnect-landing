// Botón «Añadir a favoritos» de la ficha (CR-37). Solo la cuenta guarda favoritos: sin sesión, lleva a iniciarla.
import { el } from './ui.js';
import { api } from './api.js';

export function botonFavorito(productoId) {
  const boton = el('button', { type: 'button', class: 'boton secundario ancho boton-favorito', 'aria-pressed': 'false' }, 'Añadir a favoritos');
  const aviso = el('p', { class: 'aviso-favorito', role: 'status' });
  const caja = el('div', {}, boton, aviso);
  const pintar = (guardado) => {
    boton.setAttribute('aria-pressed', String(guardado));
    boton.textContent = guardado ? 'Quitar de favoritos' : 'Añadir a favoritos';
  };

  api('GET', '/api/favoritos').then((r) => {
    if (r.status === 403) caja.hidden = true; // marca u operador: no tienen favoritos
    else if (r.ok) pintar(r.datos.productos.some((p) => p.id === productoId));
  });

  boton.addEventListener('click', async () => {
    const guardado = boton.getAttribute('aria-pressed') === 'true';
    boton.disabled = true;
    aviso.textContent = '';
    const r = await api(guardado ? 'DELETE' : 'PUT', `/api/favoritos/${encodeURIComponent(productoId)}`);
    boton.disabled = false;
    if (r.status === 401) {
      location.assign(`login.html?requerida=1&destino=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    if (!r.ok) { aviso.textContent = 'No hemos podido actualizar tus favoritos. Inténtalo de nuevo.'; return; }
    pintar(!guardado);
    aviso.textContent = guardado ? 'Quitado de favoritos.' : 'Guardado en favoritos. No reserva stock.';
    boton.focus();
  });
  return caja;
}
