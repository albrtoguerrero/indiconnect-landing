// Copia de src/cuentas/dominio/correo.js de la aplicación.
// A5·IN-01 · A5·RN-01 — normalización y formato del correo.
export function normalizarCorreo(correo) {
  return typeof correo === 'string' ? correo.trim().toLowerCase() : '';
}

// nombre@dominio.ext: sin puntos al principio, al final ni seguidos en el nombre; etiquetas del
// dominio sin guion en los extremos y extensión de al menos 2 letras. La base de datos
// (migración 001) mantiene un CHECK más amplio. Las pantallas repiten estas reglas
// en public/js/validacion.js.
const NOMBRE = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const ETIQUETA = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
const EXTENSION = /^([a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;

// Espera un correo ya normalizado.
export function correoValido(correo) {
  const partes = correo.split('@');
  if (correo.length > 254 || partes.length !== 2) return false;
  const [nombre, dominio] = partes;
  const etiquetas = dominio.split('.');
  return nombre.length <= 64 && NOMBRE.test(nombre)
    && etiquetas.length >= 2 && etiquetas.every((e) => ETIQUETA.test(e))
    && EXTENSION.test(etiquetas.at(-1));
}
