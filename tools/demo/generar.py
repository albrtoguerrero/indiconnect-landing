"""Regenera la demo pública (demo/) a partir de las pantallas de una rama de la aplicación (`origin/main` por defecto).

Uso:  python tools/demo/generar.py <carpeta de la aplicación> [--api URL] [--rama origin/otra-rama]

Necesita la aplicación en marcha con los datos de prueba cargados: de ella salen los datos del catálogo.
El stock, las condiciones y los envíos del carrito y del pago salen de la semilla de `origin/main`.
No toca demo/js/api.js, servidor-demo.js, carrito-demo.js, checkout-demo.js, pedidos-demo.js, gestion-demo.js ni
gestion-estado.js, que son propios de la demo.

Cada sustitución se comprueba y no se escribe nada hasta el final: si la aplicación ha cambiado de una
forma que el script no conoce, se detiene y la demo se queda como estaba.
"""
import argparse
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

DEMO = Path(__file__).resolve().parents[2] / 'demo'
RAMA = 'origin/main'  # se cambia con --rama (p. ej. una rama con un pull request aún sin fusionar)
PROPIOS_DE_LA_DEMO = ['js/api.js', 'js/servidor-demo.js', 'js/carrito-demo.js', 'js/checkout-demo.js', 'js/pedidos-demo.js',
                      'js/gestion-demo.js', 'js/gestion-estado.js']

PAGINAS = ['catalogo', 'producto', 'carrito', 'checkout', 'condiciones', 'login', 'registro', 'recuperar',
           'perfil', 'mis-pedidos', 'pedido', 'confirmacion-pedido', 'favoritos', 'marca-publica']
# A6: portales de marca y de operador. Las pantallas están en src/gestion/paginas (el servidor las sirve con el
# control de acceso por rol); en la demo son páginas estáticas cuyo acceso comprueba gestion-demo.js.
PAGINAS_GESTION = ['marca', 'marca-catalogo', 'operador', 'operador-pedidos', 'operador-comision', 'operador-fallos', 'acceso-denegado']
RUTAS_GESTION = {'/marca': 'marca.html', '/marca/catalogo': 'marca-catalogo.html', '/operador': 'operador.html',
                 '/operador/pedidos': 'operador-pedidos.html', '/operador/comision': 'operador-comision.html',
                 '/operador/fallos': 'operador-fallos.html'}
ESTILOS = ['css/estilos.css', 'css/catalogo.css', 'css/carrito.css', 'css/checkout.css', 'css/gestion.css']

# Lógica del servidor que carrito-demo.js y checkout-demo.js imitan a mano. Si cambia, hay que revisar la demo.
# fichero de la aplicación → huella de Git con la que se escribió la imitación
SEMILLA = 'v1'  # versión de la semilla de la app con la que se carga la API (opción --semilla)
IMITADOS = {
    'src/carrito/api/rutas.js': '4f486f9f1bfec9cbbbdfb8bef147f2f4c59aa757',
    'src/carrito/dominio/servicioCarrito.js': '54ef98eb0e28ad9fe0f352305db0cb002adb45dc',
    'src/carrito/dominio/errores.js': '06e3d9556cec87eb667513eca1a16fa2ad055161',
    'src/checkout/api/rutas.js': '9b8e6abc1891c1719893a59ec86056780dea251a',
    'src/checkout/dominio/servicioCheckout.js': 'a613ece5d2e5a9de7c47c2be3ac03ce0493c36ac',
    'src/checkout/dominio/puertoPago.js': '738c7a38759a6e9df4e36b2f05bf7f39cbe3034e',
    'src/checkout/dominio/errores.js': '7b6918d8fd3573bf433422c14c3be6667590519c',
    'src/checkout/externo/pasarelaSimulada.js': '5770e78daaee78f6a7b12ba0fa292a945d386ad1',
    'src/checkout/dominio/revision.js': '896b16f7fee41441dac38e82d79b8a4095b5b622',
    # Fase 2 de A2/A3: avisos por línea, envío por marca, aceptación de condiciones y direcciones guardadas
    'src/carrito/api/resolvedor.js': 'ee5a8c958be797c4c1245b2718052793bcead4e9',
    'src/checkout/api/rutasDirecciones.js': '3acd2f160a2e38941092bf4a6b2ea06deec1cde9',
    # CR-37: favoritos (servidor-demo.js) y el control de sesión que comparte con las direcciones
    'src/cuentas/api/exigirCliente.js': '9b9ca6306e319d7786c4b69a769fe8b6b643441e',
    'src/favoritos/api/rutas.js': 'ea2faa0a62ac06a4e7d134f35e6418af2f9f494c',
    'src/favoritos/datos/repositorioFavoritos.js': '2c60617d922b9a9189d51f970f0f0edd234853d0',
    'src/pedidos/dominio/servicioPedidos.js': '316170a7d1c2ff0689b6ca4705be45d9245f0302',
    'src/pedidos/dominio/divisor.js': 'a12fd7486c2a29d7b15b4945347c3ae13dcc0889',
    'src/pedidos/dominio/numeracion.js': 'd6c799d9905d5fe4880f3642feb257e21b3efa35',
    'src/pedidos/dominio/servicioEstados.js': '378f4d9b37a822420d76c04a56a763ab408ac8fc',
    'src/pedidos/api/rutas.js': '0c824fc54e059b44d4a209a3e6f3685bd95fc3ec',
    'src/pedidos/dominio/errores.js': 'caaa3e7465a866023cd119848b48c6bfe429821b',
    'src/cuentas/datos/repositorioPedidosCombinado.js': '87b12e4bafbc4c00e75af59b2191fd63499d737e',
    # A6: control de acceso y API de gestión que gestion-demo.js imita
    'src/gestion/dominio/controlAcceso.js': '6934a3c69d47f7fa37806d3dd20b6ff567f06cc2',
    'src/gestion/dominio/errores.js': 'f2aa98ef764a12d091dd3dbb2ed34cce0aaa2b93',
    'src/gestion/dominio/validacion.js': 'e751afa81bc6d33abe005582ab3c4f68a5f99869',
    'src/marcas/dominio/servicioMarca.js': '4c08e914067905b48e26f508ef88438234b86a51',
    'src/marcas/api/rutas.js': '2e676df622811682312a75a7d8767d534baffd68',
    'src/operacion/dominio/servicioOperacion.js': 'c45596c84ef8df7c28fe6b6df1430c182d268983',
    'src/operacion/dominio/registroHistorial.js': 'caede60d78d9d89d24ec29a462d1810a0ac66c4b',
    'src/operacion/api/rutas.js': '2e7b536e21daa3b7a0b357a763791d1426d465df',
    # Catálogo (A1): consultas, inicio, marca y relacionados que imita catalogo-demo.js
    'src/catalogo/datos/repositorioCatalogo.js': '383d7cfcefde9ac6dc5e00b62f452c8adf8adc5c',
    'src/catalogo/dominio/servicioCatalogo.js': 'e1748663e088580d814c149bee5769ec73caf931',
    'src/catalogo/dominio/servicioFicha.js': '13be5c1b87c16ef7d3bcfe6024237fbfdec83141',
}
# Cálculo de totales, validación del pago y reglas del catálogo: se copian tal cual. origen → (destino, sustituciones)
COPIADOS = {
    'src/catalogo/dominio/reglas.js': ('js/reglas-catalogo.js', []),
    'src/catalogo/dominio/filtros.js': ('js/filtros-catalogo.js',
                                        [("import { ErrorApi } from '../../compartido/erroresApi.js';",
                                          "class ErrorApi extends Error {\n"
                                          "  constructor(codigo, extra = {}) { super(codigo); Object.assign(this, { codigo }, extra); }\n"
                                          "}", 1)]),
    'src/carrito/dominio/calculadora.js': ('js/calculadora-carrito.js',
                                           [("from './importes.js';", "from './importes-carrito.js';", 1),
                                            ("from './envioGratis.js';", "from './envio-gratis.js';", 1)]),  # CR-58
    'src/carrito/dominio/envioGratis.js': ('js/envio-gratis.js',
                                           [("from './importes.js';", "from './importes-carrito.js';", 1)]),  # CR-58
    'src/carrito/dominio/importes.js': ('js/importes-carrito.js', []),
    'src/carrito/dominio/verificador.js': ('js/verificador-carrito.js',
                                           [("from './importes.js';", "from './importes-carrito.js';", 1)]),
    'src/cuentas/dominio/correo.js': ('js/correo-checkout.js', []),
    'src/checkout/dominio/validador.js': ('js/validador-checkout.js',
                                          [("from '../../cuentas/dominio/correo.js';",
                                            "from './correo-checkout.js';", 1)]),
    'src/pedidos/dominio/maquinaEstados.js': ('js/maquina-estados-pedidos.js', []),
    'src/pedidos/dominio/estadoGlobal.js': ('js/estado-global-pedidos.js', []),
    'src/pedidos/dominio/importes.js': ('js/importes-pedidos.js', []),
    'src/pedidos/dominio/comision.js': ('js/comision-pedidos.js',
                                        [("from './importes.js';", "from './importes-pedidos.js';", 1)]),
    'src/checkout/dominio/resumen.js': ('js/resumen-checkout.js',
                                        [("from '../../carrito/dominio/calculadora.js';",
                                          "from './calculadora-carrito.js';", 1)]),
}
CSP = ('  <meta name="robots" content="noindex">\n'
       '  <meta http-equiv="Content-Security-Policy" content="default-src \'self\'">\n')
