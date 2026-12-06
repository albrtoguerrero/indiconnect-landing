// UI · W-A4-1: confirmación del pedido (RF-65). Lee GET /api/pedidos/{id}; textos con textContent (sin innerHTML).
import { el } from './ui.js';
import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';
import { consultarPedido } from './pedidos-demo.js';
import { cuentaVigente } from './servidor-demo.js';

const $ = (id) => document.getElementById(id);
const ESTADOS = { pendiente: 'Pendiente', confirmado: 'Confirmado', preparado: 'Preparado', enviado: 'Enviado', cancelado: 'Cancelado' };
prepararCabecera();

function subpedido(s) {
  const id = `sp-${s.referencia}`;
  return el('li', { class: 'subpedido', 'aria-labelledby': id },
    el('h3', { id }, s.marca.nombre),
    el('p', {}, `Subpedido ${s.referencia}`),
    el('p', {}, `Importe: ${formatearPrecio(s.importe)}`),
    el('p', {}, `Estado: ${ESTADOS[s.estado] ?? s.estado}`),
    el('details', {}, el('summary', {}, `Ver productos (${s.lineas.length})`),
      el('ul', {}, ...s.lineas.map((l) => el('li', {},
        `${l.nombre} (${l.talla}, ${l.color}) × ${l.cantidad} · ${formatearPrecio(l.precioCompra)}`)))));
}

// Copiar el número: portapapeles y, si no se puede, se selecciona el texto
async function copiar() {
  const n = $('numero').textContent;
  try {
    await navigator.clipboard.writeText(n);
    $('copiado').textContent = 'Número copiado.';
  } catch {
    const r = document.createRange();
    r.selectNodeContents($('numero'));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $('copiado').textContent = 'Selecciona y copia el número.';
  }
}

async function cargar() {
  const id = new URLSearchParams(location.search).get('id') ?? '';
  // Demostración: el pedido se lee de este navegador (pedidos-demo.js).
  const res = consultarPedido(id, cuentaVigente()?.correo ?? null);
  const p = res.datos;
  $('cargando').hidden = true;
  if (!res?.ok) {
    $('aviso').replaceChildren(el('p', {}, p?.mensaje ?? 'No hemos podido conectar. Inténtalo de nuevo.'),
      el('a', { class: 'boton', href: 'catalogo.html' }, 'Volver al catálogo'));
    return;
  }
  $('numero').textContent = p.numero;
  $('total').textContent = formatearPrecio(p.importeTotal);
  $('vendedor').textContent = p.vendedor;
  $('subpedidos').replaceChildren(...p.subpedidos.map(subpedido));
  // E-05: vuelve de un reintento con el pedido ya creado
  if (new URLSearchParams(location.search).get('repetido') === '1') {
    $('aviso-e05').replaceChildren(el('p', {}, 'Este pedido ya se había creado: te mostramos el mismo.'),
      el('a', { href: `confirmacion-pedido.html?id=${encodeURIComponent(p.id)}` }, 'Ver pedido'));
    $('aviso-e05').hidden = false;
  }
  $('pedido').hidden = false;
  $('titulo').focus();
}

$('copiar').addEventListener('click', copiar);
cargar();
