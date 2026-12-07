// Servidor simulado para la demostración pública. Imita las respuestas de la aplicación real
// (docs/api/login.md) guardando todo en el almacenamiento de este navegador. No es seguro:
// no sustituye al servidor ni sirve para probarlo.
import { nombreValido, correoValido, longitudContrasenaValida } from './validacion.js';
import { pedidosDe } from './pedidos-demo.js';
import { entrarInterno, cerrarInterna, rolActual } from './gestion-demo.js';
import { catalogoPublico } from './gestion-estado.js';
import { CONTRASENA_DEMO } from './gestion-datos.js';

const CLAVE = 'indiconnect-demo';
const MINUTO = 60_000;
const SESION_MINUTOS = 30;
const ENLACE_MINUTOS = 30;
const MAX_INTENTOS = 5;
const BLOQUEO_MINUTOS = 15;

const MENSAJES = {
  "E-01": "Este correo ya tiene una cuenta. Inicia sesión o recupera tu contraseña.",
  "E-03": "Correo o contraseña incorrectos.",
  "E-04": "Demasiados intentos. Espera unos minutos para volver a probar.",
  "E-05": "Tu sesión ha caducado. Inicia sesión para continuar.",
  "E-06": "El enlace ya no es válido. Pide uno nuevo.",
  "E-07": "No hemos encontrado ese pedido.",
  "OK_RECUPERACION": "Si la cuenta existe, hemos enviado un enlace. (Simulación)",
  "OK_CONTRASENA": "Contraseña guardada. Inicia sesión.",
  "CONTRASENA_ACTUAL": "La contraseña actual no es correcta.",
  "CORREO_EN_USO": "Ese correo ya está en uso por otra cuenta.",
  "E-02": "Escribe un correo electrónico válido y una contraseña de al menos 8 caracteres."
};

const PEDIDOS = [
  {
    "id": "0b9c6f1e-1a2b-4c3d-8e4f-000000000001",
    "numero": "IC-DEMO-0001",
    "clienteCorreo": "cliente.demo@indiconnect.test",
    "creadoEn": "2026-10-02T09:15:00Z",
    "importeTotal": 3493,
    "estadoGlobal": "Entregado",
    "subpedidos": [
      {
        "id": "5d1e0a2b-0000-4000-8000-000000000101",
        "marca": "Sara",
        "importe": 3493,
        "estado": "Entregado",
        "lineas": [
          {
            "id": "9a000000-0000-4000-8000-000000001011",
            "varianteId": "a7400000-0000-4000-8000-000000000111",
            "producto": "Camiseta básica de algodón",
            "talla": "S",
            "color": "blanco",
            "cantidad": 1,
            "precioCompra": 1495
          },
          {
            "id": "9a000000-0000-4000-8000-000000001012",
            "varianteId": "a7400000-0000-4000-8000-000000000161",
            "producto": "Pañuelo estampado",
            "talla": "Única",
            "color": "rosa palo",
            "cantidad": 2,
            "precioCompra": 999
          }
        ]
      }
    ]
  },
  {
    "id": "0b9c6f1e-1a2b-4c3d-8e4f-000000000002",
    "numero": "IC-DEMO-0002",
    "clienteCorreo": "cliente.demo@indiconnect.test",
    "creadoEn": "2026-11-05T17:40:00Z",
    "importeTotal": 6889,
    "estadoGlobal": "En preparación",
    "subpedidos": [
      {
        "id": "5d1e0a2b-0000-4000-8000-000000000201",
        "marca": "PushAndBear",
        "importe": 3499,
        "estado": "Enviado",
        "lineas": [
          {
            "id": "9a000000-0000-4000-8000-000000002011",
            "varianteId": "a7400000-0000-4000-8000-000000000212",
            "producto": "Camisa de lino",
            "talla": "M",
            "color": "blanco",
            "cantidad": 1,
            "precioCompra": 3499
          }
        ]
      },
      {
        "id": "5d1e0a2b-0000-4000-8000-000000000202",
        "marca": "Tradivarus",
        "importe": 3390,
        "estado": "En preparación",
        "lineas": [
          {
            "id": "9a000000-0000-4000-8000-000000002021",
            "varianteId": "a7400000-0000-4000-8000-000000000341",
            "producto": "Cinturón trenzado",
            "talla": "Única",
            "color": "marrón",
            "cantidad": 1,
            "precioCompra": 1595
          },
          {
            "id": "9a000000-0000-4000-8000-000000002022",
            "varianteId": "a7400000-0000-4000-8000-000000000311",
            "producto": "Camiseta de manga larga",
            "talla": "S",
            "color": "negro",
            "cantidad": 1,
            "precioCompra": 1795
          }
        ]
      }
    ]
  },
  {
    "id": "0b9c6f1e-1a2b-4c3d-8e4f-000000000003",
    "numero": "IC-DEMO-0003",
    "clienteCorreo": "cliente.demo@indiconnect.test",
    "creadoEn": "2026-11-18T11:05:00Z",
    "importeTotal": 9885,
    "estadoGlobal": "Pagado",
    "subpedidos": [
      {
        "id": "5d1e0a2b-0000-4000-8000-000000000301",
        "marca": "Reska",
        "importe": 9885,
        "estado": "Pagado",
        "lineas": [
          {
            "id": "9a000000-0000-4000-8000-000000003011",
            "varianteId": "a7400000-0000-4000-8000-000000000441",
            "producto": "Mochila de lona",
            "talla": "Única",
            "color": "verde salvia",
            "cantidad": 3,
            "precioCompra": 3295
          }
        ]
      }
    ]
  },
  {
    "id": "0b9c6f1e-1a2b-4c3d-8e4f-000000000004",
    "numero": "IC-DEMO-0004",
    "clienteCorreo": "otro.demo@indiconnect.test",
    "creadoEn": "2026-11-10T08:00:00Z",
    "importeTotal": 3995,
    "estadoGlobal": "Pagado",
    "subpedidos": [
      {
        "id": "5d1e0a2b-0000-4000-8000-000000000401",
        "marca": "Sara",
        "importe": 3995,
        "estado": "Pagado",
        "lineas": [
          {
            "id": "9a000000-0000-4000-8000-000000004011",
            "varianteId": "a7400000-0000-4000-8000-000000000151",
            "producto": "Sudadera con capucha",
            "talla": "S",
            "color": "gris",
            "cantidad": 1,
            "precioCompra": 3995
          }
        ]
      }
    ]
  }
];