# Solo en la pantalla de acceso, plegadas bajo el formulario: las cuentas internas de la semilla
# (la contraseña es de prueba y pública, A7·IN-04)
NOTA_CUENTAS = ('    <details class="cuentas-demo">\n'
                '      <summary>Cuentas de prueba</summary>\n'
                '      <p>Contraseña de todas: <strong>{contrasena}</strong></p>\n'
                '      <p>Cliente: <strong>cliente.demo@indiconnect.test</strong> (con pedidos de ejemplo).</p>\n'
                '      <p>Operador y marcas: {cuentas}.</p>\n'
                '      <p>Demostración sin seguridad real: no escribas contraseñas que uses en otro sitio.</p>\n'
                '    </details>\n')

ESTILO_CUENTAS = '''
/* Cuentas de prueba de la demostración pública */
.cuentas-demo { margin-top: 2rem; font-size: .8125rem; color: #666666; overflow-wrap: anywhere; }
.cuentas-demo summary { cursor: pointer; text-align: center; }
'''

# Cambios de cada script de la aplicación: (texto original, texto en la demo, veces que debe aparecer)
SCRIPTS = {
    'ui.js': [
        ("location.replace('/login?salida=1')", "location.replace('login.html?salida=1')", 2),
        ("    if (location.pathname === href) a.setAttribute('aria-current', 'page');\n",
         "    const sinExtension = (ruta) => ruta.replace(/\\.html$/, '');\n"
         "    if (sinExtension(location.pathname) === sinExtension(a.pathname)) a.setAttribute('aria-current', 'page');\n", 1),
        ("enlace('/catalogo', 'Catálogo'), enlace('/mis-pedidos', 'Mis pedidos'), enlace('/favoritos', 'Favoritos'), enlace('/perfil', 'Perfil')",
         "enlace('catalogo.html', 'Catálogo'), enlace('mis-pedidos.html', 'Mis pedidos'), enlace('favoritos.html', 'Favoritos'), enlace('perfil.html', 'Perfil')", 1),
        ("  return '/mis-pedidos';\n", "  return 'mis-pedidos.html';\n", 1),
        ("href: '/carrito' }", "href: 'carrito.html' }", 1),
    ],
    'mis-pedidos.js': [
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
        ('`/pedido?id=', '`pedido.html?id=', 1),
    ],
    'recuperar.js': [
        ("'/recuperar'", "'recuperar.html'", 2),
        ("href: '/login'", "href: 'login.html'", 1),
    ],
    'registro.js': [
        ("'/login?registrado=1'", "'login.html?registrado=1'", 1),
        ("href: '/login'", "href: 'login.html'", 1),
        ("href: '/recuperar'", "href: 'recuperar.html'", 1),
    ],
    'login.js': [
        ("location.assign(pedido === rama || pedido.startsWith(`${rama}/`) ? pedido : rama);",
         "location.assign(pedido.startsWith(new URL(rama, location.href).href.replace(/\\.html$/, '')) ? pedido : rama);", 1),
    ],
    'perfil.js': [],
    'progreso.js': [],
    'pedido.js': [
        ("href: `/pedido/${encodeURIComponent(p.id)}`", "href: `confirmacion-pedido.html?id=${encodeURIComponent(p.id)}`", 1),
    ],
    'gestion-comun.js': [
        ("import { el } from './ui.js';\n",
         "import { el } from './ui.js';\n"
         "import { atenderGestion, cerrarInterna, rolActual } from './gestion-demo.js';\n"
         "import { cuentaVigente } from './servidor-demo.js';\n", 1),
        ("""// Petición a la API de gestión con el token CSRF (RNF-23). E-02 → al login recordando la página.
export async function api(metodo, ruta, cuerpo) {
  const opciones = { method: metodo, credentials: 'same-origin', headers: { Accept: 'application/json' } };
  if (metodo !== 'GET') {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.headers['X-CSRF-Token'] = leerCookie('csrf');
    opciones.body = JSON.stringify(cuerpo ?? {});
  }
  const res = await fetch(ruta, opciones).catch(() => null);
  const datos = res ? await res.json().catch(() => null) : null;
  if (res?.status === 401) {
    location.assign(`/login?destino=${encodeURIComponent(location.pathname + location.search)}`);
  }
  return { ok: !!res?.ok, status: res?.status ?? 0, datos: datos ?? { mensaje: 'No hemos podido conectar. Inténtalo de nuevo.' } };
}
""", """// Demostración: la API de gestión se simula en este navegador (gestion-demo.js), con el mismo control de acceso
// por rol. E-02 → al login recordando la página; E-01 → página de acceso denegado, sin datos.
export async function api(metodo, ruta, cuerpo) {
  if (metodo === 'DELETE' && ruta === '/api/sesion') {
    cerrarInterna();
    return { ok: true, status: 204, datos: {} };
  }
  const cliente = Boolean(cuentaVigente());
  const r = atenderGestion(metodo, ruta, cuerpo, { clienteConSesion: cliente });
  if (r.status === 401) location.assign(`login.html?destino=${encodeURIComponent(location.pathname + location.search)}`);
  if (r.status === 403 && r.datos?.codigo === 'A6-E-01') location.replace(`acceso-denegado.html?rol=${rolActual(cliente)}`);
  return { ok: r.ok, status: r.status, datos: r.datos };
}
""", 1),
        ("    location.assign('/login');\n", "    location.assign('login.html');\n", 1),
        ("  const actual = location.pathname;\n"
         "  document.querySelectorAll('.menu-gestion a').forEach((a) => { if (a.getAttribute('href') === actual) a.setAttribute('aria-current', 'page'); });\n",
         "  const sinExtension = (ruta) => ruta.replace(/\\.html$/, '');\n"
         "  const actual = sinExtension(location.pathname);\n"
         "  document.querySelectorAll('.menu-gestion a').forEach((a) => { if (sinExtension(a.pathname) === actual) a.setAttribute('aria-current', 'page'); });\n", 1),
    ],
    'gestion-marca.js': [],
    'gestion-catalogo.js': [],
    'gestion-operador-marcas.js': [],
    'gestion-operador-pedidos.js': [],
    'gestion-operador-comision.js': [],
    'gestion-operador-fallos.js': [],
    'validacion.js': [],
    'carrito.js': [
        ("enlace('/carrito', 'Ver carrito', 'boton ancho'), enlace('/catalogo', 'Seguir comprando', 'panel-seguir')",
         "enlace('carrito.html', 'Ver carrito', 'boton ancho'), enlace('catalogo.html', 'Seguir comprando', 'panel-seguir')", 1),
    ],
    'cabecera-carrito.js': [
        ('''export async function pedirCarrito(metodo, ruta, cuerpo) {
  const opciones = { method: metodo, credentials: 'same-origin', headers: { Accept: 'application/json' } };
  if (cuerpo !== undefined) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(cuerpo);
  }
  try {
    const res = await fetch(ruta, opciones);
    return { ok: res.ok, status: res.status, datos: await res.json().catch(() => null) };
  } catch {
    return { ok: false, status: 0, datos: null };
  }
}
''', '''// Demostración: el carrito y el pago se guardan en este navegador (carrito-demo.js y checkout-demo.js).
import { consultarCarrito } from './carrito-demo.js';
import { consultarCheckout } from './checkout-demo.js';

export async function pedirCarrito(metodo, ruta, cuerpo) {
  if (ruta.startsWith('/api/checkout') || ruta.startsWith('/api/direcciones')) return consultarCheckout(metodo, ruta, cuerpo);
  return consultarCarrito(metodo, ruta, cuerpo);
}
''', 1),
        ("a.href = '/carrito';", "a.href = 'carrito.html';", 1),
    ],
    'pagina-carrito.js': [
        ('href: `/producto/${linea.productoId}`', 'href: `producto.html?id=${linea.productoId}`', 1),
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
        ("href: '/checkout'", "href: 'checkout.html'", 1),
        ("location.assign('/login?requerida=1&destino=%2Fcarrito');",
         "location.assign(`login.html?requerida=1&destino=${encodeURIComponent(location.pathname)}`);", 1),
    ],
    'confirmacion-pedido.js': [
        ("import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';\n",
         "import { formatearPrecio, prepararCabecera } from './catalogo-comun.js';\n"
         "import { atenderPedidos } from './pedidos-demo.js';\n"
         "import { cuentaVigente } from './servidor-demo.js';\n", 1),
        ("const id = decodeURIComponent(location.pathname.split('/').pop());",
         "const id = new URLSearchParams(location.search).get('id') ?? '';", 1),
        ('''async function peticion(metodo, ruta) {
  const opciones = { method: metodo, credentials: 'same-origin', headers: { Accept: 'application/json' } };
  if (metodo !== 'GET') { opciones.headers['Content-Type'] = 'application/json'; opciones.body = '{}'; }
  const res = await fetch(ruta, opciones).catch(() => null);
  return { res, datos: res ? await res.json().catch(() => null) : null };
}
''', '''async function peticion(metodo, ruta) {
  // Demostración: el pedido y sus cancelaciones se leen y se guardan en este navegador (pedidos-demo.js).
  const r = atenderPedidos(metodo, ruta, cuentaVigente()?.correo ?? null);
  return { res: { ok: r.ok }, datos: r.datos };
}
''', 1),
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
        ("href: `/pedido/${encodeURIComponent(datos.id)}`", "href: `confirmacion-pedido.html?id=${encodeURIComponent(datos.id)}`", 1),
        ("history.replaceState(null, '', location.pathname);",
         "history.replaceState(null, '', `${location.pathname}?id=${encodeURIComponent(id)}`);", 1),
    ],
    'checkout.js': [
        ("prepararCabecera();\n",
         "prepararCabecera();\n"
         "document.getElementById('entrar-checkout').href = `login.html?destino=${encodeURIComponent(location.pathname)}`;\n", 1),
        ("location.assign(`/pedido/${encodeURIComponent(datos.pedido.id)}${datos.pedido.yaExistia ? '?repetido=1' : '?nuevo=1'}`);",
         "location.assign(`confirmacion-pedido.html?id=${encodeURIComponent(datos.pedido.id)}${datos.pedido.yaExistia ? '&repetido=1' : '&nuevo=1'}`);", 1),
        ('''  const res = await fetch(`/api/checkout/${checkout.id}/pago`, {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'Idempotency-Key': clave },
    body: JSON.stringify(cuerpo),
  }).catch(() => null);
  const datos = res ? await res.json().catch(() => null) : null;
''', '''  // Demostración: el pago se simula en este navegador (checkout-demo.js).
  const res = await pedirCarrito('POST', `/api/checkout/${checkout.id}/pago`, { ...cuerpo, clave });
  const datos = res.datos;
''', 1),
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
        ("href: '/carrito' }", "href: 'carrito.html' }", 4),
        ("{ href: '/carrito', class: 'editar' }", "{ href: 'carrito.html', class: 'editar' }", 1),
    ],
    'condiciones.js': [],
    'favorito.js': [
        ('`/login?requerida=1&destino=', '`login.html?requerida=1&destino=', 1),
    ],
    'favoritos.js': [
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
        ("location.assign('/login?requerida=1&destino=%2Ffavoritos');",
         "location.assign(`login.html?requerida=1&destino=${encodeURIComponent(location.pathname)}`);", 1),
    ],
    'catalogo.js': [
        ('a[href^="/producto/"]', 'a[href^="producto.html"]', 1),
    ],
    'inicio.js': [
        ('href: `/marcas/${m.id}`', 'href: `marca-publica.html?id=${m.id}`', 1),
    ],
    'marca-publica.js': [
        ("const id = decodeURIComponent(location.pathname.split('/').filter(Boolean).pop() ?? '');",
         "const id = new URLSearchParams(location.search).get('id') ?? '';", 1),
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
    ],
    'producto.js': [
        ('href: `/marcas/${p.marca.id}`', 'href: `marca-publica.html?id=${p.marca.id}`', 1),
        ('href: `/producto/${o.id}`', 'href: `producto.html?id=${o.id}`', 1),
        ('a[href^="/producto/"]', 'a[href^="producto.html"]', 1),
        ("const id = decodeURIComponent(location.pathname.split('/').filter(Boolean).pop() ?? '');",
         "const id = new URLSearchParams(location.search).get('id') ?? '';", 1),
        ("href: '/catalogo'", "href: 'catalogo.html'", 1),
    ],
    'catalogo-comun.js': [
        ('href: `/producto/${p.id}`', 'href: `producto.html?id=${p.id}`', 2),
        ('href: `/producto/${c.id}`', 'href: `producto.html?id=${c.id}`', 2),  # círculos de color de la tarjeta
        ("import { el } from './ui.js';\n",
         "import { el } from './ui.js';\n"
         "import { cuentaVigente } from './servidor-demo.js';\n"
         "import { consultarCatalogo } from './catalogo-demo.js';\n", 1),
        ('''// Petición GET al catálogo. Devuelve { ok, status, datos } y nunca lanza.
export async function pedir(ruta) {
  try {
    const res = await fetch(ruta, { headers: { Accept: 'application/json' } });
    const datos = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, datos };
  } catch {
    return { ok: false, status: 0, datos: null };
  }
}
''', '''// Demostración: el catálogo se consulta en este navegador (catalogo-demo.js).
export async function pedir(ruta) {
  const { status, datos } = consultarCatalogo(ruta);
  return { ok: status < 400, status, datos };
}
''', 1),
        ('`/login?destino=', '`login.html?destino=', 1),
        ("enlace.href = conSesion ? '/mis-pedidos' : rutaLogin();",
         "enlace.href = conSesion ? 'mis-pedidos.html' : rutaLogin();", 1),
        ('''    try {
      const res = await fetch('/api/perfil', { credentials: 'same-origin' });
      conSesion = res.ok;
      if (res.ok) nombre = (await res.json().catch(() => null))?.nombre ?? '';
    } catch { /* sin conexión: se queda como estaba */ }
''', '''    const cuenta = cuentaVigente();
    conSesion = Boolean(cuenta);
    nombre = cuenta?.nombre ?? '';
''', 1),
        ("  window.addEventListener('pageshow', (e) => { if (e.persisted) comprobar(); });\n",
         "  window.addEventListener('pageshow', (e) => { if (e.persisted) comprobar(); });\n"
         "  window.addEventListener('storage', comprobar); // el almacenamiento puede llegar después del aviso\n", 1),
    ],
}

