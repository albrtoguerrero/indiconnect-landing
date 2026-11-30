// W-A5-5 · UI3 · RF-71 · Estados I-08 / I-09
import { apiConSesion } from './api.js';
import {
  TEXTOS, el, montarMenu, mostrarErrorConReintento, formatearImporte, formatearFecha, etiquetaEstado,
} from './ui.js';

montarMenu();
const contenido = document.getElementById('contenido');
const r = await apiConSesion('GET', '/api/mis-pedidos');
contenido.setAttribute('aria-busy', 'false');

if (!r.ok) {
  contenido.replaceChildren();
  mostrarErrorConReintento(document.getElementById('error-global'), r.error.mensaje);
} else {
  document.getElementById('marca-demo').hidden = !r.datos.demo;
  if (r.datos.pedidos.length === 0) {
    // E-08 · CA-A5-10
    contenido.replaceChildren(el('div', { class: 'vacio' },
      el('p', { class: 'vacio-titulo' }, TEXTOS['E-08']),
      el('p', {}, TEXTOS.vacioDetalle),
      el('a', { class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo')));
  } else {
    const celda = (etiqueta, ...hijos) => el('td', { 'data-label': etiqueta }, ...hijos);
    const filas = r.datos.pedidos.map((p) => {
      const enlace = `pedido.html?id=${encodeURIComponent(p.id)}`;
      const fila = el('tr', {},
        celda('Número', el('a', { href: enlace, class: 'numero-pedido' }, p.numero)),
        celda('Fecha', formatearFecha(p.creadoEn)),
        celda('Importe', el('span', { class: 'importe' }, formatearImporte(p.importeTotal))),
        celda('Estado', etiquetaEstado(p.estadoGlobal)),
        celda('Detalle', el('a', { href: enlace, class: 'ver', 'aria-label': `Ver detalle del pedido ${p.numero}` }, 'Ver detalle')));
      fila.lastChild.className = 'num';
      // Toda la fila abre el pedido; los enlaces siguen siendo el acceso por teclado.
      fila.addEventListener('click', (e) => { if (!e.target.closest('a')) location.assign(enlace); });
      return fila;
    });
    const th = (t, cls) => el('th', cls ? { scope: 'col', class: cls } : { scope: 'col' }, t);
    contenido.replaceChildren(el('div', {}, el('table', { class: 'tabla-pedidos' },
      el('caption', { class: 'saltar' }, 'Pedidos del más reciente al más antiguo'),
      el('thead', {}, el('tr', {}, th('Número'), th('Fecha'), th('Importe'), th('Estado'), th('Detalle', 'num'))),
      el('tbody', {}, ...filas))));
  }
}
