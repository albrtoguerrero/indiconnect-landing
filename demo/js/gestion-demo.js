// Portales de marca y de operador de la demostración pública (A6). Imitan el control de acceso por rol y la API de
// gestión de la aplicación (docs/api/gestion.md: /api/marca, /api/operador y PATCH /api/subpedidos/{id}/estado)
// guardando todo en este navegador. No es seguro ni sustituye al servidor: la contraseña de las cuentas internas
// de prueba es pública y las que crea el operador se guardan en claro, solo porque esto es una demostración.
import { CONTRASENA_DEMO, USUARIOS, CATEGORIAS } from './gestion-datos.js';
import { leer, guardar, marcasTodas, marcaDe, productosDeMarca, todosLosProductos } from './gestion-estado.js';
import {
  cambiarEstadoDeMarca, subpedidosDeMarca, contarEnCurso, pedidosParaOperador, estadosGlobalesValidos, historialDe,
  resumenPorMarca, aDinero,
} from './pedidos-demo.js';
import { ESTADOS } from './maquina-estados-pedidos.js';
import { correoValido } from './validacion.js';

const MINUTO = 60_000;
const SESION_MINUTOS = 30;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const NOMBRES_PROHIBIDOS = ['Inditex', 'Zara', 'Pull&Bear', 'Pull and Bear', 'Stradivarius', 'Bershka', 'Massimo Dutti', 'Oysho', 'Lefties', 'Zara Home'];

const MENSAJES = {
  'A6-E-01': 'No tienes acceso a esta sección.',
  'A6-E-02': 'Tu sesión ha caducado. Inicia sesión para continuar.',
  'A6-E-05': 'Escribe un nombre y un precio mayor que 0.',
  'A6-E-06': 'El stock no puede ser negativo.',
  'A6-E-08': 'La comisión debe estar entre 0 y 100.',
  'A6-E-09': 'Ya existe una marca con ese nombre.',
  'A6-E-10': 'No hay datos para mostrar con estos filtros.',
  'A6-NO-ENCONTRADO': 'No hemos encontrado ese recurso.',
  'A6-CORREO': 'Ese correo ya está registrado.',
  'E-05': 'Revisa los datos enviados.',
};
const STATUS = {
  'A6-E-01': 403, 'A6-E-02': 401, 'A6-E-05': 400, 'A6-E-06': 400, 'A6-E-07': 409, 'A6-E-08': 400, 'A6-E-09': 409, 'A6-NO-ENCONTRADO': 404,
  'A6-CORREO': 409, 'E-05': 400,
};

const ok = (datos, status = 200) => ({ ok: true, status, datos });
const fallo = (codigo, { campo, mensaje, extra } = {}) => ({
  ok: false, status: STATUS[codigo] ?? 400,
  datos: { codigo, mensaje: mensaje ?? MENSAJES[codigo], ...(campo && { campo }), ...(extra ?? {}) },
});

const texto = (v) => (typeof v === 'string' ? v.trim() : '');
const decimal = (v) => (typeof v === 'number' ? String(v) : typeof v === 'string' ? v.trim().replace(',', '.') : '');
const esDecimal = (t, max = 2) => new RegExp(`^\\d+(\\.\\d{1,${max}})?$`).test(t);
const nombresReales = (t) => NOMBRES_PROHIBIDOS.filter((n) => String(t).toLowerCase().includes(n.toLowerCase()));
const normalizar = (c) => (typeof c === 'string' ? c.trim().toLowerCase() : '');

// ---- Sesión interna (cuentas de marca y de operador) ------------------------------------------------------------
const usuariosTodos = (estado) => [...USUARIOS.map((u) => ({ ...u, contrasena: CONTRASENA_DEMO })), ...estado.usuarios];

