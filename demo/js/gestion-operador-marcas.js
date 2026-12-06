// W-A6-3 · RF-84 · RF-85: marcas (alta, baja con confirmación U-08, reactivación) y comisión.
import { $, el, api, porcentaje, celda, etiqueta, mostrar, errorCampo, prepararCabecera, abrirDialogo } from './gestion-comun.js';

prepararCabecera();
let marcas = [];
const limpiar = () => { mostrar($('estado'), 'ok', ''); mostrar($('error'), 'error', ''); };

async function baja(m, boton, confirmar = false) {
  const r = await api('DELETE', `/api/operador/marcas/${encodeURIComponent(m.id)}`, confirmar ? { confirmar: true } : {});
  if (r.status === 409 && r.datos.codigo === 'A6-E-07') {
    // U-08 · E-07: confirmación explícita en un diálogo de la página
    abrirDialogo({
      titulo: `La ${m.nombre} tiene ${r.datos.subpedidosEnCurso} subpedidos pendientes.`,
      texto: 'Si la das de baja, desaparecen de la tienda, pero los subpedidos pendientes se mantienen. ¿Continuar?',
      aceptar: 'Dar de baja', origen: boton, alAceptar: () => baja(m, boton, true),
    });
    return;
  }
  await cargar();
  if (r.ok) mostrar($('estado'), 'ok', `${m.nombre} dada de baja.`); else mostrar($('error'), 'error', r.datos.mensaje);
}

function fila(m) {
  const b = el('button', { type: 'button', class: 'boton secundario' }, m.activa ? 'Dar de baja' : 'Dar de alta');
  b.addEventListener('click', async () => {
    limpiar();
    if (m.activa) { await baja(m, b); return; }
    const r = await api('POST', `/api/operador/marcas/${encodeURIComponent(m.id)}/reactivacion`);
    await cargar();
    if (r.ok) mostrar($('estado'), 'ok', `${m.nombre} vuelve a estar activa.`); else mostrar($('error'), 'error', r.datos.mensaje);
  });
  return el('tr', {},
    celda('Marca', m.nombre), celda('Estado', etiqueta(m.estado, m.activa ? 'etiqueta-activa' : 'etiqueta-baja')),
    celda('Comisión', porcentaje(m.porcentaje), 'num'), celda('Acción', b));
}

function elegirMarca() {
  const m = marcas.find((x) => x.id === $('c-marca').value);
  $('marca-comision').textContent = m?.nombre ?? '…';
  $('c-porcentaje').value = m?.porcentaje ?? '';
  errorCampo($('c-porcentaje'));
}
$('c-marca').addEventListener('change', elegirMarca);

// U-07 · RF-85 · E-08
$('form-comision').addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiar();
  errorCampo($('c-porcentaje'));
  const r = await api('PUT', `/api/operador/marcas/${encodeURIComponent($('c-marca').value)}/comision`, { porcentaje: $('c-porcentaje').value.trim().replace(',', '.') });
  if (!r.ok) { errorCampo($('c-porcentaje'), r.datos.mensaje); $('c-porcentaje').focus(); return; }
  const elegida = $('c-marca').value;
  await cargar(elegida);
  mostrar($('estado'), 'ok', `Comisión guardada: ${porcentaje(r.datos.porcentaje)}.`);
});

// RF-84 · alta con contraseña que se muestra una sola vez
$('form-alta').addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiar();
  const f = e.target;
  [...f.querySelectorAll('input')].forEach((i) => errorCampo(i));
  const cuerpo = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, String(v).trim().replace(k === 'costeEnvio' || k === 'porcentaje' ? ',' : '\u0000', '.')]));
  const r = await api('POST', '/api/operador/marcas', cuerpo);
  if (!r.ok) {
    const input = r.datos.campo && f.elements[r.datos.campo];
    if (input) { errorCampo(input, r.datos.mensaje); input.focus(); } else mostrar($('error'), 'error', r.datos.mensaje);
    return;
  }
  f.reset();
  $('secreto').replaceChildren(
    el('p', {}, el('strong', {}, `Marca «${r.datos.nombre}» dada de alta.`)),
    el('p', {}, `Usuario: ${r.datos.usuario.correo} · Contraseña: `, el('span', { class: 'secreto' }, r.datos.usuario.contrasena)),
    el('p', { class: 'mensaje-aviso' }, `! ${r.datos.aviso}`));
  $('secreto').hidden = false;
  await cargar();
});

async function cargar(elegida) {
  const r = await api('GET', '/api/operador/marcas');
  if (!r.ok) { mostrar($('error'), 'error', r.datos.mensaje); return; }
  marcas = r.datos.marcas;
  $('filas').replaceChildren(...marcas.map(fila));
  const actual = elegida ?? $('c-marca').value;
  $('c-marca').replaceChildren(...marcas.map((m) => el('option', { value: m.id }, m.nombre)));
  if (marcas.some((m) => m.id === actual)) $('c-marca').value = actual;
  elegirMarca();
}
cargar();
