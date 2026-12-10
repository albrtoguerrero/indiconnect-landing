// W-A3-1 / W-A3-3 / W-A3-4 / W-A3-5 / W-A3-6 · Checkout de Fase 1 en dos pasos (UI1 y UI3).
// RF-36 · RF-37 · RF-38 · RF-40 · RF-41 · RF-42 · RF-44 · RF-45 · RF-46. Todo el texto con textContent (RNF-22).
import { el } from './ui.js';
import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';
import { pedirCarrito } from './cabecera-carrito.js';

prepararCabecera();
document.getElementById('entrar-checkout').href = `login.html?destino=${encodeURIComponent(location.pathname)}`;

const $ = (id) => document.getElementById(id);
const titulo = $('titulo-pago');
const anuncio = $('anuncio');
const aviso = $('aviso');
const cargando = $('cargando');
const pasos = { contacto: $('paso-contacto'), envio: $('paso-envio'), revision: $('paso-revision'), exito: $('paso-exito') };
const form = $('form-contacto');
const resumenErrores = $('resumen-errores');
const botonPagar = $('pagar');
const forzarFallo = $('forzar-fallo');

const CAMPOS = ['nombre', 'correo', 'calle', 'ciudad', 'codigoPostal'];
// PROVISIONAL: textos que no están en el catálogo de mensajes
const ERROR_RED = 'No hemos podido conectar. Inténtalo de nuevo.';
const RECHAZADO = 'El pago simulado ha sido rechazado. No se ha creado ningún pedido y no se ha realizado ningún cargo. Tu carrito se conserva.';

// Fase 2 (RF-39): tres pasos — contacto y entrega → envío → revisión y pago
const TITULOS = { contacto: 'Tramitar pedido · paso 1 de 3', envio: 'Tramitar pedido · paso 2 de 3', revision: 'Realizar pago · paso 3 de 3', exito: 'Pedido realizado' };

let checkout = null; // vista del servidor
let revisionMostrada; // huella de lo que se está revisando: se envía al pagar (RF-40)

// ---------- utilidades de interfaz ----------
const icono = (c) => el('span', { class: 'icono-aviso', 'aria-hidden': 'true' }, c);

function anunciar(texto) { anuncio.replaceChildren(texto ? el('span', {}, texto) : ''); }

function mostrarAviso(...contenido) {
  aviso.replaceChildren(el('div', { class: 'aviso-checkout' }, ...contenido));
}

function irA(paso) {
  for (const [nombre, seccion] of Object.entries(pasos)) seccion.hidden = nombre !== paso;
  titulo.textContent = TITULOS[paso] ?? 'Tramitar pedido';
  document.title = `${titulo.textContent} · IndiConnect`;
}

// ---------- validación en el navegador (al salir del campo). Manda el servidor. ----------
const CORREO = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // mismo criterio que el validador del login
const REGLAS = {
  nombre: (v) => (!v ? 'Escribe tu nombre.' : v.length > 100 ? 'Escribe un nombre de 100 caracteres como máximo.' : ''),
  correo: (v) => (!v || v.length > 254 || !CORREO.test(v) ? 'Escribe un correo electrónico válido.' : ''),
  calle: (v) => (!v ? 'Escribe la calle y el número.' : v.length > 120 ? 'Escribe una calle de 120 caracteres como máximo.' : ''),
  ciudad: (v) => (!v ? 'Escribe la ciudad.' : v.length > 120 ? 'Escribe una ciudad de 120 caracteres como máximo.' : ''),
  codigoPostal: (v) => (/^\d{5}$/.test(v) && Number(v) >= 1000 && Number(v) <= 52999 ? '' : 'Escribe un código postal válido.'),
};

function errorCampo(campo, mensaje, formulario = form) {
  const input = formulario.elements[campo];
  const p = $(`error-${campo}`);
  if (!input || !p) return;
  if (mensaje) {
    input.setAttribute('aria-invalid', 'true');
    p.replaceChildren(icono('✕ '), mensaje);
    p.hidden = false;
  } else {
    input.removeAttribute('aria-invalid');
    p.replaceChildren();
    p.hidden = true;
  }
}

