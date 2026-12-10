// W-A2-2 · UI1 · Pantalla de carrito (RF-20 … RF-31). Estados I-02 e I-06, errores E-02, E-03, E-07 y E-08.
import { el } from './ui.js';
import { formatearPrecio, imagen, prepararCabecera } from './catalogo-comun.js';
import { pedirCarrito, actualizarContador } from './cabecera-carrito.js';
import { api } from './api.js';

prepararCabecera();

const contenido = document.getElementById('contenido');
const cargando = document.getElementById('cargando');
const anuncio = document.getElementById('anuncio');

const TEXTOS = {
  'E-03': 'Escribe una cantidad entera mayor que 0.',
  'E-06': 'Tu carrito está vacío.',
  'E-07': 'No hemos podido guardar tu carrito. Lo que ves no ha cambiado.',
  'E-08': 'Las condiciones de esta marca no están disponibles ahora.',
  // PROVISIONAL: confirmaciones no definidas en el catálogo de mensajes
  cantidad: 'Cantidad actualizada.',
  quitado: 'Artículo quitado del carrito.',
  vaciado: 'Carrito vaciado.',
  movido: 'Movido a favoritos.',
  noMovido: 'No hemos podido moverlo a favoritos. Sigue en tu carrito.',
  sinFavoritos: 'Los favoritos son solo para cuentas de cliente.',
};

const plazoTexto = (p) => (p ? `Llega en ${p.min}–${p.max} días` : TEXTOS['E-08']);
const precio = (v) => (v === null ? 'No disponible' : formatearPrecio(v));

// Aviso general con icono y texto, nunca solo color (RNF-48).
function anunciar(texto, tipo = 'ok') {
  anuncio.className = `anuncio aviso-${tipo}`;
  anuncio.setAttribute('role', tipo === 'ok' ? 'status' : 'alert');
  anuncio.replaceChildren(el('span', { class: 'icono-aviso', 'aria-hidden': 'true' }, tipo === 'ok' ? '✓' : '!'), texto);
}

// Recoloca el foco tras repintar (mismo control de la misma línea, si sigue existiendo).
function enfocar(selector) {
  const destino = selector && contenido.querySelector(selector);
  // «−» queda deshabilitado al llegar a 1: el foco pasa al campo de esa línea.
  if (destino?.disabled) contenido.querySelector(`[data-linea="${destino.dataset.linea}"][data-control="campo"]`)?.focus();
  else destino?.focus();
}

// Llama a la API y, si sale bien, repinta con el carrito recalculado por el servidor (A2·AD-02).
let ocupado = false;
function bloquear(si) {
  ocupado = si;
  contenido.setAttribute('aria-busy', String(si));
  for (const b of contenido.querySelectorAll('button')) {
    if (si) { b.dataset.estabaDeshabilitado = String(b.disabled); b.disabled = true; }
    else { b.disabled = b.dataset.estabaDeshabilitado === 'true'; delete b.dataset.estabaDeshabilitado; }
  }
}

async function operar(metodo, ruta, cuerpo, { exito, foco, alFallar } = {}) {
  if (ocupado) return false; // RNF-10: doble clic → una sola petición
  const activo = document.activeElement;
  bloquear(true);
  const r = await pedirCarrito(metodo, ruta, cuerpo);
  if (r.ok) ocupado = false; // pintar() sustituye los botones
  else bloquear(false);
  if (!r.ok) {
    // La línea o el carrito ya no existen (cambiado o pagado en otra pestaña): se vuelve a leer.
    if (r.status === 404) { await cargar(); return false; }
    if (document.activeElement === document.body && activo?.isConnected) activo.focus();
    const mensaje = r.datos?.mensaje ?? TEXTOS['E-07'];
    if (alFallar) alFallar(mensaje); else anunciar(mensaje, 'error');
    return false;
  }
  pintar(r.datos);
  actualizarContador(r.datos.numeroArticulos);
  if (exito) anunciar(exito);
  enfocar(foco);
  return true;
}

