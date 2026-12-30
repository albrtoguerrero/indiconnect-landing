// Genera data/pruebas.json, que alimenta la sección «Testing» de la landing.
// Lee las pruebas de Playwright de la aplicación y el resultado de su última ejecución.
//
// Uso (desde la raíz de la landing):
//   node tools/pruebas/generar.mjs [carpeta-de-la-app]               actualiza casos y último resultado
//   node tools/pruebas/generar.mjs [carpeta-de-la-app] --registrar   además anota la ejecución en el historial
//   node tools/pruebas/generar.mjs [carpeta-de-la-app] --nota "texto"  texto de esa ejecución (español)
//
// La carpeta de la aplicación es, por defecto, ../INDICONNECT-APP. Antes hay que haber ejecutado
// `npx playwright test` en ella: el resultado sale de test-results/resultados.json.
//
// Lo que sale de la aplicación (código y tipo del caso, requisitos, resultado) se reescribe siempre.
// Lo que escribe una persona (el texto en inglés de cada caso, las notas, los defectos, los límites)
// se conserva entre ejecuciones.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SALIDA = path.join(RAIZ, 'data', 'pruebas.json');
const args = process.argv.slice(2);
const registrar = args.includes('--registrar');
const iNota = args.indexOf('--nota');
const nota = iNota >= 0 ? args[iNota + 1] : '';
const carpetaApp = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--nota') ?? path.join(RAIZ, '..', 'INDICONNECT-APP'));

// Áreas probadas. Cada una reúne los casos de un fichero de pruebas y sus documentos en la aplicación.
const AREAS = [
  {
    id: 'login',
    nombre: { es: 'Inicio de sesión, registro y recuperación', en: 'Sign-in, registration and recovery' },
    requisitos: 'RF-73 · RF-74 · RF-76 · RF-90',
    spec: 'tests/e2e/login.spec.ts',
    fichas: 'docs/pruebas/h5-login-fichas.md',
    informe: 'docs/pruebas/h5-login-informe.md',
  },
  {
    id: 'carrito',
    nombre: { es: 'Carrito', en: 'Cart' },
    requisitos: 'RF-19 a RF-33',
    spec: 'tests/e2e/carrito.spec.ts',
    fichas: 'docs/pruebas/h5-carrito-fichas.md', // borrador: la propia ficha indica su estado
    informe: 'docs/pruebas/h5-carrito-informe.md',
  },
  {
    id: 'catalogo',
    nombre: { es: 'Catálogo y ficha de producto', en: 'Catalogue and product page' },
    requisitos: 'RF-01 a RF-13 · RF-15 a RF-18',
    spec: 'tests/e2e/catalogo.spec.ts',
    fichas: 'docs/pruebas/h5-catalogo-fichas.md', // borrador: la propia ficha indica su estado
    informe: 'docs/pruebas/h5-catalogo-informe.md',
  },
  {
    id: 'checkout',
    nombre: { es: 'Checkout y pago simulado', en: 'Checkout and simulated payment' },
    requisitos: 'RF-36 a RF-48',
    spec: 'tests/e2e/checkout.spec.ts',
    fichas: 'docs/pruebas/h5-checkout-fichas.md',
    informe: 'docs/pruebas/h5-checkout-informe.md',
    repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/', // rama propia de esta área
  },
  {
    id: 'pedidos',
    nombre: { es: 'Pedido y subpedidos', en: 'Order and suborders' },
    requisitos: 'RF-51 a RF-65 · RF-67 · RF-68',
    spec: 'tests/e2e/pedidos.spec.ts',
    fichas: 'docs/pruebas/h5-pedidos-fichas.md',
    informe: 'docs/pruebas/h5-pedidos-informe.md',
    repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/', // misma rama que el checkout
  },
  {
    id: 'cuenta',
    nombre: { es: 'Cuenta del cliente', en: 'Customer account' },
    requisitos: 'RF-71 · RF-72 · RF-75',
    spec: 'tests/e2e/cuenta.spec.ts',
    fichas: 'docs/pruebas/h5-cuenta-fichas.md',
    informe: 'docs/pruebas/h5-cuenta-informe.md',
    repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/', // misma rama que el checkout
  },
  {
    id: 'favoritos',
    nombre: { es: 'Favoritos', en: 'Favourites' },
    requisitos: 'RF-14',
    spec: 'tests/e2e/favoritos.spec.ts',
    fichas: 'docs/pruebas/h5-favoritos-fichas.md',
    informe: 'docs/pruebas/h5-favoritos-informe.md',
    repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/', // misma rama que el checkout
  },
  {
    id: 'marcas-operacion',
    nombre: { es: 'Marcas y operación del grupo', en: 'Brands and group operation' },
    requisitos: 'RF-80 a RF-89 · RF-91',
    spec: 'tests/e2e/marcas-operacion.spec.ts',
    fichas: 'docs/pruebas/h5-marcas-operacion-fichas.md',
    informe: 'docs/pruebas/h5-marcas-operacion-informe.md',
    repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/', // misma rama que el checkout
  },
];

