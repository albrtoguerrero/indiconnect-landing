// Gráfico del recorrido de un subpedido: los cinco estados reales, con el actual marcado.
import { el } from './ui.js';

// Trazos de cada icono en un lienzo de 24 × 24.
const PASOS = [
  ['Pendiente', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3.5 2'],
  ['Confirmado', 'M4 12.5l5 5L20 6.5'],
  ['Preparado', 'M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8'],
  ['Enviado', 'M3 6h11v10H3ZM14 9h4l3 3v4h-7ZM7 16.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17 16.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z'],
  ['Entregado', 'M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10'],
];

const SVG = 'http://www.w3.org/2000/svg';

function icono(trazo) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const camino = document.createElementNS(SVG, 'path');
  camino.setAttribute('d', trazo);
  svg.append(camino);
  return svg;
}

// Devuelve null si el estado no está en el recorrido (cancelado o pedidos de demostración).
export function progreso(etiqueta, marca) {
  const actual = PASOS.findIndex(([nombre]) => nombre === etiqueta);
  if (actual < 0) return null;
  return el('ol', { class: 'progreso', 'aria-label': `Recorrido del subpedido de ${marca}` }, ...PASOS.map(([nombre, trazo], i) => {
    const paso = el('li', { class: i <= actual ? 'hecho' : 'pendiente' },
      el('span', { class: 'progreso-icono' }, icono(trazo)),
      el('span', { class: 'progreso-nombre' }, nombre),
      ...(i < actual ? [el('span', { class: 'solo-lector' }, ' (completado)')] : []));
    if (i === actual) paso.setAttribute('aria-current', 'step');
    return paso;
  }));
}
