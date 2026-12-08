// W-A5-6 · UI3 · RF-72 · Estado I-10 · E-07
import { apiConSesion } from './api.js';
import {
  el, montarMenu, mostrarError, mostrarErrorConReintento, formatearImporte, formatearFecha, etiquetaEstado,
} from './ui.js';
import { progreso } from './progreso.js';

montarMenu();
const contenido = document.getElementById('contenido');
const id = new URLSearchParams(location.search).get('id') ?? '';
const r = await apiConSesion('GET', `/api/mis-pedidos/${encodeURIComponent(id)}`);
contenido.setAttribute('aria-busy', 'false');

if (!r.ok) {
  // E-07: «No encontrado» sin revelar nada más.
  contenido.replaceChildren();
  const avisar = r.error.codigo === 'E-07' ? mostrarError : mostrarErrorConReintento;
  avisar(document.getElementById('error-global'), r.error.mensaje);
} else {
  const p = r.datos;
  document.getElementById('marca-demo').hidden = !p.demo;
  document.getElementById('titulo').textContent = `Pedido ${p.numero}`;
  document.title = `Pedido ${p.numero} · IndiConnect`;

  const fila = (t, valor, atributos = {}) => el('div', atributos, el('dt', {}, t), el('dd', {}, valor));

  // W-A5-6: resumen del pedido en un panel lateral.
  const volver = document.getElementById('volver');
  const vuelta = volver.parentElement;
  volver.classList.add('ancho');
  const resumen = el('aside', { class: 'panel-lateral resumen', 'aria-label': 'Resumen del pedido' },
    el('p', { class: 'rotulo' }, 'Estado del pedido'),
    etiquetaEstado(p.estadoGlobal),
    el('dl', { class: 'datos' },
      fila('Fecha', formatearFecha(p.creadoEn)),
      fila('Marcas', p.subpedidos.length),
      fila('Total', formatearImporte(p.importeTotal), { class: 'total' })),
    volver);
  vuelta.remove();

  const linea = (l) => el('li', { class: 'linea' },
    el('span', { class: 'linea-datos' },
      el('span', { class: 'linea-nombre', title: l.varianteId }, l.producto),
      el('span', { class: 'linea-cantidad' }, `Talla ${l.talla} · ${l.color} · Cantidad: ${l.cantidad}`)),
    el('span', { class: 'linea-precio' },
      formatearImporte(l.precioCompra),
      el('small', {}, 'por unidad')));

  // RN-09: una tarjeta por marca con estado, importe, líneas e identificador.
  const tarjetas = p.subpedidos.map((s) => el('article', { class: 'tarjeta' },
    el('header', { class: 'tarjeta-cabecera' },
      el('h2', {}, s.marca),
      etiquetaEstado(s.estado)),
    ...[progreso(s.estado, s.marca)].filter(Boolean),
    el('ul', { class: 'lineas', 'aria-label': `Líneas de ${s.marca}` }, ...s.lineas.map(linea)),
    el('p', { class: 'tarjeta-total' },
      el('span', { class: 'referencia', title: s.id }, `Subpedido …${s.id.slice(-6)}`),
      el('span', {}, ...(typeof s.envio === 'number' ? [`Envío ${formatearImporte(s.envio)} · `] : []),
        'Importe ', el('strong', {}, formatearImporte(s.importe))))));

  // A4 · Fase 2: enlace al detalle con estados y cancelación (solo pedidos reales, no los de demostración)
  const enlace = p.demo ? [] : [el('p', {}, el('a', { href: `confirmacion-pedido.html?id=${encodeURIComponent(p.id)}` }, 'Ver estado y cancelar'))];
  contenido.replaceChildren(...enlace, el('div', { class: 'dos-columnas' },
    el('section', { class: 'tarjetas', 'aria-label': 'Subpedidos por marca' }, ...tarjetas), resumen));
}
