// Demostración: la «API» es un servidor simulado en este navegador (servidor-demo.js).
import { atender } from './servidor-demo.js';
import { olvidarComprador } from './checkout-demo.js';

export async function api(metodo, ruta, cuerpo) {
  const { status, datos } = await atender(metodo, ruta, cuerpo);
  if (metodo === 'DELETE' && ruta === '/api/sesion' && status < 400) olvidarComprador();
  return { ok: status < 400, status, datos, error: datos?.error };
}

// Marca sin datos personales: en este navegador se inició sesión y no se ha cerrado.
const MARCA = 'indiconnect-sesion-iniciada';

export function recordarSesion(si) {
  try {
    if (si) localStorage.setItem(MARCA, '1'); else localStorage.removeItem(MARCA);
  } catch { /* sin almacenamiento: se usa el aviso neutro */ }
}

function habiaSesion() {
  try { return localStorage.getItem(MARCA) === '1'; } catch { return false; }
}

// E-05 · I-11: sin sesión → login recordando el destino. «caducada» solo si llegó a haber una sesión.
function irALogin() {
  const motivo = habiaSesion() ? 'caducada' : 'requerida';
  recordarSesion(false);
  const destino = encodeURIComponent(location.pathname + location.search);
  location.assign(`login.html?${motivo}=1&destino=${destino}`);
}

// Para pantallas autenticadas: sin sesión válida, redirige y no devuelve nada.
export async function apiConSesion(metodo, ruta, cuerpo) {
  const r = await api(metodo, ruta, cuerpo);
  if (r.status === 401 && r.error?.codigo === 'E-05') {
    irALogin();
    return new Promise(() => {});
  }
  return r;
}