// Código de las pruebas que se publica en la documental (copia de texto en codigo/<ruta>.txt).
// El repositorio de la aplicación es privado: sin esta copia, nadie ajeno al equipo podría leerlo.
const CODIGO = [
  { ruta: 'tests/e2e/login.spec.ts', nivel: 'e2e', es: 'Sistema: los 12 casos de login (CP-L01 a CP-L12), con Playwright', en: 'System: the 12 login cases (CP-L01 to CP-L12), with Playwright' },
  { ruta: 'tests/e2e/carrito.spec.ts', nivel: 'e2e', es: 'Sistema: los 31 casos del carrito (CP-01 a CP-31), con Playwright', en: 'System: the 31 cart cases (CP-01 to CP-31), with Playwright' },
  { ruta: 'tests/e2e/catalogo.spec.ts', nivel: 'e2e', es: 'Sistema: los 37 casos del catálogo (CP-C01 a CP-C37), con Playwright', en: 'System: the 37 catalogue cases (CP-C01 to CP-C37), with Playwright' },
  { ruta: 'tests/e2e/checkout.spec.ts', nivel: 'e2e', es: 'Sistema: los 23 casos del checkout (CP-K01 a CP-K23), con Playwright', en: 'System: the 23 checkout cases (CP-K01 to CP-K23), with Playwright' },
  { ruta: 'tests/e2e/pedidos.spec.ts', nivel: 'e2e', es: 'Sistema: los 16 casos del pedido (CP-P01 a CP-P16), con Playwright', en: 'System: the 16 order cases (CP-P01 to CP-P16), with Playwright' },
  { ruta: 'tests/e2e/cuenta.spec.ts', nivel: 'e2e', es: 'Sistema: los 9 casos de la cuenta (CP-A01 a CP-A09), con Playwright', en: 'System: the 9 account cases (CP-A01 to CP-A09), with Playwright' },
  { ruta: 'tests/e2e/favoritos.spec.ts', nivel: 'e2e', es: 'Sistema: los 7 casos de los favoritos (CP-F01 a CP-F07), con Playwright', en: 'System: the 7 favourites cases (CP-F01 to CP-F07), with Playwright' },
  { ruta: 'tests/e2e/marcas-operacion.spec.ts', nivel: 'e2e', es: 'Sistema: los 12 casos de marcas y operación (CP-M01 a CP-M05 y CP-O01 a CP-O07), con Playwright', en: 'System: the 12 brands and operation cases (CP-M01 to CP-M05 and CP-O01 to CP-O07), with Playwright' },
  { ruta: 'tests/catalogo/api.test.js', nivel: 'integ', es: 'Integración · catálogo: listado, ficha y errores', en: 'Integration · catalogue: listing, product page and errors' },
  { ruta: 'tests/catalogo/fase2.test.js', nivel: 'integ', es: 'Integración · catálogo: filtros, búsqueda, orden y relacionados', en: 'Integration · catalogue: filters, search, sorting and related products' },
  { ruta: 'tests/catalogo/agrupacion.test.js', nivel: 'integ', es: 'Integración · catálogo: un modelo en varios colores', en: 'Integration · catalogue: one model in several colours' },
  { ruta: 'tests/catalogo/reglas.test.js', nivel: 'unit', es: 'Unitaria: reglas del catálogo', en: 'Unit: catalogue rules' },
  { ruta: 'tests/e2e/servidor.mjs', nivel: 'e2e', es: 'Arranque de la aplicación sobre su propia base de pruebas, recreada con la semilla v2', en: 'Starts the application on its own test database, recreated with seed v2' },
  { ruta: 'playwright.config.ts', nivel: 'e2e', es: 'Configuración de Playwright: Edge, un solo proceso, sin reintentos, informes', en: 'Playwright configuration: Edge, a single worker, no retries, reports' },
  { ruta: 'tests/api/sesion.test.js', nivel: 'integ', es: 'Integración · RF-74: inicio y cierre de sesión', en: 'Integration · RF-74: sign in and sign out' },
  { ruta: 'tests/api/registro.test.js', nivel: 'integ', es: 'Integración · RF-73: registro', en: 'Integration · RF-73: registration' },
  { ruta: 'tests/api/recuperacion.test.js', nivel: 'integ', es: 'Integración · RF-76: recuperación de contraseña', en: 'Integration · RF-76: password recovery' },
  { ruta: 'tests/gestion/a6-api.test.js', nivel: 'integ', es: 'Integración · RF-90: acceso por rol a las zonas de gestión', en: 'Integration · RF-90: role-based access to the management zones' },
  { ruta: 'tests/unit/credenciales.test.js', nivel: 'unit', es: 'Unitaria: hash, sal y tokens', en: 'Unit: hash, salt and tokens' },
  { ruta: 'tests/unit/limitador.test.js', nivel: 'unit', es: 'Unitaria: limitador de intentos fallidos', en: 'Unit: failed-attempt limiter' },
  { ruta: 'tests/unit/validacion.test.js', nivel: 'unit', es: 'Unitaria: validación de correo y contraseña', en: 'Unit: email and password validation' },
  { ruta: 'tests/utilidades.js', nivel: 'integ', es: 'Utilidades compartidas por las pruebas de integración', en: 'Helpers shared by the integration tests' },
  { ruta: 'tests/setup.js', nivel: 'integ', es: 'Preparación común de vitest (entorno de pruebas)', en: 'Common vitest setup (test environment)' },
];