// U-04 · RF-21: selector de cantidad con − y +, campo con etiqueta y error junto al campo.
function selectorCantidad(linea) {
  const idCampo = `cantidad-${linea.id}`;
  const idError = `error-${linea.id}`;
  const error = el('p', { id: idError, class: 'error-cantidad', role: 'alert' });
  const campo = el('input', {
    id: idCampo, type: 'text', inputmode: 'numeric', autocomplete: 'off', value: String(linea.cantidad),
    'aria-describedby': idError, 'data-linea': linea.id, 'data-control': 'campo',
  });
  const mostrarError = (mensaje) => {
    campo.setAttribute('aria-invalid', 'true');
    error.replaceChildren(el('span', { 'aria-hidden': 'true' }, '! '), mensaje);
    campo.value = String(linea.cantidad); // E-02 / E-03: se conserva la cantidad anterior
  };
  const cambiar = (nueva, control) => operar('PATCH', `/api/carrito/lineas/${linea.id}`, { cantidad: nueva }, {
    exito: TEXTOS.cantidad,
    foco: `[data-linea="${linea.id}"][data-control="${control}"]`,
    alFallar: mostrarError,
  });

  // Valida al salir del campo (U-04). E-03 se comprueba antes de llamar al servidor.
  campo.addEventListener('change', () => {
    const texto = campo.value.trim();
    if (!/^\d+$/.test(texto) || Number(texto) <= 0) return mostrarError(TEXTOS['E-03']);
    if (Number(texto) !== linea.cantidad) cambiar(Number(texto), 'campo');
  });
  campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') campo.dispatchEvent(new Event('change')); });

  const menos = el('button', { type: 'button', class: 'boton-cantidad', 'aria-label': `Quitar una unidad de ${linea.nombre}`, 'data-linea': linea.id, 'data-control': 'menos' }, '−');
  const mas = el('button', { type: 'button', class: 'boton-cantidad', 'aria-label': `Añadir una unidad de ${linea.nombre}`, 'data-linea': linea.id, 'data-control': 'mas' }, '+');
  menos.disabled = linea.cantidad <= 1; // para llegar a 0 se usa «Quitar»
  menos.addEventListener('click', () => cambiar(linea.cantidad - 1, 'menos'));
  mas.addEventListener('click', () => cambiar(linea.cantidad + 1, 'mas'));

  return el('div', { class: 'cantidad' },
    el('label', { for: idCampo }, 'Cantidad'),
    el('div', { class: 'cantidad-controles' }, menos, campo, mas),
    error);
}

// RF-33: crea el favorito del producto y, solo si queda guardado, retira la línea. Exige cuenta (A1·S-A1-02).
async function moverAFavoritos(linea, boton) {
  if (ocupado) return;
  boton.disabled = true;
  const r = await api('PUT', `/api/favoritos/${encodeURIComponent(linea.productoId)}`);
  boton.disabled = false;
  if (r.status === 401) {
    location.assign(`login.html?requerida=1&destino=${encodeURIComponent(location.pathname)}`);
    return;
  }
  if (!r.ok) {
    anunciar(r.status === 403 ? TEXTOS.sinFavoritos : TEXTOS.noMovido, 'error');
    return;
  }
  await operar('DELETE', `/api/carrito/lineas/${linea.id}`, undefined, { exito: TEXTOS.movido, foco: '#titulo-carrito' });
}