SIMULADOR = '''// Catálogo simulado para la demostración pública. Imita /api/productos (docs/api/catalogo.md de la
// aplicación); no sustituye al servidor ni sirve para probarlo. Parte de los datos de la semilla y aplica lo que hayan
// cambiado los portales de marca y de operador (gestion-estado.js). La validación de los filtros es la de la aplicación.
import { catalogoPublico, marcasTodas } from './gestion-estado.js';
import { IDENTIDADES, DESTACADOS } from './catalogo-datos.js';
import { leerFiltros, normalizar, POR_PAGINA } from './filtros-catalogo.js';
import { aCentimos, compararTallas, agruparPorModelo, modelosPorMarca } from './reglas-catalogo.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const porNombre = (a, b) => (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0);
const precio = (p) => aCentimos(p.precio_desde);
// «novedad» es el orden en que ya llegan los productos.
const COMPARAR = {
  precio_asc: (a, b) => precio(a) - precio(b) || porNombre(a, b),
  precio_desc: (a, b) => precio(b) - precio(a) || porNombre(a, b),
  nombre: porNombre,
};

// Número de productos por cada valor de un filtro.
function contar(productos, valoresDe) {
  const cuenta = new Map();
  for (const p of productos) for (const v of new Set(valoresDe(p))) cuenta.set(v, (cuenta.get(v) ?? 0) + 1);
  return [...cuenta].map(([valor, n]) => ({ valor, productos: n }));
}

function opciones(productos, fichas) {
  const disponibles = (p, campo) => fichas[p.id].variantes.filter((v) => v.disponible).map((v) => v[campo]);
  const categorias = new Map(productos.map((p) => [p.categoria.id, p.categoria.nombre]));
  const precios = productos.map(precio);
  const euros = (c) => (c / 100).toFixed(2);
  return {
    categorias: contar(productos, (p) => [p.categoria.id])
      .map((c) => ({ id: c.valor, nombre: categorias.get(c.valor), productos: c.productos })).sort(porNombre),
    tallas: contar(productos, (p) => disponibles(p, 'talla')).sort((a, b) => compararTallas(a.valor, b.valor)),
    colores: contar(productos, (p) => disponibles(p, 'color')).sort((a, b) => a.valor.localeCompare(b.valor, 'es')),
    precio: precios.length ? { min: euros(Math.min(...precios)), max: euros(Math.max(...precios)) } : { min: null, max: null },
  };
}

function listar(parametros) {
  let f;
  try {
    const consulta = {};
    for (const clave of parametros.keys()) {
      const valores = parametros.getAll(clave);
      consulta[clave] = valores.length > 1 ? valores : valores[0];
    }
    f = leerFiltros(consulta);
  } catch (e) {
    return { status: 400, datos: { codigo: e.codigo, campo: e.campo } };
  }
  const { marcas, productos: todos, fichas } = catalogoPublico();
  const incluye = (lista, valor) => !lista.length || lista.includes(valor);
  const filtrados = todos.filter((p) => incluye(f.marcas, p.marca.id) && incluye(f.categorias, p.categoria.id)
    && (!(f.tallas.length || f.colores.length)
      || fichas[p.id].variantes.some((v) => v.disponible && incluye(f.tallas, v.talla) && incluye(f.colores, v.color)))
    && (f.precioMin === null || precio(p) >= aCentimos(f.precioMin))
    && (f.precioMax === null || precio(p) <= aCentimos(f.precioMax))
    && f.palabras.every((w) => normalizar(`${p.nombre} ${p.marca.nombre} ${p.categoria.nombre}`).includes(w)));
  if (COMPARAR[f.orden]) filtrados.sort(COMPARAR[f.orden]);
  // Un modelo en varios colores sale como una sola tarjeta (CR-59); el total y el contador por marca cuentan modelos.
  const grupable = (p) => ({ ...p, marca_id: p.marca.id, categoria_id: p.categoria.id,
    colores: [...new Set(fichas[p.id].variantes.map((v) => v.color))] });
  const tarjetas = agruparPorModelo(filtrados.map(grupable), todos.map(grupable))
    .map(({ marca_id, categoria_id, colores, colores_modelo, ...tarjeta }) => (colores_modelo ? { ...tarjeta, colores: colores_modelo } : tarjeta));
  const modelos = modelosPorMarca(todos.map(grupable));
  const salto = (f.pagina - 1) * POR_PAGINA;
  return {
    status: 200,
    datos: {
      productos: tarjetas.slice(salto, salto + POR_PAGINA), total: tarjetas.length, pagina: f.pagina,
      paginas: Math.ceil(tarjetas.length / POR_PAGINA), por_pagina: POR_PAGINA,
      marcas: marcas.map((m) => ({ ...m, productos: modelos.get(m.id) ?? 0 })), filtros: opciones(todos, fichas),
    },
  };
}

// RF-16: marcas con su identidad y una imagen, y los productos destacados.
function inicio() {
  const { marcas, productos } = catalogoPublico();
  const destacados = productos.filter((p) => DESTACADOS.includes(p.id));
  return {
    status: 200,
    datos: {
      marcas: marcas.map((m) => {
        const suyos = [...destacados, ...productos].filter((p) => p.marca.id === m.id && p.imagen);
        const { lema = null, color = null, logo = null } = IDENTIDADES[m.id] ?? {};
        return { ...m, lema, color, logo, imagen: suyos[0]?.imagen.ruta ?? null };
      }),
      destacados: destacados.slice(0, 8),
    },
  };
}

// RF-17
function marca(id) {
  const m = marcasTodas().find((x) => x.id === id.toLowerCase() && x.activa);
  if (!m) return { status: 404, datos: { codigo: 'A1-E-08', mensaje: 'No hemos encontrado esta marca.' } };
  const { descripcion = '', lema = null, color = null, logo = null } = IDENTIDADES[m.id] ?? {};
  const categorias = [...new Set(catalogoPublico().productos.filter((p) => p.marca.id === m.id).map((p) => p.categoria.nombre))].sort();
  return { status: 200, datos: { id: m.id, nombre: m.nombre, descripcion, lema, color, logo, categorias } };
}

// RF-15: hasta cuatro productos de la misma categoría y de otra marca.
function relacionados(id) {
  const { productos: todos } = catalogoPublico();
  const actual = todos.find((p) => p.id === id.toLowerCase());
  if (!UUID.test(id) || !actual) return { status: 404, datos: { codigo: 'A1-E-02' } };
  const productos = todos.filter((p) => p.categoria.id === actual.categoria.id && p.marca.id !== actual.marca.id).slice(0, 4);
  return { status: 200, datos: { productos } };
}

export function consultarCatalogo(ruta) {
  const { pathname, searchParams } = new URL(ruta, 'https://demo.invalid');
  if (pathname === '/api/productos') return listar(searchParams);
  if (pathname === '/api/productos/inicio') return inicio();
  const deMarca = pathname.match(/^\\/api\\/productos\\/marcas\\/([^/]+)$/);
  if (deMarca) return marca(decodeURIComponent(deMarca[1]));
  const relacionado = pathname.match(/^\\/api\\/productos\\/([^/]+)\\/relacionados$/);
  if (relacionado) return relacionados(decodeURIComponent(relacionado[1]));
  const id = decodeURIComponent(pathname.slice('/api/productos/'.length)).toLowerCase();
  const { fichas } = catalogoPublico();
  if (!Object.hasOwn(fichas, id)) return { status: 404, datos: { codigo: 'A1-E-02' } };
  return { status: 200, datos: fichas[id] };
}
'''