/** Inicio de sesión de una cuenta interna. null si el correo no es de una cuenta interna (lo atiende el cliente). */
export function entrarInterno(correo, contrasena) {
  const estado = leer();
  const u = usuariosTodos(estado).find((x) => x.correo === normalizar(correo));
  if (!u) return null;
  if (u.contrasena !== contrasena) return { ok: false };
  estado.sesion = { correo: u.correo, rol: u.rol, marcaId: u.marcaId ?? null, caducaEn: Date.now() + SESION_MINUTOS * MINUTO };
  guardar(estado);
  return { ok: true, rol: u.rol, correo: u.correo, destino: u.rol === 'operador' ? 'operador.html' : 'marca.html' };
}

export function cerrarInterna() {
  const estado = leer();
  if (!estado.sesion) return;
  estado.sesion = null;
  guardar(estado);
}

export function sesionInternaVigente() {
  const { sesion } = leer();
  return Boolean(sesion && sesion.caducaEn > Date.now());
}

// ---- Control de acceso (DOM1) -----------------------------------------------------------------------------------
const REGLAS = [
  { re: /^\/api\/marca(\/|$)/, roles: ['marca'] },
  { re: /^\/api\/subpedidos\/[^/]+\/estado\/?$/, metodo: 'PATCH', roles: ['marca'] }, // el operador no cambia estados
  { re: /^\/api\/operador(\/|$)/, roles: ['operador'] },
];

/** Rol de quien navega (para la página de acceso denegado): marca, operador, cliente o null. */
export function rolActual(clienteConSesion = false) {
  const { sesion } = leer();
  if (sesion && sesion.caducaEn > Date.now()) return sesion.rol;
  return clienteConSesion ? 'cliente' : null;
}

// ---- Validaciones (las mismas que el servidor) ------------------------------------------------------------------
const e05 = (campo, mensaje) => fallo('A6-E-05', { campo, mensaje });

function stockValido(v) {
  const n = typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v) : v;
  return Number.isInteger(n) && n >= 0 ? { n } : { error: fallo('A6-E-06', { campo: 'stock' }) };
}

function validarVariante(v, { conStock }) {
  const talla = texto(v?.talla);
  const color = texto(v?.color);
  if (!talla || !color) return { error: e05('variantes', 'Escribe la talla y el color de cada variante.') };
  const precio = decimal(v?.precio);
  if (!esDecimal(precio) || Number(precio) <= 0) return { error: e05('precio') };
  let stock;
  if (conStock) {
    const s = stockValido(v?.stock);
    if (s.error) return s;
    stock = s.n;
  }
  return { valor: { id: v?.id, talla, color, precio: Number(precio).toFixed(2), ...(conStock ? { stock } : {}) } };
}

function validarProducto(entrada, { alta }) {
  const nombre = texto(entrada?.nombre);
  const descripcion = texto(entrada?.descripcion);
  if (!nombre) return { error: e05('nombre') };
  if (nombresReales(`${nombre} ${descripcion}`).length) return { error: e05('nombre', 'No se admiten nombres de marcas reales.') };
  if (typeof entrada?.categoriaId !== 'string' || !CATEGORIAS.some((c) => c.id === entrada.categoriaId)) {
    return { error: e05('categoriaId', 'Elige una categoría.') };
  }
  const lista = Array.isArray(entrada?.variantes) ? entrada.variantes : [];
  if (alta && !lista.length) return { error: e05('variantes', 'Añade al menos una variante.') };
  const nuevas = [];
  const editadas = [];
  for (const v of lista) {
    const conId = Boolean(v?.id);
    if (!alta && conId) {
      const r = validarVariante(v, { conStock: false });
      if (r.error) return r;
      editadas.push(r.valor);
    } else {
      const r = validarVariante(v, { conStock: true });
      if (r.error) return r;
      nuevas.push(r.valor);
    }
  }
  return { valor: { nombre, descripcion, categoriaId: entrada.categoriaId, nuevas, editadas } };
}

const repetida = (variantes) => variantes.some((v, i) => variantes.findIndex((w) => w.talla === v.talla && w.color === v.color) !== i);