function filaLinea(linea) {
  const mover = el('button', { type: 'button', class: 'enlace-boton', 'aria-label': `Mover ${linea.nombre} a favoritos` }, 'Mover a favoritos');
  mover.addEventListener('click', () => moverAFavoritos(linea, mover));
  const quitar = el('button', { type: 'button', class: 'enlace-boton', 'aria-label': `Quitar ${linea.nombre} del carrito` }, 'Quitar');
  quitar.addEventListener('click', () => operar('DELETE', `/api/carrito/lineas/${linea.id}`, undefined, {
    exito: TEXTOS.quitado, foco: '#titulo-carrito',
  }));
  // U-10 · RF-26 · RF-27: aviso de línea con icono, texto y borde (no modifica el carrito, A2·AD-05)
  const avisos = [];
  if (linea.aviso === 'no_disponible') {
    avisos.push(el('p', { class: 'aviso-linea no-disponible' }, el('span', { 'aria-hidden': 'true' }, '✕ '), 'No disponible'));
    if (linea.causa === 'stock_insuficiente') {
      const ajustar = el('button', { type: 'button', class: 'enlace-boton' }, `Ajustar a ${linea.maximo}`);
      ajustar.addEventListener('click', () => operar('PATCH', `/api/carrito/lineas/${linea.id}`, { cantidad: linea.maximo }, { exito: TEXTOS.cantidad, foco: `#cantidad-${linea.id}` }));
      avisos.push(el('p', { class: 'aviso-linea-detalle' }, `Solo quedan ${linea.maximo} unidades de este artículo. `, ajustar));
    }
  } else if (linea.aviso === 'precio_cambiado') {
    avisos.push(el('p', { class: 'aviso-linea precio-cambiado' }, el('span', { 'aria-hidden': 'true' }, '! '), `Antes ${formatearPrecio(linea.precioAnterior)}`));
  }
  const claseAviso = linea.aviso === 'no_disponible' ? ' linea-no-disponible' : linea.aviso === 'precio_cambiado' ? ' linea-precio-cambiado' : '';
  return el('li', { class: `linea${claseAviso}` },
    imagen(linea.imagen ? { ruta: linea.imagen.ruta, texto_alternativo: linea.imagen.textoAlternativo } : { ruta: null, texto_alternativo: linea.nombre }, 'imagen-linea'),
    el('div', { class: 'linea-info' },
      el('a', { href: `producto.html?id=${linea.productoId}`, class: 'linea-nombre' }, linea.nombre),
      el('p', { class: 'linea-detalle' }, `Talla ${linea.talla} · ${linea.color}`),
      el('p', { class: 'linea-detalle' }, `${formatearPrecio(linea.precio)} / unidad`), ...avisos),
    selectorCantidad(linea),
    el('div', { class: 'linea-importe' },
      el('span', { class: 'importe' }, formatearPrecio(linea.importe)),
      mover,
      quitar));
}

// U-03 · RF-20 · RF-23 · RF-28 · RF-29: bloque por marca, idéntico para todas (RNF-47).
function bloqueMarca(b) {
  const idTitulo = `marca-${b.marca.id}`;
  return el('section', { class: 'bloque-marca', 'aria-labelledby': idTitulo },
    el('h2', { id: idTitulo }, b.marca.nombre),
    el('ul', { class: 'lineas' }, ...b.lineas.map(filaLinea)),
    el('dl', { class: 'bloque-totales' },
      el('div', {}, el('dt', {}, 'Subtotal'), el('dd', {}, formatearPrecio(b.subtotal))),
      el('div', {}, el('dt', {}, 'Envío'), el('dd', {}, b.envioGratis ? 'Gratis' : precio(b.envio))),
      el('div', {}, el('dt', {}, 'Entrega'), el('dd', {}, plazoTexto(b.plazo)))),
    // CR-58: envío estándar gratis por marca a partir de 40 € (más de 40,00 €)
    ...(b.faltaEnvioGratis ? [el('p', { class: 'nota-envio-gratis' }, `Te faltan ${formatearPrecio(b.faltaEnvioGratis)} en ${b.marca.nombre} para el envío gratis (más de 40 €).`)] : []),
    ...(b.envioGratis ? [el('p', { class: 'nota-envio-gratis' }, `Envío estándar gratis en ${b.marca.nombre}: superas los 40 €.`)] : []));
}