ACCESO_DENEGADO_JS = '''// W-A6-7 · RF-90 · E-01: texto fijo según el rol, sin datos (en la demo no hay servidor que rellene la plantilla).
const DETALLES = {
  marca: 'Tu rol (marca) no permite abrir el panel del operador. No se muestra información de otras marcas.',
  operador: 'Tu rol (operador) no permite abrir el portal de marca.',
  cliente: 'Tu rol (cliente) no permite abrir esta sección.',
};
const PORTALES = { marca: 'marca.html', operador: 'operador.html', cliente: 'catalogo.html' };
const rol = new URLSearchParams(location.search).get('rol');
document.getElementById('detalle').textContent = DETALLES[rol] ?? DETALLES.cliente;
document.getElementById('volver').href = PORTALES[rol] ?? 'login.html';
'''


def fallar(mensaje):
    sys.exit(f'La demo no se ha modificado. {mensaje}')


def git(app, *args):
    r = subprocess.run(['git', '-C', str(app), *args], capture_output=True)
    if r.returncode:
        fallar(r.stderr.decode('utf-8', 'replace').strip())
    return r.stdout.decode('utf-8')


def git_binario(app, objeto):
    r = subprocess.run(['git', '-C', str(app), 'show', objeto], capture_output=True)
    if r.returncode:
        fallar(r.stderr.decode('utf-8', 'replace').strip())
    return r.stdout


