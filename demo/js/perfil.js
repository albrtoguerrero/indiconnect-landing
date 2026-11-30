// W-A5-4 · UI2 · RF-75 · Estado I-07
import { apiConSesion } from './api.js';
import {
  TEXTOS, montarMenu, mostrarError, mostrarEstado, ocultar, limpiarErrores, mostrarErroresCampo, ocupado,
  montarContrasenas, cerrarSesion, montarValidacion, REGLAS, mostrarErrorConReintento,
} from './ui.js';

montarMenu();
montarContrasenas();
const salir = document.getElementById('cerrar-sesion');
salir.addEventListener('click', () => cerrarSesion(salir));
const form = document.getElementById('formulario');
const errorGlobal = document.getElementById('error-global');
const estado = document.getElementById('estado');
const comprobar = montarValidacion(form, {
  nombre: REGLAS.nombre, correo: REGLAS.correo, contrasenaNueva: REGLAS.contrasenaOpcional,
});
let guardado = { nombre: '', correo: '' };

function restaurar() {
  form.nombre.value = guardado.nombre;
  form.correo.value = guardado.correo;
  form.contrasenaActual.value = '';
  form.contrasenaNueva.value = '';
  document.getElementById('ayuda-contrasenaNueva').classList.remove('cumplida');
}

const inicial = await apiConSesion('GET', '/api/perfil');
if (inicial.ok) {
  guardado = inicial.datos;
  restaurar();
  form.setAttribute('aria-busy', 'false');
} else {
  form.hidden = true;
  mostrarErrorConReintento(errorGlobal, inicial.error.mensaje);
}

document.getElementById('cancelar').addEventListener('click', () => {
  limpiarErrores(form);
  ocultar(errorGlobal, estado);
  restaurar();
  form.nombre.focus();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(form);
  ocultar(errorGlobal, estado);
  if (!comprobar()) return;
  const cuerpo = { nombre: form.nombre.value, correo: form.correo.value };
  if (form.contrasenaNueva.value) {
    cuerpo.contrasenaActual = form.contrasenaActual.value;
    cuerpo.contrasenaNueva = form.contrasenaNueva.value;
  }
  ocupado(form, true);
  const r = await apiConSesion('PUT', '/api/perfil', cuerpo);
  ocupado(form, false);

  if (r.ok) {
    guardado = r.datos;
    restaurar();
    mostrarEstado(estado, TEXTOS.guardado);
    return;
  }
  const { codigo, campos, mensaje } = r.error;
  const propios = codigo === 'E-02' ? { nombre: TEXTOS.sinNombre } : {};
  if (['E-02', 'CONTRASENA_ACTUAL', 'CORREO_EN_USO'].includes(codigo)
    && mostrarErroresCampo(form, campos, mensaje, propios)) return;
  // E-09: los datos anteriores se mantienen (también en pantalla).
  if (codigo === 'E-09') restaurar();
  mostrarError(errorGlobal, mensaje);
});
