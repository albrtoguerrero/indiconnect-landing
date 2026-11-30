// Reglas de entrada que las pantallas comprueban antes de enviar. El servidor las repite
// (RNF-20): src/cuentas/dominio/correo.js y validacion.js. Sin DOM, para poder probarlas.

// PROVISIONAL · pendiente PO. Deben coincidir con PASSWORD_MIN_LENGTH y PASSWORD_MAX_LENGTH.
export const CONTRASENA_MIN = 8;
export const CONTRASENA_MAX = 64;

const NOMBRE_CORREO = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const ETIQUETA = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
const EXTENSION = /^([a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;

export function nombreValido(valor) {
  const longitud = valor.trim().length;
  return longitud > 0 && longitud <= 100;
}

export function correoValido(valor) {
  const correo = valor.trim().toLowerCase();
  const partes = correo.split('@');
  if (correo.length > 254 || partes.length !== 2) return false;
  const [nombre, dominio] = partes;
  const etiquetas = dominio.split('.');
  return nombre.length <= 64 && NOMBRE_CORREO.test(nombre)
    && etiquetas.length >= 2 && etiquetas.every((e) => ETIQUETA.test(e))
    && EXTENSION.test(etiquetas.at(-1));
}

// Puntos de código tras NFC: un emoji cuenta como un carácter.
export function longitudContrasenaValida(valor) {
  const longitud = [...valor.normalize('NFC')].length;
  return longitud >= CONTRASENA_MIN && longitud <= CONTRASENA_MAX;
}