// U-08 · RF-30: condiciones de todas las marcas presentes, junto al total.
function panelCondiciones(marcas) {
  return el('section', { class: 'panel-condiciones', 'aria-labelledby': 'titulo-condiciones' },
    el('h2', { id: 'titulo-condiciones' }, 'Condiciones de las marcas'),
    el('ul', {}, ...marcas.map((b) => el('li', {},
      el('strong', {}, b.marca.nombre),
      b.condiciones
        ? el('span', {}, `Envío ${b.envioGratis ? 'gratis' : formatearPrecio(b.envio)} · ${plazoTexto(b.plazo)}. ${b.condiciones.devolucion}`)
        : el('span', { class: 'sin-condiciones' }, TEXTOS['E-08'])))));
}

// U-09 · RF-31: vaciar con confirmación dentro de la página (sin confirm()).
function zonaVaciar() {
  const boton = el('button', { type: 'button', class: 'boton secundario boton-vaciar', 'aria-expanded': 'false', 'aria-controls': 'confirmar-vaciar' }, 'Vaciar carrito');
  const vaciar = el('button', { type: 'button', class: 'boton boton-peligro' }, 'Vaciar');
  const cancelar = el('button', { type: 'button', class: 'boton secundario' }, 'Cancelar');
  const panel = el('div', { id: 'confirmar-vaciar', class: 'confirmar-vaciar', role: 'group', 'aria-labelledby': 'pregunta-vaciar' },
    el('p', { id: 'pregunta-vaciar' }, '¿Vaciar el carrito?'), el('div', { class: 'acciones' }, vaciar, cancelar));
  panel.hidden = true;
  const abrir = (si) => {
    panel.hidden = !si;
    boton.setAttribute('aria-expanded', String(si));
    (si ? cancelar : boton).focus();
  };
  boton.addEventListener('click', () => abrir(panel.hidden));
  cancelar.addEventListener('click', () => abrir(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });
  vaciar.addEventListener('click', () => operar('DELETE', '/api/carrito', undefined, { exito: TEXTOS.vaciado, foco: '#ir-catalogo' }));
  return el('div', { class: 'zona-vaciar' }, boton, panel);
}

// U-07 · RF-23 · RF-29: resumen recalculado por el servidor.
function resumen(c) {
  const r = c.resumen;
  const filas = [
    el('div', {}, el('dt', {}, 'Subtotal de productos'), el('dd', {}, formatearPrecio(r.subtotalProductos))),
    el('div', {}, el('dt', {}, 'Envío total'), el('dd', {}, precio(r.envioTotal))),
    el('div', { class: 'total' }, el('dt', {}, 'Total'), el('dd', {}, precio(r.total))),
  ];
  const aviso = r.condicionesCompletas ? []
    : [el('p', { class: 'aviso-total' }, el('span', { 'aria-hidden': 'true' }, '! '), `${TEXTOS['E-08']} El total no se puede calcular todavía.`)];
  return el('aside', { class: 'columna-resumen', 'aria-label': 'Resumen del carrito' },
    el('section', { class: 'panel-resumen', 'aria-labelledby': 'titulo-resumen' },
      el('h2', { id: 'titulo-resumen' }, 'Resumen'),
      el('dl', { class: 'datos' }, ...filas),
      ...aviso,
      // E-04: con líneas no disponibles «Tramitar pedido» se desactiva, con su nota
      ...(r.puedePagar
        ? [el('a', { class: 'boton ancho ir-pagar', href: 'checkout.html' }, 'Tramitar pedido')] // lleva a /checkout: datos de entrega y, después, el pago
        : [el('button', { type: 'button', class: 'boton ancho ir-pagar', disabled: '', 'aria-describedby': 'nota-no-pagar' }, 'Tramitar pedido'),
          el('p', { id: 'nota-no-pagar', class: 'nota-pago' }, 'Tramitar se activa cuando no queden líneas no disponibles.')]),
      el('p', { class: 'nota-pago' }, 'Pago simulado: no se cobra nada ni se usan datos reales.')),
    panelCondiciones(c.marcas),
    zonaVaciar());
}