// Al salir del campo. Si el foco va a «Continuar», se valida al enviar: pintar el error ahora movería el
// botón bajo el puntero y el clic se perdería. En los demás casos se pinta un instante después por lo mismo.
let enviandoContacto = false;
for (const campo of CAMPOS) {
  form.elements[campo].addEventListener('blur', (e) => {
    if (e.relatedTarget?.type === 'submit') return;
    setTimeout(() => { if (!enviandoContacto) errorCampo(campo, REGLAS[campo](form.elements[campo].value.trim())); }, 200);
  });
}

// U-14: resumen arriba + error junto a cada campo + foco en el primero; lo escrito se conserva.
function mostrarErrores(errores, resumen) {
  for (const c of CAMPOS) errorCampo(c, '');
  for (const e of errores) errorCampo(e.campo, e.mensaje);
  resumenErrores.replaceChildren(icono('✕ '), el('strong', {}, resumen.titulo), ' ', resumen.detalle);
  resumenErrores.hidden = false;
  form.elements[errores[0].campo]?.focus();
}

function rellenarFormulario(v) {
  form.elements.nombre.value = v.contacto?.nombre ?? form.elements.nombre.value;
  form.elements.correo.value = v.contacto?.correo ?? form.elements.correo.value;
  if (v.direccion) {
    form.elements.calle.value = v.direccion.calle;
    form.elements.ciudad.value = v.direccion.ciudad;
    form.elements.codigoPostal.value = v.direccion.codigoPostal;
  }
  form.elements.pais.value = v.pais ?? 'España';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  enviandoContacto = true;
  for (const c of CAMPOS) errorCampo(c, REGLAS[c](form.elements[c].value.trim()));
  const datos = Object.fromEntries(CAMPOS.map((c) => [c, form.elements[c].value]));
  datos.pais = form.elements.pais.value;
  if (!$('bloque-guardar').hidden && $('guardar-direccion').checked) datos.guardarDireccion = true; // RF-48 · A3·RN-12
  const boton = form.querySelector('button[type=submit]');
  boton.disabled = true;
  const r = await pedirCarrito('PUT', `/api/checkout/${checkout.id}/contacto`, datos);
  boton.disabled = false;
  enviandoContacto = false;
  if (cambiado(r.datos)) return;
  if (r.status === 400 && r.datos?.errores) return mostrarErrores(r.datos.errores, r.datos.resumen);
  if (!r.ok) return mostrarAviso(icono('✕ '), r.datos?.mensaje ?? ERROR_RED);
  resumenErrores.hidden = true;
  checkout = r.datos;
  await cargarEnvio(); // paso 2 de 3
});

// ---------- RF-47 · RF-48: invitado y direcciones guardadas ----------
$('como-invitado').addEventListener('click', () => {
  $('como-invitado').setAttribute('aria-pressed', 'true');
  anunciar('Compras como invitado: no necesitas cuenta.'); // PROVISIONAL
  form.elements.nombre.focus();
});

async function prepararCuenta() {
  // U-04: con sesión iniciada no se ofrece la compra como invitado
  $('bloque-invitado').hidden = !checkout.invitado;
  $('bloque-guardar').hidden = checkout.invitado;
  $('guardar-direccion').checked = false;
  if (checkout.invitado) return;
  const r = await pedirCarrito('GET', '/api/direcciones');
  const lista = r.ok ? r.datos.direcciones : [];
  $('bloque-guardadas').hidden = !lista.length;
  $('direcciones-guardadas').replaceChildren(el('option', { value: '' }, 'Escribir una dirección nueva'),
    ...lista.map((d) => el('option', { value: d.id }, `${d.calle}, ${d.ciudad} (${d.codigoPostal})`)));
  $('direcciones-guardadas').onchange = () => {
    const d = lista.find((x) => x.id === $('direcciones-guardadas').value);
    if (!d) return;
    // U-05: rellena el formulario (el checkout guardará su propia copia)
    form.elements.calle.value = d.calle;
    form.elements.ciudad.value = d.ciudad;
    form.elements.codigoPostal.value = d.codigoPostal;
    form.elements.pais.value = d.pais;
    anunciar('Dirección guardada aplicada al formulario.'); // PROVISIONAL
  };
}

