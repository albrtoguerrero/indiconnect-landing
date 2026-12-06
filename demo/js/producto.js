// W-A1-4 · UI2 · Ficha de producto (RF-10). Estados I-04 e I-05, errores E-02, E-04, E-06 y E-07.
import { el } from './ui.js';
import { TEXTOS_A1, formatearPrecio, pedir, imagen, tarjetaProducto, prepararCabecera } from './catalogo-comun.js';
import { anadirAlCarrito } from './carrito.js';

prepararCabecera();

const cargando = document.getElementById('cargando');
const aviso = document.getElementById('aviso');
const ficha = document.getElementById('ficha');
const relacionados = document.getElementById('relacionados');
const id = new URLSearchParams(location.search).get('id') ?? '';

// Galería con contador «1 de N» si hay varias imágenes.
function galeria(imagenes, nombre) {
  if (!imagenes.length) return el('div', { class: 'galeria' }, imagen({ ruta: null, texto_alternativo: nombre }));
  let actual = 0;
  const marco = el('div', { class: 'galeria-marco' }, imagen(imagenes[0], '', { diferida: false }));
  const contenedor = el('div', { class: 'galeria' }, marco);
  if (imagenes.length > 1) {
    const contador = el('span', { 'aria-live': 'polite' }, `1 de ${imagenes.length}`);
    const ir = (paso) => {
      actual = (actual + paso + imagenes.length) % imagenes.length;
      marco.replaceChildren(imagen(imagenes[actual], '', { diferida: false }));
      contador.textContent = `${actual + 1} de ${imagenes.length}`;
    };
    const anterior = el('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Imagen anterior' }, '‹');
    const siguiente = el('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Imagen siguiente' }, '›');
    anterior.addEventListener('click', () => ir(-1));
    siguiente.addEventListener('click', () => ir(1));
    contenedor.append(el('div', { class: 'galeria-controles' }, anterior, contador, siguiente));
  }
  return contenedor;
}

// Grupo de botones de opción accesible (fieldset + legend + radios con etiqueta).
function grupo(nombre, leyenda, opciones, alElegir) {
  return el('fieldset', { class: 'selector' },
    el('legend', {}, leyenda),
    el('div', { class: 'opciones' }, ...opciones.map((o, i) => {
      const idInput = `${nombre}-${i}`;
      const input = el('input', { type: 'radio', name: nombre, id: idInput, value: o.valor });
      input.disabled = Boolean(o.deshabilitada);
      input.checked = Boolean(o.elegida);
      input.addEventListener('change', () => alElegir(o.valor));
      return el('div', { class: 'opcion' }, input, el('label', { for: idInput }, ...o.contenido));
    })));
}

