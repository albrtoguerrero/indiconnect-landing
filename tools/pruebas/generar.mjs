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
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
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
    nombre: { es: 'Carrito (casos piloto)', en: 'Cart (pilot cases)' },
    requisitos: 'RF-19 · RF-24',
    spec: 'tests/e2e/carrito.spec.ts',
    fichas: null, // el borrador de fichas del carrito aún no está aprobado
    informe: null,
  },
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
      porTitulo.set(spec.title, { estado: spec.ok ? 'Pasa' : 'Falla', segundos: Math.round((r?.duration ?? 0) / 100) / 10 });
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

const areas = AREAS.map((def) => {
  const codigoSpec = leer(path.join(carpetaApp, def.spec));
  const fichas = def.fichas ? leer(path.join(carpetaApp, def.fichas)) : '';
  const casos = [];
  for (const m of codigoSpec.matchAll(/^test\('((CP-[A-Z]*\d+) · ([^']*?): ([^']*))'/gm)) {
    const [, titulo, id, requisitos, descripcion] = m;
    const res = porTitulo.get(titulo);
    const previo = casoAnterior(def.id, id);
    casos.push({
      id,
      requisitos: [...requisitos.matchAll(/RF-\d+/g)].map((x) => x[0]).join(' · '),
      tipo: tipoDe(fichas, id) || previo?.tipo || '',
      es: descripcion.replace(/\\'/g, "'"),
      en: previo?.en ?? '', // lo traduce una persona; mientras falte, la web muestra el español
      resultado: res?.estado ?? 'Sin ejecutar',
      segundos: res?.segundos ?? null,
    });
  }
  return {
    id: def.id, nombre: def.nombre, requisitos: def.requisitos, spec: def.spec,
    fichas: def.fichas, informe: def.informe, cases: casos,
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

const salida = {
  actualizado: fecha,
  repositorio: 'https://github.com/luciaguerrae/INDICONNECT-APP/blob/test/e2e-playwright/',
  areas,
  runs,
  defects: anterior.defects ?? [],
  limits: anterior.limits ?? [],
};
writeFileSync(SALIDA, JSON.stringify(salida, null, 2) + '\n');

const total = areas.flatMap((a) => a.cases);
console.log(`Generado data/pruebas.json: ${total.length} casos, ${total.filter((c) => c.resultado === 'Pasa').length} pasan, ${runs.length} ejecuciones registradas.`);
const sinEn = total.filter((c) => !c.en).length;
if (sinEn) console.log(`Aviso: ${sinEn} casos sin texto en inglés (la web mostrará el español).`);
