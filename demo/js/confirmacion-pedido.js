// UI1 · UI2 · W-A4-1 (confirmación), W-A4-3 (detalle con estados) y W-A4-4 (cancelación) · RF-59 · RF-60 · RF-65 · RF-67 · RF-68.
// Textos con textContent / el() (sin innerHTML). El diálogo no usa confirm() (RNF-39).
import { el } from './ui.js';
import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';
import { atenderPedidos } from './pedidos-demo.js';
import { cuentaVigente } from './servidor-demo.js';
import { progreso } from './progreso.js';

const $ = (id) => document.getElementById(id);
const E06 = 'Este subpedido ya está en preparación y no se puede cancelar.';
const ERROR_RED = 'No hemos podido conectar. Inténtalo de nuevo.';
const id = new URLSearchParams(location.search).get('id') ?? '';
const params = new URLSearchParams(location.search);
let pedido;
const enfocarTitulo = () => ($('titulo-detalle').hidden ? $('titulo-banner') : $('titulo-detalle')).focus();
prepararCabecera();

async function peticion(metodo, ruta) {
  // Demostración: el pedido y sus cancelaciones se leen y se guardan en este navegador (pedidos-demo.js).
  const r = atenderPedidos(metodo, ruta, cuentaVigente()?.correo ?? null);
  return { res: { ok: r.ok }, datos: r.datos };
}

// U-06: bloque por marca con estado en texto y, si se puede, «Cancelar subpedido» (RF-68)
function subpedido(s) {
  const idTitulo = `sp-${s.referencia}`;
  const hijos = [
    el('h3', { id: idTitulo }, s.marca.nombre),
    el('p', {}, `Subpedido ${s.referencia}`),
    el('p', {}, `Importe: ${formatearPrecio(s.importe)}`),
    el('p', {}, 'Estado: ', el('span', { class: `etiqueta-estado estado-${s.estado}` }, s.estadoEtiqueta)),
    ...[progreso(s.estadoEtiqueta, s.marca.nombre)].filter(Boolean),
    el('details', {}, el('summary', {}, `Ver productos (${s.lineas.length})`),
      el('ul', {}, ...s.lineas.map((l) => el('li', {},
        `${l.nombre} (${l.talla}, ${l.color}) × ${l.cantidad} · ${formatearPrecio(l.precioCompra)}`)))),
  ];
  if (s.cancelable) {
    const b = el('button', { type: 'button', class: 'boton secundario' }, 'Cancelar subpedido');
    b.addEventListener('click', () => abrirDialogo({ tipo: 'subpedido', s, origen: b }));
    hijos.push(b);
  }
  return el('li', { class: 'subpedido', 'aria-labelledby': idTitulo }, ...hijos);
}

function pintar(p) {
  pedido = p;
  $('numero').textContent = p.numero;
  $('estado-global').textContent = p.estadoGlobalEtiqueta; // U-07: derivado, solo lectura
  $('total').textContent = formatearPrecio(p.importeTotal); // U-08: importe histórico
  // S-A4-05: con algún subpedido cancelado se ve también el importe vigente
  const hayCancelados = p.subpedidos.some((s) => s.estado === 'cancelado');
  $('fila-vigente').hidden = !hayCancelados;
  $('vigente').textContent = formatearPrecio(p.importeVigente);
  $('vendedor').textContent = p.vendedor;
  $('titulo-detalle').textContent = `Pedido ${p.numero}`;
  $('subpedidos').classList.remove('recien'); // al repintar tras cancelar no se repite la entrada
  $('subpedidos').replaceChildren(...p.subpedidos.map(subpedido));
  $('cancelar-pedido').hidden = !p.subpedidos.some((s) => s.cancelable); // RF-67
}

// ---------- W-A4-4 · diálogo de cancelación ----------
let abierto = null;
const enfocables = () => [...$('dialogo').querySelectorAll('button:not([disabled])')];

function abrirDialogo({ tipo, s, origen }) {
  abierto = { tipo, s, origen };
  $('error-op').replaceChildren();
  if (tipo === 'subpedido') {
    $('dialogo-pregunta').textContent = `¿Cancelar el subpedido de la ${s.marca.nombre}?`;
    $('dialogo-texto').textContent = `Importe ${formatearPrecio(s.importe)}. Solo se puede cancelar antes de que la marca lo prepare. Se liberará el stock reservado.`;
    $('dialogo-resumen').replaceChildren(el('li', {},
      `${s.marca.nombre} · Importe ${formatearPrecio(s.importe)} · Estado ${s.estadoEtiqueta} · Subpedido ${s.referencia}`));
    $('dialogo-si').textContent = 'Cancelar subpedido';
  } else {
    // PROVISIONAL: texto adaptado para el pedido entero (RF-67)
    const cancelables = pedido.subpedidos.filter((x) => x.cancelable);
    const total = cancelables.reduce((t, x) => t + Math.round(Number(x.importe) * 100), 0);
    $('dialogo-pregunta').textContent = '¿Cancelar el pedido?';
    $('dialogo-texto').textContent = `Se cancelarán los subpedidos que aún no estén en preparación. Importe ${formatearPrecio((total / 100).toFixed(2))}. Se liberará el stock reservado.`;
    $('dialogo-resumen').replaceChildren(...cancelables.map((x) => el('li', {},
      `${x.marca.nombre} · Importe ${formatearPrecio(x.importe)} · Estado ${x.estadoEtiqueta} · Subpedido ${x.referencia}`)));
    $('dialogo-si').textContent = 'Cancelar pedido';
  }
  $('fondo-dialogo').hidden = false;
  $('dialogo-no').focus();
}

