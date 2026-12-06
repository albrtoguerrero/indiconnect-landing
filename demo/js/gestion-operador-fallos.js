// W-A6-6 · RF-89 · CA-14: intentos de pedido revertidos.
import { $, el, api, fechaHora, celda, etiqueta, mostrar, prepararCabecera } from './gestion-comun.js';

prepararCabecera();
const r = await api('GET', '/api/operador/fallos');
if (!r.ok) mostrar($('error'), 'error', r.datos.mensaje);
else {
  $('filas').replaceChildren(...r.datos.fallos.map((f) => el('tr', {},
    celda('Instante', fechaHora(f.instante)), celda('Pedido pretendido', f.pedidoPretendido), celda('Marca', f.marca),
    celda('Causa', f.causa), celda('Estado', etiqueta(`↺ ${f.estado}`)))));
  $('tabla').hidden = !r.datos.fallos.length;
  $('vacio').hidden = r.datos.fallos.length > 0;
}
