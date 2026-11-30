// Catálogo simulado para la demostración pública. Imita GET /api/productos y /api/productos/{id}
// (docs/api/catalogo.md de la aplicación); no sustituye al servidor ni sirve para probarlo.
import { MARCAS, PRODUCTOS, FICHAS } from './catalogo-datos.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function listar(parametros) {
  const marcas = parametros.getAll('marca').flatMap((v) => v.split(',')).map((v) => v.trim()).filter(Boolean);
  if (marcas.some((m) => !UUID.test(m))) return { status: 400, datos: { codigo: 'E-05', campo: 'marca' } };
  const elegidas = new Set(marcas.map((m) => m.toLowerCase()));
  const productos = elegidas.size ? PRODUCTOS.filter((p) => elegidas.has(p.marca.id)) : PRODUCTOS;
  return { status: 200, datos: { productos, total: productos.length, marcas: MARCAS } };
}

export function consultarCatalogo(ruta) {
  const { pathname, searchParams } = new URL(ruta, 'https://demo.invalid');
  if (pathname === '/api/productos') return listar(searchParams);
  const id = decodeURIComponent(pathname.slice('/api/productos/'.length)).toLowerCase();
  if (!Object.hasOwn(FICHAS, id)) return { status: 404, datos: { codigo: 'A1-E-02' } };
  return { status: 200, datos: FICHAS[id] };
}
