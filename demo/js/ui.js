// Utilidades de interfaz compartidas (UI1–UI3).
import { api, recordarSesion } from './api.js';
import {
  CONTRASENA_MIN, CONTRASENA_MAX, nombreValido, correoValido, longitudContrasenaValida,
} from './validacion.js';

// Textos que la UI necesita sin pasar por la API (mismos que src/cuentas/dominio/errores.js).
export const TEXTOS = {
  'E-05': 'Tu sesión ha caducado. Inicia sesión para continuar.',
  'E-08': 'Aún no tienes pedidos.',
  // PROVISIONAL · pendiente PO: textos no definidos en la Vista 4
  requerida: 'Inicia sesión para continuar.',
  registrado: 'Cuenta creada. Ya puedes iniciar sesión.',
  guardado: 'Cambios guardados.',
  salida: 'Has cerrado sesión.',
  cerrando: 'Cerrando…',
  sinNombre: 'Escribe un nombre válido.',
  sinCorreo: 'Escribe tu correo.',
  sinContrasena: 'Escribe tu contraseña.',
  mayusculas: 'Bloq Mayús está activado.',
  // PROVISIONAL · pendiente PO: textos del estado vacío (W-A5-5) y del reintento.
  vacioDetalle: 'Cuando compres, tus pedidos aparecerán aquí.',
  reintentar: 'Reintentar',
  correoFormato: 'Escribe un correo electrónico válido.',
  contrasenaLongitud: `La contraseña debe tener entre ${CONTRASENA_MIN} y ${CONTRASENA_MAX} caracteres.`,
};

// Texto para cada motivo que devuelve el servidor en «campos».
const POR_MOTIVO = { formato: TEXTOS.correoFormato, longitud: TEXTOS.contrasenaLongitud };

// Cada regla devuelve el texto del error, o '' si el valor sirve.
const contrasena = (v) => {
  if (!v) return TEXTOS.sinContrasena;
  return longitudContrasenaValida(v) ? '' : TEXTOS.contrasenaLongitud;
};
export const REGLAS = {
  nombre: (v) => (nombreValido(v) ? '' : TEXTOS.sinNombre),
  correo: (v) => {
    if (!v.trim()) return TEXTOS.sinCorreo;
    return correoValido(v) ? '' : TEXTOS.correoFormato;
  },
  contrasena,
  contrasenaOpcional: (v) => (v ? contrasena(v) : ''),
};

// Crea un elemento con texto (nunca innerHTML con datos).
export function el(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos)) {
    if (k === 'class') nodo.className = v; else nodo.setAttribute(k, v);
  }
  for (const h of hijos) nodo.append(h instanceof Node ? h : String(h));
  return nodo;
}

const icono = (signo = '!') => el('span', { class: 'icono', 'aria-hidden': 'true', 'data-signo': signo });

// Error con icono y texto (no solo color).
export function mostrarError(contenedor, texto, ...extra) {
  contenedor.replaceChildren(icono('✕'), texto, ...extra);
  contenedor.hidden = false;
}

// Fallo al cargar una página: se explica y se ofrece volver a intentarlo.
export function mostrarErrorConReintento(contenedor, texto) {
  const boton = el('button', { type: 'button', class: 'reintentar' }, TEXTOS.reintentar);
  boton.addEventListener('click', () => location.reload());
  mostrarError(contenedor, `${texto} `, boton);
}

export function mostrarEstado(contenedor, texto, ...extra) {
  contenedor.replaceChildren(icono('✓'), texto, ...extra);
  contenedor.hidden = false;
}

export function ocultar(...nodos) {
  for (const n of nodos) if (n) n.hidden = true;
}

function marcarError(input, texto) {
  const p = document.getElementById(`error-${input.name}`);
  input.setAttribute('aria-invalid', 'true');
  p.replaceChildren(icono(), texto);
  p.hidden = false;
}

function quitarError(input) {
  const p = document.getElementById(`error-${input.name}`);
  input.removeAttribute('aria-invalid');
  p.hidden = true;
  p.textContent = '';
}

export function limpiarErrores(form) {
  for (const input of form.querySelectorAll('[aria-invalid]')) quitarError(input);
}

