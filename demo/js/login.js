// W-A5-2 · UI1 · RF-74 · Estados I-03 / I-04 / I-05 / I-11
import { api, recordarSesion } from './api.js';
import {
  TEXTOS, mostrarError, mostrarEstado, ocultar, limpiarErrores, mostrarErroresCampo, ocupado,
  destinoSeguro, montarContrasenas, montarValidacion, REGLAS,
} from './ui.js';

const form = document.getElementById('formulario');
const errorGlobal = document.getElementById('error-global');
const estado = document.getElementById('estado');
const params = new URLSearchParams(location.search);

if (params.has('caducada')) mostrarError(errorGlobal, TEXTOS['E-05']); // I-11
else if (params.has('requerida')) mostrarError(errorGlobal, TEXTOS.requerida);
if (params.has('registrado')) mostrarEstado(estado, TEXTOS.registrado);
if (params.has('salida')) mostrarEstado(estado, TEXTOS.salida);
montarContrasenas();
const comprobar = montarValidacion(form, { correo: REGLAS.correo, contrasena: REGLAS.contrasena });
form.correo.focus();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  ocultar(errorGlobal, estado);
  limpiarErrores(form);
  // Una entrada incorrecta no llega al servidor ni cuenta como intento fallido.
  if (!comprobar()) return;
  ocupado(form, true);
  const r = await api('POST', '/api/sesion', { correo: form.correo.value, contrasena: form.contrasena.value });
  ocupado(form, false);

  if (r.ok) {
    recordarSesion(true);
    // W-A2-4: aviso breve en la página a la que se vuelve tras iniciar sesión
    try { if (r.datos?.carritoRecuperado) sessionStorage.setItem('ic-carrito-recuperado', '1'); } catch { /* sin almacenamiento */ }
    // A6 · RF-90: marca → /marca, operador → /operador (o la página de su rama que pedía antes de entrar)
    const rama = r.datos?.destino;
    if (rama) {
      const pedido = destinoSeguro(params.get('destino'));
      location.assign(pedido.startsWith(new URL(rama, location.href).href.replace(/\.html$/, '')) ? pedido : rama);
      return;
    }
    location.assign(destinoSeguro(params.get('destino')));
    return;
  }
  if (r.error.codigo === 'E-02' && mostrarErroresCampo(form, r.error.campos, r.error.mensaje)) return;
  // E-03 (I-04) y E-04 (I-05): mensaje genérico; no se indica qué dato falla.
  form.contrasena.value = '';
  mostrarError(errorGlobal, r.error.mensaje);
  form.contrasena.focus();
});
