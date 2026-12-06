// A6 · Componentes comunes del portal de marca y del panel del operador (RNF-47). Sin innerHTML con datos.
import { el } from './ui.js';
import { atenderGestion, cerrarInterna, rolActual } from './gestion-demo.js';
import { cuentaVigente } from './servidor-demo.js';

export const $ = (id) => document.getElementById(id);
export { el };

function leerCookie(nombre) {
  const par = document.cookie.split('; ').find((c) => c.startsWith(`${nombre}=`));
  return par ? decodeURIComponent(par.slice(nombre.length + 1)) : '';
}

// Demostración: la API de gestión se simula en este navegador (gestion-demo.js), con el mismo control de acceso
// por rol. E-02 → al login recordando la página; E-01 → página de acceso denegado, sin datos.
export async function api(metodo, ruta, cuerpo) {
  if (metodo === 'DELETE' && ruta === '/api/sesion') {
    cerrarInterna();
    return { ok: true, status: 204, datos: {} };
  }
  const cliente = Boolean(cuentaVigente());
  const r = atenderGestion(metodo, ruta, cuerpo, { clienteConSesion: cliente });
  if (r.status === 401) location.assign(`login.html?destino=${encodeURIComponent(location.pathname + location.search)}`);
  if (r.status === 403 && r.datos?.codigo === 'A6-E-01') location.replace(`acceso-denegado.html?rol=${rolActual(cliente)}`);
  return { ok: r.ok, status: r.status, datos: r.datos };
}

// Formato español: «1.240,00 €», «10,00 %», «2026-11-09 10:02»
export function euros(t) {
  const [e, d = '00'] = String(t).split('.');
  return `${e.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${d.padEnd(2, '0').slice(0, 2)} €`;
}
export const porcentaje = (t) => (t === null || t === undefined ? '—' : `${Number(t).toFixed(2).replace('.', ',')} %`);
export function fechaHora(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
export const fecha = (iso) => fechaHora(iso).slice(0, 10);

// Celda con su rótulo para la vista en tarjetas (móvil)
export const celda = (col, contenido, clase) => el('td', { 'data-col': col, ...(clase ? { class: clase } : {}) }, contenido);
export const etiqueta = (texto, clase = '') => el('span', { class: `etiqueta ${clase}` }, texto);

// Avisos con role status/alert (RNF-48), con icono y texto (no solo color)
export function mostrar(contenedor, tipo, texto) {
  const icono = tipo === 'ok' ? '✓ ' : tipo === 'error' ? '✕ ' : '! ';
  contenedor.replaceChildren(...(texto ? [el('span', { 'aria-hidden': 'true' }, icono), texto] : []));
}

// Error junto al campo (RNF-42)
export function errorCampo(input, texto) {
  const id = `error-${input.id}`;
  let p = document.getElementById(id);
  if (!texto) { input.removeAttribute('aria-invalid'); p?.remove(); return; }
  if (!p) { p = el('p', { id, class: 'error-campo' }); input.insertAdjacentElement('afterend', p); }
  p.textContent = `✕ ${texto}`;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', id);
}

// Cerrar sesión (A5)
export function prepararCabecera() {
  $('cerrar-sesion')?.addEventListener('click', async () => {
    await api('DELETE', '/api/sesion');
    location.assign('login.html');
  });
  const sinExtension = (ruta) => ruta.replace(/\.html$/, '');
  const actual = sinExtension(location.pathname);
  document.querySelectorAll('.menu-gestion a').forEach((a) => { if (sinExtension(a.pathname) === actual) a.setAttribute('aria-current', 'page'); });
}

// Diálogo con foco controlado, Escape y vuelta del foco al botón (RNF-39)
export function abrirDialogo({ titulo, texto, aceptar, alAceptar, origen }) {
  const fondo = $('fondo-dialogo');
  $('dialogo-titulo').replaceChildren(el('span', { 'aria-hidden': 'true' }, '! '), titulo);
  $('dialogo-texto').textContent = texto;
  const si = $('dialogo-si');
  const no = $('dialogo-no');
  si.textContent = aceptar;
  fondo.hidden = false;
  no.focus();
  const cerrar = () => {
    fondo.hidden = true;
    document.removeEventListener('keydown', teclas);
    si.onclick = null; no.onclick = null;
    if (origen && document.body.contains(origen)) origen.focus();
  };
  function teclas(e) {
    if (e.key === 'Escape') { e.preventDefault(); cerrar(); return; }
    if (e.key !== 'Tab') return;
    const lista = [si, no];
    const i = lista.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); lista[lista.length - 1].focus(); } else if (!e.shiftKey && i === lista.length - 1) { e.preventDefault(); lista[0].focus(); }
  }
  document.addEventListener('keydown', teclas);
  no.onclick = cerrar;
  si.onclick = async () => { si.disabled = true; await alAceptar(); si.disabled = false; cerrar(); };
}