const leer = (ruta) => readFileSync(ruta, 'utf8').replace(/\r\n/g, '\n');
const anterior = existsSync(SALIDA) ? JSON.parse(readFileSync(SALIDA, 'utf8')) : { areas: [], runs: [], defects: [], limits: [] };
const casoAnterior = (area, id) => anterior.areas.find((a) => a.id === area)?.cases.find((c) => c.id === id);

// Resultado de la última ejecución: título completo del test -> estado y duración
const rutaResultados = path.join(carpetaApp, 'test-results', 'resultados.json');
if (!existsSync(rutaResultados)) {
  console.error(`Falta ${rutaResultados}. Ejecuta antes «npx playwright test» en la aplicación.`);
  process.exit(1);
}
const resultados = JSON.parse(readFileSync(rutaResultados, 'utf8'));
const porTitulo = new Map();
(function recorrer(suites) {
  for (const s of suites ?? []) {
    recorrer(s.suites);
    for (const spec of s.specs ?? []) {
      const r = spec.tests[0]?.results.at(-1);
      porTitulo.set(spec.title, { estado: spec.ok ? 'Pasa' : 'Falla', segundos: Math.round((r?.duration ?? 0) / 100) / 10, archivo: spec.file ?? '' });
    }
  }
})(resultados.suites);