const vacio = () => ({ cuentas: [], sesion: null, enlaces: {}, intentos: {}, favoritos: {} });
let memoria = vacio(); // si el navegador bloquea el almacenamiento, dura hasta recargar

function cargar() {
  try {
    return { ...vacio(), ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return memoria;
  }
}

function persistir(datos) {
  memoria = datos;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch { /* almacenamiento bloqueado: se usa la memoria */ }
}

const aleatorio = () => [...crypto.getRandomValues(new Uint8Array(24))]
  .map((b) => b.toString(16).padStart(2, '0')).join('');

async function resumir(sal, contrasena) {
  const bytes = new TextEncoder().encode(`${sal}:${contrasena.normalize('NFC')}`);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const normalizar = (correo) => (typeof correo === 'string' ? correo.trim().toLowerCase() : '');
const contrasenaValida = (v) => typeof v === 'string' && longitudContrasenaValida(v);
const respuesta = (status, datos = null) => ({ status, datos });
const fallo = (status, codigo, campos) => respuesta(status, {
  error: { codigo, mensaje: MENSAJES[codigo], ...(campos && { campos }) },
});

// La cuenta de cliente de prueba viene creada: es la que tiene los pedidos de ejemplo.
const CLIENTE_DEMO = 'cliente.demo@indiconnect.test';

// Si este navegador ya la tenía registrada a mano (antes de venir creada), recibe la contraseña de prueba
// una sola vez; los cambios posteriores desde el perfil se respetan.
async function sembrarCliente(datos) {
  let cuenta = datos.cuentas.find((c) => c.correo === CLIENTE_DEMO);
  if (cuenta?.sembrada) return;
  if (!cuenta) {
    cuenta = { id: aleatorio(), nombre: 'Cliente de prueba', correo: CLIENTE_DEMO };
    datos.cuentas.push(cuenta);
  }
  const sal = aleatorio();
  Object.assign(cuenta, { sal, hash: await resumir(sal, CONTRASENA_DEMO), sembrada: true });
  delete datos.intentos[CLIENTE_DEMO]; // sin bloqueo heredado de los intentos fallidos
}

async function registrar(datos, e) {
  const nombre = typeof e.nombre === 'string' ? e.nombre : '';
  const correo = normalizar(e.correo);
  const campos = {};
  if (!nombreValido(nombre)) campos.nombre = 'obligatorio';
  if (!correoValido(correo)) campos.correo = 'formato';
  if (!contrasenaValida(e.contrasena)) campos.contrasena = 'longitud';
  if (Object.keys(campos).length) return fallo(400, 'E-02', campos);
  if (datos.cuentas.some((c) => c.correo === correo)) return fallo(409, 'E-01');
  const sal = aleatorio();
  const cuenta = { id: aleatorio(), nombre: nombre.trim(), correo, sal, hash: await resumir(sal, e.contrasena) };
  datos.cuentas.push(cuenta);
  return respuesta(201, { nombre: cuenta.nombre, correo });
}

async function entrar(datos, e) {
  const correo = normalizar(e.correo);
  const campos = {};
  if (!correoValido(correo)) campos.correo = 'formato';
  if (!contrasenaValida(e.contrasena)) campos.contrasena = 'longitud';
  if (Object.keys(campos).length) return fallo(400, 'E-02', campos);

  const intento = datos.intentos[correo] ?? { fallos: 0, hasta: 0 };
  if (intento.hasta > Date.now()) return fallo(429, 'E-04');
  if (intento.hasta) Object.assign(intento, { fallos: 0, hasta: 0 });

  // A6 · RF-90: las cuentas de marca y de operador entran por aquí y van a su portal (no tienen carrito ni pedidos)
  const interno = entrarInterno(correo, e.contrasena);
  if (interno?.ok) {
    delete datos.intentos[correo];
    datos.sesion = null; // una sola sesión a la vez, como en la aplicación
    return respuesta(200, { rol: interno.rol, correo: interno.correo, destino: interno.destino });
  }
  const cuenta = datos.cuentas.find((c) => c.correo === correo);
  if (interno || !cuenta || cuenta.hash !== await resumir(cuenta.sal, e.contrasena)) {
    intento.fallos += 1;
    if (intento.fallos >= MAX_INTENTOS) intento.hasta = Date.now() + BLOQUEO_MINUTOS * MINUTO;
    datos.intentos[correo] = intento;
    return intento.hasta ? fallo(429, 'E-04') : fallo(401, 'E-03');
  }
  delete datos.intentos[correo];
  cerrarInterna();
  datos.sesion = { cuentaId: cuenta.id, caducaEn: Date.now() + SESION_MINUTOS * MINUTO };
  return respuesta(200, { nombre: cuenta.nombre, correo });
}

function pedirEnlace(datos, e) {
  const correo = normalizar(e.correo);
  if (!correoValido(correo)) return fallo(400, 'E-02', { correo: 'formato' });
  // Misma respuesta exista o no la cuenta.
  const token = aleatorio();
  const cuenta = datos.cuentas.find((c) => c.correo === correo);
  if (cuenta) datos.enlaces[token] = { cuentaId: cuenta.id, caducaEn: Date.now() + ENLACE_MINUTOS * MINUTO };
  return respuesta(202, { mensaje: MENSAJES.OK_RECUPERACION, enlaceDemo: `recuperar.html#token=${token}` });
}

function anularEnlaces(datos, cuentaId) {
  for (const [token, enlace] of Object.entries(datos.enlaces)) {
    if (enlace.cuentaId === cuentaId) delete datos.enlaces[token];
  }
}

async function restablecer(datos, token, e) {
  const enlace = datos.enlaces[token];
  const cuenta = enlace && enlace.caducaEn > Date.now() && datos.cuentas.find((c) => c.id === enlace.cuentaId);
  if (!cuenta) return fallo(400, 'E-06');
  if (!contrasenaValida(e.contrasenaNueva)) return fallo(400, 'E-02', { contrasenaNueva: 'longitud' });
  cuenta.sal = aleatorio();
  cuenta.hash = await resumir(cuenta.sal, e.contrasenaNueva);
  anularEnlaces(datos, cuenta.id); // también los demás pedidos antes del cambio
  delete datos.intentos[cuenta.correo];
  if (datos.sesion?.cuentaId === cuenta.id) datos.sesion = null;
  return respuesta(200, { mensaje: MENSAJES.OK_CONTRASENA });
}

async function editarPerfil(datos, cuenta, e) {
  const campos = {};
  const nombre = typeof e.nombre === 'string' ? e.nombre : '';
  const correo = normalizar(e.correo);
  if (!nombreValido(nombre)) campos.nombre = 'obligatorio';
  if (!correoValido(correo)) campos.correo = 'formato';
  if (e.contrasenaNueva && !contrasenaValida(e.contrasenaNueva)) campos.contrasenaNueva = 'longitud';
  if (Object.keys(campos).length) return fallo(400, 'E-02', campos);
  if (e.contrasenaNueva && cuenta.hash !== await resumir(cuenta.sal, e.contrasenaActual ?? '')) {
    return fallo(400, 'CONTRASENA_ACTUAL', { contrasenaActual: 'incorrecta' });
  }
  if (datos.cuentas.some((c) => c.id !== cuenta.id && c.correo === correo)) {
    return fallo(409, 'CORREO_EN_USO', { correo: 'en_uso' });
  }
  Object.assign(cuenta, { nombre: nombre.trim(), correo });
  if (e.contrasenaNueva) {
    cuenta.sal = aleatorio();
    cuenta.hash = await resumir(cuenta.sal, e.contrasenaNueva);
    anularEnlaces(datos, cuenta.id);
  }
  return respuesta(200, { nombre: cuenta.nombre, correo });
}

const resumen = ({ id, numero, creadoEn, importeTotal, estadoGlobal }) => (
  { id, numero, creadoEn, importeTotal, estadoGlobal });

// CR-37 · /api/favoritos: ids por cuenta, lo último guardado primero. Solo se muestran y se guardan productos visibles.
function favoritos(datos, cuenta, metodo, ruta) {
  const guardados = datos.favoritos[cuenta.id] ?? [];
  const visibles = new Map(catalogoPublico().productos.map((p) => [p.id, p]));
  if (ruta === '/api/favoritos') {
    return respuesta(200, { productos: guardados.map((id) => visibles.get(id)).filter(Boolean) });
  }
  const id = decodeURIComponent(ruta.slice('/api/favoritos/'.length));
  if (metodo === 'PUT') {
    if (!visibles.has(id)) return respuesta(404, { codigo: 'A1-E-02' });
    if (!guardados.includes(id)) datos.favoritos[cuenta.id] = [id, ...guardados];
  } else {
    datos.favoritos[cuenta.id] = guardados.filter((g) => g !== id);
  }
  return respuesta(204);
}

async function resolver(datos, metodo, ruta, e) {
  if (metodo === 'POST' && ruta === '/api/cuentas') return registrar(datos, e);
  if (metodo === 'POST' && ruta === '/api/sesion') return entrar(datos, e);
  if (metodo === 'DELETE' && ruta === '/api/sesion') {
    datos.sesion = null;
    cerrarInterna();
    return respuesta(204);
  }
  if (metodo === 'POST' && ruta === '/api/recuperacion') return pedirEnlace(datos, e);
  if (metodo === 'PUT' && ruta.startsWith('/api/recuperacion/')) {
    return restablecer(datos, ruta.slice('/api/recuperacion/'.length), e);
  }

  // Marca u operador no tienen favoritos (A6-E-01).
  const esFavoritos = ruta === '/api/favoritos' || ruta.startsWith('/api/favoritos/');
  if (esFavoritos && ['marca', 'operador'].includes(rolActual())) return respuesta(403, { codigo: 'A6-E-01' });

  // A partir de aquí hace falta sesión.
  const vigente = datos.sesion && datos.sesion.caducaEn > Date.now();
  const cuenta = vigente && datos.cuentas.find((c) => c.id === datos.sesion.cuentaId);
  if (!cuenta) {
    datos.sesion = null;
    return fallo(401, 'E-05');
  }
  datos.sesion.caducaEn = Date.now() + SESION_MINUTOS * MINUTO;

  if (esFavoritos) return favoritos(datos, cuenta, metodo, ruta);
  if (ruta === '/api/perfil') {
    if (metodo === 'PUT') return editarPerfil(datos, cuenta, e);
    return respuesta(200, { nombre: cuenta.nombre, correo: cuenta.correo });
  }
  // Pedidos de ejemplo (solo la cuenta de demostración) y pedidos reales hechos en este navegador.
  const ejemplos = PEDIDOS.filter((p) => p.clienteCorreo === cuenta.correo);
  const propios = [...ejemplos, ...pedidosDe(cuenta.correo)];
  if (ruta === '/api/mis-pedidos') {
    const pedidos = propios.map(resumen).sort((a, b) => new Date(b.creadoEn) - new Date(a.creadoEn));
    return respuesta(200, { demo: ejemplos.length > 0, pedidos });
  }
  const pedido = propios.find((p) => ruta === `/api/mis-pedidos/${p.id}`);
  if (!pedido) return fallo(404, 'E-07');
  return respuesta(200, { demo: ejemplos.includes(pedido), ...resumen(pedido), subpedidos: pedido.subpedidos });
}

// Solo lectura, para la cabecera de la tienda y el pago: si escribiera, una pestaña podría recuperar
// una sesión que otra acaba de cerrar.
export function cuentaVigente() {
  const { sesion, cuentas } = cargar();
  const cuenta = sesion && sesion.caducaEn > Date.now() && cuentas.find((c) => c.id === sesion.cuentaId);
  return cuenta ? { id: cuenta.id, nombre: cuenta.nombre, correo: cuenta.correo } : null;
}

export function sesionVigente() {
  return Boolean(cuentaVigente());
}

export async function atender(metodo, ruta, cuerpo = {}) {
  const datos = cargar();
  await sembrarCliente(datos);
  const r = await resolver(datos, metodo, ruta, cuerpo);
  persistir(datos);
  return r;
}
