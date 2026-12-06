// Catálogo simulado para la demostración pública. Imita GET /api/productos y /api/productos/{id}
// (docs/api/catalogo.md de la aplicación); no sustituye al servidor ni sirve para probarlo. Parte de los datos de la
// semilla y aplica lo que hayan cambiado los portales de marca y de operador (gestion-estado.js).
import { catalogoPublico } from './gestion-estado.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function listar(parametros) {
  const marcas = parametros.getAll('marca').flatMap((v) => v.split(',')).map((v) => v.trim()).filter(Boolean);
  if (marcas.some((m) => !UUID.test(m))) return { status: 400, datos: { codigo: 'E-05', campo: 'marca' } };
  const elegidas = new Set(marcas.map((m) => m.toLowerCase()));
  const { marcas: todasLasMarcas, productos: todos } = catalogoPublico();
  const productos = elegidas.size ? todos.filter((p) => elegidas.has(p.marca.id)) : todos;
  return { status: 200, datos: { productos, total: productos.length, marcas: todasLasMarcas } };
}

// GET /api/productos/{id}/relacionados: hasta cuatro productos visibles de la misma categoría o marca,
// primero los de la misma categoría, sin repetir el actual (RF-10).
function relacionados(id) {
  const { productos: todos } = catalogoPublico();
  const actual = todos.find((p) => p.id === id.toLowerCase());
  if (!UUID.test(id) || !actual) return { status: 404, datos: { codigo: 'A1-E-02' } };
  const puntos = (p) => (p.categoria.id === actual.categoria.id ? 2 : 0) + (p.marca.id === actual.marca.id ? 1 : 0);
  const productos = todos.filter((p) => p.id !== actual.id && puntos(p) > 0)
    .sort((a, b) => puntos(b) - puntos(a) || (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0))
    .slice(0, 4);
  return { status: 200, datos: { productos } };
}
export function consultarCatalogo(ruta) {
  const { pathname, searchParams } = new URL(ruta, 'https://demo.invalid');
  if (pathname === '/api/productos') return listar(searchParams);
  const relacionado = pathname.match(/^\/api\/productos\/([^/]+)\/relacionados$/);
  if (relacionado) return relacionados(decodeURIComponent(relacionado[1]));
  const id = decodeURIComponent(pathname.slice('/api/productos/'.length)).toLowerCase();
  const { fichas } = catalogoPublico();
  if (!Object.hasOwn(fichas, id)) return { status: 404, datos: { codigo: 'A1-E-02' } };
  return { status: 200, datos: fichas[id] };
}
