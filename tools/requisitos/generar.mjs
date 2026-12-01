// A partir de requisitos/*.json genera:
//   docs/requisitos/RF-xx_vN.docx   un documento Word por requisito y versión
//   js/changes.data.js              los datos del apartado «Cambios» de la web
//
// Uso:  node tools/requisitos/generar.mjs              genera lo que falte
//       node tools/requisitos/generar.mjs --comprobar  no escribe; falla si algo está sin generar
//       node tools/requisitos/generar.mjs --rehacer    permite corregir documentos ya emitidos
//
// Una versión ya emitida no se modifica: para cambiar un requisito se añade un cambio nuevo.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { docx, parrafo, tabla } from './docx.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CARPETA_DOCS = 'docs/requisitos';
const DATOS_WEB = 'js/changes.data.js';
const FECHA_CATALOGO = '2026-10-23'; // entrega del catálogo de requisitos (Hito 2)
const SECCIONES = ['statement', 'rules', 'errors'];

const comprobar = process.argv.includes('--comprobar');
const rehacer = process.argv.includes('--rehacer');

class ErrorDatos extends Error {}
const exigir = (condicion, mensaje) => { if (!condicion) { throw new ErrorDatos(mensaje); } };
const texto = (v) => typeof v === 'string' && v.trim().length > 0;

function leerJson(ruta) {
  try {
    return JSON.parse(readFileSync(join(RAIZ, ruta), 'utf8'));
  } catch (e) {
    throw new ErrorDatos(`${ruta}: ${e.message}`);
  }
}

// Requisitos sin ficha propia en base.json: su v1 es el enunciado del catálogo.
function leerCatalogo() {
  const ventana = {};
  runInNewContext(readFileSync(join(RAIZ, 'js/requirements-all.js'), 'utf8'), { window: ventana });
  const catalogo = new Map();
  for (const grupo of ventana.REQ_ALL.groups) {
    for (const [id, enunciado] of grupo.items) { catalogo.set(id, enunciado); }
  }
  return catalogo;
}

function validarCambios(cambios) {
  const vistos = new Set();
  let anterior = '';
  for (const c of cambios) {
    exigir(texto(c.id) && /^CR-\d{2,}$/.test(c.id), `Identificador de cambio no válido: ${c.id}`);
    exigir(!vistos.has(c.id), `${c.id} está repetido`);
    vistos.add(c.id);
    exigir(/^\d{4}-\d{2}-\d{2}$/.test(c.date ?? ''), `${c.id}: «date» debe ser AAAA-MM-DD`);
    exigir(c.date >= anterior, `${c.id}: su fecha es anterior a la del cambio que le precede; añádelo al final`);
    anterior = c.date;
    exigir(texto(c.who), `${c.id}: falta «who» (responsable)`);
    for (const campo of ['title', 'reqs', 'before', 'after', 'why']) {
      exigir(texto(c.es?.[campo]), `${c.id}: falta «es.${campo}»`);
    }
    for (const e of c.edits ?? []) {
      exigir(texto(e.req), `${c.id}: una edición no indica «req»`);
      exigir(SECCIONES.includes(e.section), `${c.id}: «section» debe ser ${SECCIONES.join(', ')}`);
      exigir(texto(e.es), `${c.id}: una edición de ${e.req} no tiene texto «es»`);
    }
  }
}

// v1 del requisito en los dos idiomas.
function original(id, base, catalogo) {
  const ficha = base.requirements.find((r) => r.id === id);
  if (ficha) {
    return { id, source: 'document', date: base.date, es: ficha.es, en: ficha.en ?? ficha.es };
  }
  const enunciado = catalogo.get(id);
  exigir(enunciado, `${id} no está en requisitos/base.json ni en el catálogo de requisitos`);
  const ficha1 = { title: enunciado, statement: enunciado, rules: [], errors: [] };
  return { id, source: 'catalogue', date: FECHA_CATALOGO, es: ficha1, en: ficha1 };
}