function pintar(p) {
  document.title = `${p.nombre} · IndiConnect`;
  const colores = [...new Set(p.variantes.map((v) => v.color))];
  let color = colores.length === 1 ? colores[0] : null; // varios colores: primero se elige color
  let elegida = null;

  const precio = el('p', { class: 'ficha-precio' });
  const zonaSelectores = el('div', {});
  const ayuda = el('p', { id: 'ayuda-anadir', class: 'ayuda-seleccion' });
  const boton = el('button', { type: 'button', class: 'boton ancho', 'aria-describedby': 'ayuda-anadir' }, 'Añadir al carrito');
  // A2 · RNF-10: el botón se deshabilita mientras la petición está en curso (doble clic).
  let enviando = false;
  boton.addEventListener('click', async () => {
    if (!elegida?.disponible || enviando) return;
    enviando = true;
    const teniaFoco = document.activeElement === boton;
    boton.disabled = true;
    boton.setAttribute('aria-busy', 'true');
    await anadirAlCarrito(elegida.id);
    enviando = false;
    boton.removeAttribute('aria-busy');
    boton.disabled = !elegida?.disponible;
    // Al deshabilitarse, el navegador le quita el foco: se le devuelve (RNF-39).
    if (teniaFoco && document.activeElement === document.body) boton.focus();
  });

  function actualizar() {
    // A1·RN-06: precio de la variante elegida o «desde» mientras no haya ninguna.
    precio.textContent = elegida ? formatearPrecio(elegida.precio) : `Desde ${formatearPrecio(p.precio_desde)}`;
    // U-13: exige una talla disponible.
    boton.disabled = !elegida?.disponible;
    ayuda.textContent = elegida ? '' : (color ? 'Elige una talla disponible.' : 'Elige primero un color y después una talla.');

    const selectores = [];
    if (colores.length > 1) {
      selectores.push(grupo('color', 'Color', colores.map((c) => ({ valor: c, contenido: [c], elegida: c === color })), (c) => {
        color = c;
        elegida = null;
        actualizar();
        document.querySelector('input[name="color"]:checked')?.focus();
      }));
    } else {
      selectores.push(el('p', {}, el('strong', {}, 'Color: '), colores[0]));
    }
    if (color) {
      const delColor = p.variantes.filter((v) => v.color === color);
      selectores.push(grupo('talla', 'Talla', delColor.map((v) => ({
        valor: v.id,
        elegida: elegida?.id === v.id,
        deshabilitada: !v.disponible, // A1·RN-07 · E-04 · I-05
        contenido: v.disponible
          ? [el('span', { class: 'talla' }, v.talla)]
          : [el('span', { class: 'talla' }, v.talla), el('span', { class: 'agotada', 'aria-hidden': 'true' }, 'agotada'),
            el('span', { class: 'solo-lector' }, ` ${TEXTOS_A1['E-04']}`)],
      })), (varianteId) => {
        elegida = p.variantes.find((v) => v.id === varianteId);
        actualizar();
        document.querySelector('input[name="talla"]:checked')?.focus();
      }));
    }
    zonaSelectores.replaceChildren(...selectores);
  }

  ficha.replaceChildren(
    galeria(p.imagenes, p.nombre),
    el('div', { class: 'ficha-info' },
      el('p', { class: 'ficha-marca' }, p.marca.nombre), // RF-02 · A1·RN-01
      el('h1', {}, p.nombre),
      el('p', { class: 'ficha-categoria' }, p.categoria.nombre),
      precio,
      zonaSelectores,
      ayuda,
      boton,
      el('p', { id: 'aviso-carrito', class: 'aviso-carrito', role: 'status' }),
      el('section', { class: 'ficha-descripcion', 'aria-labelledby': 'titulo-descripcion' },
        el('h2', { id: 'titulo-descripcion' }, 'Descripción'),
        el('p', {}, p.descripcion))));
  actualizar();
  ficha.hidden = false;
}

// Productos relacionados, debajo de la ficha. Es un añadido: si falla o no hay ninguno, no se muestra nada.
async function cargarRelacionados() {
  const r = await pedir(`/api/productos/${encodeURIComponent(id)}/relacionados`);
  if (!r.ok || !r.datos?.productos?.length) return;
  relacionados.replaceChildren(
    el('h2', { id: 'titulo-relacionados' }, 'También te puede gustar'),
    el('ul', { class: 'rejilla' }, ...r.datos.productos.map(tarjetaProducto)));
  relacionados.hidden = false;
}

async function cargar() {
  aviso.replaceChildren();
  ficha.hidden = true;
  relacionados.hidden = true;
  cargando.hidden = false;
  const r = await pedir(`/api/productos/${encodeURIComponent(id)}`);
  cargando.hidden = true;

  if (r.status === 404) {
    // E-02
    document.title = 'Producto no encontrado · IndiConnect';
    aviso.replaceChildren(el('div', { class: 'vacio' },
      el('h1', { class: 'vacio-titulo' }, TEXTOS_A1['E-02']), el('a', { class: 'boton', href: 'catalogo.html' }, 'Ir al catálogo')));
    return;
  }
  if (!r.ok || !r.datos) {
    // E-07
    const reintentar = el('button', { type: 'button', class: 'boton' }, 'Reintentar');
    reintentar.addEventListener('click', cargar);
    aviso.replaceChildren(el('div', { class: 'vacio' }, el('p', {}, TEXTOS_A1['E-07']), reintentar));
    return;
  }
  pintar(r.datos);
  cargarRelacionados();
}

cargar();
