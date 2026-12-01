// Copia de src/checkout/dominio/validador.js de la aplicación.
// DOM2 · Validador de datos de contacto y dirección (RF-37 · RF-38 · RF-46 · RNF-20).
// Compone los mensajes de cada campo y el resumen «Revisa N campos» (U-14).
import { normalizarCorreo, correoValido } from './correo-checkout.js'; // mismo validador que el login

// PROVISIONAL (A3·RN-02, A3·RN-03, S-A3-06)
export const LIMITES = { nombre: 100, calle: 120, ciudad: 120 };
export const PAIS = 'España';
export const ORDEN_CAMPOS = ['nombre', 'correo', 'calle', 'ciudad', 'codigoPostal', 'pais'];

const MENSAJES = {
  nombre: { falta: 'Escribe tu nombre.', largo: `Escribe un nombre de ${LIMITES.nombre} caracteres como máximo.` },
  correo: { falta: 'Escribe un correo con formato nombre@dominio.', formato: 'Escribe un correo con formato nombre@dominio.' },
  calle: { falta: 'Escribe la calle y el número.', largo: `Escribe una calle de ${LIMITES.calle} caracteres como máximo.` },
  ciudad: { falta: 'Escribe la ciudad.', largo: `Escribe una ciudad de ${LIMITES.ciudad} caracteres como máximo.` },
  codigoPostal: { falta: 'Escribe un código postal válido.', formato: 'Escribe un código postal válido.' },
  pais: { formato: `Por ahora solo se envía a ${PAIS}.` },
};
// Frases para el resumen de errores («El correo no tiene formato válido y falta la ciudad.»)
const FRASES = {
  nombre: { falta: 'falta el nombre', largo: 'el nombre es demasiado largo' },
  correo: { falta: 'falta el correo', formato: 'el correo no tiene formato válido' },
  calle: { falta: 'falta la calle', largo: 'la calle es demasiado larga' },
  ciudad: { falta: 'falta la ciudad', largo: 'la ciudad es demasiado larga' },
  codigoPostal: { falta: 'falta el código postal', formato: 'el código postal no es válido' },
  pais: { formato: 'el país no es válido' },
};
const CAMPOS_CONTACTO = new Set(['nombre', 'correo']); // E-04; el resto, dirección → E-05

const texto = (v) => (typeof v === 'string' ? v.trim() : '');

// A3·RN-03 (PROVISIONAL): 5 cifras entre 01000 y 52999 (provincias españolas).
export function codigoPostalValido(cp) {
  return /^\d{5}$/.test(cp) && Number(cp) >= 1000 && Number(cp) <= 52999;
}

function juntar(frases) {
  const f = frases.length > 1 ? `${frases.slice(0, -1).join(', ')} y ${frases.at(-1)}` : frases[0];
  return `${f.charAt(0).toUpperCase()}${f.slice(1)}.`;
}

/**
 * Devuelve { ok, datos, errores, resumen }.
 * datos: valores limpios; errores: [{ campo, mensaje, codigo }] en el orden del formulario.
 */
export function validarContacto(entrada = {}) {
  const e = entrada && typeof entrada === 'object' ? entrada : {};
  const datos = {
    nombre: texto(e.nombre),
    correo: normalizarCorreo(e.correo),
    calle: texto(e.calle),
    ciudad: texto(e.ciudad),
    codigoPostal: texto(e.codigoPostal),
    pais: texto(e.pais) || PAIS, // país fijo
  };
  const fallos = {};
  // A3·RN-02
  if (!datos.nombre) fallos.nombre = 'falta';
  else if (datos.nombre.length > LIMITES.nombre) fallos.nombre = 'largo';
  if (!datos.correo) fallos.correo = 'falta';
  else if (!correoValido(datos.correo)) fallos.correo = 'formato';
  // A3·RN-03
  if (!datos.calle) fallos.calle = 'falta';
  else if (datos.calle.length > LIMITES.calle) fallos.calle = 'largo';
  if (!datos.ciudad) fallos.ciudad = 'falta';
  else if (datos.ciudad.length > LIMITES.ciudad) fallos.ciudad = 'largo';
  if (!datos.codigoPostal) fallos.codigoPostal = 'falta';
  else if (!codigoPostalValido(datos.codigoPostal)) fallos.codigoPostal = 'formato';
  if (datos.pais !== PAIS) fallos.pais = 'formato';

  const errores = ORDEN_CAMPOS.filter((c) => fallos[c]).map((campo) => ({
    campo,
    mensaje: MENSAJES[campo][fallos[campo]],
    codigo: CAMPOS_CONTACTO.has(campo) ? 'A3-E-04' : 'A3-E-05',
  }));
  const n = errores.length;
  return {
    ok: n === 0,
    datos,
    errores,
    resumen: n ? { titulo: `Revisa ${n} ${n === 1 ? 'campo' : 'campos'}`, detalle: juntar(errores.map((x) => FRASES[x.campo][fallos[x.campo]])) } : null,
  };
}