// Cada entrega (campo «batch», o el propio cambio) crea como mucho una versión por requisito.
function versionar(requisito, cambios) {
  const entregas = new Map();
  for (const c of cambios) {
    if (!(c.edits ?? []).some((e) => e.req === requisito.id)) { continue; }
    const clave = c.batch ?? c.id;
    if (!entregas.has(clave)) { entregas.set(clave, []); }
    entregas.get(clave).push(c);
  }
  const estado = {
    statement: [requisito.es.statement], rules: [...requisito.es.rules], errors: [...requisito.es.errors],
  };
  const versiones = [{ v: 1, date: requisito.date, changes: [], edits: [], lineas: marcar(estado, []) }];
  for (const grupo of entregas.values()) {
    const edits = grupo.flatMap((c) => c.edits.filter((e) => e.req === requisito.id).map((e) => ({ ...e, cr: c.id })));
    const marcas = [];
    for (const e of edits) {
      const lista = estado[e.section];
      const linea = e.section === 'statement' ? 1 : e.line;
      if (linea === undefined) {
        lista.push(e.es);
        marcas.push({ section: e.section, indice: lista.length - 1, etiqueta: `Nuevo · ${e.cr}` });
      } else {
        exigir(Number.isInteger(linea) && linea >= 1 && linea <= lista.length,
          `${e.cr}: ${requisito.id} no tiene línea ${linea} en «${e.section}» (tiene ${lista.length})`);
        lista[linea - 1] = e.es;
        marcas.push({ section: e.section, indice: linea - 1, etiqueta: `Cambiado · ${e.cr}` });
      }
    }
    versiones.push({
      v: versiones.length + 1, date: grupo.at(-1).date, changes: grupo, edits, lineas: marcar(estado, marcas),
    });
  }
  return versiones;
}

function marcar(estado, marcas) {
  return Object.fromEntries(SECCIONES.map((s) => [s, estado[s].map((t, i) => ({
    texto: t, etiqueta: marcas.findLast((m) => m.section === s && m.indice === i)?.etiqueta,
  }))]));
}

// Sin Intl: el texto no debe depender de la versión de Node que genere el documento.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fecha = (iso) => {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${anio}`;
};

const origen = (r) => (r.source === 'document'
  ? 'Original · documento «Login: requisitos definidos» (propuesta)'
  : 'Original · catálogo de requisitos');

// Estado de una versión al emitirse. Un cambio sin «es.status» está pendiente de aprobación.
function estadoEmision(cambios) {
  const estados = cambios.map((c) => c.es.status ?? 'pendiente de aprobación del Product Owner');
  return new Set(estados).size === 1 ? estados[0] : cambios.map((c, i) => `${c.id}, ${estados[i]}`).join('. ');
}

// Documento de una versión: solo contiene información conocida cuando se emitió.
function documento(requisito, versiones, version) {
  const hasta = versiones.slice(0, version.v);
  const linea = (l, opciones = {}) => parrafo(
    l.etiqueta ? [{ texto: `[${l.etiqueta}] `, negrita: true, color: '0B6E80' }, { texto: l.texto }] : l.texto,
    { ...opciones, destacado: Boolean(l.etiqueta) },
  );
  const apartado = (titulo, lineas, opciones) => (lineas.length
    ? [parrafo(titulo, { estilo: 'Heading2' }), ...lineas.map((l) => linea(l, opciones))]
    : []);
  const bloques = [
    parrafo(`${requisito.id} · ${requisito.es.title}`, { estilo: 'Title' }),
    parrafo(`IndiConnect · Proyecto académico ficticio · Versión ${version.v} · ${fecha(version.date)}`, { estilo: 'Subtitulo' }),
    parrafo(version.v === 1 ? origen(requisito) : `Versión modificada. Estado al emitirse: ${estadoEmision(version.changes)}.`),
    parrafo('Control de versiones', { estilo: 'Heading1' }),
    tabla([1000, 2200, 2200, 4238], [
      ['Versión', 'Fecha', 'Responsable', 'Cambios'],
      ...hasta.map((h) => [
        `v${h.v}`, fecha(h.date),
        [...new Set(h.changes.map((c) => c.who))].join(', ') || 'Equipo IndiConnect',
        h.changes.map((c) => `${c.id} · ${c.es.title}`).join('; ') || 'Texto original',
      ]),
    ]),
    parrafo(`Texto del requisito (v${version.v})`, { estilo: 'Heading1' }),
    ...apartado('Enunciado', version.lineas.statement),
    ...apartado('Reglas', version.lineas.rules, { vineta: true }),
    ...apartado('Alternativas y errores', version.lineas.errors, { vineta: true }),
  ];
  if (version.changes.length) {
    bloques.push(parrafo('Cambios de esta versión', { estilo: 'Heading1' }));
    for (const c of version.changes) {
      const campo = (nombre, valor) => parrafo([{ texto: `${nombre}: `, negrita: true }, { texto: valor }]);
      bloques.push(
        parrafo(`${c.id} · ${c.es.title}`, { estilo: 'Heading2' }),
        parrafo(`${fecha(c.date)} · ${c.who} · Afecta a: ${c.es.reqs}`),
        campo('Antes', c.es.before), campo('Ahora', c.es.after), campo('Motivo', c.es.why),
        ...(c.es.note ? [campo('Observación', c.es.note)] : []),
      );
    }
  }
  return docx(bloques);
}