// E-02 y similares: error junto a cada campo y foco en el primero (RNF-42).
// Devuelve true si se pudo asociar algún error a un campo.
// «propios» permite un texto específico para un campo concreto.
export function mostrarErroresCampo(form, campos = {}, texto, propios = {}) {
  let primero;
  for (const nombre of Object.keys(campos)) {
    const input = form.elements[nombre];
    if (!input || !document.getElementById(`error-${nombre}`)) continue;
    marcarError(input, propios[nombre] ?? POR_MOTIVO[campos[nombre]] ?? texto);
    primero ??= input;
  }
  primero?.focus();
  return Boolean(primero);
}

// Mientras se pulsa un botón o enlace no se inserta ningún error: desplazaría el destino del clic.
let pulsandoControl = false;
let vigilandoPulsaciones = false;
function vigilarPulsaciones() {
  if (vigilandoPulsaciones) return;
  vigilandoPulsaciones = true;
  const soltar = () => { pulsandoControl = false; };
  document.addEventListener('pointerdown', (e) => {
    pulsandoControl = Boolean(e.target.closest?.('a, button'));
  }, true);
  document.addEventListener('click', soltar);
  document.addEventListener('keydown', soltar, true);
}

// Comprueba cada campo al salir de él y todos al enviar. Devuelve la comprobación del envío,
// que marca los campos incorrectos y responde si se puede enviar.
export function montarValidacion(form, reglas) {
  vigilarPulsaciones();
  for (const [nombre, regla] of Object.entries(reglas)) {
    const input = form.elements[nombre];
    const campo = input.closest('.campo');
    campo.addEventListener('focusout', (e) => {
      // Un campo vacío no se reclama hasta enviar.
      if (campo.contains(e.relatedTarget) || pulsandoControl || !input.value) return;
      const texto = regla(input.value);
      if (texto) marcarError(input, texto);
    });
    // La ayuda se marca como cumplida mientras el valor la satisface.
    const ayuda = document.getElementById(`ayuda-${nombre}`);
    const revisar = () => {
      ayuda?.classList.toggle('cumplida', Boolean(input.value) && !regla(input.value));
      if (input.hasAttribute('aria-invalid') && !regla(input.value)) quitarError(input);
    };
    input.addEventListener('input', revisar);
  }
  return () => {
    const errores = {};
    for (const [nombre, regla] of Object.entries(reglas)) {
      const texto = regla(form.elements[nombre].value);
      if (texto) errores[nombre] = texto;
    }
    return !mostrarErroresCampo(form, errores, '', errores);
  };
}

export function ocupado(form, si) {
  form.setAttribute('aria-busy', String(si));
  for (const b of form.querySelectorAll('button')) b.disabled = si;
}

// Botón «Mostrar / Ocultar» y aviso de mayúsculas en cada campo de contraseña.
export function montarContrasenas() {
  for (const input of document.querySelectorAll('input[type="password"]')) {
    const boton = el('button', { type: 'button', class: 'ver-contrasena', 'aria-controls': input.id });
    const aviso = el('p', { class: 'aviso-mayusculas', role: 'status' });
    aviso.hidden = true;
    const ver = (visible) => {
      input.type = visible ? 'text' : 'password';
      boton.textContent = visible ? 'Ocultar' : 'Mostrar';
      boton.setAttribute('aria-label', `${boton.textContent} contraseña`);
    };
    ver(false);
    boton.addEventListener('click', () => ver(input.type === 'password'));
    // Al enviar vuelve a ocultarse, para que el gestor de contraseñas la reconozca.
    input.form?.addEventListener('submit', () => ver(false));

    const revisarMayusculas = (e) => {
      const activo = Boolean(e.getModifierState?.('CapsLock'));
      if (aviso.hidden !== !activo) {
        aviso.textContent = activo ? TEXTOS.mayusculas : '';
        aviso.hidden = !activo;
      }
    };
    input.addEventListener('keydown', revisarMayusculas);
    input.addEventListener('keyup', revisarMayusculas);
    input.addEventListener('blur', () => { aviso.hidden = true; });

    const control = el('div', { class: 'control-contrasena' });
    input.replaceWith(control);
    control.append(input, boton);
    control.after(aviso);
  }
}