def origen(app, ruta):
    return git(app, 'show', f'{RAMA}:public/{ruta}').replace('\r\n', '\n')


def sustituir(texto, viejo, nuevo, veces, donde):
    n = texto.count(viejo)
    if n != veces:
        fallar(f'{donde}: se esperaba {veces} vez de «{viejo.strip()}» y aparece {n}.')
    return texto.replace(viejo, nuevo)


def fuente(app, ruta):
    return git(app, 'show', f'{RAMA}:{ruta}').replace('\r\n', '\n')


def comprobar_imitados(app):
    cambiados = [r for r, huella in IMITADOS.items()
                 if git(app, 'rev-parse', f'{RAMA}:{r}').strip() != huella]
    if cambiados:
        fallar(f'Ha cambiado la lógica del carrito o del pago ({", ".join(cambiados)}). Revisa '
               'demo/js/carrito-demo.js y checkout-demo.js y actualiza las huellas de IMITADOS.')


def datos_del_carrito(app, fichas):
    """Stock y condiciones de la semilla, solo de lo que se ve en el catálogo."""
    def semilla(nombre):
        return json.loads(fuente(app, f'datos/semilla/{SEMILLA}/{nombre}.json'))

    visibles = {v['id'] for f in fichas.values() for v in f['variantes']}
    marcas = {f['marca']['id'] for f in fichas.values()}
    stock = {v['id']: v['stock'] for v in semilla('variantes') if v['id'] in visibles}
    if visibles - stock.keys():
        fallar(f'La API devuelve variantes que no están en la semilla {SEMILLA}: no se conoce su stock.')
    campos = ['marca_id', 'coste_envio', 'plazo_dias_min', 'plazo_dias_max', 'politica_devolucion']
    condiciones = [{c: fila[c] for c in campos} for fila in semilla('condiciones-marca') if fila['marca_id'] in marcas]
    maximo = re.findall(r"entero\('CARRITO_MAX_POR_LINEA', (\d+)\)", fuente(app, 'src/config/index.js'))
    if len(maximo) != 1:
        fallar('No encuentro el máximo por línea en src/config/index.js.')

    def compacto(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':'))

    return ('// Datos sintéticos de la semilla de la aplicación para el carrito simulado.\n'
            f'export const MAXIMO_POR_LINEA = {maximo[0]};\n'
            f'export const STOCK = {compacto(stock)};\n'
            'export const CONDICIONES = [\n' + ''.join(f'  {compacto(c)},\n' for c in condiciones) + '];\n')


