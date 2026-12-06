// W-A6-2 · RF-82 · RF-83: catálogo sintético y stock de la propia marca.
import { $, el, api, euros, celda, etiqueta, mostrar, errorCampo, prepararCabecera, abrirDialogo } from './gestion-comun.js';

prepararCabecera();
let editando = null;
const limpiar = () => { mostrar($('estado'), 'ok', ''); mostrar($('error'), 'error', ''); };

function filas(p) {
  return p.variantes.map((v, i) => {
    const editar = el('button', { type: 'button', class: 'boton secundario' }, 'Editar variante');
    editar.addEventListener('click', () => abrirVariante(p, v, editar));
    const acciones = [editar];
    if (i === 0 && p.activo) {
      const retirar = el('button', { type: 'button', class: 'boton secundario' }, 'Retirar');
      retirar.addEventListener('click', () => abrirDialogo({
        titulo: `¿Retirar «${p.nombre}»?`, texto: 'Dejará de verse en el catálogo enseguida. No se borra: los pedidos anteriores se conservan.',
        aceptar: 'Retirar', origen: retirar,
        alAceptar: async () => {
          const r = await api('DELETE', `/api/marca/productos/${encodeURIComponent(p.id)}`);
          await cargar();
          if (r.ok) mostrar($('estado'), 'ok', `«${p.nombre}» retirado del catálogo.`); else mostrar($('error'), 'error', r.datos.mensaje);
        },
      }));
      acciones.push(retirar);
    }
    return el('tr', {},
      celda('Producto', i === 0 ? el('span', {}, p.nombre, ...(p.activo ? [] : [' ', etiqueta('Retirado', 'etiqueta-baja')])) : ''),
      celda('Variante', `${v.talla} · ${v.color}`), celda('Precio', euros(v.precio), 'num'), celda('Stock', String(v.stock), 'num'),
      celda('Acciones', el('div', { class: 'acciones' }, ...acciones)));
  });
}

function abrirVariante(p, v, origen) {
  editando = { p, v, origen };
  $('variante-desc').textContent = `${p.nombre} · ${v.talla} · ${v.color}`;
  $('v-precio').value = v.precio;
  $('v-stock').value = String(v.stock);
  errorCampo($('v-precio')); errorCampo($('v-stock'));
  $('form-variante').hidden = false;
  $('titulo-variante').focus();
}
function cerrarVariante() {
  $('form-variante').hidden = true;
  editando?.origen.focus();
  editando = null;
}

// U-04 · U-05: se valida al guardar; el servidor manda (E-05, E-06)
$('form-variante').addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiar();
  errorCampo($('v-precio')); errorCampo($('v-stock'));
  const { p, v } = editando;
  const stockTexto = $('v-stock').value.trim();
  if (!/^\d+$/.test(stockTexto)) { errorCampo($('v-stock'), 'El stock no puede ser negativo.'); $('v-stock').focus(); return; }
  const precio = $('v-precio').value.trim().replace(',', '.');
  if (precio !== v.precio) {
    const cuerpo = {
      nombre: p.nombre, descripcion: p.descripcion, categoriaId: p.categoria_id,
      variantes: [{ id: v.id, talla: v.talla, color: v.color, precio }],
    };
    const r = await api('PUT', `/api/marca/productos/${encodeURIComponent(p.id)}`, cuerpo);
    if (!r.ok) { errorCampo($('v-precio'), r.datos.mensaje); $('v-precio').focus(); return; }
  }
  if (Number(stockTexto) !== v.stock) {
    const r = await api('PUT', `/api/marca/variantes/${encodeURIComponent(v.id)}/stock`, { stock: Number(stockTexto) });
    if (!r.ok) { errorCampo($('v-stock'), r.datos.mensaje); $('v-stock').focus(); return; }
  }
  cerrarVariante();
  await cargar();
  mostrar($('estado'), 'ok', 'Variante guardada.');
});
$('cancelar-variante').addEventListener('click', cerrarVariante);

// Alta de producto sintético (RF-82)
$('abrir-alta').addEventListener('click', () => { $('form-alta').hidden = false; $('a-nombre').focus(); });
$('cancelar-alta').addEventListener('click', () => { $('form-alta').hidden = true; $('abrir-alta').focus(); });
$('form-alta').addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiar();
  const f = e.target;
  ['a-nombre', 'a-precio', 'a-stock', 'a-talla'].forEach((id) => errorCampo($(id)));
  const stockTexto = f.stock.value.trim();
  const cuerpo = {
    nombre: f.nombre.value, descripcion: f.descripcion.value, categoriaId: f.categoriaId.value,
    variantes: [{ talla: f.talla.value, color: f.color.value, precio: f.precio.value.trim().replace(',', '.'), stock: /^-?\d+$/.test(stockTexto) ? Number(stockTexto) : stockTexto }],
  };
  const r = await api('POST', '/api/marca/productos', cuerpo);
  if (!r.ok) {
    const campo = { nombre: 'a-nombre', precio: 'a-precio', stock: 'a-stock', variantes: 'a-talla' }[r.datos.campo];
    if (campo) { errorCampo($(campo), r.datos.mensaje); $(campo).focus(); } else mostrar($('error'), 'error', r.datos.mensaje);
    return;
  }
  f.reset();
  f.hidden = true;
  await cargar();
  mostrar($('estado'), 'ok', 'Producto añadido al catálogo.');
  $('abrir-alta').focus();
});

async function cargar() {
  const r = await api('GET', '/api/marca/productos');
  if (!r.ok) { mostrar($('error'), 'error', r.datos.mensaje); return; }
  $('nombre-marca').textContent = r.datos.marca;
  const sel = $('a-categoria');
  if (!sel.options.length) sel.replaceChildren(...r.datos.categorias.map((c) => el('option', { value: c.id }, c.nombre)));
  $('filas').replaceChildren(...r.datos.productos.flatMap(filas));
}
cargar();
