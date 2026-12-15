// Utilidades compartidas por el listado (UI1) y la ficha (UI2) del catálogo.
import { el } from './ui.js';
import { cuentaVigente } from './servidor-demo.js';
import { consultarCatalogo } from './catalogo-demo.js';
import { pintarAvatar } from './ui.js';

// Textos exactos del diseño (bloque A1)
export const TEXTOS_A1 = {
  'E-01': 'No hay resultados con estos filtros.',
  'E-02': 'No hemos encontrado este producto.',
  'E-04': 'Talla agotada.',
  'E-06': 'Imagen no disponible',
  'E-07': 'No hemos podido cargar el catálogo. Inténtalo de nuevo.',
};

// "19.95" → "19,95 €" sin pasar por coma flotante (RNF-76). Miles con punto.
export function formatearPrecio(texto) {
  const [enteros, decimales = '00'] = String(texto).split('.');
  const conMiles = enteros.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${conMiles},${decimales.padEnd(2, '0').slice(0, 2)} €`;
}

// Demostración: el catálogo se consulta en este navegador (catalogo-demo.js).
export async function pedir(ruta) {
  const { status, datos } = consultarCatalogo(ruta);
  return { ok: status < 400, status, datos };
}

// Imagen sintética con su alt (RNF-41). Si no carga → marcador con el texto alternativo (E-06).
export function imagen({ ruta, texto_alternativo: alt }, clase = '', { diferida = true } = {}) {
  const marcador = () => el('div', { class: `marcador-imagen ${clase}`, role: 'img', 'aria-label': `${TEXTOS_A1['E-06']}: ${alt}` },
    el('span', { class: 'marcador-titulo' }, TEXTOS_A1['E-06']), el('span', {}, alt));
  if (!ruta) return marcador();
  const img = el('img', { src: ruta, alt, class: `${clase} foto-cargando`, loading: diferida ? 'lazy' : 'eager', width: '400', height: '600' });
  img.addEventListener('load', () => img.classList.remove('foto-cargando'), { once: true });
  img.addEventListener('error', () => img.replaceWith(marcador()), { once: true });
  return img;
}

// Tono de cada color de la semilla, solo para pintar las muestras cuadradas de la ficha.
// Un color que no esté aquí se muestra como botón de texto, nunca se inventa un tono.
const TONOS = {
  'azul claro': '#a9c4de', 'azul marino': '#1f2a44', beige: '#d8c8aa', blanco: '#ffffff', caqui: '#8a8450',
  crudo: '#efe9dc', gris: '#9a9a9a', 'marrón': '#6b4a35', mostaza: '#c9a227', negro: '#111111', verde: '#1e6b3a', rojo: '#8e1b25', 'azul y blanco': '#3b5bdb', cuadros: '#b9a384',
  'rosa palo': '#e8c4c4', terracota: '#b5603f', 'verde salvia': '#9caf88',
};
export const tonoDe = (color) => TONOS[String(color).toLowerCase()] ?? null;

// U-07: tarjeta de producto idéntica para todas las marcas (RNF-47). Toda la tarjeta enlaza a la ficha.
// La segunda foto solo se pide donde hay puntero: en pantallas táctiles no se vería.
function fotoTarjeta(p) {
  const foto = el('span', { class: 'foto-tarjeta' },
    imagen(p.imagen ?? { ruta: null, texto_alternativo: p.nombre }, 'imagen-tarjeta'));
  if (p.imagen && p.imagen_secundaria && window.matchMedia('(hover: hover)').matches) {
    const otra = el('img', { src: p.imagen_secundaria, alt: '', class: 'imagen-tarjeta imagen-segunda', loading: 'lazy', width: '400', height: '600' });
    otra.addEventListener('load', () => foto.classList.add('con-segunda'), { once: true });
    otra.addEventListener('error', () => otra.remove(), { once: true });
    foto.append(otra);
  }
  return foto;
}

// Círculos de color de un modelo que existe en varios colores: cada uno lleva a la ficha de ese color.
// Van fuera del enlace de la tarjeta (un enlace no puede contener otros enlaces). Un color sin tono conocido
// se muestra como texto, nunca se inventa un tono.
function circulosColor(p) {
  return el('ul', { class: 'colores-tarjeta', 'aria-label': `Colores de ${p.nombre}` },
    ...p.colores.map((c) => {
      const tono = tonoDe(c.color);
      if (!tono) return el('li', {}, el('a', { href: `producto.html?id=${c.id}`, class: 'texto-color', title: c.color }, c.color));
      const punto = el('span', { class: 'punto-color', 'aria-hidden': 'true' });
      punto.style.backgroundColor = tono; // por CSSOM: la política de contenido no admite estilos en línea
      return el('li', {}, el('a', { href: `producto.html?id=${c.id}`, class: 'circulo-color', title: c.color },
        punto, el('span', { class: 'solo-lector' }, `${p.nombre} en ${c.color}`)));
    }));
}

export function tarjetaProducto(p) {
  const precio = el('span', { class: 'tarjeta-precio' }, `desde ${formatearPrecio(p.precio_desde)}`); // A1·RN-06
  const tarjeta = el('a', { class: 'tarjeta-producto', href: `producto.html?id=${p.id}` },
    fotoTarjeta(p),
    el('span', { class: 'tarjeta-nombre' }, p.nombre),
    el('span', { class: 'tarjeta-marca' }, p.marca.nombre)); // RF-02 · A1·RN-01
  if (!p.colores?.length) { tarjeta.append(precio); return el('li', {}, tarjeta); }
  // Con círculos de color, estos van encima del precio y el precio queda fuera del enlace (un enlace no contiene
  // otros enlaces); así todos los precios de una fila quedan a la misma altura.
  return el('li', { class: 'con-colores' }, tarjeta, circulosColor(p), precio);
}

// Foto de la cinta de la portada. La copia que cierra el bucle no se lee ni recibe el foco.
export function fotoCinta(p, copia = false) {
  const enlace = el('a', { href: `producto.html?id=${p.id}` },
    imagen({ ruta: p.imagen.ruta, texto_alternativo: copia ? '' : `${p.nombre}, ${p.marca.nombre}` }, 'cinta-foto', { diferida: false }));
  if (copia) enlace.tabIndex = -1;
  return el('li', copia ? { class: 'cinta-copia', 'aria-hidden': 'true' } : {}, enlace);
}

// U-08 · RF-13 · A1·RN-05: la primera página sustituye la rejilla y «Cargar más» añade las siguientes.
export function crearPaginacion({ rejilla, zona, texto, boton, rutaDe, alCargar, alFallar }) {
  let pagina = 1;
  let turno = 0; // una respuesta antigua no pisa a una más nueva

  async function cargar(numero) {
    const mio = ++turno;
    boton.disabled = true;
    rejilla.setAttribute('aria-busy', 'true');
    const r = await pedir(rutaDe(numero));
    if (mio !== turno) return;
    boton.disabled = false;
    rejilla.setAttribute('aria-busy', 'false');

    if (!r.ok || !r.datos) {
      if (numero === 1) { rejilla.replaceChildren(); zona.hidden = true; }
      alFallar(r, numero);
      return;
    }
    pagina = numero;
    const tarjetas = r.datos.productos.map(tarjetaProducto);
    if (numero === 1) rejilla.replaceChildren(...tarjetas);
    else {
      rejilla.append(...tarjetas);
      tarjetas[0]?.querySelector('a').focus(); // RNF-39: el foco sigue en lo recién cargado
    }
    zona.hidden = r.datos.paginas <= 1;
    texto.textContent = `Página ${pagina} de ${r.datos.paginas}`;
    boton.hidden = pagina >= r.datos.paginas;
    alCargar(r.datos, numero);
  }

  boton.addEventListener('click', () => cargar(pagina + 1));
  return { desdeElPrincipio: () => cargar(1), reintentar: (numero) => cargar(numero) };
}

// Cabecera: «Mi cuenta» si hay sesión, «Iniciar sesión» si no (sin redirigir).
export function prepararCabecera() {
  const enlace = document.getElementById('enlace-cuenta');
  let conSesion = false;
  let nombre = '';
  // Tras iniciar sesión se vuelve a la página actual, con sus filtros.
  const rutaLogin = () => `login.html?destino=${encodeURIComponent(location.pathname + location.search)}`;
  const pintar = () => {
    if (conSesion) {
      pintarAvatar(enlace, nombre); // círculo con la inicial: se ve que hay sesión iniciada
    } else {
      enlace.classList.remove('avatar-cuenta');
      enlace.removeAttribute('title');
      enlace.textContent = 'Iniciar sesión';
    }
    enlace.href = conSesion ? 'mis-pedidos.html' : rutaLogin();
    // Con sesión, el círculo va a la derecha del todo, detrás del carrito; sin ella, «Iniciar sesión» queda antes.
    const item = enlace.parentElement;
    const carritoItem = document.getElementById('enlace-carrito')?.closest('li');
    if (conSesion) item.parentElement.append(item);
    else if (carritoItem) carritoItem.before(item);
  };
  const comprobar = async () => {
    const cuenta = cuentaVigente();
    conSesion = Boolean(cuenta);
    nombre = cuenta?.nombre ?? '';
    pintar();
  };
  // Los filtros cambian la dirección después de pintar la cabecera.
  enlace.addEventListener('click', pintar);
  // Cierre de sesión en otra pestaña, o vuelta con «Atrás».
  if ('BroadcastChannel' in window) {
    new BroadcastChannel('indiconnect-sesion').addEventListener('message', comprobar);
  }
  window.addEventListener('pageshow', (e) => { if (e.persisted) comprobar(); });
  window.addEventListener('storage', comprobar); // el almacenamiento puede llegar después del aviso
  pintar();
  comprobar();
}