def datos_del_checkout(app, fichas):
    """Métodos de envío de las marcas visibles y condiciones de compra vigentes, de la semilla."""
    def semilla(nombre):
        return json.loads(fuente(app, f'datos/semilla/{SEMILLA}/{nombre}.json'))

    marcas = {f['marca']['id'] for f in fichas.values()}
    campos = ['id', 'marca_id', 'nombre', 'coste', 'plazo_dias_min', 'plazo_dias_max']
    envios = [{c: fila[c] for c in campos} for fila in semilla('metodos-envio') if fila['marca_id'] in marcas]
    vigentes = [c for c in semilla('condiciones-compra') if c['vigente']]
    if len(vigentes) != 1:
        fallar(f'La semilla {SEMILLA} debe tener una sola versión vigente de las condiciones de compra.')

    def compacto(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':'))

    condiciones = {c: vigentes[0][c] for c in ['version', 'texto']}
    return ('// Datos sintéticos de la semilla de la aplicación para el pago simulado.\n'
            f'export const CONDICIONES_COMPRA = {compacto(condiciones)};\n'
            'export const METODOS_ENVIO = [\n' + ''.join(f'  {compacto(m)},\n' for m in envios) + '];\n')


def datos_de_pedidos(app, fichas):
    """Porcentaje de comisión vigente de cada marca visible, de la semilla (ilustrativo, hipótesis N-09)."""
    marcas = {f['marca']['id'] for f in fichas.values()}
    vigentes = {}
    for c in json.loads(fuente(app, f'datos/semilla/{SEMILLA}/comisiones.json')):
        if c['marca_id'] in marcas and (c['marca_id'] not in vigentes or c['vigente_desde'] > vigentes[c['marca_id']]['vigente_desde']):
            vigentes[c['marca_id']] = c
    if marcas - vigentes.keys():
        fallar(f'Hay marcas visibles sin porcentaje de comisión en la semilla {SEMILLA}.')

    def compacto(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':'))

    return ('// Datos sintéticos de la semilla de la aplicación: porcentaje de comisión de cada marca (ilustrativo).\n'
            f"export const COMISIONES = {compacto({m: c['porcentaje'] for m, c in vigentes.items()})};\n")


