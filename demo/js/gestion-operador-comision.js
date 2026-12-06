// W-A6-5 · RF-87 · RF-88: comisión acumulada y ventas por marca; barras hechas con HTML y CSS (S-A6-06).
import { $, el, api, euros, celda, mostrar, prepararCabecera } from './gestion-comun.js';

prepararCabecera();

async function cargar() {
  const q = new URLSearchParams(new FormData($('filtros')));
  for (const [k, v] of [...q]) if (!v) q.delete(k);
  const r = await api('GET', `/api/operador/ventas?${q}`);
  if (!r.ok) { mostrar($('error'), 'error', r.datos.mensaje); return; }
  const marcas = r.datos.marcas;
  $('filas').replaceChildren(...marcas.map((m) => el('tr', {},
    celda('Marca', m.nombre), celda('Subpedidos', String(m.subpedidos), 'num'), celda('Ventas', euros(m.ventas), 'num'),
    celda('Comisión acumulada', el('span', {}, euros(m.comisionAcumulada),
      ...(m.subpedidosSinComision ? [el('br'), el('small', {}, `${m.subpedidosSinComision} sin comisión calculada`)] : [])), 'num'))));
  const max = Math.max(1, ...marcas.map((m) => Number(m.ventas)));
  $('barras').replaceChildren(...marcas.map((m) => {
    const barra = el('span', { class: 'barra' }, euros(m.ventas));
    barra.style.width = `${Math.max(4, (Number(m.ventas) / max) * 100)}%`; // CSSOM: permitido por la CSP
    return el('li', {}, el('span', {}, m.nombre), barra);
  }));
}
$('filtros').addEventListener('submit', (e) => { e.preventDefault(); cargar(); });
$('quitar-filtros').addEventListener('click', () => { $('filtros').reset(); cargar(); });
cargar();