function validarPorcentaje(v) {
  const t = decimal(v);
  if (!/^-?\d+(\.\d+)?$/.test(t) || Number(t) < 0 || Number(t) > 100) return { error: fallo('A6-E-08', { campo: 'porcentaje' }) };
  if ((t.split('.')[1] ?? '').length > 2) {
    return { error: fallo('A6-E-08', { campo: 'porcentaje', mensaje: 'La comisión admite como máximo dos decimales.' }) };
  }
  return { valor: Number(t).toFixed(2) };
}

function filtros(parametros) {
  const estado = parametros.get('estado') || null;
  const campos = {};
  for (const c of ['desde', 'hasta']) {
    const v = parametros.get(c);
    if (v && !FECHA.test(v)) return { error: fallo('E-05', { campo: c }) };
    campos[c] = v || null;
  }
  return { estado, ...campos };
}

// ---- Portal de marca --------------------------------------------------------------------------------------------
function marcaSubpedidos(sesion, parametros) {
  const f = filtros(parametros);
  if (f.error) return f.error;
  if (f.estado && !ESTADOS.includes(f.estado)) return fallo('E-05', { campo: 'estado' });
  const subpedidos = subpedidosDeMarca(sesion.marcaId, f);
  return ok({ marca: marcaDe(sesion.marcaId)?.nombre ?? '', subpedidos, ...(subpedidos.length ? {} : { aviso: MENSAJES['A6-E-10'] }) });
}

const catalogoMarca = (sesion) => ok({
  marca: marcaDe(sesion.marcaId)?.nombre ?? '', productos: productosDeMarca(sesion.marcaId), categorias: CATEGORIAS,
});

function crearProducto(sesion, cuerpo) {
  const d = validarProducto(cuerpo, { alta: true });
  if (d.error) return d.error;
  if (repetida(d.valor.nuevas)) return e05('variantes', 'Ya hay una variante con esa talla y ese color.');
  const estado = leer();
  const id = crypto.randomUUID();
  estado.productos = [...estado.productos, {
    id, marcaId: sesion.marcaId, nombre: d.valor.nombre, descripcion: d.valor.descripcion, categoriaId: d.valor.categoriaId, activo: true,
    variantes: d.valor.nuevas.map((v) => ({ id: crypto.randomUUID(), talla: v.talla, color: v.color, precio: v.precio, stock: v.stock })),
  }];
  guardar(estado);
  return ok({ id }, 201);
}

const productoDeMarca = (id, marcaId) => todosLosProductos().find((p) => p.id === id && p.marcaId === marcaId);

function editarProducto(sesion, id, cuerpo) {
  if (!UUID.test(id)) return fallo('A6-NO-ENCONTRADO');
  const d = validarProducto(cuerpo, { alta: false });
  if (d.error) return d.error;
  const p = productoDeMarca(id, sesion.marcaId);
  if (!p) return fallo('A6-NO-ENCONTRADO');
  if (d.valor.editadas.some((v) => !p.variantes.some((x) => x.id === v.id))) return fallo('A6-NO-ENCONTRADO');
  const despues = p.variantes.map((x) => ({ ...x, ...(d.valor.editadas.find((v) => v.id === x.id) ?? {}) }));
  if (repetida([...despues, ...d.valor.nuevas])) return e05('variantes', 'Ya hay una variante con esa talla y ese color.');
  const estado = leer();
  estado.edicionesProducto[id] = { ...(estado.edicionesProducto[id] ?? {}), nombre: d.valor.nombre, descripcion: d.valor.descripcion, categoriaId: d.valor.categoriaId };
  for (const v of d.valor.editadas) estado.edicionesVariante[v.id] = { ...(estado.edicionesVariante[v.id] ?? {}), talla: v.talla, color: v.color, precio: v.precio };
  if (d.valor.nuevas.length) {
    const nuevoId = (v) => ({ id: crypto.randomUUID(), talla: v.talla, color: v.color, precio: v.precio, stock: v.stock });
    const propio = estado.productos.find((x) => x.id === id);
    if (propio) propio.variantes = [...propio.variantes, ...d.valor.nuevas.map(nuevoId)];
    else estado.edicionesProducto[id].variantesNuevas = [...(estado.edicionesProducto[id].variantesNuevas ?? []), ...d.valor.nuevas.map(nuevoId)];
  }
  guardar(estado);
  return ok({ id });
}

