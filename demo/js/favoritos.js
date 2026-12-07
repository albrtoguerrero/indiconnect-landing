// Página «Favoritos» de la cuenta (CR-37).
import { api } from './api.js';
import { el, montarMenu } from './ui.js';
import { tarjetaProducto } from './catalogo-comun.js';

montarMenu();
const contenido = document.getElementById('contenido');
const aviso = document.getElementById('aviso');
const ERROR = 'No hemos podido cargar tus favoritos. Inténtalo de nuevo.';

function vacio() {
  contenido.replaceChildren(el('div', { class: 'vacio' },
    el('p', {}, 'Todavía no has guardado ningún favorito.'),
    el('a', { class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo')));
}

function tarjeta(p) {
  const li = tarjetaProducto(p);
  const quitar = el('button', { type: 'button', class: 'enlace-boton', 'aria-label': `Quitar de favoritos: ${p.nombre}` }, 'Quitar');
  quitar.addEventListener('click', async () => {
    quitar.disabled = true;
    const r = await api('DELETE', `/api/favoritos/${encodeURIComponent(p.id)}`);
    if (!r.ok) { quitar.disabled = false; aviso.textContent = 'No hemos podido quitarlo. Inténtalo de nuevo.'; return; }
    const lista = li.parentElement;
    li.remove();
    aviso.textContent = `${p.nombre}: quitado de favoritos.`;
    if (!lista.children.length) vacio();
  });
  li.append(quitar);
  return li;
}

async function cargar() {
  const r = await api('GET', '/api/favoritos');
  contenido.setAttribute('aria-busy', 'false');
  if (r.status === 401) {
    location.assign(`login.html?requerida=1&destino=${encodeURIComponent(location.pathname)}`);
    return;
  }
  if (!r.ok) { contenido.replaceChildren(el('p', {}, r.status === 403 ? 'No tienes acceso a esta sección.' : ERROR)); return; }
  if (!r.datos.productos.length) return vacio();
  contenido.replaceChildren(el('ul', { class: 'rejilla' }, ...r.datos.productos.map(tarjeta)));
}

cargar();