let canalSesion;

// RF-74 · Cierre de sesión. Es idempotente: si falla, la sesión puede seguir abierta y no se sale.
export async function cerrarSesion(boton) {
  const texto = boton.textContent;
  boton.disabled = true;
  boton.textContent = TEXTOS.cerrando;
  const r = await api('DELETE', '/api/sesion');
  if (r.ok) {
    recordarSesion(false);
    canalSesion?.postMessage('cerrada'); // avisa a las demás pestañas
    location.replace('login.html?salida=1');
    return;
  }
  boton.disabled = false;
  boton.textContent = texto;
  mostrarError(document.getElementById('error-global'), r.error.mensaje);
}

// Círculo con la inicial de la persona: indica arriba a la derecha que ha iniciado sesión (feedback del Hito 4).
// Convierte el enlace dado; el texto para lectores de pantalla dice quién es.
export function pintarAvatar(enlace, nombre) {
  const inicial = [...String(nombre ?? '').trim()][0]?.toLocaleUpperCase('es') ?? '•';
  enlace.classList.add('avatar-cuenta');
  enlace.title = nombre;
  enlace.replaceChildren(
    el('span', { 'aria-hidden': 'true' }, inicial),
    el('span', { class: 'solo-lector' }, `Mi cuenta · sesión iniciada como ${nombre}`));
}

// Menú de cuenta en toda pantalla autenticada: «Catálogo · Mis pedidos · Perfil · Carrito (N) · Cerrar sesión».
// El número del carrito lo rellena cabecera-carrito.js (RF-32).
export function montarMenu() {
  const nav = document.getElementById('menu-cuenta');
  if (!nav) return;
  const enlace = (href, texto) => {
    const a = el('a', { href }, texto);
    const sinExtension = (ruta) => ruta.replace(/\.html$/, '');
    if (sinExtension(location.pathname) === sinExtension(a.pathname)) a.setAttribute('aria-current', 'page');
    return el('li', {}, a);
  };
  const salir = el('button', { type: 'button', class: 'boton-salir' }, 'Cerrar sesión');
  salir.addEventListener('click', () => cerrarSesion(salir));
  const carrito = el('li', {}, el('a', { id: 'enlace-carrito', href: 'carrito.html' }, 'Carrito (', el('span', { id: 'contador-carrito' }, '0'), ')'));
  const salirItem = el('li', {}, salir);
  nav.replaceChildren(el('ul', {}, enlace('catalogo.html', 'Catálogo'), enlace('mis-pedidos.html', 'Mis pedidos'), enlace('favoritos.html', 'Favoritos'), enlace('perfil.html', 'Perfil'), carrito, salirItem));
  // El círculo con la inicial va a la derecha del todo, detrás de «Cerrar sesión».
  api('GET', '/api/perfil').then((r) => {
    if (!r.ok) return;
    const cuenta = el('a', { href: '/perfil' });
    pintarAvatar(cuenta, r.datos.nombre);
    salirItem.after(el('li', {}, cuenta));
  });

  if ('BroadcastChannel' in window) {
    canalSesion = new BroadcastChannel('indiconnect-sesion');
    canalSesion.addEventListener('message', () => location.replace('login.html?salida=1'));
  }
  // Con «Atrás» no debe reaparecer una página guardada con datos de una sesión ya cerrada.
  window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
}

export const formatearImporte = (centimos) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(centimos / 100);

export const formatearFecha = (iso) =>
  new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium' }).format(new Date(iso));

// Evita redirecciones abiertas: la ruta se resuelve como lo hará el navegador
// (que ignora tabuladores y saltos de línea) y debe quedarse en el mismo origen.
export function destinoSeguro(valor, origen = location.origin) {
  if (typeof valor === 'string' && valor.startsWith('/') && URL.canParse(valor, origen)) {
    const url = new URL(valor, origen);
    if (url.origin === origen) return url.href;
  }
  return 'mis-pedidos.html';
}

export function etiquetaEstado(texto) {
  return el('span', { class: 'etiqueta-estado', 'data-estado': texto }, texto);
}