// Tipo de un caso (Positivo, Negativo, Límite): de su ficha si la hay, o del encabezado del borrador
function tipoDe(textoFichas, codigo) {
  if (!textoFichas) return '';
  const inicio = textoFichas.search(new RegExp(`^#{2,3} ${codigo} · `, 'm'));
  if (inicio < 0) return '';
  const trozo = textoFichas.slice(inicio, inicio + 1800);
  const fila = trozo.match(/^\| Tipo \| ([^|]+) \|/m);
  if (fila) return fila[1].trim();
  const cabecera = trozo.match(new RegExp(`^#{2,3} ${codigo} · (Positivo|Negativo|Límite)`, 'm'));
  return cabecera ? cabecera[1] : '';
}

// ---------- Fichas: el texto de cada ficha, con su formato, se copia a la documental ----------
const limpio = (s) => s.replace(/\*\*/g, '').replace(/`/g, '').trim();
const celdas = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => limpio(c));
const esFilaTabla = (l) => l.trim().startsWith('|');

// Fichas con tablas (login): ## CP-Lxx · título, Estado, tabla Campo/Contenido, tabla Paso, texto, Postcondición
function fichasConTablas(md) {
  const out = {};
  for (const bloque of md.split(/\n---\n/)) {
    const cab = bloque.match(/^## (CP-[A-Z]*\d+) · (.+)$/m);
    if (!cab) continue;
    const ficha = { titulo: limpio(cab[2]), estado: '', campos: [], pasos: [], texto: [], post: '' };
    let tabla = null;
    for (const linea of bloque.split('\n')) {
      const l = linea.trim();
      if (!l || l.startsWith('## ')) { tabla = null; continue; }
      if (l.startsWith('**Estado:**')) { ficha.estado = limpio(l.replace('**Estado:**', '')); continue; }
      if (l.startsWith('**Postcondición:**')) { ficha.post = limpio(l.replace('**Postcondición:**', '')); continue; }
      if (esFilaTabla(l)) {
        const c = celdas(l);
        if (/^[-: |]+$/.test(l)) continue;
        if (c[0] === 'Campo') { tabla = 'campos'; continue; }
        if (c[0] === 'Paso') { tabla = 'pasos'; continue; }
        if (tabla === 'campos') ficha.campos.push([c[0], c.slice(1).join(' | ')]);
        else if (tabla === 'pasos') ficha.pasos.push(c);
        continue;
      }
      tabla = null;
      ficha.texto.push(limpio(l.replace(/^- /, '')));
    }
    out[cab[1]] = ficha;
  }
  return out;
}

// Fichas con viñetas (carrito): ## RF-xx · título + Criterio, y debajo ### CP-nn · Tipo con - **Campo:** valor
function fichasConVinetas(md) {
  const out = {};
  let rf = null;
  for (const bloque of md.split(/\n(?=#{2,3} )/)) {
    const h2 = bloque.match(/^## (RF-\d+) · (.+)$/m);
    if (h2 && bloque.startsWith('## ')) {
      const crit = bloque.match(/^\*\*Criterio[^\n]*$/m);
      rf = { id: h2[1], titulo: limpio(h2[2]), criterio: crit ? limpio(crit[0]) : '' };
      continue;
    }
    const h3 = bloque.match(/^### (CP-[A-Z]*\d+) · (.+)$/m);
    if (!h3 || !rf) continue;
    const [, tipo, nota] = limpio(h3[2]).match(/^([^(]+?)\s*(?:\((.*)\))?$/);
    const ficha = { titulo: rf.titulo, estado: /\*\*Estado:\*\* fichas \*\*aprobadas/.test(md) ? 'aprobada por el Product Owner el 30 de diciembre de 2026' : (nota ? 'borrador · ' + nota : 'borrador pendiente de aprobación'), campos: [['Requisito', rf.id + ' · ' + rf.titulo], ['Tipo', tipo]], pasos: [], texto: [], post: '' };
    if (rf.criterio) ficha.campos.push(['Criterio', rf.criterio.replace(/^Criterio\s*/, '').replace(/^:\s*/, '')]);
    for (const linea of bloque.split('\n').slice(1)) {
      const m = linea.trim().match(/^- \*\*([^:]+):\*\*\s*(.*)$/);
      if (!m) continue;
      if (m[1] === 'Postcondición') ficha.post = limpio(m[2]); else ficha.campos.push([m[1], limpio(m[2])]);
    }
    out[h3[1]] = ficha;
  }
  return out;
}

// Datos comunes de un fichero de fichas: estado, precondición común y preguntas abiertas
function comunDe(md) {
  const estado = md.match(/^\*\*Estado:\*\*\s*(.+)$/m);
  const pre = md.match(/^\*\*Precondición común:\*\*\s*(.+)$/m);
  const preg = md.match(/^## Preguntas abiertas\n+([\s\S]*?)(?=\n## |$)/m);
  return {
    estado: estado ? limpio(estado[1]) : '',
    precondicion: pre ? limpio(pre[1]) : '',
    preguntas: preg ? preg[1].split('\n').filter((l) => /^\d+\./.test(l.trim())).map((l) => limpio(l.replace(/^\d+\.\s*/, ''))) : [],
  };
}

// Informe de ejecución: cabecera (líneas en negrita) y secciones con párrafos, listas y tablas
function informeDe(md) {
  const lineas = md.split('\n');
  const informe = { titulo: limpio((lineas.find((l) => l.startsWith('# ')) ?? '').replace(/^# /, '')), cabecera: [], secciones: [] };
  let sec = null, tabla = null;
  for (const linea of lineas) {
    const l = linea.trim();
    if (!l || l.startsWith('# ')) { tabla = null; continue; }
    if (l.startsWith('## ')) { sec = { titulo: limpio(l.slice(3)), bloques: [] }; informe.secciones.push(sec); tabla = null; continue; }
    if (esFilaTabla(l)) {
      if (/^[-: |]+$/.test(l)) continue;
      if (!tabla) { tabla = { tabla: { headers: celdas(l), rows: [] } }; sec.bloques.push(tabla); } else tabla.tabla.rows.push(celdas(l));
      continue;
    }
    tabla = null;
    const campo = l.match(/^\*\*([^:*]+):\*\*\s*(.*)$/);
    if (!sec && campo) { informe.cabecera.push([campo[1], limpio(campo[2])]); continue; }
    if (!sec) continue;
    if (l.startsWith('- ')) {
      const prev = sec.bloques.at(-1);
      if (prev?.lista) prev.lista.push(limpio(l.slice(2))); else sec.bloques.push({ lista: [limpio(l.slice(2))] });
    } else sec.bloques.push({ p: limpio(l) });
  }
  return informe;
}

const areas = AREAS.map((def) => {
  const codigoSpec = leer(path.join(carpetaApp, def.spec));
  const fichas = def.fichas ? leer(path.join(carpetaApp, def.fichas)) : '';
  const casos = [];
  const fichasMap = fichas ? (/^## CP-[A-Z]/m.test(fichas) ? fichasConTablas(fichas) : fichasConVinetas(fichas)) : {};
  // Los casos salen de los títulos que Playwright ejecutó, para incluir también los generados en bucles
  for (const [titulo, res] of porTitulo) {
    if (!res.archivo.replace(/\\/g, '/').endsWith(path.basename(def.spec))) continue;
    // Dos formatos: «CP-01 · RF-19: título» y «CP-K01 · título [RF-36 · CA-A3-01]»
    const corchetes = titulo.match(/^(CP-[A-Z]*\d+) · (.*) \[([^\]]*RF-\d+[^\]]*)\]$/);
    const m = corchetes ? [titulo, corchetes[1], corchetes[3], corchetes[2]] : titulo.match(/^(CP-[A-Z]*\d+) · ([^:]*?): (.*)$/);
    if (!m) continue;
    const [, id, requisitos, descripcion] = m;
    const previo = casoAnterior(def.id, id);
    casos.push({
      id,
      requisitos: [...requisitos.matchAll(/RF-\d+/g)].map((x) => x[0]).join(' · '),
      tipo: tipoDe(fichas, id) || fichasMap[id]?.campos.find((x) => x[0] === 'Tipo')?.[1]?.replace(/\s*\(.*$/, '').replace(/ (inferior|superior)$/, '') || previo?.tipo || '',
      es: descripcion,
      en: previo?.en ?? '',
      resultado: res.estado,
      segundos: res.segundos,
      ficha: fichasMap[id] ?? null,
    });
  }
  // casos que solo existen como ficha (aún sin programar)
  for (const [id, f] of Object.entries(fichasMap)) {
    if (casos.some((c) => c.id === id)) continue;
    const previo = casoAnterior(def.id, id);
    const campo = (k) => f.campos.find((x) => x[0] === k)?.[1] ?? '';
    casos.push({
      id,
      requisitos: [...campo('Requisito').matchAll(/RF-\d+/g)].map((x) => x[0]).join(' · '),
      tipo: campo('Tipo'),
      es: f.titulo,
      en: previo?.en ?? '',
      resultado: 'Sin ejecutar',
      segundos: null,
      ficha: f,
    });
  }
  casos.sort((a, b) => a.id.localeCompare(b.id, 'es', { numeric: true }));
  return {
    id: def.id, nombre: def.nombre, requisitos: def.requisitos, spec: def.spec,
    ...(def.repositorio ? { repositorio: def.repositorio } : {}),
    fichas: def.fichas, informe: def.informe, informeDoc: def.informe ? informeDe(leer(path.join(carpetaApp, def.informe))) : null, comun: fichas ? comunDe(fichas) : null, cases: casos,
  };
});

// Historial de ejecuciones: solo crece con --registrar, y no repite la misma ejecución
const runs = [...(anterior.runs ?? [])];
const fecha = resultados.stats.startTime.slice(0, 10);
const id = resultados.stats.startTime;
if (registrar && !runs.some((r) => r.id === id)) {
  const todos = areas.flatMap((a) => a.cases);
  runs.push({
    id, fecha,
    areas: Object.fromEntries(areas.map((a) => [a.id, {
      casos: a.cases.length, pasan: a.cases.filter((c) => c.resultado === 'Pasa').length,
    }])),
    casos: todos.length,
    pasan: todos.filter((c) => c.resultado === 'Pasa').length,
    fallan: todos.filter((c) => c.resultado === 'Falla').length,
    playwright: resultados.config?.version ?? '',
    nota: { es: nota, en: '' },
  });
}

// copia el código a la landing, sin cambiar una línea
const codigo = CODIGO.map((c) => {
  const texto = leer(path.join(carpetaApp, c.ruta));
  const destino = path.join(RAIZ, 'codigo', c.ruta + '.txt');
  mkdirSync(path.dirname(destino), { recursive: true });
  writeFileSync(destino, texto);
  return { ...c, lineas: texto.split('\n').length - (texto.endsWith('\n') ? 1 : 0) };
});

const salida = {
  actualizado: fecha,
  repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/main/',
  areas,
  runs,
  codigo,
  siguientes: anterior.siguientes ?? null, // reparto escrito a mano: qué toca probar ahora
  vitest: anterior.vitest ?? null,
  coverage: anterior.coverage ?? [],
  defects: anterior.defects ?? [],
  limits: anterior.limits ?? [],
};
writeFileSync(SALIDA, JSON.stringify(salida, null, 2) + '\n');

const total = areas.flatMap((a) => a.cases);
console.log(`Generado data/pruebas.json: ${total.length} casos, ${total.filter((c) => c.resultado === 'Pasa').length} pasan, ${runs.length} ejecuciones registradas.`);
const sinEn = total.filter((c) => !c.en).length;
if (sinEn) console.log(`Aviso: ${sinEn} casos sin texto en inglés (la web mostrará el español).`);
