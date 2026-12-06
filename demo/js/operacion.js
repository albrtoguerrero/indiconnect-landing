// W-A4-5 · RF-63 · CA-07 (ilustrativa, solo demo). Control de demo: PATCH /api/subpedidos/{id}/estado.
import { el } from './ui.js';
import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';
import { atenderPedidos } from './pedidos-demo.js';

const $ = (id) => document.getElementById(id);
prepararCabecera();
const porcentaje = (p) => `${String(p).replace(/\.00$/, '').replace('.', ',')} %`;

function fila(s) {
  const comision = s.comision === null ? '—' : `${formatearPrecio(s.comision)} (${porcentaje(s.porcentaje)})`;
  const celdas = [
    el('td', { 'data-col': 'Subpedido' }, s.referencia),
    el('td', { 'data-col': 'Marca' }, s.marca),
    el('td', { 'data-col': 'Importe', class: 'num' }, formatearPrecio(s.importe)),
    el('td', { 'data-col': 'Estado' }, el('span', { class: `etiqueta-estado estado-${s.estado}` }, s.estadoEtiqueta)),
    el('td', { 'data-col': 'Comisión', class: 'num' }, comision),
  ];
  if (s.siguientes.length) {
    const idSel = `sig-${s.id}`;
    const sel = el('select', { id: idSel, 'aria-label': `Nuevo estado de ${s.referencia}` }, ...s.siguientes.map((x) => el('option', { value: x.estado }, x.etiqueta)));
    const aplicar = el('button', { type: 'button', class: 'boton secundario' }, 'Aplicar');
    aplicar.addEventListener('click', () => cambiar(s, sel.value, sel.selectedOptions[0].textContent, aplicar));
    celdas.push(el('td', { 'data-col': 'Cambiar estado' },
      el('div', { class: 'control-estado' }, sel, aplicar)));
  } else {
    celdas.push(el('td', { 'data-col': 'Cambiar estado' }, '—'));
  }
  return el('tr', {}, ...celdas);
}

async function cambiar(s, estado, etiqueta, boton) {
  boton.disabled = true;
  $('error').replaceChildren();
  // Demostración: el estado se cambia en este navegador (pedidos-demo.js).
  const { ok, datos } = atenderPedidos('PATCH', `/api/subpedidos/${encodeURIComponent(s.id)}/estado`, null, { estado });
  const res = { ok };
  await cargar();
  if (res?.ok) $('estado').replaceChildren(el('p', { class: 'aviso-ok' }, `Subpedido ${s.referencia}: ahora «${etiqueta}».`));
  else $('error').replaceChildren(el('p', { class: 'aviso-error' }, datos?.mensaje ?? 'No hemos podido conectar. Inténtalo de nuevo.'));
}

async function cargar() {
  const lectura = atenderPedidos('GET', '/api/demo/operacion', null);
  const res = { ok: lectura.ok };
  const datos = lectura.datos;
  $('cargando').hidden = true;
  if (!res?.ok) { $('error').replaceChildren(el('p', { class: 'aviso-error' }, datos?.mensaje ?? 'No disponible.')); return; }
  $('filas').replaceChildren(...datos.subpedidos.map(fila));
  $('tabla').hidden = !datos.subpedidos.length;
  $('vacio').hidden = datos.subpedidos.length > 0;
}

cargar();
