// W-A6-4 · RF-86 · RF-91: pedidos con filtros e historial de cada subpedido (solo lectura).
import { $, el, api, euros, fecha, fechaHora, celda, etiqueta, mostrar, prepararCabecera } from './gestion-comun.js';

prepararCabecera();

async function verHistorial(s, boton) {
  const r = await api('GET', `/api/operador/subpedidos/${encodeURIComponent(s.id)}/historial`);
  if (!r.ok) { mostrar($('error'), 'error', r.datos.mensaje); return; }
  $('titulo-historial').textContent = `Historial del subpedido ${r.datos.referencia}`;
  $('filas-historial').replaceChildren(...r.datos.historial.map((h) => el('tr', {},
    celda('Instante', fechaHora(h.instante)), celda('De', h.deEtiqueta), celda('A', h.aEtiqueta), celda('Por', h.por))));
  $('historial').hidden = false;
  $('titulo-historial').focus();
  boton.setAttribute('aria-expanded', 'true');
}

function fila(p) {
  const botones = p.subpedidos.map((s) => {
    const b = el('button', { type: 'button', class: 'enlace-boton', 'aria-label': `Historial del subpedido ${s.referencia} (${s.marca})` }, s.letra);
    b.addEventListener('click', () => verHistorial(s, b));
    return b;
  });
  const lista = el('span', { class: 'acciones' }, ...botones);
  return el('tr', {},
    celda('Pedido', p.numero), celda('Fecha', fecha(p.creadoEn)), celda('Importe', euros(p.importe), 'num'),
    celda('Estado', etiqueta(p.estadoGlobalEtiqueta)), celda('Subpedidos', lista));
}

async function cargar() {
  const q = new URLSearchParams(new FormData($('filtros')));
  for (const [k, v] of [...q]) if (!v) q.delete(k);
  const r = await api('GET', `/api/operador/pedidos?${q}`);
  if (!r.ok) { mostrar($('error'), 'error', r.datos.mensaje); return; }
  mostrar($('error'), 'error', '');
  $('filas').replaceChildren(...r.datos.pedidos.map(fila));
  $('tabla').hidden = !r.datos.pedidos.length;
  $('vacio').hidden = r.datos.pedidos.length > 0;
}
$('filtros').addEventListener('submit', (e) => { e.preventDefault(); cargar(); });
$('quitar-filtros').addEventListener('click', () => { $('filtros').reset(); cargar(); });
cargar();
