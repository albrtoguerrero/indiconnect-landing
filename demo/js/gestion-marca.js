// W-A6-1 · RF-80 · RF-81: subpedidos de la marca y acción al siguiente estado (máquina de A4, AD-03).
import { $, el, api, euros, celda, etiqueta, mostrar, prepararCabecera } from './gestion-comun.js';

prepararCabecera();
const ACCION = { confirmado: 'Marcar confirmado', preparado: 'Marcar preparado', enviado: 'Marcar enviado', entregado: 'Marcar entregado' };

function fila(s) {
  let accion = '—';
  if (s.siguiente) {
    accion = el('button', { type: 'button', class: 'boton secundario' }, ACCION[s.siguiente]);
    accion.addEventListener('click', () => cambiar(s, s.siguiente, accion));
  }
  return el('tr', {},
    celda('Subpedido', s.referencia), celda('Pedido', s.numeroPedido), celda('Importe', euros(s.importe), 'num'),
    celda('Estado', etiqueta(s.estadoEtiqueta, `etiqueta-${s.estado}`)), celda('Acción', accion));
}

async function cambiar(s, estado, boton) {
  boton.disabled = true;
  mostrar($('aviso'), 'aviso', '');
  const r = await api('PATCH', `/api/subpedidos/${encodeURIComponent(s.id)}/estado`, { estado });
  await cargar();
  if (r.ok) { mostrar($('estado'), 'ok', `Subpedido ${s.referencia} actualizado.`); return; }
  // U-02 · E-03: el estado no cambia
  const extra = r.datos.codigo === 'A6-E-03' ? ' Las transiciones solo avanzan. El estado anterior se mantiene.' : '';
  mostrar($('aviso'), 'aviso', `${r.datos.mensaje}${extra}`);
}

async function cargar() {
  const q = new URLSearchParams(new FormData($('filtros')));
  for (const [k, v] of [...q]) if (!v) q.delete(k);
  const r = await api('GET', `/api/marca/subpedidos?${q}`);
  if (!r.ok) { mostrar($('aviso'), 'aviso', r.datos.mensaje); return; }
  $('nombre-marca').textContent = r.datos.marca;
  $('filas').replaceChildren(...r.datos.subpedidos.map(fila));
  $('tabla').hidden = !r.datos.subpedidos.length;
  $('vacio').hidden = r.datos.subpedidos.length > 0; // E-10
}

$('filtros').addEventListener('submit', (e) => { e.preventDefault(); mostrar($('estado'), 'ok', ''); cargar(); });
$('quitar-filtros').addEventListener('click', () => { $('filtros').reset(); cargar(); });
cargar();