function retirarProducto(sesion, id) {
  if (!UUID.test(id) || !productoDeMarca(id, sesion.marcaId)) return fallo('A6-NO-ENCONTRADO');
  const estado = leer();
  estado.edicionesProducto[id] = { ...(estado.edicionesProducto[id] ?? {}), activo: false };
  guardar(estado);
  return ok({ id, activo: false });
}

function fijarStock(sesion, id, cuerpo) {
  if (!UUID.test(id)) return fallo('A6-NO-ENCONTRADO');
  const s = stockValido(cuerpo?.stock);
  if (s.error) return s.error;
  const propia = todosLosProductos().some((p) => p.marcaId === sesion.marcaId && p.variantes.some((v) => v.id === id));
  if (!propia) return fallo('A6-NO-ENCONTRADO');
  const estado = leer();
  estado.edicionesVariante[id] = { ...(estado.edicionesVariante[id] ?? {}), stock: s.n };
  guardar(estado);
  return ok({ id, stock: s.n });
}

// ---- Panel del operador -----------------------------------------------------------------------------------------
function listarMarcas() {
  return ok({
    marcas: marcasTodas().map((m) => ({
      id: m.id, nombre: m.nombre, activa: m.activa, estado: m.activa ? 'Activa' : 'Baja', porcentaje: m.porcentaje,
      subpedidosEnCurso: contarEnCurso(m.id), altaEn: m.altaEn, bajaEn: m.bajaEn,
    })),
  });
}

const contrasenaAleatoria = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(12))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function altaMarca(cuerpo) {
  const nombre = texto(cuerpo?.nombre);
  const descripcion = texto(cuerpo?.descripcion);
  if (!nombre) return e05('nombre', 'Escribe el nombre de la marca.');
  if (nombresReales(`${nombre} ${descripcion}`).length) return e05('nombre', 'No se admiten nombres de marcas reales.');
  const coste = decimal(cuerpo?.costeEnvio);
  if (!esDecimal(coste)) return e05('costeEnvio', 'Escribe un coste de envío válido (0 o más, con 2 decimales como máximo).');
  const entero = (v) => (typeof v === 'number' ? v : typeof v === 'string' && /^\d+$/.test(v.trim()) ? Number(v) : NaN);
  const plazoMin = entero(cuerpo?.plazoMin);
  const plazoMax = entero(cuerpo?.plazoMax);
  if (!Number.isInteger(plazoMin) || plazoMin < 0) return e05('plazoMin', 'Escribe un plazo mínimo en días (0 o más).');
  if (!Number.isInteger(plazoMax) || plazoMax < plazoMin) return e05('plazoMax', 'El plazo máximo no puede ser menor que el mínimo.');
  const politica = texto(cuerpo?.politicaDevolucion);
  if (!politica) return e05('politicaDevolucion', 'Escribe la política de devolución.');
  const p = validarPorcentaje(cuerpo?.porcentaje);
  if (p.error) return p.error;
  const correo = normalizar(cuerpo?.correo);
  if (!correoValido(correo)) return e05('correo', 'Escribe un correo válido.');
  const estado = leer();
  if (marcasTodas(estado).some((m) => m.nombre.toLowerCase() === nombre.toLowerCase())) return fallo('A6-E-09', { campo: 'nombre' });
  if (usuariosTodos(estado).some((u) => u.correo === correo)) return fallo('A6-CORREO', { campo: 'correo' });
  const id = crypto.randomUUID();
  const contrasena = contrasenaAleatoria();
  estado.marcas[id] = {
    nombre, activa: true, porcentaje: p.valor, altaEn: new Date().toISOString(),
    condiciones: { coste_envio: Number(coste).toFixed(2), plazo_dias_min: plazoMin, plazo_dias_max: plazoMax, politica_devolucion: politica },
  };
  estado.usuarios = [...estado.usuarios, { correo, rol: 'marca', marcaId: id, contrasena }];
  guardar(estado);
  return ok({ id, nombre, usuario: { correo, contrasena }, aviso: 'Guarda esta contraseña: solo se muestra una vez.' }, 201);
}