// ---------- RF-39 · W-A3-2: envío por marca ----------
let envioActual = null;
// CR-58: el estándar sale gratis si la marca supera 40 €
const costeMetodo = (m) => (m.gratis ? `gratis (antes ${formatearPrecio(m.costeHabitual)}, más de 40 € en la marca)` : formatearPrecio(m.coste));
function grupoEnvio(g) {
  const idLeyenda = `envio-${g.marca.id}`;
  if (g.unico) {
    const m = g.metodos[0];
    return el('fieldset', { class: 'grupo-envio' }, el('legend', { id: idLeyenda }, g.marca.nombre),
      el('p', {}, `${m.nombre} ${costeMetodo(m)} · Entrega ${m.plazo.min} a ${m.plazo.max} días · único método disponible`));
  }
  return el('fieldset', { class: 'grupo-envio' }, el('legend', { id: idLeyenda }, g.marca.nombre),
    ...g.metodos.map((m) => {
      const id = `metodo-${m.id}`;
      const radio = el('input', { type: 'radio', id, name: `envio-${g.marca.id}`, value: m.id });
      radio.checked = m.id === g.elegido;
      radio.addEventListener('change', () => elegirEnvio());
      return el('div', { class: 'opcion-envio' }, radio,
        el('label', { for: id }, `Envío ${m.nombre.toLowerCase()} ${costeMetodo(m)} · Entrega ${m.plazo.min} a ${m.plazo.max} días`));
    }));
}

function pintarEnvio(v) {
  envioActual = v;
  $('grupos-envio').replaceChildren(...v.marcas.map(grupoEnvio));
  $('envio-total').textContent = v.envioTotal === null ? 'No disponible' : formatearPrecio(v.envioTotal);
  $('continuar-envio').disabled = v.envioNoDisponible.length > 0;
  if (v.envioNoDisponible.length) avisoSinEnvio(v.envioNoDisponible); // E-06: el pago queda bloqueado
}

async function elegirEnvio() {
  // «Envío total» se recalcula en el servidor al cambiar cualquier opción
  const selecciones = envioActual.marcas.map((g) => ({
    marcaId: g.marca.id,
    metodoEnvioId: g.unico ? g.metodos[0].id : (document.querySelector(`input[name="envio-${g.marca.id}"]:checked`)?.value ?? g.elegido),
  }));
  const r = await pedirCarrito('PUT', `/api/checkout/${checkout.id}/envio`, { selecciones });
  if (!r.ok) return mostrarAviso(icono('✕ '), r.datos?.mensaje ?? ERROR_RED);
  const foco = document.activeElement?.id;
  pintarEnvio(r.datos);
  if (foco) $(foco)?.focus();
  $('estado-envio').textContent = `Envío total: ${formatearPrecio(r.datos.envioTotal)}`;
}

async function cargarEnvio() {
  const r = await pedirCarrito('GET', `/api/checkout/${checkout.id}/envio`);
  if (!r.ok) return avisoError(r.datos);
  aviso.replaceChildren();
  irA('envio');
  pintarEnvio(r.datos);
  titulo.focus();
}
$('form-envio').addEventListener('submit', (e) => { e.preventDefault(); cargarRevision(); });
$('volver-envio').addEventListener('click', () => { irA('contacto'); form.elements.nombre.focus(); });
$('cambiar-envio').addEventListener('click', () => cargarEnvio());

