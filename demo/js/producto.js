// W-A1-4 · UI2 · Ficha de producto (RF-10). Estados I-04 e I-05, errores E-02, E-04, E-06 y E-07.
import { el } from './ui.js';
import { TEXTOS_A1, formatearPrecio, pedir, imagen, tarjetaProducto, prepararCabecera, tonoDe } from './catalogo-comun.js';
import { anadirAlCarrito } from './carrito.js';
import { botonFavorito } from './favorito.js';

prepararCabecera();

const SIN_CONDICIONES = 'Las condiciones de esta marca no están disponibles ahora.';

const cargando = document.getElementById('cargando');
const aviso = document.getElementById('aviso');
const ficha = document.getElementById('ficha');
const relacionados = document.getElementById('relacionados');
const id = new URLSearchParams(location.search).get('id') ?? '';

// «Volver al catálogo» regresa por el historial, así se conservan filtros y posición aunque se hayan abierto otras fichas.
const CAMINO = 'indiconnect-camino-catalogo';
let pasos = history.state?.pasos;
try {
  if (pasos === undefined && sessionStorage.getItem(CAMINO) !== null) {
    pasos = Number(sessionStorage.getItem(CAMINO)) + 1;
    history.replaceState({ pasos }, '');
  }
  sessionStorage.removeItem(CAMINO);
} catch { /* sin almacenamiento: el enlace carga el catálogo */ }
if (pasos > 0) {
  document.querySelector('.migas a').addEventListener('click', (e) => {
    e.preventDefault();
    history.go(-pasos);
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="producto.html"]')) try { sessionStorage.setItem(CAMINO, String(pasos)); } catch { /* sin almacenamiento */ }
  });
}

// El mismo modelo en otro color: cada uno es un producto con su ficha.
const otrosColores = (otros) => el('div', { class: 'otros-colores' },
  el('p', { class: 'color-actual' }, el('strong', {}, 'También en otros colores')),
  el('ul', {}, ...otros.map((o) => el('li', {},
    el('a', { href: `producto.html?id=${o.id}`, title: o.nombre },
      imagen({ ruta: o.imagen, texto_alternativo: o.nombre }, 'miniatura-color'),
      el('span', {}, o.color))))));

// Guía de tallas común a todas las fichas, con las tallas que vende la tienda. Medidas orientativas.
function tabla(titulo, cabecera, filas) {
  return el('table', { class: 'guia-tallas' },
    el('caption', {}, titulo),
    el('thead', {}, el('tr', {}, ...cabecera.map((c) => el('th', { scope: 'col' }, c)))),
    el('tbody', {}, ...filas.map(([nombre, ...valores]) => el('tr', {},
      el('th', { scope: 'row' }, nombre), ...valores.map((v) => el('td', {}, v))))));
}
const guiaTallas = () => [
  tabla('Partes de arriba', ['Talla', 'S', 'M', 'L', 'XL'], [
    ['Pecho (cm)', '86–94', '94–102', '102–110', '110–118'], ['Cuello (cm)', '36–38', '38–40', '40–42', '42–44']]),
  tabla('Partes de abajo', ['Talla', 'S', 'M', 'L', 'XL'], [
    ['Cintura (cm)', '66–72', '72–78', '78–86', '86–94'], ['Cadera (cm)', '90–96', '96–102', '102–108', '108–114']]),
  el('p', {}, 'Calzado (talla EU): 39, 40, 41 y 42.'),
  el('p', {}, 'Medidas orientativas y ficticias.'),
];

// Galería: imagen grande y miniaturas a su lado (debajo en móvil). Con varias imágenes mantiene «‹ 1 de N ›».
function galeria(imagenes, nombre) {
  if (!imagenes.length) return el('div', { class: 'galeria' }, el('div', { class: 'galeria-marco' }, imagen({ ruta: null, texto_alternativo: nombre })));
  let actual = 0;
  const marco = el('div', { class: 'galeria-marco' }, imagen(imagenes[0], '', { diferida: false }));
  const contenedor = el('div', { class: 'galeria' }, marco);
  if (imagenes.length > 1) {
    const contador = el('span', { 'aria-live': 'polite' }, `1 de ${imagenes.length}`);
    const miniaturas = imagenes.map((im, n) => {
      const b = el('button', { type: 'button', class: 'miniatura', 'aria-label': `Ver imagen ${n + 1} de ${imagenes.length}`, 'aria-pressed': String(n === 0) },
        imagen(im, '', { diferida: false }));
      b.addEventListener('click', () => ir(n - actual));
      return b;
    });
    const ir = (paso) => {
      actual = (actual + paso + imagenes.length) % imagenes.length;
      marco.replaceChildren(imagen(imagenes[actual], '', { diferida: false }));
      contador.textContent = `${actual + 1} de ${imagenes.length}`;
      miniaturas.forEach((m, n) => m.setAttribute('aria-pressed', String(n === actual)));
    };
    const anterior = el('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Imagen anterior' }, '‹');
    const siguiente = el('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Imagen siguiente' }, '›');
    anterior.addEventListener('click', () => ir(-1));
    siguiente.addEventListener('click', () => ir(1));
    contenedor.prepend(el('div', { class: 'miniaturas' }, ...miniaturas));
    contenedor.append(el('div', { class: 'galeria-controles' }, anterior, contador, siguiente));
  }
  return contenedor;
}

