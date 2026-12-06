// W-A6-7 · RF-90 · E-01: texto fijo según el rol, sin datos (en la demo no hay servidor que rellene la plantilla).
const DETALLES = {
  marca: 'Tu rol (marca) no permite abrir el panel del operador. No se muestra información de otras marcas.',
  operador: 'Tu rol (operador) no permite abrir el portal de marca.',
  cliente: 'Tu rol (cliente) no permite abrir esta sección.',
};
const PORTALES = { marca: 'marca.html', operador: 'operador.html', cliente: 'catalogo.html' };
const rol = new URLSearchParams(location.search).get('rol');
document.getElementById('detalle').textContent = DETALLES[rol] ?? DETALLES.cliente;
document.getElementById('volver').href = PORTALES[rol] ?? 'login.html';
