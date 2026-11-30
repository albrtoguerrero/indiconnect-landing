// Demostración: la «API» es un servidor simulado en este navegador (servidor-demo.js).
import { atender } from './servidor-demo.js';

export async function api(metodo, ruta, cuerpo) {
  const { status, datos } = await atender(metodo, ruta, cuerpo);
  return { ok: status < 400, status, datos, error: datos?.error };
}

// E-05 · I-11: sesión caducada → login recordando el destino.
function irALoginPorCaducidad() {
  const destino = encodeURIComponent(location.pathname + location.search);
  location.assign(`login.html?caducada=1&destino=${destino}`);
}

// Para pantallas autenticadas: si la sesión caducó, redirige y no devuelve nada.
export async function apiConSesion(metodo, ruta, cuerpo) {
  const r = await api(metodo, ruta, cuerpo);
  if (r.status === 401 && r.error?.codigo === 'E-05') {
    irALoginPorCaducidad();
    return new Promise(() => {});
  }
  return r;
}