function datosWeb(idioma, cambios, requisitos) {
  const traducido = (c) => ({ ...c.es, ...c[idioma] });
  return {
    items: cambios.map((c) => ({ id: c.id, date: c.date, who: c.who, ...traducido(c) })),
    requirements: requisitos.map(({ requisito, versiones }) => {
      const ficha = requisito[idioma];
      return {
        id: requisito.id, source: requisito.source, title: ficha.title, statement: ficha.statement,
        rules: ficha.rules, errors: ficha.errors,
        versions: versiones.map((v) => ({
          v: v.v, date: v.date, file: `${CARPETA_DOCS}/${requisito.id}_v${v.v}.docx`,
          edits: v.edits.map((e) => ({
            section: e.section, cr: e.cr, text: e[idioma] ?? e.es, ...(e.line ? { line: e.line } : {}),
          })),
        })),
      };
    }),
  };
}

function generar() {
  const base = leerJson('requisitos/base.json');
  const cambios = leerJson('requisitos/cambios.json').changes;
  validarCambios(cambios);
  const catalogo = leerCatalogo();
  const ids = [...new Set(cambios.flatMap((c) => (c.edits ?? []).map((e) => e.req)))]
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
  const requisitos = ids.map((id) => {
    const requisito = original(id, base, catalogo);
    return { requisito, versiones: versionar(requisito, cambios) };
  });

  const nuevos = [];
  const alterados = [];
  const esperados = new Set();
  for (const { requisito, versiones } of requisitos) {
    for (const version of versiones) {
      const nombre = `${requisito.id}_v${version.v}.docx`;
      const ruta = join(RAIZ, CARPETA_DOCS, nombre);
      const contenido = documento(requisito, versiones, version);
      esperados.add(nombre);
      if (!existsSync(ruta)) { nuevos.push([ruta, contenido, nombre]); } else if (!readFileSync(ruta).equals(contenido)) {
        alterados.push([ruta, contenido, nombre]);
      }
    }
  }
  const sobrantes = existsSync(join(RAIZ, CARPETA_DOCS))
    ? readdirSync(join(RAIZ, CARPETA_DOCS)).filter((f) => f.endsWith('.docx') && !esperados.has(f))
    : [];
  exigir(!sobrantes.length, `Hay documentos emitidos que los datos ya no producen: ${sobrantes.join(', ')}. No borres cambios publicados.`);
  exigir(!alterados.length || rehacer,
    `Se modificarían versiones ya emitidas: ${alterados.map((a) => a[2]).join(', ')}.\n`
    + 'Añade un cambio nuevo en requisitos/cambios.json (sin editar los anteriores). '
    + 'Solo para corregir una errata: --rehacer.');

  const web = { es: datosWeb('es', cambios, requisitos), en: datosWeb('en', cambios, requisitos) };
  const script = `// Generado por tools/requisitos/generar.mjs a partir de requisitos/. No editar a mano.
(function () {
  var datos = ${JSON.stringify(web, null, 1)};
  var ultimo = ${JSON.stringify(cambios.at(-1)?.date ?? '')};
  [[window.CONTENT, datos.es], [window.CONTENT_EN, datos.en]].forEach(function (par) {
    if (!par[0]) { return; }
    par[0].changes.items = par[1].items;
    par[0].changes.versioned.requirements = par[1].requirements;
    if (ultimo > par[0].lastUpdated) { par[0].lastUpdated = ultimo; }
  });
})();
`;
  const rutaWeb = join(RAIZ, DATOS_WEB);
  const sinRetornos = (t) => t.replace(/\r\n/g, '\n');
  const webCambia = !existsSync(rutaWeb) || sinRetornos(readFileSync(rutaWeb, 'utf8')) !== script;

  const pendientes = [...nuevos, ...alterados].map((p) => p[2]).concat(webCambia ? [DATOS_WEB] : []);
  if (comprobar) {
    exigir(!pendientes.length, `Falta generar: ${pendientes.join(', ')}`);
    console.log(`Todo al día: ${esperados.size} documentos.`);
    return;
  }
  if (nuevos.length + alterados.length) { mkdirSync(join(RAIZ, CARPETA_DOCS), { recursive: true }); }
  for (const [ruta, contenido] of [...nuevos, ...alterados]) { writeFileSync(ruta, contenido); }
  if (webCambia) { writeFileSync(rutaWeb, script); }
  console.log(pendientes.length ? `Generado: ${pendientes.join(', ')}` : `Sin novedades: ${esperados.size} documentos al día.`);
}

try {
  generar();
} catch (e) {
  if (!(e instanceof ErrorDatos)) { throw e; }
  console.error(`ERROR: ${e.message}`);
  process.exit(1);
}