def datos_de_gestion(app):
    """Cuentas internas, contraseña de prueba y categorías de la semilla para los portales de marca y de operador."""
    def semilla(nombre):
        return json.loads(fuente(app, f'datos/semilla/{SEMILLA}/{nombre}.json'))

    usuarios = [{'correo': u['correo'], 'rol': u['rol'], 'marcaId': u['marca_id']} for u in semilla('usuarios') if u['activo']]
    if not any(u['rol'] == 'operador' for u in usuarios) or not any(u['rol'] == 'marca' for u in usuarios):
        fallar(f'La semilla {SEMILLA} debe tener al menos un operador y una cuenta de marca.')
    categorias = [{'id': c['id'], 'nombre': c['nombre']} for c in semilla('categorias')]

    def compacto(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':'))

    texto = ('// Datos sintéticos de la semilla de la aplicación para los portales de marca y de operador. La contraseña es de\n'
             '// prueba y pública (A7·IN-04): no sirve en ningún otro sitio.\n'
             f"export const CONTRASENA_DEMO = {compacto(semilla('credenciales-demo')['contrasena'])};\n"
             'export const USUARIOS = [\n' + ''.join(f'  {compacto(u)},\n' for u in usuarios) + '];\n'
             f'export const CATEGORIAS = {compacto(categorias)};\n')
    return texto, usuarios, semilla('credenciales-demo')['contrasena']


def comprobar_ficheros(app):
    """Una pantalla nueva en la aplicación obliga a decidir cómo se simula: no se omite en silencio."""
    publicados = git(app, 'ls-tree', '-r', '--name-only', RAMA, 'public').split()
    publicados = [r.removeprefix('public/') for r in publicados]
    paginas_gestion = git(app, 'ls-tree', '--name-only', RAMA, 'src/gestion/paginas/').split()
    desconocidas = [r for r in paginas_gestion if r.removeprefix('src/gestion/paginas/').removesuffix('.html') not in PAGINAS_GESTION]
    if desconocidas:
        fallar(f'La aplicación tiene pantallas de gestión que el script no conoce: {", ".join(desconocidas)}.')
    conocidos = ({f'{p}.html' for p in PAGINAS} | {'index.html', 'js/api.js'} | set(ESTILOS)
                 | {f'js/{s}' for s in SCRIPTS})
    nuevos = [r for r in publicados if r.endswith(('.html', '.js', '.css')) and r not in conocidos]
    if nuevos:
        fallar(f'La aplicación tiene ficheros que el script no conoce: {", ".join(nuevos)}.')
    faltan = [r for r in PROPIOS_DE_LA_DEMO if not (DEMO / r).is_file()]
    if faltan:
        fallar(f'Faltan ficheros propios de la demo: {", ".join(faltan)}.')
    return [r for r in publicados if r.startswith('img/')]


def pagina(app, nombre, nota=''):
    archivo = f'{nombre}.html'
    gestion = nombre in PAGINAS_GESTION
    t = fuente(app, f'src/gestion/paginas/{archivo}') if gestion else origen(app, archivo)
    viewport = '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
    t = sustituir(t, viewport, viewport + CSP, 1, archivo)
    if nota:
        t = sustituir(t, '  </main>\n', nota + '  </main>\n', 1, archivo)
    if nombre == 'checkout':
        # Fase 2 (RF-47): «Iniciar sesión» vuelve al checkout; el destino lo pone checkout.js (la CSP no admite scripts en línea)
        t = sustituir(t, 'href="/login?destino=%2Fcheckout"', 'id="entrar-checkout" href="login.html"', 1, archivo)
    if nombre == 'acceso-denegado':
        # La plantilla del servidor lleva {{DETALLE}} y {{PORTAL}}: aquí los rellena js/acceso-denegado.js
        t = sustituir(t, '<p>{{DETALLE}}</p>', '<p id="detalle"></p>', 1, archivo)
        t = sustituir(t, '<a class="boton" href="{{PORTAL}}">', '<a class="boton" id="volver" href="login.html">', 1, archivo)
        t = sustituir(t, '</head>', '  <script type="module" src="/js/acceso-denegado.js"></script>\n</head>', 1, archivo)
    if gestion or 'rel="icon"' not in t:  # las pantallas de gestión y la confirmación no declaran icono: sin él el navegador pide /favicon.ico y falla
        t = sustituir(t, '</head>', '  <link rel="icon" href="img/favicon.svg" type="image/svg+xml">' + chr(10) + '</head>', 1, archivo)
    t = t.replace('href="/"', 'href="index.html"')
    for ruta, destino in RUTAS_GESTION.items():
        t = t.replace(f'href="{ruta}"', f'href="{destino}"')
    t = re.sub(r'(href|src)="/(css|js|img)/', r'\1="\2/', t)
    t = re.sub(r'href="/(' + '|'.join(PAGINAS) + r')"', r'href="\1.html"', t)
    sobra = re.findall(r'(?:href|src|action)="/[^"]*"', t)
    if sobra:
        fallar(f'{archivo}: quedan rutas absolutas {sobra}.')
    return t


