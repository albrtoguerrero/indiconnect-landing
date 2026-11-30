// W-A5-1 · UI1 · RF-73 · Estados I-01 / I-02
import { api } from './api.js';
import {
  TEXTOS, el, mostrarError, ocultar, limpiarErrores, mostrarErroresCampo, ocupado, montarContrasenas,
  montarValidacion, REGLAS,
} from './ui.js';

const form = document.getElementById('formulario');
const errorGlobal = document.getElementById('error-global');
montarContrasenas();
const comprobar = montarValidacion(form, {
  nombre: REGLAS.nombre, correo: REGLAS.correo, contrasena: REGLAS.contrasena,
});
form.nombre.focus();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(form);
  ocultar(errorGlobal);
  if (!comprobar()) return;
  ocupado(form, true);
  const r = await api('POST', '/api/cuentas', {
    nombre: form.nombre.value, correo: form.correo.value, contrasena: form.contrasena.value,
  });
  ocupado(form, false);

  if (r.ok) {
    // PROVISIONAL · pendiente PO: tras registrarse se redirige a «Iniciar sesión».
    location.assign('login.html?registrado=1');
    return;
  }
  // I-02: lo escrito se conserva.
  const { codigo, campos, mensaje } = r.error;
  if (codigo === 'E-02' && mostrarErroresCampo(form, campos, mensaje, { nombre: TEXTOS.sinNombre })) return;
  if (r.error.codigo === 'E-01') {
    mostrarError(errorGlobal, r.error.mensaje + ' ',
      el('a', { href: 'login.html' }, 'Iniciar sesión'), ' · ', el('a', { href: 'recuperar.html' }, 'Recuperar contraseña'));
  } else {
    mostrarError(errorGlobal, r.error.mensaje);
  }
  form.correo.focus();
});