// ---------- RF-43 · U-10: aceptación de las condiciones ----------
let versionVigente = null;
$('aceptar-condiciones').addEventListener('change', async () => {
  const caja = $('aceptar-condiciones');
  if (!caja.checked) {
    // al desmarcarla se desactiva Pagar (I-05)
    botonPagar.disabled = true;
    $('motivo-pagar').textContent = 'Acepta las condiciones de compra para poder pagar.';
    return;
  }
  caja.disabled = true;
  const r = await pedirCarrito('POST', `/api/checkout/${checkout.id}/aceptacion`, { version: versionVigente });
  caja.disabled = false;
  if (!r.ok) { caja.checked = false; return mostrarAviso(icono('! '), r.datos?.mensaje ?? ERROR_RED); }
  await cargarRevision({ enfocar: false });
  caja.focus();
});
$('panel-condiciones').addEventListener('toggle', async () => {
  if (!$('panel-condiciones').open || $('texto-condiciones').textContent) return;
  const r = await pedirCarrito('GET', '/api/checkout/condiciones');
  $('texto-condiciones').replaceChildren(el('p', {}, r.ok ? `Versión ${r.datos.version}. ${r.datos.texto}` : ERROR_RED));
});

// ---------- avisos que bloquean: E-01, E-02, E-03, E-06 ----------
function avisoPrecios(cambios) {
  const confirmar = el('button', { type: 'button', class: 'boton' }, 'Confirmar y continuar');
  confirmar.addEventListener('click', async () => {
    confirmar.disabled = true;
    const r = await pedirCarrito('POST', `/api/checkout/${checkout.id}/confirmar-precios`);
    if (cambiado(r.datos)) return;
    if (!r.ok) { confirmar.disabled = false; return mostrarAviso(icono('✕ '), r.datos?.mensaje ?? ERROR_RED); }
    aviso.replaceChildren();
    checkout = r.datos;
    anunciar('Precios confirmados.'); // PROVISIONAL
    continuar();
  });
  mostrarAviso(...cambios.map((c) => el('p', {}, icono('! '), c.mensaje, ' ',
    el('span', { class: 'precios' }, `Antes ${formatearPrecio(c.anterior)} · ahora ${formatearPrecio(c.nuevo)}`))), confirmar);
}

function avisoSinEnvio(lista) {
  mostrarAviso(...lista.map((x) => el('p', {}, icono('✕ '), x.mensaje)), el('a', { class: 'boton', href: 'carrito.html' }, 'Volver al carrito'));
}

