Gracias, el informe está bien. Te paso lo que te faltaba para cerrarlo. Sigue sin cambiar código ni pruebas: solo revisa y actualiza `auditoria-final.md`.

## 1. Texto de los criterios aprobados CA-16 a CA-25 (landing documental, apartado 9.5 del diseño del Hito 3)

- **CA-16 · El catálogo une todas las marcas activas** (N-01; RF-01, RF-02). Dado que hay productos de las marcas A y B, activas, y de la Marca C, dada de baja, cuando el cliente abre el catálogo, entonces ve los de A y B con el nombre de su marca, y ninguno de la Marca C.
- **CA-17 · Filtros sin resultados** (RF-03 a RF-08). Dado el catálogo con productos de varias marcas, cuando el cliente filtra por Marca A y talla XS y ningún producto cumple los dos filtros, entonces se muestra «No hay resultados con estos filtros» con «Quitar filtros», y los filtros siguen activos.
- **CA-18 · La ficha muestra disponibilidad, plazo y condiciones** (N-03, N-05; RF-10, RF-11, RF-12, RF-18). Dado un producto cuya talla M no tiene stock, cuando el cliente abre su ficha, entonces la talla M aparece como «Agotada» y se ven el plazo de entrega y las condiciones de envío y devolución de su marca.
- **CA-19 · Cada cliente solo ve sus pedidos** (N-03; RF-71, RF-72). Dado un cliente con dos pedidos y otro cliente con uno, cuando el primero abre «Mis pedidos», entonces solo ve los suyos, del más reciente al más antiguo; el detalle de un pedido ajeno responde «no encontrado».
- **CA-20 · El acceso no revela qué cuentas existen** (RF-74). Dado que hay una cuenta registrada con un correo, cuando alguien entra con una contraseña errónea o con un correo que no existe, entonces ve el mismo mensaje genérico; tras superar el número máximo de intentos (umbral por definir), se le bloquea temporalmente.
- **CA-21 · «Recordarme» dura 10 días** (RF-74). Dado un cliente que inicia sesión marcando «Recordarme», cuando vuelve antes de que pasen 10 días, entonces sigue con la sesión iniciada; después de 10 días se le pide iniciar sesión de nuevo.
- **CA-22 · El reinicio solo se hace en la demo y con confirmación** (RF-93). Dado el entorno de demostración, cuando la persona responsable pide reiniciar la base de datos, entonces se pide confirmación explícita; fuera de la demo se rechaza y los datos no cambian.
- **CA-23 · Cargar la semilla es todo o nada** (RF-92). Dada una semilla con un error a mitad del fichero, cuando se carga, entonces se revierte toda la carga, se informa del fallo y la base de datos queda como estaba.
- **CA-24 · La misma semilla no duplica datos** (RF-92). Dado que la versión vigente de la semilla ya está cargada, cuando se vuelve a cargar, entonces no se duplica ningún dato y se informa de que ya está cargada.
- **CA-25 · La API responde a los errores con un formato único** (RF-95). Dado un endpoint interno del carrito, cuando recibe una petición con datos no válidos, entonces responde con el formato de error común (código y mensaje), sin detalles internos.

## 2. Qué tienes que hacer

1. Para **CA-19 a CA-25**, busca en el proyecto reconstruido qué prueba lo comprueba (fichero y nombre), aunque no lleve la etiqueta, y si pasa. Pueden estar con otro nombre: por ejemplo CA-19 ≈ CA-A5-09, CA-20 ≈ CA-A5-04, CA-22 ≈ las pruebas de RF-93 (E-01 y E-03).
2. **Ojo con CA-21 («Recordarme» 10 días).** Sabemos que figura como aprobado pero no estaba en el documento de requisitos del login. Comprueba si existe la casilla «Recordarme» y una sesión de 10 días. Si no existe, márcalo como **CA aprobado sin implementar**.
3. **CA-16, CA-17 y CA-18** son de catálogo Fase 2, que todavía no está hecho. Di qué parte ya se cumple con la Fase 1 (por ejemplo, CA-16 con CA-A1-02) y qué falta.
4. Para cada criterio que se cumpla pero cuya prueba no lleve la etiqueta (CA-04, CA-05 y los que encuentres ahora), indícalo en la lista de tareas para Lucía: «añadir la etiqueta CA-xx al nombre de la prueba».
5. Actualiza en `auditoria-final.md` el apartado 6 (criterios) y la lista de tareas pendientes, y dime qué ha cambiado.