def datos_del_catalogo(app, api):
    """Respuestas reales de la API con los datos de prueba: solo productos, ni usuarios ni claves."""
    def leer(url):
        try:
            with urllib.request.urlopen(url, timeout=20) as r:
                return json.load(r)
        except OSError as e:
            fallar(f'No responde {url} ({e}). Arranca la aplicación y vuelve a intentarlo.')

    def hacer_relativa(imagen):
        if imagen:
            imagen['ruta'] = imagen['ruta'].removeprefix('/')

    def semilla(nombre):
        return json.loads(fuente(app, f'datos/semilla/{SEMILLA}/{nombre}.json'))

    def ficha_de(id_):
        ficha = leer(f'{api}/{id_}')
        for imagen in ficha['imagenes']:
            hacer_relativa(imagen)
        return ficha

    def tarjeta_de(ficha):
        """La tarjeta de un producto, reconstruida desde su ficha (el listado ya viene agrupado por modelo, CR-59)."""
        imagenes = ficha['imagenes']
        return {'id': ficha['id'], 'nombre': ficha['nombre'], 'marca': ficha['marca'], 'categoria': ficha['categoria'],
                'precio_desde': ficha['precio_desde'],
                'imagen': {'ruta': imagenes[0]['ruta'], 'texto_alternativo': imagenes[0]['texto_alternativo']} if imagenes else None,
                'imagen_secundaria': imagenes[1]['ruta'] if len(imagenes) > 1 else None}

    listado = leer(api)
    for n in range(2, listado['paginas'] + 1):
        listado['productos'] += leer(f'{api}?pagina={n}')['productos']
    if not listado['productos']:
        fallar('La API no devuelve productos. Carga los datos de prueba (npm run semilla).')
    # La demo necesita cada color como producto propio (carrito, favoritos, fichas): su catálogo simulado los agrupa.
    fichas = {}
    productos = []
    for p in listado['productos']:
        hacer_relativa(p['imagen'])
        if p.get('imagen_secundaria'):
            p['imagen_secundaria'] = p['imagen_secundaria'].removeprefix('/')
        if p.get('colores'):
            for c in p['colores']:
                fichas[c['id']] = ficha_de(c['id'])
                productos.append(tarjeta_de(fichas[c['id']]))
        else:
            fichas[p['id']] = ficha_de(p['id'])
            if tarjeta_de(fichas[p['id']]) != {k: p.get(k) for k in tarjeta_de(fichas[p['id']])}:
                fallar(f"La tarjeta de {p['nombre']} no coincide con la reconstruida desde su ficha.")
            productos.append(p)
    # «novedad»: el orden de la API sin agrupar (creado_en descendente, nombre, id)
    creados = {p['id']: p['creado_en'] for p in semilla('productos')}
    productos.sort(key=lambda p: (p['nombre'], p['id']))
    productos.sort(key=lambda p: creados[p['id']], reverse=True)  # estable: los empates conservan el orden anterior
    for marca in listado['marcas']:
        marca['productos'] = sum(1 for p in productos if p['marca']['id'] == marca['id'])

    def compacto(valor):
        return json.dumps(valor, ensure_ascii=False, separators=(',', ':'))

    identidades = {m['id']: {'descripcion': m['descripcion'], **m['identidad']} for m in semilla('marcas') if m['activa']}
    for identidad in identidades.values():
        if identidad.get('logo'):
            identidad['logo'] = identidad['logo'].removeprefix('/')
    destacados = [p['id'] for p in semilla('productos') if p['destacado'] and p['id'] in fichas]
    texto = ('// Datos sintéticos: copia de las respuestas de la API con la semilla de la aplicación.\n'
             f"export const IDENTIDADES = {compacto(identidades)};\n"
             f'export const DESTACADOS = {compacto(destacados)};\n'
             f"export const MARCAS = {compacto(listado['marcas'])};\n"
             'export const PRODUCTOS = [\n' + ''.join(f'  {compacto(p)},\n' for p in productos) + '];\n'
             'export const FICHAS = {\n'
             + ''.join(f'  {compacto(i)}: {compacto(f)},\n' for i, f in fichas.items()) + '};\n')
    return texto, fichas, len(listado['marcas'])


def escribir(ruta, texto):
    destino = DEMO / ruta
    destino.parent.mkdir(parents=True, exist_ok=True)
    # Se respeta el final de línea que ya tenga el fichero.
    if destino.exists() and b'\r\n' in destino.read_bytes():
        texto = texto.replace('\n', '\r\n')
    destino.write_bytes(texto.encode('utf-8'))


def main():
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
    argumentos = argparse.ArgumentParser(description='Regenera la demo pública a partir de la aplicación.')
    argumentos.add_argument('app', type=Path, help='carpeta del repositorio de la aplicación')
    argumentos.add_argument('--api', default='http://localhost:3000/api/productos', help='API del catálogo')
    argumentos.add_argument('--rama', default='origin/main', help='rama de la aplicación de la que se leen las pantallas')
    argumentos.add_argument('--semilla', default='v1', help='versión de la semilla con la que está cargada la API (v1, v2…)')
    opciones = argumentos.parse_args()
    global RAMA, SEMILLA
    RAMA = opciones.rama
    SEMILLA = opciones.semilla
    app = opciones.app.resolve()

    imagenes = comprobar_ficheros(app)
    binarios = {}
    comprobar_imitados(app)
    datos_gestion, usuarios, contrasena = datos_de_gestion(app)
    cuentas = ', '.join(f'<strong>{u["correo"]}</strong>' for u in usuarios)
    nota_login = NOTA_CUENTAS.format(contrasena=contrasena, cuentas=cuentas)
    salida = {f'{p}.html': pagina(app, p, nota_login if p == 'login' else '') for p in PAGINAS + PAGINAS_GESTION}
    salida['js/acceso-denegado.js'] = ACCESO_DENEGADO_JS
    salida['js/gestion-datos.js'] = datos_gestion
    salida['index.html'] = pagina(app, 'index')
    salida['css/estilos.css'] = origen(app, 'css/estilos.css').rstrip('\n') + '\n' + ESTILO_CUENTAS
    for estilo in ESTILOS[1:]:
        salida[estilo] = origen(app, estilo)
    for nombre, cambios in SCRIPTS.items():
        t = origen(app, f'js/{nombre}')
        for viejo, nuevo, veces in cambios:
            t = sustituir(t, viejo, nuevo, veces, nombre)
        salida[f'js/{nombre}'] = t
    for ruta in imagenes:
        if ruta.endswith('.jpg'):
            binarios[ruta] = git_binario(app, f'{RAMA}:public/{ruta}')
        elif ruta.endswith(('.svg', '.ico')):
            salida[ruta] = origen(app, ruta)
    salida['js/catalogo-datos.js'], fichas, marcas = datos_del_catalogo(app, opciones.api)
    salida['js/catalogo-demo.js'] = SIMULADOR
    salida['js/carrito-datos.js'] = datos_del_carrito(app, fichas)
    salida['js/checkout-datos.js'] = datos_del_checkout(app, fichas)
    salida['js/pedidos-datos.js'] = datos_de_pedidos(app, fichas)
    for ruta_app, (destino, cambios) in COPIADOS.items():
        t = fuente(app, ruta_app)
        for viejo, nuevo, veces in cambios:
            t = sustituir(t, viejo, nuevo, veces, ruta_app)
        salida[destino] = f'// Copia de {ruta_app} de la aplicación.\n{t}'

    for ruta, texto in salida.items():
        escribir(ruta, texto)
    for ruta, contenido in binarios.items():
        (DEMO / ruta).parent.mkdir(parents=True, exist_ok=True)
        (DEMO / ruta).write_bytes(contenido)
    commit = git(app, 'rev-parse', '--short', RAMA).strip()
    print(f'Demo generada desde {RAMA} ({commit}): {len(salida) + len(binarios)} ficheros, {len(fichas)} productos y {marcas} marcas.')


if __name__ == '__main__':
    main()