function cambiarActividad(id, activa, cuerpo) {
  if (!UUID.test(id) || !marcaDe(id)) return fallo('A6-NO-ENCONTRADO');
  const m = marcaDe(id);
  if (m.activa === activa) return ok({ id, activa });
  const n = activa ? 0 : contarEnCurso(id);
  if (!activa && n > 0 && cuerpo?.confirmar !== true) {
    return fallo('A6-E-07', { mensaje: `La ${m.nombre} tiene ${n} subpedidos pendientes. ¿Dar de baja igualmente?`, extra: { subpedidosEnCurso: n } });
  }
  const estado = leer();
  estado.marcas[id] = { ...(estado.marcas[id] ?? {}), activa, bajaEn: activa ? null : new Date().toISOString() };
  guardar(estado);
  return ok(activa ? { id, activa } : { id, activa, subpedidosEnCurso: n });
}

function fijarComision(id, cuerpo) {
  if (!UUID.test(id) || !marcaDe(id)) return fallo('A6-NO-ENCONTRADO');
  const p = validarPorcentaje(cuerpo?.porcentaje);
  if (p.error) return p.error;
  const estado = leer();
  estado.marcas[id] = { ...(estado.marcas[id] ?? {}), porcentaje: p.valor }; // solo afecta a subpedidos nuevos (CA-11)
  guardar(estado);
  return ok({ id, porcentaje: p.valor });
}

function pedidosOperador(parametros) {
  const f = filtros(parametros);
  if (f.error) return f.error;
  if (f.estado && !estadosGlobalesValidos().includes(f.estado)) return fallo('E-05', { campo: 'estado' });
  const pedidos = pedidosParaOperador(f);
  return ok({ pedidos, ...(pedidos.length ? {} : { aviso: MENSAJES['A6-E-10'] }) });
}

function historial(id) {
  const h = historialDe(id);
  if (!h) return { ok: false, status: 404, datos: { codigo: 'A6-E-04', mensaje: 'No hemos encontrado ese subpedido.' } };
  return ok(h);
}

function ventas(parametros) {
  const f = filtros(parametros);
  if (f.error) return f.error;
  const resumen = resumenPorMarca(f);
  return ok({
    nota: 'Solo cuenta subpedidos confirmados (confirmado, preparado, enviado o entregado).',
    marcas: marcasTodas().map((m) => {
      const r = resumen.get(m.id) ?? { subpedidos: 0, ventas: 0, comision: 0, sinComision: 0 };
      return {
        id: m.id, nombre: m.nombre, activa: m.activa, subpedidos: r.subpedidos, ventas: aDinero(r.ventas),
        comisionAcumulada: aDinero(r.comision), subpedidosSinComision: r.sinComision,
      };
    }),
  });
}

function fallos(parametros) {
  const f = filtros(parametros);
  if (f.error) return f.error;
  const lista = leer().fallos
    .filter((x) => (!f.desde || x.instante.slice(0, 10) >= f.desde) && (!f.hasta || x.instante.slice(0, 10) <= f.hasta))
    .sort((a, b) => new Date(b.instante) - new Date(a.instante))
    .map((x) => ({ id: x.id, instante: x.instante, pedidoPretendido: '(no creado)', marca: x.marca ?? '—', causa: x.causa, estado: 'Revertido' }));
  return ok({
    nota: 'Los pedidos fallidos no se guardan como pedido; este registro permite diagnosticarlos.',
    fallos: lista, ...(lista.length ? {} : { aviso: MENSAJES['A6-E-10'] }),
  });
}

/**
 * Atiende en el navegador las rutas de gestión. Devuelve { ok, status, datos } y nunca lanza.
 * @param clienteConSesion  true si quien navega tiene sesión de comprador (rol «cliente», sin acceso a estas rutas)
 */
