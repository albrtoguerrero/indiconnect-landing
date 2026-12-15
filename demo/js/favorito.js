// Botón «Añadir a favoritos» de la ficha (CR-37). Solo la cuenta guarda favoritos: sin sesión, lleva a iniciarla.
// Al guardar, la estrella se rellena, salta y suelta unos destellos para que se note (feedback del Hito 4).
import { el } from './ui.js';
import { api } from './api.js';

const SVG = 'http://www.w3.org/2000/svg';
const DESTELLOS = 6;

function estrella() {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'estrella');
  const trazo = document.createElementNS(SVG, 'path');
  trazo.setAttribute('d', 'M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.8z');
  svg.append(trazo);
  return svg;
}

export function botonFavorito(productoId) {
  const texto = el('span', {}, 'Añadir a favoritos');
  const icono = el('span', { class: 'icono-favorito', 'aria-hidden': 'true' }, estrella(),
    ...Array.from({ length: DESTELLOS }, () => el('span', { class: 'destello' })));
  const boton = el('button', { type: 'button', class: 'boton secundario ancho boton-favorito', 'aria-pressed': 'false' }, icono, texto);
  const aviso = el('p', { class: 'aviso-favorito', role: 'status' });
  const caja = el('div', {}, boton, aviso);
  const pintar = (guardado) => {
    boton.setAttribute('aria-pressed', String(guardado));
    texto.textContent = guardado ? 'Quitar de favoritos' : 'Añadir a favoritos';
  };
  // La animación solo corre al guardar, no al cargar la ficha de un producto que ya era favorito.
  const celebrar = () => {
    boton.classList.remove('recien');
    void boton.offsetWidth; // reinicia la animación si se pulsa de nuevo enseguida
    boton.classList.add('recien');
    setTimeout(() => boton.classList.remove('recien'), 900);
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
    if (!guardado) celebrar();
    aviso.textContent = guardado ? 'Quitado de favoritos.' : 'Guardado en favoritos. No reserva stock.';
    boton.focus();
  });
  return caja;
}