// Errores al iniciar o revisar: carrito vacío o sin stock.
function avisoError(datos) {
  if (datos?.codigo === 'A3-E-01') {
    irA(null); // sin artículos no queda nada que revisar
    return aviso.replaceChildren(el('div', { class: 'vacio' },
      el('p', {}, datos.mensaje), el('a', { class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo')));
  }
  if (datos?.codigo === 'A3-E-02') {
    return mostrarAviso(el('p', {}, icono('✕ '), datos.mensaje), el('a', { class: 'boton', href: 'carrito.html' }, 'Volver al carrito'));
  }
  return mostrarAviso(el('p', {}, icono('✕ '), datos?.mensaje ?? ERROR_RED));
}

// ---------- paso 2: revisión y pago ----------
function bloque(b) {
  const id = `marca-${b.marca.id}`;
  return el('section', { class: 'bloque-marca', 'aria-labelledby': id },
    el('h2', { id }, b.marca.nombre),
    el('ul', { class: 'lineas-resumen' }, ...b.lineas.map((l) => el('li', {},
      el('span', {}, `${l.nombre} (${l.talla}, ${l.color}) × ${l.cantidad}`),
      el('span', { class: 'importe' }, formatearPrecio(l.importe))))),
    el('p', { class: 'envio-marca' }, b.envio === null ? 'Envío no disponible'
      : `Envío ${b.envioGratis ? 'gratis' : formatearPrecio(b.envio)} · Entrega ${b.plazo.min} a ${b.plazo.max} días`),
    el('p', { class: 'subtotal-marca' }, `Subtotal ${formatearPrecio(b.subtotal)}`),
    el('a', { href: 'carrito.html', class: 'editar' }, `Editar el carrito (${b.marca.nombre})`));
}

function pintarRevision(r) {
  $('bloques').replaceChildren(...r.marcas.map(bloque));
  // A4: el control de la demo ofrece las marcas de este carrito
  const sel = $('forzar-marca');
  const elegida = sel.value;
  sel.replaceChildren(el('option', { value: '' }, 'Ninguna'), ...r.marcas.map((b) => el('option', { value: b.marca.id }, b.marca.nombre)));
  sel.value = r.marcas.some((b) => b.marca.id === elegida) ? elegida : '';
  const dato = (t, v, clase) => el('div', clase ? { class: clase } : {}, el('dt', {}, t), el('dd', {}, v === null ? 'No disponible' : formatearPrecio(v)));
  $('totales').replaceChildren(
    dato('Subtotal de productos', r.resumen.subtotalProductos),
    dato('Envío total', r.resumen.envioTotal),
    dato('Total', r.resumen.total, 'total'));
  $('vendedor').textContent = r.textoVendedor; // CA-06 · U-09
  const editar = el('button', { type: 'button', class: 'enlace-boton' }, 'editar');
  editar.addEventListener('click', () => { irA('contacto'); form.elements.nombre.focus(); });
  // RF-37: antes de pagar se ven la dirección completa y el contacto.
  $('entrega').replaceChildren(
    `Entrega en: ${r.direccion.calle}, ${r.direccion.codigoPostal} ${r.direccion.ciudad}`, el('br'),
    `Contacto: ${r.contacto.nombre} · ${r.contacto.correo} (`, editar, ')');
  revisionMostrada = r.revision;
  $('enlace-condiciones').replaceChildren(r.condicionesCompra
    ? el('a', { href: r.condicionesCompra.enlace, target: '_blank', rel: 'noopener' }, `Condiciones de compra (versión ${r.condicionesCompra.version}, se abren en otra pestaña)`)
    : '');
  // W-A3-4 · CA-A3-09: el interruptor solo existe en la demo
  $('modo-demo').hidden = !r.modoDemo;
  $('pago-rechazado').hidden = true;
  botonPagar.hidden = false;
  // RF-39: el total puede ser mayor que el del carrito si se elige otro envío (PROVISIONAL)
  $('notas-envio').replaceChildren(...(r.notasEnvio ?? []).map((n) => el('li', {}, el('span', { 'aria-hidden': 'true' }, 'i '), n)));
  // RF-43: casilla según la aceptación de la versión vigente
  versionVigente = r.condicionesCompra?.version ?? null;
  $('aceptar-condiciones').checked = Boolean(r.condicionesCompra?.aceptadas);
  botonPagar.disabled = !r.puedePagar;
  botonPagar.textContent = 'Realizar pago';
  // I-05 · E-07: el motivo va junto al botón
  $('motivo-pagar').textContent = r.puedePagar ? '' : (r.motivoNoPagar ?? 'Revisa los avisos de arriba antes de pagar.');
}

async function cargarRevision({ enfocar = true } = {}) {
  const r = await pedirCarrito('GET', `/api/checkout/${checkout.id}/resumen`);
  if (!r.ok) return cambiado(r.datos) || avisoError(r.datos);
  if (r.datos.estado === 'pagado') return mostrarExito(r.datos.pago?.mensaje, r.datos.pago?.pedido);
  if (!r.datos.contactoCompleto) { irA('contacto'); return; }
  irA('revision');
  pintarRevision(r.datos);
  if (r.datos.preciosCambiados.length) avisoPrecios(r.datos.preciosCambiados);
  else if (r.datos.envioNoDisponible.length) avisoSinEnvio(r.datos.envioNoDisponible);
  if (enfocar) titulo.focus();
}

// RF-65: con cuenta, el pedido queda guardado y se ofrece verlo en «Mis pedidos».
function mostrarExito(mensaje, pedido) {
  aviso.replaceChildren();
  formTarjeta.reset(); // la tarjeta simulada no se conserva
  $('mensaje-exito').textContent = mensaje;
  $('ver-pedidos').hidden = !pedido?.guardado;
  $('volver-catalogo').className = pedido?.guardado ? 'boton secundario' : 'boton';
  irA('exito');
  titulo.focus();
}

// W-A3-4: aviso U-12 visible solo con el interruptor activado
forzarFallo.addEventListener('change', () => { $('aviso-demo').hidden = !forzarFallo.checked; });

// U-11 · RF-41 · A3·RN-08: una clave nueva por intento; botón desactivado mientras se procesa (RA-01).
async function pagar() {
  const clave = crypto.randomUUID();
  const cuerpo = { revision: revisionMostrada };
  const demo = !$('modo-demo').hidden;
  if (demo && forzarFallo.checked) cuerpo.forzarFallo = true;
  if (demo && $('forzar-marca').value) cuerpo.forzarRechazoMarca = $('forzar-marca').value;
  $('marca-rechazo').hidden = true;
  $('pago-rechazado').hidden = true;
  botonPagar.hidden = false;
  botonPagar.disabled = true;
  botonPagar.textContent = 'Procesando…'; // I-07
  botonPagar.setAttribute('aria-busy', 'true');
  anunciar('Procesando el pago…');
  // Demostración: el pago se simula en este navegador (checkout-demo.js).
  const res = await pedirCarrito('POST', `/api/checkout/${checkout.id}/pago`, { ...cuerpo, clave });
  const datos = res.datos;
  botonPagar.removeAttribute('aria-busy');
  // U-13: el interruptor se desactiva tras un intento (el fallo forzado afecta a un solo intento)
  forzarFallo.checked = false;
  $('aviso-demo').hidden = true;
  $('forzar-marca').value = ''; // el control vuelve a «Ninguna» tras cada intento

  // A4 · W-A4-1: pedido creado → página de confirmación
  if (res?.ok && datos?.pedido?.id) {
    location.assign(`confirmacion-pedido.html?id=${encodeURIComponent(datos.pedido.id)}${datos.pedido.yaExistia ? '&repetido=1' : '&nuevo=1'}`);
    return;
  }
  if (res?.ok) { anunciar(''); return mostrarExito(datos.mensaje); }
  // A4 · W-A4-2 · E-02: una marca no confirma → nada confirmado, carrito conservado, sin cargo
  if (datos?.codigo === 'A4-E-02') return mostrarMarcaRechazo(datos);
  // E-03 / E-04 (y repetir un pago anulado): mismo bloque con el mensaje genérico y «Reintentar»
  if (['A4-E-03', 'A4-E-04', 'A3-ANULADO'].includes(datos?.codigo)) return mostrarMarcaRechazo(datos);
  if (res?.status === 402) {
    // W-A3-6 · I-08 · U-15
    anunciar('');
    const panel = $('pago-rechazado');
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', pagar);
    panel.replaceChildren(
      el('p', {}, icono('✕ '), RECHAZADO),
      ...(datos?.codigo === 'A3-E-10' ? [el('p', {}, datos.mensaje)] : []),
      el('div', { class: 'acciones' }, reintentar, el('a', { class: 'boton secundario', href: 'carrito.html' }, 'Volver al carrito')));
    panel.hidden = false;
    botonPagar.hidden = true;
    botonPagar.textContent = 'Realizar pago';
    reintentar.focus();
    return;
  }
  if (datos?.codigo === 'A3-E-07') { // E-07: sin aceptación vigente
    await cargarRevision({ enfocar: false });
    $('aceptar-condiciones').focus();
    return;
  }
  if (res?.status === 409 && datos?.codigo === 'A3-E-09') {
    anunciar(datos.mensaje);
    setTimeout(cargarRevision, 2000);
    return;
  }
  botonPagar.textContent = 'Reintentar';
  botonPagar.disabled = false;
  anunciar('');
  if (cambiado(datos)) return;
  if (datos?.codigo === 'A3-E-01') return avisoError(datos);
  if (datos?.codigo === 'A3-E-03') { await cargarRevision(); return; }
  if (datos?.codigo === 'A3-CAMBIO') {
    await cargarRevision(); // primero el total nuevo, después el motivo
    if (!pasos.revision.hidden) mostrarAviso(icono('! '), datos.mensaje);
    return;
  }
  mostrarAviso(icono('✕ '), datos?.mensaje ?? ERROR_RED);
}
// ---------- tarjeta simulada ----------
// Se valida solo en el navegador y nunca se envía: el servidor recibe únicamente el importe (RNF-29).
const formTarjeta = $('form-tarjeta');
const CAMPOS_TARJETA = ['titular', 'numero', 'caducidad', 'cvc'];
const soloCifras = (v) => v.replace(/[^0-9]/g, '');

function luhn(cifras) {
  let suma = 0;
  [...cifras].reverse().forEach((c, i) => {
    let n = Number(c);
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
    suma += n;
  });
  return suma % 10 === 0;
}

const REGLAS_TARJETA = {
  titular: (v) => (v.trim() ? '' : 'Escribe el nombre del titular.'),
  numero: (v) => {
    const c = soloCifras(v);
    return c.length >= 13 && c.length <= 19 && luhn(c) ? '' : 'Escribe un número de tarjeta válido.';
  },
  caducidad: (v) => {
    const m = /^(0[1-9]|1[0-2])\/([0-9]{2})$/.exec(v.trim());
    if (!m) return 'Escribe la caducidad como MM/AA.';
    return new Date(2000 + Number(m[2]), Number(m[1]), 1) > new Date() ? '' : 'La tarjeta está caducada.';
  },
  cvc: (v) => (/^[0-9]{3,4}$/.test(v) ? '' : 'Escribe 3 o 4 cifras.'),
};

// Formato al escribir: el número en grupos de 4 y la caducidad con la barra.
formTarjeta.elements.numero.addEventListener('input', (e) => {
  e.target.value = (soloCifras(e.target.value).slice(0, 19).match(/.{1,4}/g) ?? []).join(' ');
});
formTarjeta.elements.caducidad.addEventListener('input', (e) => {
  const c = soloCifras(e.target.value).slice(0, 4);
  e.target.value = c.length > 2 ? `${c.slice(0, 2)}/${c.slice(2)}` : c;
});
for (const campo of CAMPOS_TARJETA) {
  formTarjeta.elements[campo].addEventListener('blur', () => {
    const v = formTarjeta.elements[campo].value;
    if (v) errorCampo(campo, REGLAS_TARJETA[campo](v), formTarjeta);
  });
  // Un error ya mostrado se revisa al escribir, para que desaparezca en cuanto el campo sea válido.
  formTarjeta.elements[campo].addEventListener('input', () => {
    const input = formTarjeta.elements[campo];
    if (input.hasAttribute('aria-invalid')) errorCampo(campo, REGLAS_TARJETA[campo](input.value), formTarjeta);
  });
}

// ---------- método de pago (CR-37) ----------
// Bizum y PayPal son simulados: no piden ningún dato ni se conectan con nadie. Solo la tarjeta tiene formulario.
const NOTAS_METODO = {
  bizum: 'Bizum simulado: no se pide tu teléfono ni se conecta con tu banco. No se cobra nada.',
  paypal: 'PayPal simulado: no se abre PayPal ni se pide ninguna cuenta. No se cobra nada.',
};
const metodoElegido = () => document.querySelector('input[name="metodo"]:checked').value;
$('metodo-pago').addEventListener('change', () => {
  const nota = NOTAS_METODO[metodoElegido()] ?? '';
  formTarjeta.hidden = Boolean(nota);
  $('nota-metodo').textContent = nota;
  $('nota-metodo').hidden = !nota;
  if (nota) formTarjeta.reset(); // la tarjeta simulada no se conserva
});

// «Realizar pago»: con tarjeta, primero se comprueba; si falta algo, el foco va al primer campo.
botonPagar.addEventListener('click', () => {
  if (metodoElegido() !== 'tarjeta') { anunciar(''); pagar(); return; }
  const errores = CAMPOS_TARJETA.map((c) => [c, REGLAS_TARJETA[c](formTarjeta.elements[c].value)]);
  for (const [c, m] of errores) errorCampo(c, m, formTarjeta);
  const primero = errores.find(([, m]) => m);
  if (primero) {
    anunciar('Revisa los datos de la tarjeta.');
    formTarjeta.elements[primero[0]].focus();
    return;
  }
  anunciar('');
  pagar();
});

// W-A4-2: una fila por marca (E-02) o el mensaje genérico (E-03/E-04); Reintentar usa una clave nueva
function mostrarMarcaRechazo(datos) {
  anunciar('');
  const panel = $('marca-rechazo');
  const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
  reintentar.addEventListener('click', pagar);
  const marcas = datos.marcas ?? [];
  const fallo = marcas.find((m) => !m.confirmo);
  panel.replaceChildren(
    ...(fallo
      ? [el('p', { class: 'titulo-rechazo' }, icono('✕ '), `La ${fallo.marca} no ha podido confirmar su parte`),
        el('p', {}, 'No se ha confirmado ninguna y tu carrito se conserva. No se ha realizado ningún cargo.')]
      : [el('p', { class: 'titulo-rechazo' }, icono('✕ '), datos.mensaje)]),
    ...(marcas.length ? [el('ul', { class: 'filas-marcas' }, ...marcas.map((m) => el('li', {},
      el('span', {}, m.marca),
      el('span', { class: m.confirmo ? 'revertido' : 'no-confirma' }, m.confirmo ? 'Sin confirmar (revertido)' : '✕ No ha confirmado'))))] : []),
    el('div', { class: 'acciones' }, reintentar, el('a', { class: 'boton secundario', href: 'carrito.html' }, 'Volver al carrito')));
  panel.hidden = false;
  botonPagar.hidden = true;
  botonPagar.textContent = 'Pagar';
  reintentar.focus();
}

// ---------- inicio: P1 ----------
function continuar() {
  if (checkout.estado === 'pagado' || checkout.estado === 'cerrado') return mostrarExito(checkout.pago?.mensaje);
  prepararCuenta(); // RF-47 · RF-48: invitado o cuenta, también si hay que confirmar precios
  if (checkout.preciosCambiados.length) { irA(checkout.contactoCompleto ? 'revision' : 'contacto'); return avisoPrecios(checkout.preciosCambiados); }
  if (checkout.envioNoDisponible.length) avisoSinEnvio(checkout.envioNoDisponible);
  rellenarFormulario(checkout);
  if (checkout.contactoCompleto) return cargarRevision();
  irA('contacto');
}

async function iniciar() {
  const r = await pedirCarrito('POST', '/api/checkout');
  cargando.hidden = true;
  if (!r.ok) return avisoError(r.datos);
  // Otro checkout (cierre de sesión, otra cuenta): no se arrastra lo escrito en el anterior.
  if (checkout && checkout.id !== r.datos.id) form.reset();
  checkout = r.datos;
  continuar();
}

// Oculta lo que se veía y vuelve a pedirlo todo al servidor.
function recargar() {
  anunciar('');
  aviso.replaceChildren();
  resumenErrores.hidden = true;
  irA(null);
  cargando.hidden = false;
  return iniciar();
}

// El checkout ya no es el que se está viendo (pagado o cerrado desde otra pestaña): se vuelve a leer.
function cambiado(datos) {
  if (datos?.codigo !== 'E-06' && datos?.codigo !== 'A3-PAGADO') return false;
  recargar();
  return true;
}

// Al volver con «Atrás», el navegador puede mostrar la página tal como la guardó, con un total o un carrito
// antiguos. Se oculta y se vuelve a pedir al servidor; lo escrito sin enviar se conserva.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) recargar();
});

iniciar();