export function atenderGestion(metodo, ruta, cuerpo = {}, { clienteConSesion = false } = {}) {
  const { pathname, searchParams } = new URL(ruta, 'https://demo.invalid');
  const regla = REGLAS.find((r) => r.re.test(pathname) && (!r.metodo || r.metodo === metodo));
  if (!regla) return { ok: false, status: 404, datos: { codigo: 'E-06', mensaje: 'No se ha encontrado el recurso.' } };
  const estado = leer();
  const sesion = estado.sesion && estado.sesion.caducaEn > Date.now() ? estado.sesion : null;
  const rol = sesion?.rol ?? (clienteConSesion ? 'cliente' : null);
  if (!rol) { if (estado.sesion) { estado.sesion = null; guardar(estado); } return fallo('A6-E-02'); } // E-02 · RNF-25
  if (!regla.roles.includes(rol)) return fallo('A6-E-01'); // E-01 · RNF-24: sin revelar datos
  if (sesion) { sesion.caducaEn = Date.now() + SESION_MINUTOS * MINUTO; guardar(estado); }

  let m;
  if (regla.roles[0] === 'marca') {
    if (metodo === 'PATCH') {
      m = pathname.match(/^\/api\/subpedidos\/([^/]+)\/estado/);
      const hacia = cuerpo?.estado;
      if (!ESTADOS.includes(hacia)) return fallo('E-05', { campo: 'estado' });
      return cambiarEstadoDeMarca(decodeURIComponent(m[1]), hacia, { id: sesion.marcaId, nombre: marcaDe(sesion.marcaId)?.nombre ?? '' });
    }
    if (metodo === 'GET' && pathname === '/api/marca/subpedidos') return marcaSubpedidos(sesion, searchParams);
    if (metodo === 'GET' && pathname === '/api/marca/productos') return catalogoMarca(sesion);
    if (metodo === 'POST' && pathname === '/api/marca/productos') return crearProducto(sesion, cuerpo);
    if ((m = pathname.match(/^\/api\/marca\/productos\/([^/]+)$/))) {
      if (metodo === 'PUT') return editarProducto(sesion, decodeURIComponent(m[1]), cuerpo);
      if (metodo === 'DELETE') return retirarProducto(sesion, decodeURIComponent(m[1]));
    }
    if (metodo === 'PUT' && (m = pathname.match(/^\/api\/marca\/variantes\/([^/]+)\/stock$/))) return fijarStock(sesion, decodeURIComponent(m[1]), cuerpo);
  } else {
    if (metodo === 'GET' && pathname === '/api/operador/marcas') return listarMarcas();
    if (metodo === 'POST' && pathname === '/api/operador/marcas') return altaMarca(cuerpo);
    if (metodo === 'DELETE' && (m = pathname.match(/^\/api\/operador\/marcas\/([^/]+)$/))) return cambiarActividad(decodeURIComponent(m[1]), false, cuerpo);
    if (metodo === 'POST' && (m = pathname.match(/^\/api\/operador\/marcas\/([^/]+)\/reactivacion$/))) return cambiarActividad(decodeURIComponent(m[1]), true, cuerpo);
    if (metodo === 'PUT' && (m = pathname.match(/^\/api\/operador\/marcas\/([^/]+)\/comision$/))) return fijarComision(decodeURIComponent(m[1]), cuerpo);
    if (metodo === 'GET' && pathname === '/api/operador/pedidos') return pedidosOperador(searchParams);
    if (metodo === 'GET' && (m = pathname.match(/^\/api\/operador\/subpedidos\/([^/]+)\/historial$/))) return historial(decodeURIComponent(m[1]));
    if (metodo === 'GET' && (pathname === '/api/operador/ventas' || pathname === '/api/operador/comision')) return ventas(searchParams);
    if (metodo === 'GET' && pathname === '/api/operador/fallos') return fallos(searchParams);
  }
  return { ok: false, status: 404, datos: { codigo: 'E-06', mensaje: 'No se ha encontrado el recurso.' } };
}