function cerrarDialogo() {
  if (!abierto) return;
  $('fondo-dialogo').hidden = true;
  const { origen } = abierto;
  abierto = null;
  // Al cerrar, el foco vuelve al botón que lo abrió (si ya no existe, al título)
  if (origen && document.body.contains(origen)) origen.focus(); else enfocarTitulo();
}

// Foco atrapado dentro del diálogo y Escape para cerrar (RNF-39)
document.addEventListener('keydown', (e) => {
  if (!abierto) return;
  if (e.key === 'Escape') { e.preventDefault(); cerrarDialogo(); return; }
  if (e.key !== 'Tab') return;
  const lista = enfocables();
  const i = lista.indexOf(document.activeElement);
  if (e.shiftKey && (i <= 0)) { e.preventDefault(); lista[lista.length - 1].focus(); }
  else if (!e.shiftKey && i === lista.length - 1) { e.preventDefault(); lista[0].focus(); }
});
$('fondo-dialogo').addEventListener('click', (e) => { if (e.target === $('fondo-dialogo')) cerrarDialogo(); });
$('dialogo-no').addEventListener('click', cerrarDialogo);

$('dialogo-si').addEventListener('click', async () => {
  const { tipo, s, origen } = abierto;
  const boton = $('dialogo-si');
  boton.disabled = true;
  boton.setAttribute('aria-busy', 'true');
  const ruta = tipo === 'subpedido' ? `/api/subpedidos/${encodeURIComponent(s.id)}/cancelacion` : `/api/pedidos/${encodeURIComponent(pedido.id)}/cancelacion`;
  const { res, datos } = await peticion('POST', ruta);
  boton.disabled = false;
  boton.removeAttribute('aria-busy');
  abierto.origen = res?.ok ? null : origen;
  cerrarDialogo();
  if (res?.ok) {
    pintar(datos); // I-05: estado «Cancelado», estado global e importe vigente actualizados
    $('estado-op').replaceChildren(el('p', { class: 'aviso-ok' }, tipo === 'subpedido'
      ? `Subpedido ${s.referencia} cancelado. Se ha liberado el stock reservado.`
      : 'Pedido cancelado. Se ha liberado el stock reservado de los subpedidos cancelados.'));
    enfocarTitulo();
    return;
  }
  // I-06 · E-06 (o error genérico)
  $('error-op').replaceChildren(el('p', { class: 'aviso-error' }, datos?.mensaje ?? (res ? E06 : ERROR_RED)));
  const nuevo = await peticion('GET', `/api/pedidos/${encodeURIComponent(pedido.id)}`);
  if (nuevo.res?.ok) pintar(nuevo.datos);
});
$('cancelar-pedido').addEventListener('click', () => abrirDialogo({ tipo: 'pedido', origen: $('cancelar-pedido') }));

// ---------- copiar número (U-02) ----------
$('copiar').addEventListener('click', async () => {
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
});

async function cargar() {
  const { res, datos } = await peticion('GET', `/api/pedidos/${encodeURIComponent(id)}`);
  $('cargando').hidden = true;
  if (!res?.ok) {
    $('aviso').replaceChildren(el('p', {}, datos?.mensaje ?? ERROR_RED), el('a', { class: 'boton', href: 'catalogo.html' }, 'Volver al catálogo'));
    return;
  }
  pintar(datos);
  // W-A4-1 justo después de crear el pedido; al volver más tarde, el detalle (W-A4-3)
  const recien = params.get('nuevo') === '1' || params.get('repetido') === '1';
  $('banner').hidden = !recien;
  $('subpedidos').classList.toggle('recien', recien);
  $('titulo-detalle').hidden = recien;
  if (params.get('repetido') === '1') { // E-05
    $('aviso-e05').replaceChildren(el('p', {}, 'Este pedido ya se había creado: te mostramos el mismo.'),
      el('a', { href: `confirmacion-pedido.html?id=${encodeURIComponent(datos.id)}` }, 'Ver pedido'));
    $('aviso-e05').hidden = false;
  }
  if (recien) history.replaceState(null, '', `${location.pathname}?id=${encodeURIComponent(id)}`); // al recargar se ve el detalle
  $('pedido').hidden = false;
  (recien ? $('titulo-banner') : $('titulo-detalle')).focus();
}

cargar();