// Grupo de botones de opción accesible (fieldset + legend + radios con etiqueta).
function grupo(nombre, leyenda, opciones, alElegir, clase = '') {
  return el('fieldset', { class: `selector ${clase}`.trim() },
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

// Muestra cuadrada del color; si no hay tono conocido, el nombre en texto.
function muestra(c) {
  const tono = tonoDe(c);
  if (!tono) return el('span', { class: 'talla' }, c);
  const m = el('span', { class: 'muestra', title: c }, el('span', { class: 'solo-lector' }, c));
  m.style.background = tono; // por CSSOM: la política de contenido no admite estilos en línea
  return m;
}

// Bloque plegable de la ficha (details/summary: teclado y lectores de pantalla sin código extra).
const plegable = (titulo, ...contenido) => el('details', { class: 'plegable' }, el('summary', {}, titulo), el('div', { class: 'plegable-cuerpo' }, ...contenido));

function pintar(p) {
  document.title = `${p.nombre} · IndiConnect`;
  const colores = [...new Set(p.variantes.map((v) => v.color))];
  let color = colores[0]; // se parte del primer color: la talla se elige en un solo paso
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
    ayuda.textContent = elegida ? '' : 'Elige una talla disponible.';

    const selectores = [];
    selectores.push(el('p', { class: 'color-actual' }, el('strong', {}, 'Color'), ` ${color}`));
    if (colores.length > 1) {
      selectores.push(grupo('color', 'Color', colores.map((c) => ({ valor: c, contenido: [muestra(c)], elegida: c === color })), (c) => {
        color = c;
        elegida = null;
        actualizar();
        document.querySelector('input[name="color"]:checked')?.focus();
      }, 'selector-color'));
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

  // RF-12 · RF-18: coste, plazo y devolución de la marca del producto.
  const c = p.condiciones;
  const envio = c ? `Envío ${formatearPrecio(c.envio)} · Llega en ${c.plazo.min}–${c.plazo.max} días.` : SIN_CONDICIONES;

  ficha.replaceChildren(
    galeria(p.imagenes, p.nombre),
    el('div', { class: 'ficha-info' },
      el('p', { class: 'ficha-marca' }, el('a', { href: `marca-publica.html?id=${p.marca.id}` }, p.marca.nombre)), // RF-02 · A1·RN-01 · RF-17
      el('h1', {}, p.nombre),
      el('p', { class: 'ficha-categoria' }, p.categoria.nombre),
      precio,
      zonaSelectores,
      ...(p.otros_colores.length ? [otrosColores(p.otros_colores)] : []),
      ayuda,
      boton,
      el('p', { id: 'aviso-carrito', class: 'aviso-carrito', role: 'status' }),
      botonFavorito(p.id),
      el('ul', { class: 'info-compra' },
        el('li', {}, envio),
        ...(c ? [el('li', {}, c.devolucion)] : [])),
      el('div', { class: 'ficha-descripcion' },
        plegable('Descripción', el('p', {}, p.descripcion)),
        plegable('Guía de tallas', ...guiaTallas()),
        plegable('Envíos, cambios y devoluciones',
          el('p', {}, `${p.marca.nombre} prepara y envía sus propios productos.`),
          el('p', {}, envio),
          ...(c ? [el('p', {}, c.devolucion)] : []),
          el('p', {}, 'Al tramitar el pedido eliges el método de envío y ves su coste final.')))));
  actualizar();
  ficha.hidden = false;
}

// RF-15: productos de la misma categoría de otras marcas, debajo de la ficha. Es un añadido: si falla o no hay ninguno, no se muestra nada.
async function cargarRelacionados() {
  const r = await pedir(`/api/productos/${encodeURIComponent(id)}/relacionados`);
  if (!r.ok || !r.datos?.productos?.length) return;
  relacionados.replaceChildren(
    el('h2', { id: 'titulo-relacionados' }, 'En otras marcas del grupo'),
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