// W-A2-3 (E-04, E-05) y W-A2-4 (U-11): avisos arriba del carrito, con icono y texto
function avisosCarrito(c) {
  const todas = c.marcas.flatMap((b) => b.lineas);
  const avisos = [];
  if (c.recuperado) {
    avisos.push(el('div', { class: 'aviso-arriba arriba-info', role: 'status' },
      el('p', {}, el('span', { 'aria-hidden': 'true' }, 'i '), 'Hemos recuperado tu carrito. Se ha unido el carrito de tu sesión anterior con el actual. Revisa las cantidades.'),
      ...(c.recuperado.recortes ?? []).map((x) => el('p', {}, `Solo quedan ${x.final} unidades de ${x.nombre}: hemos dejado ${x.final} en lugar de ${x.pedida}.`))));
  }
  for (const l of todas.filter((x) => x.aviso === 'no_disponible')) {
    avisos.push(el('p', { class: 'aviso-arriba arriba-error', role: 'alert' }, el('span', { 'aria-hidden': 'true' }, '✕ '),
      ...(l.causa === 'stock_insuficiente'
        ? [el('strong', {}, l.nombre), `: solo quedan ${l.maximo} unidades de este artículo. Ajusta la cantidad para poder pagar.`]
        : [el('strong', {}, l.nombre), ' ya no está disponible. Quítala o elige otra talla para poder pagar.'])));
  }
  for (const l of todas.filter((x) => x.aviso === 'precio_cambiado')) {
    avisos.push(el('p', { class: 'aviso-arriba arriba-precio', role: 'status' }, el('span', { 'aria-hidden': 'true' }, '! '),
      'El precio de ', el('strong', {}, l.nombre), ` ha cambiado. Antes ${formatearPrecio(l.precioAnterior)} · ahora ${formatearPrecio(l.precioActual)}. El total ya refleja el nuevo precio.`));
  }
  return avisos;
}

function pintar(c) {
  if (!c.marcas.length) {
    // I-06 · E-06: sin «Ir a pagar»
    contenido.replaceChildren(el('div', { class: 'vacio carrito-vacio' },
      el('p', { id: 'titulo-carrito', tabindex: '-1' }, TEXTOS['E-06']),
      el('a', { id: 'ir-catalogo', class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo')));
    return;
  }
  contenido.replaceChildren(
    ...avisosCarrito(c),
    el('p', { id: 'titulo-carrito', class: 'solo-lector', tabindex: '-1' }, `${c.numeroArticulos} ${c.numeroArticulos === 1 ? 'artículo' : 'artículos'} de ${c.marcas.length} ${c.marcas.length === 1 ? 'marca' : 'marcas'}`),
    el('div', { class: 'carrito-cuerpo' },
      el('div', { class: 'columna-bloques' }, ...c.marcas.map(bloqueMarca)),
      resumen(c)));
}

async function cargar() {
  cargando.hidden = false;
  const r = await pedirCarrito('GET', '/api/carrito');
  cargando.hidden = true;
  if (!r.ok) {
    // E-07 al leer: aviso y reintento, sin datos a medias
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', cargar);
    contenido.replaceChildren(el('div', { class: 'vacio' }, el('p', {}, TEXTOS['E-07']), reintentar));
    return;
  }
  pintar(r.datos);
  actualizarContador(r.datos.numeroArticulos, { anunciar: false });
}

// Al volver con «Atrás» a una página guardada: se descarta lo que se veía y se vuelve a leer.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  anuncio.replaceChildren();
  contenido.replaceChildren();
  cargar();
});

cargar();
