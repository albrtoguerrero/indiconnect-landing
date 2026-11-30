// Punto de enganche para el bloque A2 (carrito).
// PROVISIONAL: el carrito aún no existe. A2 solo tiene que sustituir esta función.
export async function anadirAlCarrito(varianteId) {
  const aviso = document.getElementById('aviso-carrito');
  if (aviso) {
    aviso.textContent = '';
    // Se vacía y se vuelve a escribir para que el lector de pantalla lo anuncie cada vez.
    setTimeout(() => { aviso.textContent = 'El carrito estará disponible próximamente.'; }, 50);
  }
  return { ok: false, varianteId };
}
