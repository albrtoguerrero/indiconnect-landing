// W-A5-3 · UI1 · RF-76 · Estado I-06
import { api } from './api.js';
import {
  el, mostrarError, mostrarEstado, ocultar, limpiarErrores, mostrarErroresCampo, ocupado, montarContrasenas,
  montarValidacion, REGLAS,
} from './ui.js';

montarContrasenas();

const errorGlobal = document.getElementById('error-global');
const estado = document.getElementById('estado');
const pasoSolicitar = document.getElementById('paso-solicitar');
const pasoGuardar = document.getElementById('paso-guardar');
const formSolicitar = document.getElementById('form-solicitar');
const formGuardar = document.getElementById('form-guardar');
const cajaDemo = document.getElementById('enlace-demo');
const enlaceDemo = document.getElementById('enlace-demo-url');
const comprobarSolicitud = montarValidacion(formSolicitar, { correo: REGLAS.correo });
const comprobarNueva = montarValidacion(formGuardar, { contrasenaNueva: REGLAS.contrasena });

// El token llega en el fragmento (#token=…), que nunca se envía al servidor.
const tokenActual = () => new URLSearchParams(location.hash.slice(1)).get('token');

function mostrarPaso() {
  ocultar(errorGlobal, estado, cajaDemo);
  const conToken = Boolean(tokenActual());
  pasoSolicitar.hidden = conToken;
  pasoGuardar.hidden = !conToken;
  formGuardar.hidden = false;
  (conToken ? formGuardar.contrasenaNueva : formSolicitar.correo).focus();
}
window.addEventListener('hashchange', mostrarPaso);
mostrarPaso();

formSolicitar.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(formSolicitar);
  ocultar(errorGlobal, estado, cajaDemo);
  if (!comprobarSolicitud()) return;
  ocupado(formSolicitar, true);
  const r = await api('POST', '/api/recuperacion', { correo: formSolicitar.correo.value });
  ocupado(formSolicitar, false);

  if (!r.ok) {
    if (!mostrarErroresCampo(formSolicitar, r.error.campos, r.error.mensaje)) mostrarError(errorGlobal, r.error.mensaje);
    return;
  }
  // Mensaje uniforme exista o no la cuenta (RN-07).
  mostrarEstado(estado, r.datos.mensaje);
  if (r.datos.enlaceDemo) {
    enlaceDemo.href = r.datos.enlaceDemo;
    cajaDemo.hidden = false;
  }
});

formGuardar.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(formGuardar);
  ocultar(errorGlobal, estado);
  if (!comprobarNueva()) return;
  ocupado(formGuardar, true);
  const r = await api('PUT', `/api/recuperacion/${encodeURIComponent(tokenActual())}`, {
    contrasenaNueva: formGuardar.contrasenaNueva.value,
  });
  ocupado(formGuardar, false);

  if (r.ok) {
    history.replaceState(null, '', 'recuperar.html');
    formGuardar.hidden = true;
    mostrarEstado(estado, r.datos.mensaje + ' ', el('a', { href: 'login.html' }, 'Iniciar sesión'));
    return;
  }
  if (r.error.codigo === 'E-02' && mostrarErroresCampo(formGuardar, r.error.campos, r.error.mensaje)) return;
  if (r.error.codigo === 'E-06') {
    formGuardar.hidden = true;
    mostrarError(errorGlobal, r.error.mensaje + ' ', el('a', { href: 'recuperar.html' }, 'Pedir un enlace nuevo'));
    return;
  }
  mostrarError(errorGlobal, r.error.mensaje);
});
