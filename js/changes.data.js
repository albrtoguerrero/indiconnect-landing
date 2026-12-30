// Generado por tools/requisitos/generar.mjs a partir de requisitos/. No editar a mano.
(function () {
  var datos = {
 "es": {
  "items": [
   {
    "id": "CR-01",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Longitud de la contraseña",
    "reqs": "A5·RN-02, E-02 · RF-73 a RF-76",
    "before": "El documento dejaba la longitud mínima por definir (PO). La aplicación pedía 8 caracteres como valor provisional, con un máximo interno de 128.",
    "after": "Entre 8 y 64 caracteres, sin reglas de composición ni recorte de espacios; cada carácter Unicode cuenta como uno. Se comprueba en la pantalla y en el servidor, y el máximo es configurable.",
    "why": "Admitir frases de contraseña largas con un límite que acote el coste de cifrarlas. NIST SP 800-63B y OWASP recomiendan admitir al menos 64.",
    "note": "NIST SP 800-63B-4 pide 15 caracteres como mínimo cuando la contraseña es el único factor: el mínimo de 8 queda por debajo y sigue pendiente del PO. Una cuenta anterior con una contraseña de 65 a 128 caracteres ya no podría entrar."
   },
   {
    "id": "CR-02",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Formato del correo",
    "reqs": "A5·IN-01, RNF-20, E-02 · RF-73 a RF-76",
    "before": "Se pedía un «formato válido» sin definirlo. La aplicación aceptaba casi cualquier texto con la forma algo@algo.algo, incluso con dos puntos seguidos.",
    "after": "nombre@dominio.extensión, con una sola @ y hasta 254 caracteres. El nombre (de 1 a 64) solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más.",
    "why": "Rechazar los correos mal escritos antes de crear la cuenta o de gastar un intento.",
    "note": "El formato no demuestra que el buzón exista, y no admite tildes ni eñes. Una cuenta anterior con un correo que hoy no es válido ya no podría entrar."
   },
   {
    "id": "CR-03",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Entrada no válida al iniciar sesión",
    "reqs": "RF-74 · A5·RN-03, A5·RN-04 · E-02, E-03",
    "before": "Un correo mal escrito o una contraseña de longitud imposible se trataban como credenciales incorrectas (E-03) y contaban como intento fallido.",
    "after": "La pantalla marca el campo y no envía nada. Si llega al servidor, responde E-02 sin consultar la cuenta ni contar el intento.",
    "why": "Un error al escribir no debe acercar al bloqueo. Como las reglas son públicas, la respuesta no revela si la cuenta existe."
   },
   {
    "id": "CR-04",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Cierre de sesión",
    "reqs": "RF-74 · RNF-25 · CA-A5-05",
    "before": "Al pulsar «Cerrar sesión» se volvía al acceso aunque la petición hubiera fallado.",
    "after": "Si falla, se permanece en la página con un aviso. Si funciona, se confirma «Has cerrado sesión», se aplica en las demás pestañas y al volver atrás no reaparecen los datos.",
    "why": "No dar por cerrada una sesión que puede seguir abierta."
   },
   {
    "id": "CR-05",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Redirección tras iniciar sesión",
    "reqs": "RF-74 · E-05 · RNF-20",
    "before": "La página de destino se comprobaba por su texto y se podía sortear para enviar a otra web.",
    "after": "La dirección se interpreta como lo hará el navegador y debe pertenecer al mismo sitio; si no, se abre «Mis pedidos».",
    "why": "Corregir un fallo de seguridad de redirección abierta."
   },
   {
    "id": "CR-06",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Mensajes y ayudas en los formularios",
    "reqs": "RNF-16, RNF-42, RNF-48 · E-02, I-02",
    "before": "Los errores de campo aparecían solo tras la respuesta del servidor y repetían un mismo texto.",
    "after": "Se comprueba al salir de cada campo y al enviar, con un texto propio para cada error. Se añaden la ayuda de longitud, el botón para mostrar la contraseña, el aviso de mayúsculas activadas y «Reintentar» cuando falla una carga.",
    "why": "Que la persona sepa qué corregir antes de enviar.",
    "note": "Los textos nuevos son provisionales, pendientes del PO."
   },
   {
    "id": "CR-07",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Diseño de las pantallas",
    "reqs": "W-A5-1 a W-A5-6 · RNF-37, RNF-39, RNF-40",
    "before": "Interfaz básica, sin guía de estilo ni logotipo.",
    "after": "Estilo minimalista en blanco y negro, logotipo de carrito de un solo color, estados de pedido etiquetados, resumen lateral en el detalle, mejor contraste y foco visible, y una guía de diseño escrita.",
    "why": "Tener un acabado coherente que sirva de patrón para los siguientes bloques.",
    "note": "Los wireframes del Hito 3 son de baja fidelidad y no se han vuelto a dibujar."
   },
   {
    "id": "CR-08",
    "date": "2026-11-30",
    "who": "Alberto Guerrero",
    "title": "Texto del error de correo",
    "reqs": "E-02 · RF-73 a RF-76",
    "before": "El error mostraba un ejemplo de formato («nombre@dominio»), que en la pantalla terminaba en «.com».",
    "after": "«Escribe un correo electrónico válido.», sin ejemplo. Las reglas de formato no cambian: se admite cualquier extensión de 2 letras o más.",
    "why": "El ejemplo daba a entender que el correo debía ser .com o seguir un nombre concreto.",
    "note": "Cambia el mensaje literal E-02 definido en el diseño; pendiente de que lo apruebe el PO."
   },
   {
    "id": "CR-09",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Texto del error de correo en el pago",
    "reqs": "A3·E-04 · RF-37, RF-46",
    "before": "Con el correo vacío o mal escrito, el pago mostraba un ejemplo de formato («nombre@dominio»), distinto del texto del login.",
    "after": "«Escribe un correo electrónico válido.», el mismo texto que en el login, tanto en la pantalla como en el servidor. Las reglas de formato no cambian.",
    "why": "El ejemplo ya se había quitado del login porque daba a entender que el correo debía seguir un nombre concreto; las dos pantallas deben decir lo mismo.",
    "note": "Cambia el mensaje literal A3·E-04 definido para el pago; pendiente de que lo apruebe el PO."
   },
   {
    "id": "CR-10",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-08 y CR-09 por el Product Owner",
    "reqs": "CR-08 (E-02 · RF-73 a RF-76) · CR-09 (A3·E-04 · RF-37, RF-46)",
    "before": "El texto del error de correo en el login (CR-08) y en el pago (CR-09) estaba pendiente de que lo aprobara el Product Owner.",
    "after": "Aprobados los dos por el Product Owner. El texto y las reglas no cambian.",
    "why": "Los dos cambios modificaban mensajes literales ya definidos y necesitaban su visto bueno."
   },
   {
    "id": "CR-11",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-01 y CR-06 por el Product Owner",
    "reqs": "CR-01 (A5·RN-02, E-02 · RF-73 a RF-76) · CR-06 (RNF-16, RNF-42, RNF-48 · E-02, I-02)",
    "before": "La longitud de la contraseña (CR-01) y los textos nuevos de los formularios (CR-06) estaban pendientes de que los aprobara el Product Owner.",
    "after": "Aprobados los dos por el Product Owner: contraseña de 8 a 64 caracteres y textos de los formularios. Nada cambia respecto a lo registrado.",
    "why": "El mínimo de 8 caracteres y los textos nuevos eran provisionales y necesitaban su visto bueno."
   },
   {
    "id": "CR-12",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-02 a CR-05 y CR-07 por el Product Owner",
    "reqs": "CR-02 a CR-05 · CR-07",
    "before": "No constaba la aprobación del Product Owner del formato del correo (CR-02), la entrada no válida al iniciar sesión (CR-03), el cierre de sesión (CR-04), la redirección tras iniciar sesión (CR-05) ni el diseño de las pantallas (CR-07).",
    "after": "Aprobados los cinco por el Product Owner. Nada cambia respecto a lo registrado.",
    "why": "Eran los cambios que quedaban sin aprobación: con ellos están aprobados todos, de CR-01 a CR-09."
   },
   {
    "id": "CR-13",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Volver a comprar después de pagar",
    "reqs": "RF-36, RF-41",
    "before": "Tras un pago autorizado el carrito seguía activo: «Ir a pagar» mostraba siempre ese mismo pago, aunque se vaciara y se llenara de nuevo.",
    "after": "El pago autorizado cierra el carrito. Al recargar se sigue viendo ese pago; al añadir un artículo empieza un carrito nuevo, con su propio pago.",
    "why": "Solo se podía comprar una vez desde cada navegador (fallo C-01 de la prueba beta).",
    "note": "Un carrito pagado antes del arreglo se cierra la próxima vez que se entra al pago. Los pedidos siguen sin crearse (bloque A4).",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-14",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Solo se paga lo que se ha revisado",
    "reqs": "A3·RN-05 · RF-40",
    "before": "Si el carrito cambiaba en otra pestaña, «Pagar» autorizaba el importe nuevo aunque la pantalla mostrara el anterior.",
    "after": "Al pagar se comprueba que artículos, cantidades, precios y total son los revisados. Si no, no se paga: se vuelve a mostrar la revisión con «Tu carrito ha cambiado. Revisa el total antes de pagar.»",
    "why": "Nadie debe pagar un importe que no ha visto (fallo C-02).",
    "note": "El texto es nuevo (A3-CAMBIO) y cambia el contrato de la API: la huella de la revisión es obligatoria al pagar.",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-15",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Datos de entrega al cerrar sesión",
    "reqs": "RF-37, RF-74 · RNF-27",
    "before": "Tras cerrar sesión el pago seguía mostrando la dirección y el contacto, y otra cuenta que entrara en el mismo navegador los recibía.",
    "after": "Al cerrar sesión, el pago sin terminar olvida nombre, correo y dirección, y un carrito ya comprado deja de estar en el navegador. El pago de una cuenta no pasa a otra.",
    "why": "En un equipo compartido quedaban a la vista datos de otra persona (fallo C-03).",
    "note": "Los artículos de un carrito sin pagar se conservan. En la base de datos la dirección queda desvinculada del pago, pero no se borra.",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-16",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Pedidos de ejemplo acordes con el catálogo",
    "reqs": "RF-72 · RNF-47",
    "before": "Los pedidos de ejemplo usaban marcas que no existen en la tienda y líneas sin nombre de producto («Variante …00b001»).",
    "after": "Usan marcas, productos, tallas, colores y precios de los datos de prueba, y cada línea muestra producto, talla, color y cantidad.",
    "why": "El detalle del pedido no se entendía ni coincidía con el catálogo (fallo C-04).",
    "note": "Siguen siendo datos de demostración hasta el bloque de pedidos (A4): cambian números de unidades e importes.",
    "status": "corrección aprobada por el Product Owner"
   },
   {
    "id": "CR-17",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Pago ya resuelto en otra pestaña",
    "reqs": "A3·I-08 · RF-41",
    "before": "Una segunda pestaña ofrecía «Reintentar» un pago ya autorizado, o un carrito ya vacío junto al total antiguo.",
    "after": "La pantalla vuelve a leer el estado: muestra el pago autorizado o «Tu carrito está vacío.» con enlace al catálogo.",
    "why": "Invitaba a pagar dos veces, aunque no se cobraba (fallo C-05).",
    "status": "corrección aprobada por el Product Owner"
   },
   {
    "id": "CR-18",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Detalles de las pantallas",
    "reqs": "RNF-32, RNF-46, RNF-47 · guía de diseño",
    "before": "«1 artículos de 1 marca»; la ficha de un producto inexistente no tenía encabezado; el pie de las pantallas de cuenta era distinto; dos zonas pulsables medían menos de 24 px de alto.",
    "after": "«1 artículo de 1 marca»; la ficha inexistente tiene encabezado y la pestaña dice «Producto no encontrado»; el aviso de proyecto académico es el completo en todas las pantallas; esas zonas miden al menos 24 px.",
    "why": "Redacción, accesibilidad y coherencia (fallos C-06 a C-09).",
    "note": "El título de la pestaña es nuevo.",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-19",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Textos de stock y precio",
    "reqs": "A2·E-02, A3·E-02, A3·E-03 · RF-19, RF-21, RF-40",
    "before": "«Solo quedan 1 unidades de este artículo.», «Ya no queda stock suficiente de la {producto}.» y «El precio de las {producto} ha cambiado.»",
    "after": "«Solo queda 1 unidad de este artículo.», «Ya no queda stock suficiente de «{producto}».» y «El precio de «{producto}» ha cambiado. Revisa el total antes de pagar.»",
    "why": "El artículo no concordaba con el nombre del producto ni con el singular (decisión D-01).",
    "note": "Cambia mensajes literales definidos en el diseño.",
    "status": "corrección aprobada por el Product Owner"
   },
   {
    "id": "CR-20",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Mensaje al abrir una página sin haber iniciado sesión",
    "reqs": "E-05 · RF-74",
    "before": "A quien nunca había iniciado sesión se le decía «Tu sesión ha caducado. Inicia sesión para continuar.»",
    "after": "Ese texto solo aparece si en el navegador había una sesión; si no, se dice «Inicia sesión para continuar.»",
    "why": "Anunciar una caducidad que no ha ocurrido confunde (decisión D-02).",
    "note": "El texto es nuevo. Para distinguir los dos casos se guarda en el navegador una marca sin datos personales.",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-21",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Los enlaces de recuperación anteriores dejan de valer",
    "reqs": "A5·RN-06 · RF-76",
    "before": "Tras cambiar la contraseña, otro enlace pedido antes y sin usar seguía permitiendo cambiarla hasta que caducara.",
    "after": "Al cambiar la contraseña, con un enlace o desde el perfil, se anulan todos los enlaces pendientes.",
    "why": "Un enlace antiguo no debe servir para volver a entrar en la cuenta (decisión D-03).",
    "status": "corrección aprobada por el Product Owner"
   },
   {
    "id": "CR-22",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Dirección completa y contacto en la revisión",
    "reqs": "RF-37, RF-40",
    "before": "La revisión del pago mostraba la calle y la ciudad, sin código postal, nombre ni correo.",
    "after": "Muestra «Entrega en:» con calle, código postal y ciudad, y «Contacto:» con nombre y correo, junto a «editar».",
    "why": "Antes de pagar hay que poder comprobar todos los datos (decisión D-04).",
    "note": "La etiqueta «Contacto» y su formato son nuevos.",
    "status": "corrección aprobada por el Product Owner; lo fijado al programarla está pendiente de su confirmación"
   },
   {
    "id": "CR-23",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de las correcciones de la prueba beta por el Product Owner",
    "reqs": "CR-13 a CR-22",
    "before": "La prueba beta del 1 de diciembre dejó nueve fallos (C-01 a C-09) y cuatro decisiones (D-01 a D-04) que necesitaban al Product Owner.",
    "after": "El Product Owner aprobó corregirlos todos; la aprobación la comunicó Alberto Guerrero el 1 de diciembre.",
    "why": "Cambian textos y comportamientos de requisitos.",
    "note": "Quedan por confirmar los textos y las decisiones fijados al programar (CR-13, CR-14, CR-15, CR-18, CR-20 y CR-22). Falta la revisión del responsable de pruebas."
   },
   {
    "id": "CR-24",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Productos relacionados en la ficha",
    "reqs": "RF-10",
    "before": "La ficha de producto terminaba con la descripción.",
    "after": "Debajo de la ficha aparece «También te puede gustar» con hasta cuatro productos visibles de la misma categoría o de la misma marca, primero los de la misma categoría y sin repetir el producto actual.",
    "why": "Comentario de la exposición: al abrir un producto deben salir otros relacionados.",
    "note": "El criterio de relación (categoría y marca) y el máximo de cuatro los fijó quien programó el cambio; están pendientes de confirmar.",
    "status": "cambio propuesto en los comentarios de la exposición del 4 de diciembre; pendiente de aprobación del Product Owner"
   },
   {
    "id": "CR-25",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Tramitar pedido y realizar pago en dos pasos",
    "reqs": "RF-36, RF-37, RF-41, CA-A3-10",
    "before": "El botón del carrito decía «Ir a pagar» y el pago llevaba los datos de entrega y, a continuación, un botón «Pagar» sin datos de tarjeta.",
    "after": "El botón del carrito es «Tramitar pedido». El primer paso pide nombre, correo y dirección y termina en «Continuar al pago». El segundo paso, «Realizar pago», muestra el resumen y pide los datos de una tarjeta de prueba (titular, número, caducidad y código); el botón es «Realizar pago».",
    "why": "Comentario de la exposición: primero tramitar el pedido con los datos de entrega y después realizar el pago con la tarjeta.",
    "note": "La tarjeta es simulada: se valida solo en el navegador (formato, comprobación Luhn y caducidad), no se envía ni se guarda y no cambia el resultado del pago simulado. Sustituye al criterio CA-A3-10 («ningún campo pide datos de tarjeta»). Los textos y las validaciones los fijó quien programó el cambio y están pendientes de confirmar.",
    "status": "cambio propuesto en los comentarios de la exposición del 4 de diciembre; pendiente de aprobación del Product Owner"
   },
   {
    "id": "CR-26",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Los pedidos se guardan en la cuenta",
    "reqs": "RF-51, RF-52, RF-65, RF-71, RF-72",
    "before": "El pago autorizado no creaba ningún pedido y «Mis pedidos» mostraba pedidos de ejemplo de un fichero.",
    "after": "Al autorizarse el pago se crea un pedido con número (IC-000001…), dividido en un subpedido por marca, que queda en la cuenta de quien compró. «Mis pedidos» y el detalle leen esos pedidos de la base de datos y, en el detalle, cada subpedido muestra su envío. La confirmación del pago indica el número del pedido; si se compró sin cuenta, lo dice.",
    "why": "Comentario de la exposición: los pedidos realizados deben guardarse en la cuenta del usuario.",
    "note": "Estado inicial «Pagado». No se descuenta stock ni se reserva todavía, y la confirmación atómica entre subpedidos (RF-57) solo la garantiza la transacción de creación; el resto del ciclo de estados y las notificaciones siguen pendientes. Se añade una migración (012) con las tablas pedido, subpedido y linea_pedido; es el bloque A4, que corresponde a Mikel Moriel.",
    "status": "cambio propuesto en los comentarios de la exposición del 4 de diciembre; pendiente de aprobación del Product Owner"
   },
   {
    "id": "CR-27",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Fotografías reales de ropa en la semilla",
    "reqs": "RF-10, RF-92, RNF-33",
    "before": "Todas las imágenes de los productos eran siluetas sintéticas generadas por un script.",
    "after": "Tres productos (camiseta básica, vaquero recto y gorra) muestran una fotografía real de Unsplash en su imagen principal, con licencia libre, texto alternativo propio y el crédito de su autoría. El resto sigue con la silueta sintética.",
    "why": "Comentario de la exposición: poner fotos de ropa reales.",
    "note": "Se buscaron fotos de los 24 productos y solo se incorporaron las que mostraban la prenda sola, sin personas ni marcas legibles y con el color de la variante; el resto se descartó tras verlas una a una. Esto modifica la regla de que las imágenes de la semilla son sintéticas (A7·RN-02, RNF-33), por lo que necesita la aprobación del Product Owner. Autoría: Juno Cho (camiseta), TuanAnh Blue (vaquero) y personalgraphic.com (gorra), en Unsplash.",
    "status": "cambio propuesto en los comentarios de la exposición del 4 de diciembre; pendiente de aprobación del Product Owner"
   },
   {
    "id": "CR-28",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Nuevos nombres de las marcas de la semilla",
    "reqs": "RF-10",
    "before": "Las cuatro marcas ficticias de la semilla se llamaban Aurora, Brisa, Cobalto y Duna, nombres provisionales (D-08).",
    "after": "Se llaman Sara, PushAndBear, Tradivarus y Reska, en ese mismo orden, en el catálogo, las fichas, los pedidos de ejemplo, los textos alternativos de las imágenes y las cuentas de marca de la semilla.",
    "why": "Petición de Alberto Guerrero tras la exposición.",
    "note": "Los cuatro nombres recuerdan a marcas reales de Inditex. Esto roza A7·RN-02 y RNF-33 (ningún nombre ni marca reales) y el aviso del pie de la aplicación, «sin vinculación con Inditex ni con ninguna otra marca real»; por eso necesita la decisión expresa del Product Owner. La prueba automática de nombres prohibidos busca coincidencias exactas y no detecta imitaciones. Los informes históricos de la aplicación conservan los nombres antiguos.",
    "status": "cambio pedido por Alberto Guerrero tras el 4 de diciembre; pendiente de aprobación del Product Owner"
   },
   {
    "id": "CR-29",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Pedidos del bloque A4 integrados en el flujo de compra",
    "reqs": "RF-51, RF-52, RF-57, RF-71",
    "before": "El pedido nacía con el estado «Pagado», con número IC-000001…, sin descontar stock, y tras pagar el checkout solo mostraba un mensaje con el número.",
    "after": "Con el bloque A4 de Mikel Moriel, un pago autorizado crea un pedido único con número IC-AAAA-NNNNNN (secuencia por año) y un subpedido por marca, ordenados por nombre y con referencia -A, -B…, en estado «Pendiente», y descuenta el stock. Después se abre la confirmación del pedido, con su número, sus subpedidos y su estado. Si una marca no confirma su parte, no se crea ningún pedido ni cargo, el carrito se conserva y la persona puede reintentar. «Mis pedidos» y su detalle muestran estos pedidos con producto, talla, color y envío.",
    "why": "El bloque de pedidos estaba pendiente (CR-26 lo dejó provisional); al integrarlo sobre la versión actual de la aplicación y de la demo pública cambian el estado inicial, la numeración y el fallo de marca.",
    "note": "Sustituye al estado inicial «Pagado» y a la numeración IC-000001… de CR-26. La demo pública imita este flujo en el navegador (con un control de demostración para forzar que una marca rechace). El resto del ciclo de estados y las notificaciones siguen pendientes. Integración pendiente de la revisión de Mikel Moriel (PR 11 y PR 12 de la aplicación); el texto del aviso de marca que rechaza y las reglas del pedido único fijados al programar están pendientes de confirmar."
   },
   {
    "id": "CR-30",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Estados del pedido, comisión y cancelaciones (A4 · Fase 2)",
    "reqs": "RF-59, RF-60, RF-61, RF-62, RF-63, RF-67, RF-68",
    "before": "Todos los subpedidos nacían «Pendiente» y no había forma de cambiarlos ni de cancelar; el pedido no podía cancelarse y la comisión no se calculaba.",
    "after": "Cada subpedido tiene un estado (Pendiente, Confirmado, Preparado, Enviado o Cancelado) que solo avanza, y el estado del pedido se deriva de ellos. La comisión se calcula al confirmar el subpedido. El cliente puede cancelar un subpedido, o el pedido entero, antes de que la marca lo prepare, desde el detalle del pedido y con un diálogo de confirmación; el importe total no cambia y se muestra el importe vigente. Hay un panel de operación de ejemplo, solo en la demo, para simular lo que haría la marca.",
    "why": "Es la segunda fase del bloque de pedidos (A4) de Mikel Moriel, integrada sobre la versión actual de la aplicación y de la demo pública.",
    "note": "Decisiones tomadas al programar y pendientes de confirmar: las transiciones no saltan estados; un pedido con subpedidos enviados y cancelados queda «En preparación»; cancelar el pedido entero cancela solo los subpedidos aún cancelables; no hay reembolso porque el pago es simulado; el porcentaje de comisión se fija al crear el subpedido y se aplica sobre el importe con envío. La comisión es un ejemplo (hipótesis de negocio N-09, sin validar) y nunca se muestra al cliente. El cambio de estado de la demo no tiene control de rol hasta el bloque A6. El texto «¿Cancelar el subpedido de la {marca}?» arrastra un artículo que no encaja con los nombres nuevos de marca. En la demo pública el stock no se descuenta ni se repone. Integración pendiente de la revisión de Mikel Moriel (PR 13 de la aplicación)."
   },
   {
    "id": "CR-31",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Portal de marca, panel del operador y control de acceso por roles (A6) en la demo pública",
    "reqs": "RF-80, RF-81, RF-82, RF-83, RF-84, RF-85, RF-86, RF-87, RF-88, RF-89, RF-90, RF-91",
    "before": "La demo pública tenía un único panel de operación de ejemplo, sin control de rol, para simular lo que haría la marca.",
    "after": "La demo pública incluye el portal de marca (subpedidos propios con avance de estado, catálogo y stock) y el panel del operador (marcas, comisión, pedidos con historial, comisión y ventas, fallos de confirmación), con inicio de sesión por rol, cuentas de prueba y página de acceso denegado. Los cambios de catálogo, stock, marcas y comisión se reflejan en la tienda pública de la demo. El panel de operación de ejemplo desaparece.",
    "why": "Es el bloque A6 (marcas y operación) de Mikel Moriel, integrado sobre la versión actual de la aplicación (PR 14) y reflejado en la demo para que ambas enseñen el mismo flujo.",
    "note": "Los requisitos RF-80 a RF-91 aún no están en los documentos base, por lo que este cambio no modifica ninguna sección existente y queda pendiente de la decisión del Product Owner. En la demo todo vive en el navegador: las cuentas internas usan una contraseña de prueba pública, las contraseñas de las marcas nuevas se guardan en claro y el stock no se descuenta al comprar. Las marcas nuevas usan un envío estándar con el coste y los plazos que indica el operador. Integración pendiente de la revisión de Mikel Moriel."
   },
   {
    "id": "CR-32",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Fase 2 de carrito y checkout (A2/A3) en la demo pública",
    "reqs": "RF-26, RF-27, RF-39, RF-43, RF-47, RF-48",
    "before": "La demo pública tenía un pago en dos pasos (datos y revisión), un único método de envío por marca asignado por defecto, sin aceptación de condiciones y sin avisos de disponibilidad ni de precio en el carrito.",
    "after": "La demo pública muestra el checkout en tres pasos (contacto y entrega, envío y revisión). Cada marca ofrece sus métodos de envío y el cliente elige uno por marca con el envío total recalculado. Hay que aceptar la versión vigente de las condiciones de compra para poder pagar. El carrito avisa por línea cuando el artículo ya no está disponible (retirado, sin stock o con menos stock que la cantidad), con su causa y la acción posible, o cuando su precio ha cambiado, y el total usa el precio vigente. Con una línea no disponible no se puede tramitar el pedido. Quien tiene cuenta puede guardar su dirección y reutilizarla, y quien no la tiene compra como invitado.",
    "why": "Es la Fase 2 de A2/A3 de Mikel Moriel (RF-26, RF-27, RF-39, RF-43, RF-47 y RF-48), integrada sobre el bloque de marcas y operación (PR 15) y reflejada en la demo para que ambas enseñen el mismo flujo.",
    "note": "Los requisitos de esta fase aún no están en los documentos base, por lo que este cambio no modifica ninguna sección existente y queda pendiente de la decisión del Product Owner. En la demo el carrito y las direcciones guardadas viven en el navegador: no hay carrito de cuenta que se conserve entre dispositivos ni fusión al iniciar sesión (RF-25), y el stock no se descuenta al comprar. La semántica de la línea con menos stock que la cantidad (aviso de no disponible) es provisional y debe confirmarla Mikel Moriel."
   },
   {
    "id": "CR-33",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Política de envíos y devoluciones más realista",
    "reqs": "Nuevo · envíos y devoluciones (A3, A4)",
    "before": "Las condiciones de compra decían que no hay envío gratis. La devolución a 30 días solo figuraba en las condiciones de cada marca, sin flujo para pedirla ni coste definido.",
    "after": "Se mantiene que no hay envío gratis: cada marca cobra su envío (estándar o exprés). La devolución es a 30 días desde el envío, con las etiquetas puestas. Es gratuita en un punto de entrega; la recogida a domicilio cuesta 1,95 € y se descuenta del reembolso. Se pueden devolver juntos artículos de distintos pedidos y el reembolso se hace por el mismo medio de pago.",
    "why": "Acercar la tienda a lo que hacen Zara, Bershka y Pull&Bear (investigación del 6 de diciembre de 2026) sin cambiar la regla de no tener envío gratis.",
    "note": "Los importes y plazos son hipótesis de diseño inspiradas en políticas públicas de grandes marcas, no datos validados. Aún no existe el método de entrega en punto de entrega ni el flujo de devolución en la aplicación. La barra de envío gratis de las maquetas queda descartada.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; pendiente de implementar en la aplicación y en la demo"
   },
   {
    "id": "CR-34",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Ficha de producto ampliada",
    "reqs": "Nuevo · ficha de producto (A1)",
    "before": "La ficha mostraba una foto, nombre, marca, descripción, color y talla en dos pasos.",
    "after": "La ficha muestra una galería de varias fotos, muestras de color, referencia (por ejemplo 4087/450/800), selector de talla en un solo paso con las agotadas marcadas y la opción de avisar, guía de tallas, medidas del producto, composición, cuidados y origen, tres líneas informativas bajo el botón (envío, punto de entrega y devolución a 30 días) y «Completa tu look» con sugerencias de otras marcas.",
    "why": "La ficha de Zara y Bershka da esa información antes de comprar; es lo que más separa hoy nuestra ficha de una tienda real.",
    "note": "Requiere campos nuevos en el catálogo (migración que se confirmará al implementarla) y datos sintéticos de medidas, composición y origen. La referencia y las medidas son requisitos nuevos.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en parte (PR 16 y 18, ver CR-38); pendientes la referencia, las medidas, la composición, los cuidados, el origen, la guía de tallas y el aviso de talla agotada"
   },
   {
    "id": "CR-35",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Rediseño visual del catálogo, la cesta y el pago",
    "reqs": "Nuevo · interfaz (A1, A2, A3)",
    "before": "Contenedor centrado de unos 910 px, fotos cuadradas con pictogramas, texto de 15 px y colores como botones de texto.",
    "after": "Catálogo con rejilla fluida de 4 columnas, fotos verticales 2:3, texto de 11 a 12 px en mayúsculas y peso ligero, menú lateral numerado, selector de vista, muestras de color cuadradas, etiqueta «New», acceso rápido para añadir y cabecera mínima fija. La cesta se agrupa por marca con su envío y el pago sigue en cuatro pasos (cesta, datos, envío y pago) con resumen fijo. La franja de aviso de la demo pasa a una sola línea. Cada marca conserva su color en detalles.",
    "why": "Aproximar la estética a Zara, Bershka y Pull&Bear manteniendo el estilo minimalista del proyecto. Se aprobaron las maquetas de catálogo, ficha y cesta y pago.",
    "note": "Hacen falta fotos de producto con licencia libre o generadas (no se pueden usar las de las marcas reales) y optimizadas; su licencia debe quedar anotada. Se hará en la rama de la aplicación y se regenerará la demo desde ella.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en parte (PR 16 y 18, ver CR-38); pendientes la etiqueta «New», el acceso rápido para añadir y el rediseño de la cesta y el pago"
   },
   {
    "id": "CR-36",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Estado «Entregado» y cancelación del pedido",
    "reqs": "Nuevo · pedidos (A4)",
    "before": "Los subpedidos terminaban en «Enviado» y solo se podían cancelar subpedidos sueltos.",
    "after": "Los estados del subpedido pasan a ser Pendiente, Confirmado, Preparado, Enviado, Entregado y Cancelado. «Entregado» solo se alcanza desde «Enviado» y es final. Cada cambio de estado se avisa en el detalle del pedido. El cliente puede cancelar mientras el estado lo permita (Pendiente o Confirmado).",
    "why": "Zara y Bershka muestran el seguimiento hasta la entrega y permiten cancelar mientras el pedido no haya salido.",
    "note": "No se envían correos reales: el aviso es el estado visible en la cuenta y en el enlace del pedido. Habrá que comprobar la migración de la máquina de estados y los pedidos ya creados.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado (PR 17, ver CR-39); pendiente que el cliente vea el historial de cambios de estado"
   },
   {
    "id": "CR-37",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Favoritos y métodos de pago ampliados",
    "reqs": "Nuevo · favoritos y pago (A1, A3)",
    "before": "No había favoritos y el único método de pago simulado era la tarjeta.",
    "after": "Los clientes con cuenta pueden guardar artículos en favoritos; no reservan stock ni garantizan disponibilidad y se ven en el perfil. El pago simulado admite tarjeta, Bizum y PayPal, siempre sin cobrar nada.",
    "why": "Zara y Bershka ofrecen favoritos solo a clientes registrados y varios métodos de pago, entre ellos Bizum y PayPal.",
    "note": "Los métodos son simulados: no se conecta ninguna pasarela real y no se piden datos reales. Los favoritos necesitan una tabla nueva (migración que se confirmará al implementarla).",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado (PR 19, ver CR-41), con los favoritos en una página propia del menú de la cuenta"
   },
   {
    "id": "CR-38",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Catálogo y ficha de producto: alcance implementado",
    "reqs": "Modificado · catálogo y ficha de producto (A1)",
    "before": "CR-34 y CR-35 describían la ficha ampliada y el rediseño del catálogo con referencia, medidas, composición, etiqueta «New», acceso rápido para añadir y una línea de punto de entrega.",
    "after": "El catálogo tiene rejilla fluida con vista de 2, 3 o 4 productos por fila (se recuerda en el navegador), fotos 2:3, texto de 11 px en mayúsculas finas y menú lateral numerado de marcas. La ficha tiene galería con miniaturas, muestras de color cuadradas, tallas en una sola fila con las agotadas marcadas, dos líneas informativas (envío a domicilio con coste y plazo de cada marca, y devolución en 30 días desde el envío), bloques plegables de descripción y de envíos, cambios y devoluciones, y «Completa tu look». Quedan para más adelante la etiqueta «New», el acceso rápido para añadir, la línea del punto de entrega, la referencia, las medidas, la composición, los cuidados y el origen.",
    "why": "Se implementó primero lo que no necesita cambios de API ni de base de datos. La línea del punto de entrega no se muestra porque la devolución sin coste en punto de entrega (CR-33) aún no existe, y no se promete lo que no funciona.",
    "note": "No hay migraciones en este cambio. La etiqueta «New» y el acceso rápido necesitan que la API del listado exponga la fecha de alta y las tallas; los datos ampliados necesitan campos nuevos en el catálogo.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-39",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Estado global del pedido con «Enviado» y «Entregado»",
    "reqs": "Modificado · pedidos (A4, regla RN-08)",
    "before": "El estado del pedido era «Completado» cuando todos sus subpedidos estaban enviados, y un subpedido cancelado hacía que el resto se viera «En preparación».",
    "after": "Con el estado «Entregado» de los subpedidos (CR-36), el pedido pasa a «Enviado» cuando todo lo que no está cancelado está enviado o entregado, y a «Entregado» cuando todo lo que no está cancelado está entregado. Los subpedidos cancelados no cuentan. Un subpedido entregado sigue contando en las ventas y en la comisión de la marca. La marca marca la entrega desde su portal; el cliente no puede cancelar un subpedido entregado.",
    "why": "Completar el seguimiento hasta la entrega y resolver el hueco anotado en A4 para el caso de enviado más cancelado.",
    "note": "La migración 016 amplía los estados permitidos y pasa a «Enviado» los pedidos que figuraban como «Completado», que hasta ahora significaba «todos enviados». Se aplica a la base real por separado. Queda pendiente avisar de cada cambio de estado en el detalle del pedido del cliente.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-40",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Catálogo con fotografías propias y varias vistas por producto",
    "reqs": "Modificado · datos de demostración y catálogo (A7, A1)",
    "before": "La semilla tenía 24 productos, casi todos con siluetas sintéticas y solo tres con fotografía.",
    "after": "La semilla v2 tiene 25 productos, todos con fotografía real: los tres que ya la tenían y 22 nuevos con fotografías propias del equipo, de una o dos vistas cada uno (delante, detrás o detalle). Los productos que solo tenían siluetas se retiran de esta semilla. Cada color de prendas como pantalones, camisetas y mocasines es un producto distinto, porque la foto de un producto no cambia al elegir color. La ficha muestra todas las vistas con miniaturas. La demo pública usa esta semilla.",
    "why": "Acercar la tienda a una real con fotos de producto propias y sin marcas ni personas, como pide CR-35. Las fotografías las aporta Alberto Guerrero, que confirma que no llevan marcas.",
    "note": "La semilla v1 se conserva y sigue siendo la de por defecto, porque los tests dependen de ella. La v2 se carga con SEMILLA_VERSION=v2 y reiniciando la base. Los pedidos de ejemplo de «Mis pedidos» siguen nombrando productos de la v1. Las vistas de la camiseta oversize marrón están pendientes de completar.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-41",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Favoritos y métodos de pago: alcance implementado",
    "reqs": "Nuevo · favoritos y pago (A1, A3)",
    "before": "CR-37 pedía favoritos para clientes con cuenta, visibles en el perfil, y pago simulado con tarjeta, Bizum y PayPal, y estaba pendiente de implementar.",
    "after": "La ficha de producto tiene un botón para añadir o quitar de favoritos; sin sesión, lleva a iniciarla y vuelve al producto. Los favoritos se ven en una página propia, «Favoritos», del menú de la cuenta (no dentro de la pantalla de perfil), con lo último guardado primero y la opción de quitar. No reservan stock, y un producto retirado deja de mostrarse. Las cuentas de marca y de operador no tienen favoritos. En el pago se elige tarjeta, Bizum o PayPal: solo la tarjeta tiene formulario; Bizum y PayPal no piden ningún dato. El método elegido no se envía al servidor ni se guarda en el pedido.",
    "why": "Cumplir CR-37 sin pedir datos que no hacen falta para una simulación. Una página propia deja la pantalla de perfil dedicada a los datos de la cuenta.",
    "note": "La migración 017 crea solo la tabla de favoritos; se ha aplicado a las bases de prueba y falta aplicarla a la base de la demostración. En la demo pública los favoritos se guardan en el navegador. Al no guardarse el método de pago, no aparece en el detalle del pedido.",
    "status": "decidido por el Product Owner (Alberto Guerrero) en CR-37; implementado el 7 de diciembre de 2026 en la aplicación (PR 19) y en la demo"
   },
   {
    "id": "CR-42",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Confirmación al añadir al carrito en un panel flotante",
    "reqs": "Modificado · ficha de producto y carrito (A2, W-A2-1)",
    "before": "Al añadir un artículo, bajo el botón aparecía una caja con borde verde, el texto «Añadido al carrito.» y dos enlaces, sin indicar qué se había añadido.",
    "after": "La confirmación es un panel flotante (arriba a la derecha en escritorio, desde abajo en móvil) con la foto, el nombre, la talla, el color y el precio del artículo, el botón «Ver carrito» y el enlace «Seguir comprando». Se cierra con el botón × o con la tecla Escape y el foco vuelve al botón de añadir. El mensaje y los avisos de error no cambian.",
    "why": "La caja anterior se veía pobre y no confirmaba qué prenda ni qué talla se habían añadido.",
    "note": "Solo cambia el front: no hay cambios de API ni de base de datos.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; implementado en la aplicación (PR 20) y en la demo"
   },
   {
    "id": "CR-43",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Fichas de requisitos al día con lo construido",
    "reqs": "Modificado · RF-19, RF-41, RF-59 y RF-60",
    "before": "Las fichas decían que «Enviado» era un estado final, que el pedido quedaba «Completado» al enviarse todo y que el pago solo pedía una tarjeta, y no recogían la confirmación al añadir al carrito.",
    "after": "Las fichas recogen el estado «Entregado», el estado global del pedido tal como se calcula, el pago simulado con tarjeta, Bizum o PayPal y el panel de confirmación del carrito.",
    "why": "El Hito 4 exige que requisitos, diseño y código coincidan.",
    "note": "No cambia el código: incorpora a las fichas lo ya decidido en CR-36, CR-37 y CR-42.",
    "status": "recoge decisiones del Product Owner (Alberto Guerrero) ya implementadas en la aplicación (PR 17, 19 y 20)"
   },
   {
    "id": "CR-44",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Ficha de producto: lo que se muestra del envío y la devolución",
    "reqs": "Corrección · ficha de producto (RF-12, RF-18)",
    "before": "CR-38 describía una línea de «envío a domicilio con coste y plazo de cada marca», que se podía entender como las cifras de la marca del producto.",
    "after": "La ficha muestra un texto general: cada marca fija su coste y plazo, que se ven antes de pagar, y hay 30 días desde el envío para devolver. No muestra el plazo ni las condiciones concretas de la marca, así que RF-12 sigue sin implementar y RF-18 solo en parte.",
    "why": "La documentación debe describir lo que la aplicación hace.",
    "note": "No cambia el código.",
    "status": "registro documental del 7 de diciembre de 2026; sin cambios en la aplicación"
   },
   {
    "id": "CR-45",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "La ficha muestra las condiciones de la marca",
    "reqs": "Implementación · ficha de producto (RF-12, RF-18, CA-18)",
    "before": "La ficha mostraba un texto general y «30 días desde el envío» para devolver en todos los productos, aunque dos marcas dan 14 y 15 días en sus condiciones.",
    "after": "La ficha muestra el coste de envío, el plazo y la política de devolución de la marca del producto, los mismos que el carrito. Si la marca no tiene condiciones, lo dice.",
    "why": "Cumplir RF-12 y RF-18 y no anunciar un plazo de devolución que no es el de la marca.",
    "note": "La devolución común a 30 días de CR-33 sigue sin implementar y no coincide con las condiciones de dos marcas (PEN-06).",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; programado, probado, fusionado en main (PR 21) y en la demo"
   },
   {
    "id": "CR-46",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "El plazo de devolución lo fija cada marca",
    "reqs": "Envíos y devoluciones (CR-33) · RF-18, RF-30",
    "before": "CR-33 fijaba una devolución común a 30 días desde el envío, aunque dos marcas dan 14 y 15 días en sus condiciones.",
    "after": "El plazo y las condiciones de devolución son los de la política de cada marca, los que muestran la ficha y el carrito. Ya no hay un plazo común.",
    "why": "No anunciar un plazo distinto del de la marca que cumple el subpedido.",
    "note": "Sustituye solo el plazo común de CR-33; su punto de entrega gratuito, la recogida a domicilio y el flujo de devolución siguen sin implementar. Las condiciones de las marcas son ficticias.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; la ficha y el carrito ya lo cumplen, sin cambios de código"
   },
   {
    "id": "CR-47",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Se programan los requisitos funcionales que faltaban del catálogo y del carrito",
    "reqs": "RF-04 a RF-09, RF-13, RF-15, RF-16, RF-17, RF-33",
    "before": "Diez requisitos sin implementar y RF-15 en parte: el catálogo solo se filtraba por marca y salía entero, la portada redirigía al catálogo, no había página por marca ni «Mover a favoritos», y los relacionados podían ser de la misma marca.",
    "after": "Filtros por categoría, talla, color y precio, búsqueda, orden y «Cargar más» de 12 en 12; portada con marcas y destacados; página de cada marca en /marcas/{id}; relacionados de la misma categoría y de otra marca; «Mover a favoritos» en el carrito, solo con cuenta. Talla y color cuentan variantes con stock; el precio se aplica al «desde»; la búsqueda mira nombre, marca y categoría.",
    "why": "Petición del Product Owner de implementar todos los requisitos funcionales.",
    "note": "No hace falta migración. El tamaño de página (A1·RN-05, sin definir) y las reglas de talla, color, precio y búsqueda se han fijado al programar y están por confirmar (PEN-07).",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 22); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-48",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Cada marca del grupo se presenta con su logo",
    "reqs": "RF-16, RF-17",
    "before": "En la portada cada marca aparecía con la foto de uno de sus productos y su nombre escrito; la página de la marca mostraba solo el nombre.",
    "after": "PushAndBear, Reska, Sara y Tradivarus tienen logo propio, que sustituye a la foto y al nombre en la portada y encabeza la página de cada marca. Los nombres, lemas y colores no cambian. Una marca sin logo, como las que dé de alta el operador, sigue mostrando una foto y su nombre.",
    "why": "Decisión del Product Owner sobre la imagen de las marcas del grupo.",
    "note": "El logo es un dato de la identidad de la marca. No hace falta migración, pero una base de datos ya cargada necesita recargar la semilla para mostrarlo. El panel del operador no permite todavía subir logos. Los logos se han creado con IA.",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 23); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-49",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Nueva cabecera de la portada y color de PushAndBear",
    "reqs": "RF-16",
    "before": "La portada empezaba con el titular y el botón centrados sobre fondo blanco, sin imagen. PushAndBear usaba un azul en la línea de su tarjeta y de su página.",
    "after": "Una banda a todo el ancho con el titular, «Explora una curaduría de moda global.» y «Ver todo el catálogo» a la izquierda y una fotografía de un perchero a la derecha; por debajo de 1100 px la foto pasa bajo el texto. PushAndBear usa ahora un marrón (#7C4A2D).",
    "why": "Decisión del Product Owner sobre la imagen de la portada.",
    "note": "La fotografía se ha creado con IA. Una base de datos ya cargada necesita recargar la semilla para mostrar el color nuevo.",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 24); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-50",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Animaciones discretas en la tienda",
    "reqs": "RF-16, RF-32, RF-65",
    "before": "Las marcas, los productos, el número del carrito y los subpedidos aparecían o cambiaban sin ninguna transición.",
    "after": "Las marcas y los productos aparecen suavemente; la foto de un producto se acerca al pasar el ratón; el número del carrito salta al añadir un artículo, y al confirmar un pedido los subpedidos entran de uno en uno. Nada se mueve si el sistema pide reducir el movimiento.",
    "why": "Decisión del Product Owner para dar vida a la tienda y hacer visible el reparto del pedido por marcas.",
    "note": "No cambia ninguna regla ni la API.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 25); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-51",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Segunda foto del producto, brillo de carga y cabecera que aparece",
    "reqs": "RF-01, RF-15",
    "before": "La tarjeta de un producto mostraba solo su primera foto, las fotos aparecían sin aviso de carga y la cabecera se mostraba de golpe.",
    "after": "Al pasar el ratón o llegar con el teclado, la tarjeta funde a la segunda foto si la hay (si no, conserva el acercamiento). Las fotos muestran un brillo mientras cargan y la cabecera aparece fundiéndose. El listado, los relacionados y los favoritos devuelven la ruta de la segunda foto (imagen_secundaria).",
    "why": "Decisión del Product Owner tras revisar las animaciones de tiendas de moda conocidas; se toman las ideas, no su código ni sus imágenes.",
    "note": "En pantallas táctiles no se descarga la segunda foto. Con el movimiento reducido no hay brillo ni fundidos.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 26); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-52",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Carrusel en la cabecera y cinta de novedades",
    "reqs": "RF-16",
    "before": "La cabecera de la portada mostraba una sola fotografía y debajo de las marcas venían directamente los destacados.",
    "after": "La cabecera pasa sola por cuatro fotografías cada 5 s, con puntos para elegir una (y entonces se queda en ella). Debajo de las marcas, una cinta «Novedades» desplaza las fotos de los 12 productos más recientes, cada una enlazada a su ficha. Las dos esperan con el ratón o el teclado encima y no se mueven si el sistema pide reducir el movimiento.",
    "why": "Decisión del Product Owner para que la portada sea más dinámica y visual. A petición suya no hay botón de pausa.",
    "note": "Las tres fotografías nuevas se han creado con IA. En pantallas táctiles la cinta no tiene forma de detenerse: queda por revisar frente a las pautas de accesibilidad sobre contenido en movimiento.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 27); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-53",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Volver al catálogo regresa al mismo punto",
    "reqs": "RF-01 · RF-10",
    "before": "El enlace «Volver al catálogo» de la ficha cargaba el catálogo desde el principio.",
    "after": "El enlace regresa al punto del catálogo del que se salió, con sus filtros, las páginas cargadas y la posición, también después de pasar por otras fichas. Si se entra directamente a una ficha, lleva al catálogo como antes.",
    "why": "Propuesta de Lucía tras sus pruebas, aprobada por el Product Owner el 8 de diciembre.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-54",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "La ficha enlaza el mismo modelo en otros colores",
    "reqs": "RF-10",
    "before": "Cada color de un mismo modelo (por ejemplo, las camisetas oversize) era un producto sin relación visible con los demás.",
    "after": "La ficha muestra «También en otros colores» con una miniatura enlazada a cada uno. Los productos siguen saliendo por separado en el catálogo.",
    "why": "Propuesta de Lucía tras sus pruebas, aprobada por el Product Owner el 8 de diciembre.",
    "note": "Se reconocen como el mismo modelo los productos de la misma marca y categoría cuyo nombre solo cambia en el color final.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-55",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Guía de tallas en la ficha",
    "reqs": "RF-10",
    "before": "La ficha no daba medidas de las tallas.",
    "after": "Todas las fichas tienen un apartado «Guía de tallas» con medidas de partes de arriba y de abajo (S a XL) y las tallas de calzado (EU 39 a 42).",
    "why": "Propuesta de Lucía tras sus pruebas, aprobada por el Product Owner el 8 de diciembre.",
    "note": "Las medidas son orientativas y ficticias, tomadas de la referencia que aportó Lucía y limitadas a las tallas que vende la tienda.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-56",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Gráfico del recorrido del pedido",
    "reqs": "RF-60 · RF-65",
    "before": "El estado de cada subpedido se leía solo como una etiqueta de texto.",
    "after": "En la confirmación, en el detalle del pedido y en «Mis pedidos», cada subpedido muestra un gráfico con sus cinco estados (Pendiente, Confirmado, Preparado, Enviado y Entregado) y el actual marcado.",
    "why": "Propuesta de Lucía tras sus pruebas, aprobada por el Product Owner el 8 de diciembre.",
    "note": "Los subpedidos cancelados no muestran gráfico. La etiqueta de texto se mantiene.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-57",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "La gorra de algodón queda en un solo color",
    "reqs": "Datos de demostración (A7)",
    "before": "La gorra se vendía en blanco, azul claro, negro y caqui, pero solo había foto de la blanca.",
    "after": "La gorra se vende solo en blanco, el color de su foto.",
    "why": "Decisión del Product Owner ante la propuesta de Lucía de poner una foto por color.",
    "note": "La camiseta básica sigue en blanco y azul marino con una sola foto. El envío no cambia: no se programa el envío gratis propuesto (sigue CR-33).",
    "status": "programado, probado (366 pruebas automáticas) e integrado en la rama principal el 8 de diciembre de 2026 (PR 29); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-58",
    "date": "2026-12-09",
    "who": "Lucía Guerra",
    "title": "Envío estándar gratis por marca a partir de 40 €",
    "reqs": "RF-29 · RF-39 · RF-52 · A2·RN-05",
    "before": "Cada marca cobraba siempre su envío (estándar o exprés); no había envío gratis (CR-33).",
    "after": "El envío estándar de una marca es gratis cuando sus productos suman más de 40,00 € (con 40,00 € exactos se paga). Se decide por marca, es decir, por subpedido, no por el total del carrito. El envío exprés se paga siempre. El carrito indica «Gratis» o cuánto falta para llegar, y el cálculo es el mismo en el carrito, en el pago y en los subpedidos.",
    "why": "Propuesta de Lucía tras sus pruebas: comprar más a una misma marca para no pagar su envío, como en las tiendas de referencia (sustituye a la regla de CR-33 de no tener envío gratis).",
    "note": "Sustituye a lo decidido en CR-33 y en la nota de CR-57 sobre el envío gratis. Aprobado por el Product Owner el 10 de diciembre de 2026. El umbral de 40 € es una hipótesis de diseño y está en un solo sitio del código (src/carrito/dominio/envioGratis.js). Las condiciones de compra (versión 1) se actualizan con la nueva regla.",
    "status": "programado y probado (371 pruebas automáticas) el 9 de diciembre de 2026; aprobado por el Product Owner e integrado en la rama principal el 10 de diciembre (PR 31); pendiente de revisión y de pruebas manuales"
   },
   {
    "id": "CR-59",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Un modelo en varios colores sale una sola vez en el catálogo",
    "reqs": "RF-01 · RF-06 · RF-10",
    "before": "Cada color de un mismo modelo (por ejemplo, las tres camisetas oversize) salía como una tarjeta distinta en el catálogo (CR-54 solo los enlazaba en la ficha).",
    "after": "El listado muestra una sola tarjeta por modelo, con el nombre sin el color y, debajo, un círculo por cada color; cada círculo lleva a la ficha de ese color. La tarjeta enseña el primer color por orden alfabético (con un filtro de color, el filtrado) y su precio «desde» es el menor de los colores que cumplen los filtros. El total de resultados, las páginas y el número de cada marca en el filtro cuentan modelos, no colores. Un color sin tono conocido se muestra con su nombre.",
    "why": "Comentario del profesor tras la presentación del Hito 4: no hace falta repetir el mismo modelo en el catálogo; basta una tarjeta que permita elegir el color. El Product Owner decidió cómo aplicarlo el 15 de diciembre de 2026.",
    "note": "Se reconocen como el mismo modelo los productos de la misma marca y categoría cuyo nombre solo cambia en el color final (regla de CR-54). Los productos destacados de la portada y los favoritos siguen mostrándose por producto. Pendiente de aprobación formal del cambio.",
    "status": "programado y probado en la rama feat/hito4-feedback (382 pruebas automáticas y comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-60",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "La aceptación de las condiciones va lo último antes de pagar",
    "reqs": "RF-43 · U-10",
    "before": "La casilla «Acepto las condiciones de compra» estaba en el resumen del pago, antes del método de pago, y era un interruptor.",
    "after": "La aceptación pasa a ser lo último antes de «Realizar pago»: una casilla con el texto «He leído y acepto las condiciones de compra», seguida del texto de las condiciones y del enlace a ellas. Sin marcarla, «Realizar pago» sigue desactivado con su motivo (E-07).",
    "why": "Comentario del profesor tras la presentación del Hito 4: la aceptación debe ir al final y con una redacción más habitual. El Product Owner decidió cómo aplicarlo el 15 de diciembre de 2026.",
    "note": "No cambia la regla de negocio (la aceptación de la versión vigente es obligatoria), solo su lugar y su texto. Pendiente de aprobación formal del cambio.",
    "status": "programado y probado en la rama feat/hito4-feedback (382 pruebas automáticas y comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-61",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Círculo con la inicial arriba a la derecha cuando hay sesión iniciada",
    "reqs": "RF-74 · menú de cuenta (A5)",
    "before": "Con la sesión iniciada, la cabecera de la tienda mostraba el texto «Mi cuenta» y no había una señal clara de estar dentro de la cuenta.",
    "after": "Con la sesión iniciada, arriba, en el extremo derecho de la cabecera, aparece un círculo con la inicial del nombre de la persona. En la tienda sustituye al texto «Mi cuenta» y lleva a «Mis pedidos»; en las páginas de la cuenta (pedidos, favoritos, perfil) va a la derecha de «Cerrar sesión», el último elemento del menú, y lleva al perfil. Para lectores de pantalla dice «Mi cuenta · sesión iniciada como» y el nombre. Sin sesión se sigue viendo «Iniciar sesión».",
    "why": "Comentario del profesor tras la presentación del Hito 4: debe haber un distintivo, por ejemplo un círculo de usuario, para que se sepa que se está dentro de la cuenta. El Product Owner decidió cómo aplicarlo el 15 de diciembre de 2026.",
    "note": "Solo para el cliente; los portales de marca y de operador no lo llevan por decisión del Product Owner. Pendiente de aprobación formal del cambio.",
    "status": "programado y probado en la rama feat/logged-in-and-favourite-feedback (comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-62",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Animación al añadir un producto a favoritos",
    "reqs": "Favoritos (CR-37, CR-41) · ficha de producto (RF-10)",
    "before": "El botón «Añadir a favoritos» solo cambiaba su texto y mostraba un aviso; el cambio pasaba desapercibido.",
    "after": "El botón lleva una estrella que, al guardar el producto, se rellena, salta y suelta unos destellos. Al quitarlo de favoritos la estrella se vacía sin animación. La animación no se reproduce al cargar la ficha de un producto que ya era favorito ni cuando la persona tiene activada la reducción de movimiento. El texto del botón y el aviso se mantienen.",
    "why": "Comentario del profesor tras la presentación del Hito 4: al añadir a favoritos debe notarse, con una animación o una estrella. El Product Owner decidió cómo aplicarlo el 15 de diciembre de 2026.",
    "note": "Pendiente de aprobación formal del cambio.",
    "status": "programado y probado en la rama feat/logged-in-and-favourite-feedback (comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-63",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Valores definitivos del inicio de sesión y retirada de «Recordarme»",
    "reqs": "RF-73 · RF-74 · RF-76 · A5·RN-02, RN-04, RN-05, RN-06 · RNF-25, RNF-26 · CA-21",
    "before": "Cinco valores figuraban como provisionales o «por definir · PO»: intentos fallidos, duración del bloqueo, caducidad de la sesión, caducidad del enlace de recuperación y longitud de la contraseña. «Recordarme» durante 10 días (CA-21) constaba como aprobado en el diseño, pero no estaba en los requisitos ni programado.",
    "after": "Quedan fijados: 5 intentos fallidos, 15 minutos de bloqueo, 30 minutos de sesión sin actividad (cada actividad renueva el plazo), 30 minutos de validez del enlace de recuperación y contraseña de 8 a 64 caracteres. «Recordarme» se retira: la sesión siempre caduca por inactividad y CA-21 deja de aplicarse.",
    "why": "El Product Owner fijó los valores al definir las pruebas del inicio de sesión del Hito 5, que los toman como resultado esperado. Cierra los pendientes PEN-01 y PEN-02. La aplicación ya aplica estos valores.",
    "note": "Las pruebas automáticas de login (CP-L01 a CP-L12) los comprueban. Pendiente de aprobación formal del cambio en el documento.",
    "status": "valores confirmados por el Product Owner el 15 de diciembre de 2026; ya son los que aplica la aplicación y los comprueban las pruebas CP-L03, CP-L05, CP-L09 y CP-L12"
   },
   {
    "id": "CR-64",
    "date": "2026-12-27",
    "who": "Lucía Guerra",
    "title": "Checkout: stock insuficiente (CA-A3-03) y tarjeta de prueba (CA-A3-10)",
    "reqs": "RF-36 · RF-40 · RF-41 · CA-A3-03 · CA-A3-10",
    "before": "CA-A3-03 decía que, sin stock suficiente, al iniciar el checkout o al pagar se vuelve al carrito con el mensaje A3·E-02. CA-A3-10 decía que ninguna pantalla pide datos de tarjeta, aunque CR-25 y CR-41 ya habían introducido una tarjeta de prueba.",
    "after": "CA-A3-03: sin stock suficiente, al iniciar el checkout o al pagar, la persona se queda en el checkout, ve «Ya no queda stock suficiente de «{producto}».» y un enlace «Volver al carrito» que lleva al carrito, y no se paga. CA-A3-10 queda sustituido: «Realizar pago» puede pedir una tarjeta de prueba, que se comprueba solo en el navegador y no se envía ni se guarda; ninguna tabla tiene columnas de tarjeta.",
    "why": "Al preparar las pruebas del checkout del Hito 5, los dos criterios no coincidían con el comportamiento de la aplicación ni con los cambios posteriores, y hacía falta un único resultado esperado.",
    "note": "Los casos CP-K12 y CP-K17 comprueban estos criterios. Al ejecutarlos, la aplicación cumple CA-A3-03 al iniciar el checkout, pero al pagar muestra el mensaje sin el enlace «Volver al carrito» (defecto D-02, abierto).",
    "status": "decidido por Lucía Guerra por delegación del Product Owner (Alberto Guerrero) el 27 de diciembre de 2026"
   },
   {
    "id": "CR-65",
    "date": "2026-12-30",
    "who": "Alberto Guerrero",
    "title": "Criterios de aceptación nuevos y necesidades asignadas",
    "reqs": "RF-09 · RF-13 · RF-15 · RF-16 · RF-17 · RF-20 · RF-21 · RF-22 · RF-24 · RF-25 · RF-26 · RF-27 · RF-31 · RF-32 · RF-33 · RF-55 · RF-86",
    "before": "17 requisitos funcionales no tenían criterio de aceptación y 54 no tenían asignada ninguna necesidad.",
    "after": "Se añaden los criterios CAP-01 a CAP-17 y cada requisito funcional queda asignado a una necesidad N-01 a N-09 o marcado como «Conveniencia» o «Soporte». CAP-01 (RF-09): dado el catálogo con productos, cuando el cliente ordena por precio, novedad o nombre, entonces la lista sigue ese orden y, por defecto, salen primero las novedades. CAP-02 (RF-13): dado un catálogo con más modelos que un bloque, cuando el cliente pulsa «Cargar más», entonces se añade el resto sin repetir ninguno. CAP-03 (RF-15): dado la ficha de un producto, cuando hay productos de la misma categoría en otras marcas, entonces se muestran como relacionados; si no hay, el apartado no aparece. CAP-04 (RF-16): dado un visitante, cuando entra en la página de inicio, entonces ve las marcas activas y los productos destacados. CAP-05 (RF-17): dado una marca activa, cuando el cliente abre su página, entonces ve su identidad y solo su catálogo; una marca dada de baja no se encuentra. CAP-06 (RF-20): dado un carrito con artículos de varias marcas, cuando el cliente lo abre, entonces cada artículo aparece solo en el bloque de su marca. CAP-07 (RF-21): dado un artículo en el carrito, cuando el cliente cambia la cantidad, entonces se recalculan importe y contador, sin superar el stock disponible. CAP-08 (RF-22): dado un carrito con artículos, cuando el cliente quita uno, entonces los demás se conservan y, si era el último, el carrito queda vacío. CAP-09 (RF-24): dado un carrito con artículos, cuando el cliente cierra la pestaña y vuelve, entonces el carrito conserva su contenido y otro navegador no lo ve. CAP-10 (RF-25): dado un carrito creado sin sesión, cuando el cliente inicia sesión, entonces los artículos siguen en el carrito sin superar el stock. CAP-11 (RF-26): dado un artículo del carrito que deja de tener stock suficiente, cuando el cliente abre el carrito, entonces ve el aviso y no tramita hasta corregirlo. CAP-12 (RF-27): dado un artículo cuyo precio ha cambiado, cuando el cliente abre el carrito, entonces ve el aviso y el total usa el precio actual. CAP-13 (RF-31): dado un carrito con artículos, cuando el cliente lo vacía, entonces queda vacío, también tras recargar. CAP-14 (RF-32): dado un carrito, cuando el cliente navega por la tienda, entonces la cabecera muestra la suma de las cantidades. CAP-15 (RF-33): dado un cliente con sesión y un artículo en el carrito, cuando lo mueve a favoritos, entonces sale del carrito y queda en favoritos; sin sesión, permanece en el carrito. CAP-16 (RF-55): dado un pedido confirmado, cuando se consulta el pedido o un subpedido, entonces ambos conservan la relación entre sí. CAP-17 (RF-86): dado pedidos de varias marcas, cuando el operador abre la gestión, entonces ve los pedidos y subpedidos de todas las marcas.",
    "why": "La matriz de trazabilidad del Hito 5 necesitaba la cadena completa de necesidad a prueba.",
    "status": "aprobado por el Product Owner (Alberto Guerrero) el 30 de diciembre de 2026"
   }
  ],
  "requirements": [
   {
    "id": "RF-01",
    "source": "catalogue",
    "title": "El sistema muestra un catálogo unificado con productos de todas las marcas del grupo",
    "statement": "El sistema muestra un catálogo unificado con productos de todas las marcas del grupo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-01_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-01_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-59",
        "text": "Un mismo modelo en varios colores (misma marca y categoría, nombre que solo cambia en el color) sale como una sola tarjeta, con un círculo por color que lleva a la ficha de ese color (CR-59). El total y las páginas cuentan modelos."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-06",
    "source": "catalogue",
    "title": "Se puede filtrar por color",
    "statement": "Se puede filtrar por color",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-06_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-06_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-59",
        "text": "Con un filtro de color, la tarjeta del modelo enseña el color filtrado y sus círculos siguen mostrando todos los colores del modelo (CR-59)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-10",
    "source": "catalogue",
    "title": "Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas",
    "statement": "Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-10_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-10_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-24",
        "text": "Debajo de la ficha se muestran hasta cuatro productos relacionados, visibles, de la misma categoría o de la misma marca (primero los de la misma categoría) y sin repetir el producto que se está viendo. Si no hay ninguno, no se muestra el apartado."
       },
       {
        "section": "rules",
        "cr": "CR-27",
        "text": "Las imágenes de los productos de la semilla son siluetas sintéticas, salvo las fotografías con licencia libre que se incorporen tras revisarlas (prenda sola, sin personas ni marcas legibles y con el color de la variante), que citan su autoría."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-10_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-28",
        "text": "Las marcas ficticias de la semilla se llaman Sara, PushAndBear, Tradivarus y Reska (pendiente de la decisión del Product Owner sobre su parecido con marcas reales)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-19",
    "source": "catalogue",
    "title": "El cliente puede añadir productos de varias marcas a un único carrito",
    "statement": "El cliente puede añadir productos de varias marcas a un único carrito",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-19_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-19_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A2·E-02 · sin stock suficiente: «Solo quedan {n} unidades de este artículo.», o «Solo queda 1 unidad de este artículo.»"
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-19_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "Al añadir un artículo, un panel confirma qué se ha añadido (foto, nombre, talla, color y precio) y ofrece «Ver carrito» y «Seguir comprando». Se cierra con su botón o con Escape."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-21",
    "source": "catalogue",
    "title": "El cliente puede modificar la cantidad de un artículo",
    "statement": "El cliente puede modificar la cantidad de un artículo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-21_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-21_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A2·E-02 · cantidad por encima del stock: «Solo quedan {n} unidades de este artículo.», o «Solo queda 1 unidad de este artículo.»"
       }
      ]
     }
    ]
   },
   {
    "id": "RF-29",
    "source": "catalogue",
    "title": "El carrito muestra los costes de envío por marca y el total",
    "statement": "El carrito muestra los costes de envío por marca y el total",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-29_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-29_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "A2·RN-05: cada marca presente suma un envío, el de su método estándar. Si el subtotal de la marca supera 40,00 €, su envío estándar es 0 y el bloque muestra «Gratis»; si no, el bloque indica cuánto falta para superarlo."
       },
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "Criterio de aceptación (CR-58): con 40,00 € de una marca se cobra su envío y faltan 0,01 €; con 40,01 € su envío es 0,00 €; dos marcas se evalúan cada una por su subtotal."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-36",
    "source": "catalogue",
    "title": "El cliente inicia un único checkout para todo el carrito",
    "statement": "El cliente inicia un único checkout para todo el carrito",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-36_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-36_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-13",
        "text": "Un pago autorizado cierra el carrito: la siguiente compra usa un carrito y un pago nuevos."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-36_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "El botón del carrito que inicia el checkout se llama «Tramitar pedido»."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-36_v4.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-64",
        "text": "A3·E-02 · sin stock suficiente al iniciar el checkout: se queda en el checkout con «Ya no queda stock suficiente de «{producto}».» y el enlace «Volver al carrito»; no se paga (CR-64)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-37",
    "source": "catalogue",
    "title": "El cliente introduce datos de contacto sintéticos",
    "statement": "El cliente introduce datos de contacto sintéticos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-37_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · correo vacío o mal escrito: «Escribe un correo electrónico válido.», sin ejemplo de formato."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-15",
        "text": "Los datos de contacto y entrega no se conservan al cerrar sesión ni pasan a otra cuenta."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-37_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "Los datos de contacto y entrega se piden en el primer paso, «Tramitar pedido», que termina en «Continuar al pago»."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-39",
    "source": "catalogue",
    "title": "El cliente elige el método de envío por marca",
    "statement": "El cliente elige el método de envío por marca",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-39_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-39_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "Si el subtotal de la marca supera 40,00 €, su método «Estándar» aparece como gratis (con su precio habitual) y cuenta 0 en «Envío total». El método «Exprés» se paga siempre."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-40",
    "source": "catalogue",
    "title": "El cliente revisa un resumen del pedido antes de pagar",
    "statement": "El cliente revisa un resumen del pedido antes de pagar",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-40_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-40_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-14",
        "text": "Solo se paga lo revisado: si los artículos, las cantidades, los precios o el total han cambiado, no se cobra y se muestra la revisión actualizada con «Tu carrito ha cambiado. Revisa el total antes de pagar.»"
       },
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A3·E-02 · sin stock suficiente al revisar: «Ya no queda stock suficiente de «{producto}».»"
       },
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A3·E-03 · precio cambiado: «El precio de «{producto}» ha cambiado. Revisa el total antes de pagar.»"
       },
       {
        "section": "rules",
        "cr": "CR-22",
        "text": "Antes de pagar se ven la dirección completa (calle, código postal y ciudad) y el contacto (nombre y correo), con la opción de editarlos."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-40_v3.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-64",
        "text": "A3·E-02 · sin stock suficiente al revisar o al pagar: se queda en el checkout con «Ya no queda stock suficiente de «{producto}».» y el enlace «Volver al carrito»; no se paga (CR-64).",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-41",
    "source": "catalogue",
    "title": "El pago es simulado, con resultado de éxito o fallo",
    "statement": "El pago es simulado, con resultado de éxito o fallo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-41_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-41_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-13",
        "text": "Al autorizar el pago el carrito queda comprado; recargar muestra ese mismo pago sin cobrar otra vez."
       },
       {
        "section": "rules",
        "cr": "CR-17",
        "text": "Si en otra pestaña el pago ya se ha autorizado o el carrito se ha vaciado, no se ofrece «Reintentar»: se muestra el estado actual."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-41_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "El segundo paso, «Realizar pago», pide los datos de una tarjeta de prueba (titular, número, caducidad y código). Se comprueban solo en el navegador, no se envían ni se guardan, y el resultado del pago sigue siendo simulado."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-41_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "El segundo paso, «Realizar pago», permite elegir tarjeta, Bizum o PayPal. La tarjeta de prueba (titular, número, caducidad y código) se comprueba solo en el navegador; Bizum y PayPal no piden ningún dato. Nada de ello se envía ni se guarda, y el resultado del pago sigue siendo simulado.",
        "line": 3
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-41_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-64",
        "text": "La tarjeta de prueba está permitida y sustituye a CA-A3-10; ninguna tabla tiene columnas de tarjeta (CR-64)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-43",
    "source": "catalogue",
    "title": "El cliente acepta las condiciones de compra",
    "statement": "El cliente acepta las condiciones de compra",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-43_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-43_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-60",
        "text": "La casilla «He leído y acepto las condiciones de compra» es lo último antes de «Realizar pago», con el texto de las condiciones y su enlace justo debajo (CR-60)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-46",
    "source": "catalogue",
    "title": "Se informa claramente de errores de validación en el formulario",
    "statement": "Se informa claramente de errores de validación en el formulario",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-46_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-46_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · correo vacío o mal escrito: «Escribe un correo electrónico válido.», sin ejemplo de formato."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-51",
    "source": "catalogue",
    "title": "Al pagar se crea un único pedido del cliente",
    "statement": "Al pagar se crea un único pedido del cliente",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-51_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-51_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "Al autorizarse el pago se crea el pedido con un número (IC-000001…). Si el pago se rechaza, no se crea ningún pedido. Repetir la misma clave de pago devuelve el mismo pedido."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-51_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "Al autorizarse el pago se crea un único pedido con número IC-AAAA-NNNNNN (una secuencia por año), en estado «Pendiente», y se descuenta el stock; si algo falla no se crea nada. Si el pago se rechaza, no se crea ningún pedido. Repetir la misma clave de pago devuelve el mismo pedido.",
        "line": 1
       },
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "Tras el pago se abre la confirmación del pedido, con su número, sus subpedidos y su estado."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-52",
    "source": "catalogue",
    "title": "El pedido se divide automáticamente en un subpedido por marca",
    "statement": "El pedido se divide automáticamente en un subpedido por marca",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-52_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-52_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "Cada subpedido guarda el importe de los productos de su marca más su envío, y las líneas con el nombre, la talla, el color, la cantidad y el precio pagado."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-52_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "El pedido se divide en un subpedido por marca, ordenados por nombre, con la referencia del pedido y una letra (-A, -B…). Cada subpedido guarda el importe de los productos de su marca más su envío, y las líneas con el nombre, la talla, el color, la cantidad y el precio pagado.",
        "line": 1
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-52_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "El envío de cada subpedido aplica la misma regla que el resumen del pago (estándar gratis si sus productos superan 40,00 €; exprés siempre se paga), de modo que la suma de los subpedidos es igual al importe cobrado."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-57",
    "source": "catalogue",
    "title": "La confirmación es atómica: si falla un subpedido, no se confirma ninguno",
    "statement": "La confirmación es atómica: si falla un subpedido, no se confirma ninguno",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-57_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-57_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "Si una marca no confirma su parte, no se crea ningún pedido ni cargo, el carrito se conserva y la persona puede reintentar."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-59",
    "source": "catalogue",
    "title": "El pedido tiene un estado global derivado de los subpedidos",
    "statement": "El pedido tiene un estado global derivado de los subpedidos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-59_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-59_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "El estado del pedido se deriva de los estados de sus subpedidos y no se edita a mano: «Pendiente» si todos están pendientes, «Cancelado» si todos están cancelados, «Completado» si todos están enviados y «En preparación» en cualquier otro caso."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-59_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "El estado del pedido se deriva de los estados de sus subpedidos y no se edita a mano: «Pendiente» si todos están pendientes y «Cancelado» si todos están cancelados. En otro caso no cuentan los cancelados: «Entregado» si los demás están entregados, «Enviado» si están enviados o entregados y «En preparación» en cualquier otro caso.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-60",
    "source": "catalogue",
    "title": "Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado)",
    "statement": "Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado)",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-60_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-60_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "Cada subpedido tiene un estado (Pendiente, Confirmado, Preparado, Enviado o Cancelado) que solo avanza, sin saltarse estados: pendiente, confirmado, preparado, enviado. Enviado y Cancelado son finales. Se muestra siempre con texto, no solo con color."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-60_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "Cada subpedido tiene un estado (Pendiente, Confirmado, Preparado, Enviado, Entregado o Cancelado) que solo avanza, sin saltarse estados. Se puede cancelar desde Pendiente o Confirmado. Entregado y Cancelado son finales. Se muestra siempre con texto, no solo con color.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-61",
    "source": "catalogue",
    "title": "Se reserva el stock al confirmar el pedido",
    "statement": "Se reserva el stock al confirmar el pedido",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-61_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-61_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "Al comprar se reserva el stock de las líneas antes de pedir la confirmación a las marcas."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-62",
    "source": "catalogue",
    "title": "Se libera el stock reservado si el pedido falla",
    "statement": "Se libera el stock reservado si el pedido falla",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-62_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-62_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "Si la compra se revierte, la reserva se deshace, el stock queda como estaba y el pago se anula."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-63",
    "source": "catalogue",
    "title": "Se calcula la comisión de la plataforma por subpedido confirmado",
    "statement": "Se calcula la comisión de la plataforma por subpedido confirmado",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-63_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-63_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "La comisión de un subpedido se calcula al confirmarlo: su importe, con el envío de su marca, por el porcentaje de la marca fijado al crear el subpedido, redondeado al céntimo; no cambia después. Nunca se muestra al cliente: solo la enseña el panel de operación de ejemplo (N-09, sin validar)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-67",
    "source": "catalogue",
    "title": "El cliente puede cancelar un pedido antes de su preparación",
    "statement": "El cliente puede cancelar un pedido antes de su preparación",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-67_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-67_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "El cliente puede cancelar el pedido entero: se cancelan los subpedidos que aún no están en preparación y se mantienen los demás. Si no queda ninguno cancelable, se avisa: «Este pedido ya está en preparación y no se puede cancelar.»"
       }
      ]
     }
    ]
   },
   {
    "id": "RF-68",
    "source": "catalogue",
    "title": "El cliente puede cancelar un subpedido concreto",
    "statement": "El cliente puede cancelar un subpedido concreto",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-68_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-68_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "El cliente puede cancelar un subpedido propio antes de que la marca lo prepare, tras un diálogo de confirmación. Se libera el stock reservado, el importe total no cambia y se muestra también el importe vigente. Si ya está en preparación: «Este subpedido ya está en preparación y no se puede cancelar.» Repetir la cancelación no vuelve a liberar stock."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-71",
    "source": "catalogue",
    "title": "El cliente puede consultar sus pedidos",
    "statement": "El cliente puede consultar sus pedidos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-71_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-71_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "Los pedidos hechos con una cuenta se guardan en esa cuenta y «Mis pedidos» los lee de la base de datos, del más reciente al más antiguo. Los pedidos hechos sin cuenta no aparecen en ninguna."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-71_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "Los pedidos hechos con una cuenta se guardan en esa cuenta y «Mis pedidos» los lee de la base de datos, del más reciente al más antiguo, con su número IC-AAAA-NNNNNN y su estado. Los pedidos hechos sin cuenta no aparecen en ninguna.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-72",
    "source": "catalogue",
    "title": "El cliente puede ver el detalle de cada subpedido y su estado",
    "statement": "El cliente puede ver el detalle de cada subpedido y su estado",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-72_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-72_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-16",
        "text": "Cada línea muestra producto, talla, color y cantidad; los pedidos de ejemplo usan marcas, productos y precios del catálogo de prueba."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-72_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "El detalle de un pedido muestra, en cada subpedido, el envío además del importe. Los pedidos de ejemplo dejan de usarse en la aplicación."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-73",
    "source": "document",
    "title": "Registrarse con datos sintéticos",
    "statement": "El sistema deberá permitir que una persona cree una cuenta de prueba con nombre, correo y contraseña sintéticos. Comprobará que el correo no está registrado y guardará la contraseña solo como hash con sal. Si los datos no son válidos o el correo ya existe, no creará la cuenta y mostrará el error.",
    "rules": [
     "El correo identifica la cuenta y es único (A5·RN-01).",
     "La contraseña tiene una longitud mínima [por definir · PO] y solo se guarda como hash con sal (A5·RN-02).",
     "Solo datos sintéticos (A5·RN-01, RNF-31).",
     "No se verifica el correo al registrarse (A5·S-A5-05).",
     "La dirección no se pide al registrarse, sino en el checkout (RF-01.4 del Hito 2)."
    ],
    "errors": [
     "E-01 · correo ya registrado: no se crea la cuenta; mensaje claro para el usuario.",
     "E-02 · datos no válidos (formato, contraseña débil): mensaje junto a cada campo; se conservan los datos escritos.",
     "Pendiente: si tras registrarse se inicia sesión automáticamente o se envía a «Iniciar sesión»."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-73_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-73_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición, y solo se guarda como hash con sal (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo ella se indica la longitud admitida."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-73_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 8
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-73_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "La contraseña tiene entre 8 y 64 caracteres, sin reglas de composición, y solo se guarda como hash con sal (A5·RN-02).",
        "line": 2
       }
      ]
     }
    ]
   },
   {
    "id": "RF-74",
    "source": "document",
    "title": "Iniciar y cerrar sesión",
    "statement": "El sistema deberá permitir que una persona con cuenta inicie sesión con su correo y contraseña y la cierre cuando quiera. Si las credenciales no son correctas, no abrirá sesión y no revelará si el correo existe. Tras varios intentos fallidos bloqueará el acceso un tiempo. La sesión caducará y dejará de valer al cerrarla.",
    "rules": [
     "El error de acceso es el mismo para correo desconocido y contraseña errónea (A5·RN-03).",
     "La sesión se guarda en el servidor con un identificador opaco (A5·AD-01).",
     "Se limitan los intentos: [por definir · PO] fallos → bloqueo temporal de [por definir · PO] (A5·RN-04, RNF-26).",
     "La sesión caduca a los [por definir · PO] y se invalida al cerrar sesión (A5·RN-05, RNF-25).",
     "Al entrar, el carrito de invitado se une al de la cuenta (RF-05.5 del Hito 2; RF-25).",
     "No hay inicio de sesión con redes sociales (A5·S-A5-02)."
    ],
    "errors": [
     "E-03 · credenciales incorrectas: mensaje genérico; no se abre sesión.",
     "E-04 · demasiados intentos: bloqueo temporal y mensaje con el tiempo de espera.",
     "E-05 · sesión caducada o inexistente: se redirige al inicio de sesión y se recuerda a qué página quería ir."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-74_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-74_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición (A5·RN-02)."
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "errors",
        "cr": "CR-03",
        "text": "E-02 · correo mal escrito o contraseña de longitud imposible: se marca el campo; no se consulta la cuenta ni cuenta como intento fallido."
       },
       {
        "section": "rules",
        "cr": "CR-04",
        "text": "Si el cierre de sesión falla, se avisa y se permanece en la página; si funciona, se confirma, se aplica en las demás pestañas y al volver atrás no reaparecen los datos."
       },
       {
        "section": "errors",
        "cr": "CR-05",
        "text": "E-05 · sesión caducada o inexistente: se redirige al inicio de sesión y se recuerda a qué página quería ir; solo se vuelve a ella si es del mismo sitio y, si no, se abre «Mis pedidos».",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-74_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 11
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-74_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-15",
        "text": "Al cerrar sesión, el pago sin terminar olvida contacto y dirección, y un carrito ya comprado deja de estar en el navegador."
       },
       {
        "section": "errors",
        "cr": "CR-20",
        "text": "E-05 · sin sesión válida: se redirige al inicio de sesión («Tu sesión ha caducado. Inicia sesión para continuar.» si había una sesión; «Inicia sesión para continuar.» si no) y se recuerda a qué página quería ir; solo se vuelve a ella si es del mismo sitio y, si no, se abre «Mis pedidos».",
        "line": 3
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-74_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-61",
        "text": "Con la sesión iniciada, arriba a la derecha se ve un círculo con la inicial del nombre de la persona; sin sesión se ve «Iniciar sesión» (CR-61)."
       }
      ]
     },
     {
      "v": 6,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-74_v6.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "Se limitan los intentos: 5 fallos seguidos con el mismo correo → bloqueo temporal de 15 minutos (A5·RN-04, RNF-26).",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "La sesión caduca a los 30 minutos sin actividad (cada actividad renueva el plazo) y se invalida al cerrar sesión (A5·RN-05, RNF-25).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "La contraseña tiene entre 8 y 64 caracteres, sin reglas de composición (A5·RN-02).",
        "line": 7
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "No hay «Recordarme»: la sesión siempre caduca por inactividad (CR-63; CA-21 retirado)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-75",
    "source": "document",
    "title": "Editar el perfil",
    "statement": "El sistema deberá permitir que una persona con sesión iniciada cambie su nombre, su correo y su contraseña. Para cambiar la contraseña pedirá la actual. Si los datos no son válidos o no se pueden guardar, mantendrá los anteriores.",
    "rules": [
     "El correo sigue siendo único (A5·RN-01).",
     "La nueva contraseña cumple la longitud mínima y se guarda como hash (A5·RN-02).",
     "Cambiar la contraseña exige la actual (A5·RN-10, propuesto).",
     "Protección contra peticiones falsas (CSRF) en Fase 2 (A5·RA-05, RNF-23)."
    ],
    "errors": [
     "E-02 · datos no válidos: mensaje junto al campo; se conservan los datos anteriores.",
     "E-09 · no se pueden guardar: aviso y se mantiene lo mostrado.",
     "Correo nuevo que ya usa otra cuenta: se rechaza como en E-01."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-75_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-75_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La nueva contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición, y se guarda como hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo la nueva se indica la longitud admitida."
       },
       {
        "section": "errors",
        "cr": "CR-06",
        "text": "Si no se puede cargar el perfil, se avisa y se ofrece «Reintentar»."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-75_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 7
       }
      ]
     }
    ]
   },
   {
    "id": "RF-76",
    "source": "document",
    "title": "Recuperar la contraseña (simulado)",
    "statement": "El sistema deberá permitir que una persona que ha olvidado su contraseña pida un enlace de recuperación y fije una nueva. Responderá igual exista o no la cuenta. El envío es simulado: en la demo no sale ningún correo y el enlace se muestra en pantalla.",
    "rules": [
     "La respuesta a «He olvidado la contraseña» es igual exista o no la cuenta (A5·RN-07).",
     "El token es de un solo uso y caduca a los [por definir · PO] (A5·RN-06).",
     "No se envía correo real; el enlace se muestra solo en la demo (A5·AD-04, A5·S-A5-04).",
     "La nueva contraseña cumple la misma longitud mínima que en el registro (A5·RN-02)."
    ],
    "errors": [
     "E-06 · token inválido, usado o caducado: se rechaza y se ofrece pedir uno nuevo; la contraseña no cambia.",
     "Correo que no existe: mismo mensaje que si existiera, pero no se genera enlace."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-76_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-76_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La nueva contraseña cumple la misma longitud que en el registro: entre 8 y 64 caracteres (provisional · PO) (A5·RN-02).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo ella se indica la longitud admitida."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-76_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 7
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-76_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-21",
        "text": "Al cambiar la contraseña, con un enlace o desde el perfil, dejan de valer todos los enlaces de recuperación pendientes."
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-76_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "El token es de un solo uso y caduca a los 30 minutos (A5·RN-06).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "La nueva contraseña cumple la misma longitud que en el registro: entre 8 y 64 caracteres (A5·RN-02).",
        "line": 4
       }
      ]
     }
    ]
   }
  ]
 },
 "en": {
  "items": [
   {
    "id": "CR-01",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Password length",
    "reqs": "A5·RN-02, E-02 · RF-73 to RF-76",
    "before": "The document left the minimum length to be defined (PO). The application required 8 characters as a provisional value, with an internal maximum of 128.",
    "after": "Between 8 and 64 characters, with no composition rules and no trimming of spaces; each Unicode character counts as one. It is checked on screen and on the server, and the maximum is configurable.",
    "why": "To allow long passphrases with a limit that bounds the cost of hashing them. NIST SP 800-63B and OWASP recommend accepting at least 64.",
    "note": "NIST SP 800-63B-4 requires at least 15 characters when the password is the only factor: the minimum of 8 falls short and is still pending the PO. An earlier account with a password of 65 to 128 characters could no longer sign in."
   },
   {
    "id": "CR-02",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Email format",
    "reqs": "A5·IN-01, RNF-20, E-02 · RF-73 to RF-76",
    "before": "A «valid format» was required without defining it. The application accepted almost any text shaped like something@something.something, even with two dots in a row.",
    "after": "name@domain.extension, with a single @ and up to 254 characters. The name (1 to 64) only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more.",
    "why": "To reject mistyped addresses before creating the account or spending an attempt.",
    "note": "The format does not prove the mailbox exists, and accented letters are not accepted. An earlier account with an address that is no longer valid could not sign in."
   },
   {
    "id": "CR-03",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Invalid input at sign-in",
    "reqs": "RF-74 · A5·RN-03, A5·RN-04 · E-02, E-03",
    "before": "A mistyped address or a password of impossible length was treated as wrong credentials (E-03) and counted as a failed attempt.",
    "after": "The screen marks the field and sends nothing. If it reaches the server, it answers E-02 without looking up the account or counting the attempt.",
    "why": "A typing mistake should not bring the user closer to a lockout. Since the rules are public, the answer does not reveal whether the account exists."
   },
   {
    "id": "CR-04",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Sign-out",
    "reqs": "RF-74 · RNF-25 · CA-A5-05",
    "before": "Pressing «Sign out» returned to the sign-in page even if the request had failed.",
    "after": "If it fails, the page stays with a warning. If it works, it confirms the sign-out, applies it to the other tabs and the data does not reappear when going back.",
    "why": "Not to treat as closed a session that may still be open."
   },
   {
    "id": "CR-05",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Redirect after sign-in",
    "reqs": "RF-74 · E-05 · RNF-20",
    "before": "The destination page was checked as text and could be bypassed to send the user to another website.",
    "after": "The address is interpreted as the browser will do it and must belong to the same site; otherwise «My orders» opens.",
    "why": "To fix an open redirect security flaw."
   },
   {
    "id": "CR-06",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Form messages and help",
    "reqs": "RNF-16, RNF-42, RNF-48 · E-02, I-02",
    "before": "Field errors appeared only after the server answered and repeated the same text.",
    "after": "Each field is checked when leaving it and on submit, with its own message. Added: length hint, a button to show the password, a Caps Lock warning and «Retry» when loading fails.",
    "why": "So that people know what to fix before submitting.",
    "note": "The new texts are provisional, pending the PO."
   },
   {
    "id": "CR-07",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Screen design",
    "reqs": "W-A5-1 to W-A5-6 · RNF-37, RNF-39, RNF-40",
    "before": "Basic interface, with no style guide and no logo.",
    "after": "Minimalist black-and-white style, single-colour cart logo, labelled order statuses, side summary in the order detail, better contrast and visible focus, and a written design guide.",
    "why": "To have a consistent finish that serves as the pattern for the next blocks.",
    "note": "The Milestone 3 wireframes are low fidelity and have not been redrawn."
   },
   {
    "id": "CR-08",
    "date": "2026-11-30",
    "who": "Alberto Guerrero",
    "title": "Email error text",
    "reqs": "E-02 · RF-73 to RF-76",
    "before": "The error showed a format example («name@domain»), which on screen ended in «.com».",
    "after": "A generic message asking for a valid email address, with no example. The format rules do not change: any extension of 2 letters or more is accepted.",
    "why": "The example suggested the address had to be .com or follow a particular name.",
    "note": "It changes the literal E-02 message defined in the design; pending PO approval."
   },
   {
    "id": "CR-09",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Email error text at checkout",
    "reqs": "A3·E-04 · RF-37, RF-46",
    "before": "With an empty or mistyped address, the checkout showed a format example («name@domain»), different from the sign-in text.",
    "after": "The same generic message as at sign-in, asking for a valid email address, both on screen and on the server. The format rules do not change.",
    "why": "The example had already been removed from sign-in because it suggested the address had to follow a particular name; both screens should say the same.",
    "note": "It changes the literal A3·E-04 message defined for the checkout; pending PO approval."
   },
   {
    "id": "CR-10",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-08 and CR-09",
    "reqs": "CR-08 (E-02 · RF-73 to RF-76) · CR-09 (A3·E-04 · RF-37, RF-46)",
    "before": "The email error text at sign-in (CR-08) and at checkout (CR-09) was waiting for the Product Owner's approval.",
    "after": "Both approved by the Product Owner. The text and the rules do not change.",
    "why": "Both changes altered literal messages already defined and needed that approval."
   },
   {
    "id": "CR-11",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-01 and CR-06",
    "reqs": "CR-01 (A5·RN-02, E-02 · RF-73 to RF-76) · CR-06 (RNF-16, RNF-42, RNF-48 · E-02, I-02)",
    "before": "The password length (CR-01) and the new form texts (CR-06) were waiting for the Product Owner's approval.",
    "after": "Both approved by the Product Owner: password of 8 to 64 characters and the form texts. Nothing changes from what was recorded.",
    "why": "The 8-character minimum and the new texts were provisional and needed that approval."
   },
   {
    "id": "CR-12",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-02 to CR-05 and CR-07",
    "reqs": "CR-02 to CR-05 · CR-07",
    "before": "There was no Product Owner approval on record for the email format (CR-02), invalid input at sign-in (CR-03), sign-out (CR-04), redirection after sign-in (CR-05) or the screen design (CR-07).",
    "after": "All five approved by the Product Owner. Nothing changes from what was recorded.",
    "why": "These were the changes still without approval: with them, all of CR-01 to CR-09 are approved."
   },
   {
    "id": "CR-13",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Buying again after paying",
    "reqs": "RF-36, RF-41",
    "before": "After an authorised payment the cart stayed active: going to checkout always showed that same payment, even after emptying and refilling the cart.",
    "after": "An authorised payment closes the cart. Reloading still shows that payment; adding an item starts a new cart with its own payment.",
    "why": "Only one purchase was possible from each browser (beta test fault C-01).",
    "note": "A cart paid before the fix is closed the next time checkout is opened. Orders are still not created (block A4).",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-14",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Only what was reviewed gets paid",
    "reqs": "A3·RN-05 · RF-40",
    "before": "If the cart changed in another tab, paying authorised the new amount while the screen still showed the old one.",
    "after": "On payment, items, quantities, prices and total are checked against what was reviewed. If they differ nothing is paid: the review is shown again with a message saying the cart has changed.",
    "why": "Nobody should pay an amount they have not seen (fault C-02).",
    "note": "The message is new (A3-CAMBIO) and the API contract changes: the review fingerprint is required to pay.",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-15",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Delivery details on sign-out",
    "reqs": "RF-37, RF-74 · RNF-27",
    "before": "After signing out, checkout still showed the address and contact, and another account signing in on the same browser received them.",
    "after": "On sign-out the unfinished checkout forgets name, email and address, and an already bought cart leaves the browser. One account's checkout never passes to another.",
    "why": "On a shared computer someone else's details stayed visible (fault C-03).",
    "note": "Items in an unpaid cart are kept. In the database the address is unlinked from the checkout but not deleted.",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-16",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Sample orders consistent with the catalogue",
    "reqs": "RF-72 · RNF-47",
    "before": "Sample orders used brands that do not exist in the store and lines without a product name.",
    "after": "They use brands, products, sizes, colours and prices from the test data, and each line shows product, size, colour and quantity.",
    "why": "The order detail was unreadable and did not match the catalogue (fault C-04).",
    "note": "They remain demo data until the orders block (A4): unit counts and amounts change.",
    "status": "fix approved by the Product Owner"
   },
   {
    "id": "CR-17",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Payment already settled in another tab",
    "reqs": "A3·I-08 · RF-41",
    "before": "A second tab offered to retry an already authorised payment, or showed an emptied cart next to the old total.",
    "after": "The screen reads the state again: it shows the authorised payment, or the empty-cart message with a link to the catalogue.",
    "why": "It invited paying twice, although nothing was charged (fault C-05).",
    "status": "fix approved by the Product Owner"
   },
   {
    "id": "CR-18",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Screen details",
    "reqs": "RNF-32, RNF-46, RNF-47 · design guide",
    "before": "Wrong plural for one item; the page of a missing product had no heading; account screens had a different footer; two tap targets were under 24 px tall.",
    "after": "The plural is correct; the missing-product page has a heading and its own tab title; every screen shows the full academic-project notice; those targets are at least 24 px.",
    "why": "Wording, accessibility and consistency (faults C-06 to C-09).",
    "note": "The tab title is new.",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-19",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Stock and price messages",
    "reqs": "A2·E-02, A3·E-02, A3·E-03 · RF-19, RF-21, RF-40",
    "before": "The Spanish messages disagreed in number or gender with the product name or with a single unit.",
    "after": "There is a singular form for one unit, and the product name goes in quotation marks without an article.",
    "why": "The article did not agree with the product name or the singular (decision D-01).",
    "note": "It changes literal messages defined in the design.",
    "status": "fix approved by the Product Owner"
   },
   {
    "id": "CR-20",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Message when opening a page without having signed in",
    "reqs": "E-05 · RF-74",
    "before": "Someone who had never signed in was told the session had expired.",
    "after": "That message only appears if there was a session in the browser; otherwise it just asks to sign in.",
    "why": "Announcing an expiry that never happened is confusing (decision D-02).",
    "note": "The message is new. A marker without personal data is stored in the browser to tell both cases apart.",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-21",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Earlier recovery links stop working",
    "reqs": "A5·RN-06 · RF-76",
    "before": "After changing the password, another unused link requested earlier could still change it until it expired.",
    "after": "Changing the password, through a link or from the profile, cancels every pending link.",
    "why": "An old link must not give access to the account again (decision D-03).",
    "status": "fix approved by the Product Owner"
   },
   {
    "id": "CR-22",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Full address and contact in the review",
    "reqs": "RF-37, RF-40",
    "before": "The checkout review showed street and city, without postcode, name or email.",
    "after": "It shows the delivery street, postcode and city, plus the contact name and email, next to an edit link.",
    "why": "All details must be checkable before paying (decision D-04).",
    "note": "The contact label and its layout are new.",
    "status": "fix approved by the Product Owner; what was settled while coding it is pending confirmation"
   },
   {
    "id": "CR-23",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of the beta test fixes",
    "reqs": "CR-13 to CR-22",
    "before": "The beta test of 1 December left nine faults (C-01 to C-09) and four decisions (D-01 to D-04) that needed the Product Owner.",
    "after": "The Product Owner approved fixing all of them; Alberto Guerrero reported the approval on 1 December.",
    "why": "They change requirement texts and behaviour.",
    "note": "The texts and decisions settled while coding are still to be confirmed (CR-13, CR-14, CR-15, CR-18, CR-20 and CR-22). Review by the testing lead is pending."
   },
   {
    "id": "CR-24",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Related products on the product page",
    "reqs": "RF-10",
    "before": "The product page ended with the description.",
    "after": "Below the page, «You may also like» shows up to four visible products of the same category or the same brand, those of the same category first, never repeating the current product.",
    "why": "Presentation feedback: opening a product should show related ones.",
    "note": "The relation rule (category and brand) and the limit of four were set by whoever coded the change; they are pending confirmation.",
    "status": "change proposed in the feedback from the 4 December presentation; pending Product Owner approval"
   },
   {
    "id": "CR-25",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Process the order, then make the payment, in two steps",
    "reqs": "RF-36, RF-37, RF-41, CA-A3-10",
    "before": "The cart button read «Ir a pagar» and the payment page asked for the delivery details and then a «Pagar» button, with no card details.",
    "after": "The cart button is «Tramitar pedido» (process the order). The first step asks for name, email and address and ends with «Continuar al pago». The second step, «Realizar pago», shows the summary and asks for test card details (holder, number, expiry and security code); the button is «Realizar pago».",
    "why": "Presentation feedback: first process the order with the delivery details, then make the payment with the card.",
    "note": "The card is simulated: it is checked only in the browser (format, Luhn check and expiry), is neither sent nor stored and does not change the result of the simulated payment. It supersedes criterion CA-A3-10 («no field asks for card data»). The texts and checks were set by whoever coded the change and are pending confirmation.",
    "status": "change proposed in the feedback from the 4 December presentation; pending Product Owner approval"
   },
   {
    "id": "CR-26",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Orders are saved in the account",
    "reqs": "RF-51, RF-52, RF-65, RF-71, RF-72",
    "before": "An authorised payment created no order and «Mis pedidos» showed sample orders from a file.",
    "after": "When the payment is authorised, an order with a number (IC-000001…) is created, split into one sub-order per brand, and kept in the account of the person who bought. «Mis pedidos» and the detail page read those orders from the database and, in the detail, each sub-order shows its shipping. The payment confirmation gives the order number; if the purchase was made without an account, it says so.",
    "why": "Presentation feedback: orders placed must be saved in the user's account.",
    "note": "Initial status «Pagado» (paid). Stock is not yet reserved or reduced, and atomic confirmation across sub-orders (RF-57) is guaranteed only by the creation transaction; the rest of the status cycle and notifications remain pending. A migration (012) adds the pedido, subpedido and linea_pedido tables; this is block A4, which belongs to Mikel Moriel.",
    "status": "change proposed in the feedback from the 4 December presentation; pending Product Owner approval"
   },
   {
    "id": "CR-27",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Real clothing photographs in the seed",
    "reqs": "RF-10, RF-92, RNF-33",
    "before": "All product images were synthetic silhouettes generated by a script.",
    "after": "Three products (basic t-shirt, straight jeans and cap) show a real Unsplash photograph as their main image, freely licensed, with their own alternative text and the author credit. The rest keep the synthetic silhouette.",
    "why": "Presentation feedback: use real clothing photos.",
    "note": "Photos were searched for all 24 products and only those showing the garment alone, with no people or legible brands and in the variant's colour were added; the rest were discarded after viewing them one by one. This changes the rule that seed images are synthetic (A7·RN-02, RNF-33), so it needs Product Owner approval. Credits: Juno Cho (t-shirt), TuanAnh Blue (jeans) and personalgraphic.com (cap), on Unsplash.",
    "status": "change proposed in the feedback from the 4 December presentation; pending Product Owner approval"
   },
   {
    "id": "CR-28",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "New names for the seed brands",
    "reqs": "RF-10",
    "before": "The four fictitious seed brands were called Aurora, Brisa, Cobalto and Duna, provisional names (D-08).",
    "after": "They are called Sara, PushAndBear, Tradivarus and Reska, in that same order, in the catalogue, the product pages, the sample orders, the image alternative texts and the seed brand accounts.",
    "why": "Request from Alberto Guerrero after the presentation.",
    "note": "The four names resemble real Inditex brands. This brushes against A7·RN-02 and RNF-33 (no real names or brands) and the notice in the application footer, «no link with Inditex or any other real brand», so it needs the Product Owner's explicit decision. The automated forbidden-names check looks for exact matches and does not detect imitations. The application's historical reports keep the old names.",
    "status": "change requested by Alberto Guerrero after 4 December; pending Product Owner approval"
   },
   {
    "id": "CR-29",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Block A4 orders integrated into the purchase flow",
    "reqs": "RF-51, RF-52, RF-57, RF-71",
    "before": "The order was created with the status «Pagado» (paid), numbered IC-000001…, without reducing stock, and after paying the checkout only showed a message with the number.",
    "after": "With Mikel Moriel's block A4, an authorised payment creates a single order numbered IC-YYYY-NNNNNN (one sequence per year) and one sub-order per brand, sorted by name and referenced -A, -B…, with the status «Pendiente» (pending), and reduces stock. The order confirmation then opens, with its number, sub-orders and status. If a brand does not confirm its part, no order and no charge are created, the cart is kept and the person can retry. «Mis pedidos» and its detail show these orders with product, size, colour and shipping.",
    "why": "The orders block was pending (CR-26 left it provisional); integrating it on the current application and public demo changes the initial status, the numbering and the brand failure.",
    "note": "It replaces the initial status «Pagado» and the IC-000001… numbering of CR-26. The public demo imitates this flow in the browser (with a demo control to force a brand to reject). The rest of the status cycle and notifications remain pending. The integration awaits Mikel Moriel's review (application PRs 11 and 12); the brand-rejection message and the single-order rules set while coding are pending confirmation."
   },
   {
    "id": "CR-30",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Order statuses, commission and cancellations (A4 · Phase 2)",
    "reqs": "RF-59, RF-60, RF-61, RF-62, RF-63, RF-67, RF-68",
    "before": "All sub-orders were created «Pendiente» (pending) and could not be changed or cancelled; the order could not be cancelled and no commission was calculated.",
    "after": "Each sub-order has a status (Pendiente, Confirmado, Preparado, Enviado or Cancelado) that only moves forward, and the order status is derived from them. The commission is calculated when the sub-order is confirmed. The customer can cancel a sub-order, or the whole order, before the brand prepares it, from the order detail and through a confirmation dialog; the total amount does not change and the current amount is shown. A sample operations panel, in the demo only, simulates what the brand would do.",
    "why": "It is the second phase of Mikel Moriel's orders block (A4), integrated on the current application and public demo.",
    "note": "Decisions taken while coding and pending confirmation: transitions do not skip statuses; an order with shipped and cancelled sub-orders stays «En preparación»; cancelling the whole order cancels only the sub-orders that can still be cancelled; there is no refund because the payment is simulated; the commission percentage is fixed when the sub-order is created and applied to the amount including shipping. The commission is an example (business hypothesis N-09, not validated) and is never shown to the customer. The demo status change has no role check until block A6. The text «¿Cancelar el subpedido de la {brand}?» carries an article that does not fit the new brand names. In the public demo stock is neither reduced nor restored. The integration awaits Mikel Moriel's review (application PR 13)."
   },
   {
    "id": "CR-31",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Brand portal, operator panel and role-based access control (A6) in the public demo",
    "reqs": "RF-80, RF-81, RF-82, RF-83, RF-84, RF-85, RF-86, RF-87, RF-88, RF-89, RF-90, RF-91",
    "before": "The public demo had a single sample operations panel, with no role control, to simulate what the brand would do.",
    "after": "The public demo includes the brand portal (own sub-orders with status advancing, catalogue and stock) and the operator panel (brands, commission, orders with history, commission and sales, confirmation failures), with role-based sign-in, test accounts and an access-denied page. Catalogue, stock, brand and commission changes are reflected in the demo's public shop. The sample operations panel is removed.",
    "why": "It is Mikel Moriel's A6 block (brands and operations), integrated on the current version of the application (PR 14) and mirrored in the demo so both show the same flow.",
    "note": "Requirements RF-80 to RF-91 are not yet in the base documents, so this change edits no existing section and awaits the Product Owner's decision. In the demo everything lives in the browser: internal accounts use a public test password, passwords of new brands are stored in plain text, and stock is not decremented on purchase. New brands use a standard shipping method with the cost and lead times given by the operator. Integration pending Mikel Moriel's review."
   },
   {
    "id": "CR-32",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Cart and checkout phase 2 (A2/A3) in the public demo",
    "reqs": "RF-26, RF-27, RF-39, RF-43, RF-47, RF-48",
    "before": "The public demo had a two-step checkout (details and review), a single shipping method per brand assigned by default, no acceptance of terms, and no availability or price warnings in the cart.",
    "after": "The public demo shows a three-step checkout (contact and delivery, shipping and review). Each brand offers its shipping methods and the customer picks one per brand with the total shipping recalculated. The current version of the terms of purchase must be accepted before paying. The cart warns per line when an item is no longer available (withdrawn, out of stock or with less stock than the quantity), with its cause and the possible action, or when its price has changed, and the total uses the current price. With an unavailable line the order cannot be placed. Customers with an account can save their address and reuse it, and those without one buy as a guest.",
    "why": "It is Mikel Moriel's A2/A3 phase 2 (RF-26, RF-27, RF-39, RF-43, RF-47 and RF-48), integrated on top of the brands and operations block (PR 15) and mirrored in the demo so both show the same flow.",
    "note": "The requirements of this phase are not yet in the base documents, so this change edits no existing section and awaits the Product Owner's decision. In the demo the cart and saved addresses live in the browser: there is no account cart kept across devices and no merge on sign-in (RF-25), and stock is not decremented on purchase. The semantics of a line with less stock than its quantity (unavailable warning) is provisional and must be confirmed by Mikel Moriel."
   },
   {
    "id": "CR-33",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "More realistic shipping and returns policy",
    "reqs": "New · shipping and returns (A3, A4)",
    "before": "The terms of purchase said there is no free shipping. The 30-day return appeared only in each brand's conditions, with no flow to request it and no defined cost.",
    "after": "There is still no free shipping: each brand charges its own shipping (standard or express). Returns are within 30 days of dispatch, with the tags on. They are free at a drop-off point; home pick-up costs 1.95 € and is deducted from the refund. Items from different orders can be returned together and the refund goes to the original payment method.",
    "why": "To bring the shop closer to what Zara, Bershka and Pull&Bear do (research of 6 December 2026) without changing the no-free-shipping rule.",
    "note": "Amounts and periods are design hypotheses inspired by public policies of large brands, not validated data. The drop-off delivery method and the return flow do not exist in the application yet. The free-shipping bar from the mock-ups is discarded.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; pendiente de implementar en la aplicación y en la demo"
   },
   {
    "id": "CR-34",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Extended product page",
    "reqs": "New · product page (A1)",
    "before": "The page showed one photo, name, brand, description, colour and size in two steps.",
    "after": "The page shows a gallery of several photos, colour swatches, a reference (for example 4087/450/800), a one-step size selector with sold-out sizes marked and a notify option, a size guide, product measurements, composition, care and origin, three info lines under the button (shipping, drop-off point and 30-day return) and “Complete the look” with suggestions from other brands.",
    "why": "The Zara and Bershka pages give that information before buying; it is what most separates our page from a real shop today.",
    "note": "Needs new catalogue fields (a migration to be confirmed at implementation) and synthetic data for measurements, composition and origin. The reference and measurements are new requirements.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en parte (PR 16 y 18, ver CR-38); pendientes la referencia, las medidas, la composición, los cuidados, el origen, la guía de tallas y el aviso de talla agotada"
   },
   {
    "id": "CR-35",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Visual redesign of the catalogue, cart and checkout",
    "reqs": "New · interface (A1, A2, A3)",
    "before": "A centred container of about 910 px, square photos with pictograms, 15 px text and colours as text buttons.",
    "after": "Catalogue with a fluid 4-column grid, vertical 2:3 photos, 11 to 12 px uppercase light text, numbered side menu, view selector, square colour swatches, “New” tag, quick add and a minimal fixed header. The cart is grouped by brand with its shipping and checkout stays in four steps (cart, details, shipping and payment) with a fixed summary. The demo notice strip becomes a single line. Each brand keeps its colour in details.",
    "why": "To bring the look closer to Zara, Bershka and Pull&Bear while keeping the project's minimalist style. The catalogue, product page and cart/checkout mock-ups were approved.",
    "note": "Product photos with a free licence, or generated ones, are needed (those of real brands cannot be used) and must be optimised; their licence must be recorded. It will be done on the application branch and the demo regenerated from it.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en parte (PR 16 y 18, ver CR-38); pendientes la etiqueta «New», el acceso rápido para añadir y el rediseño de la cesta y el pago"
   },
   {
    "id": "CR-36",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "“Delivered” status and order cancellation",
    "reqs": "New · orders (A4)",
    "before": "Sub-orders ended at “Shipped” and only individual sub-orders could be cancelled.",
    "after": "Sub-order statuses become Pending, Confirmed, Prepared, Shipped, Delivered and Cancelled. “Delivered” is reached only from “Shipped” and is final. Each status change is flagged in the order detail. The customer can cancel while the status allows it (Pending or Confirmed).",
    "why": "Zara and Bershka show tracking up to delivery and allow cancelling while the order has not left.",
    "note": "No real emails are sent: the notice is the status visible in the account and in the order link. The state-machine migration and existing orders will need checking.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado (PR 17, ver CR-39); pendiente que el cliente vea el historial de cambios de estado"
   },
   {
    "id": "CR-37",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Favourites and extended payment methods",
    "reqs": "New · favourites and payment (A1, A3)",
    "before": "There were no favourites and the only simulated payment method was the card.",
    "after": "Customers with an account can save items to favourites; they do not reserve stock or guarantee availability and are shown in the profile. Simulated payment accepts card, Bizum and PayPal, always without charging anything.",
    "why": "Zara and Bershka offer favourites only to registered customers and several payment methods, including Bizum and PayPal.",
    "note": "Methods are simulated: no real gateway is connected and no real data is requested. Favourites need a new table (a migration to be confirmed at implementation).",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado (PR 19, ver CR-41), con los favoritos en una página propia del menú de la cuenta"
   },
   {
    "id": "CR-38",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Catalogue and product page: implemented scope",
    "reqs": "Changed · catalogue and product page (A1)",
    "before": "CR-34 and CR-35 described the extended product page and the catalogue redesign with a reference, measurements, composition, a New tag, quick add and a drop-off point line.",
    "after": "The catalogue has a fluid grid with a 2, 3 or 4 per row view (remembered in the browser), 2:3 photos, 11 px light uppercase text and a numbered brand side menu. The product page has a gallery with thumbnails, square colour swatches, sizes in a single row with sold-out ones marked, two info lines (home delivery with each brand's cost and lead time, and a 30-day return from dispatch), collapsible description and shipping, exchanges and returns blocks, and \"Complete the look\". The New tag, quick add, the drop-off point line, the reference, measurements, composition, care and origin are left for later.",
    "why": "What needs no API or database change was implemented first. The drop-off point line is not shown because free returns at a drop-off point (CR-33) do not exist yet, and we do not promise what does not work.",
    "note": "This change has no migrations. The New tag and quick add need the listing API to expose the creation date and the sizes; the extended data need new catalogue fields.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-39",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Order status with Shipped and Delivered",
    "reqs": "Changed · orders (A4, rule RN-08)",
    "before": "The order status was \"Completed\" when all its suborders were shipped, and a cancelled suborder made the rest show as \"In preparation\".",
    "after": "With the Delivered suborder status (CR-36), the order becomes \"Shipped\" when everything not cancelled is shipped or delivered, and \"Delivered\" when everything not cancelled is delivered. Cancelled suborders do not count. A delivered suborder still counts in the brand's sales and commission. The brand marks delivery from its portal; the customer cannot cancel a delivered suborder.",
    "why": "To complete tracking through to delivery and to settle the gap noted in A4 for the shipped-plus-cancelled case.",
    "note": "Migration 016 widens the allowed statuses and moves orders that showed as \"Completed\", which until now meant \"all shipped\", to \"Shipped\". It is applied to the real database separately. Notifying each status change in the customer's order detail is still pending.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-40",
    "date": "2026-12-06",
    "who": "Alberto Guerrero",
    "title": "Catalogue with own photographs and several views per product",
    "reqs": "Changed · demo data and catalogue (A7, A1)",
    "before": "The seed had 24 products, almost all with synthetic silhouettes and only three with a photograph.",
    "after": "Seed v2 has 25 products, all with a real photograph: the three that already had one and 22 new ones with the team's own photographs, with one or two views each (front, back or detail). Products that only had silhouettes are removed from this seed. Each colour of items such as trousers, t-shirts and loafers is a separate product, because a product's photo does not change with the colour. The product page shows every view with thumbnails. The public demo uses this seed.",
    "why": "To bring the shop closer to a real one with the team's own product photos, free of brands and people, as CR-35 asks. The photographs are provided by Alberto Guerrero, who confirms they carry no brands.",
    "note": "Seed v1 is kept and stays the default, because the tests depend on it. v2 is loaded with SEMILLA_VERSION=v2 and a database reset. The sample orders in My orders still name v1 products. The views of the brown oversize t-shirt are still to be completed.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 6 de diciembre de 2026; implementado en la aplicación (PR 16, 17 y 18) y en la demo"
   },
   {
    "id": "CR-41",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Favourites and payment methods: implemented scope",
    "reqs": "New · favourites and payment (A1, A3)",
    "before": "CR-37 asked for favourites for customers with an account, shown in the profile, and simulated payment by card, Bizum and PayPal, and was still to be implemented.",
    "after": "The product page has a button to add to or remove from favourites; without a session it leads to sign-in and returns to the product. Favourites are shown on their own Favourites page in the account menu (not inside the profile screen), latest saved first, with the option to remove them. They do not reserve stock, and a withdrawn product is no longer shown. Brand and operator accounts have no favourites. At payment the customer picks card, Bizum or PayPal: only the card has a form; Bizum and PayPal ask for no data. The chosen method is neither sent to the server nor stored with the order.",
    "why": "To fulfil CR-37 without asking for data a simulation does not need. A separate page keeps the profile screen for account details.",
    "note": "Migration 017 only creates the favourites table; it has been applied to the test databases and still has to be applied to the demonstration database. In the public demo favourites are stored in the browser. Since the payment method is not stored, it does not appear in the order detail.",
    "status": "decidido por el Product Owner (Alberto Guerrero) en CR-37; implementado el 7 de diciembre de 2026 en la aplicación (PR 19) y en la demo"
   },
   {
    "id": "CR-42",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Add-to-cart confirmation in a floating panel",
    "reqs": "Changed · product page and cart (A2, W-A2-1)",
    "before": "After adding an item, a green-bordered box appeared below the button with the text for added to cart and two links, without saying what had been added.",
    "after": "The confirmation is a floating panel (top right on desktop, from the bottom on mobile) with the item's photo, name, size, colour and price, a View cart button and a Continue shopping link. It closes with the × button or the Escape key and focus returns to the add button. The message and the error notices do not change.",
    "why": "The previous box looked poor and did not confirm which item or size had been added.",
    "note": "Front end only: no API or database changes.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; implementado en la aplicación (PR 20) y en la demo"
   },
   {
    "id": "CR-43",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Requirement sheets aligned with what is built",
    "reqs": "Changed · RF-19, RF-41, RF-59 and RF-60",
    "before": "The sheets said “Shipped” was a final status, that an order became completed once everything was shipped and that payment only asked for a card, and they did not cover the add-to-cart confirmation.",
    "after": "The sheets cover the “Delivered” status, the order status as it is computed, simulated payment by card, Bizum or PayPal and the cart confirmation panel.",
    "why": "Milestone 4 requires requirements, design and code to match.",
    "note": "No code change: it adds to the sheets what was already decided in CR-36, CR-37 and CR-42.",
    "status": "recoge decisiones del Product Owner (Alberto Guerrero) ya implementadas en la aplicación (PR 17, 19 y 20)"
   },
   {
    "id": "CR-44",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Product page: what is shown about shipping and returns",
    "reqs": "Correction · product page (RF-12, RF-18)",
    "before": "CR-38 described a line of “home delivery with each brand's cost and lead time”, which could be read as the figures of the product's brand.",
    "after": "The page shows a general text: each brand sets its cost and lead time, seen before paying, and there are 30 days from dispatch to return. It does not show the brand's lead time or conditions, so RF-12 is still not implemented and RF-18 only partly.",
    "why": "The documentation must describe what the application does.",
    "note": "No code change.",
    "status": "registro documental del 7 de diciembre de 2026; sin cambios en la aplicación"
   },
   {
    "id": "CR-45",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "The product page shows the brand's conditions",
    "reqs": "Implementation · product page (RF-12, RF-18, CA-18)",
    "before": "The page showed a general text and “30 days from dispatch” to return every product, although two brands give 14 and 15 days in their conditions.",
    "after": "The page shows the shipping cost, lead time and return policy of the product's brand, the same as the cart. If the brand has no conditions, it says so.",
    "why": "Meet RF-12 and RF-18 and stop announcing a return period that is not the brand's.",
    "note": "The common 30-day return of CR-33 is still not implemented and does not match the conditions of two brands (PEN-06).",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; programado, probado, fusionado en main (PR 21) y en la demo"
   },
   {
    "id": "CR-46",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Each brand sets its return period",
    "reqs": "Shipping and returns (CR-33) · RF-18, RF-30",
    "before": "CR-33 set a common return period of 30 days from dispatch, although two brands give 14 and 15 days in their conditions.",
    "after": "The return period and conditions are those of each brand's policy, as shown on the product page and in the cart. There is no common period any more.",
    "why": "Not to announce a period that differs from that of the brand fulfilling the sub-order.",
    "note": "It replaces only the common period of CR-33; its free drop-off point, home pick-up and return flow are still not implemented. The brands' conditions are fictitious.",
    "status": "decidido por el Product Owner (Alberto Guerrero) el 7 de diciembre de 2026; la ficha y el carrito ya lo cumplen, sin cambios de código"
   },
   {
    "id": "CR-47",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "The missing catalogue and cart functional requirements are built",
    "reqs": "RF-04 to RF-09, RF-13, RF-15, RF-16, RF-17, RF-33",
    "before": "Ten requirements were not implemented and RF-15 only partly: the catalogue could only be filtered by brand and loaded all at once, the home page redirected to the catalogue, there was no brand page or “move to favourites”, and related products could be of the same brand.",
    "after": "Filters by category, size, colour and price, search, sorting and “load more” in blocks of 12; a home page with brands and featured products; a page per brand at /marcas/{id}; related products of the same category from another brand; “move to favourites” in the cart, with an account only. Size and colour count variants in stock; price applies to the “from” price; search looks at name, brand and category.",
    "why": "The Product Owner asked for every functional requirement to be implemented.",
    "note": "No migration is needed. The page size (A1·RN-05, undefined) and the size, colour, price and search rules were set while building and are to be confirmed (PEN-07).",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 22); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-48",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Each brand of the group is shown with its logo",
    "reqs": "RF-16, RF-17",
    "before": "On the home page each brand appeared with a photo of one of its products and its written name; the brand page showed the name only.",
    "after": "PushAndBear, Reska, Sara and Tradivarus have their own logo, which replaces the photo and name on the home page and heads each brand page. Names, slogans and colours are unchanged. A brand without a logo, such as one added by the operator, still shows a photo and its name.",
    "why": "The Product Owner’s decision on how the group’s brands look.",
    "note": "The logo is part of the brand identity data. No migration is needed, but a database already loaded needs the seed reloaded to show it. The operator panel cannot upload logos yet. The logos were made with AI.",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 23); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-49",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "New home page header and PushAndBear colour",
    "reqs": "RF-16",
    "before": "The home page opened with the headline and button centred on white, with no image. PushAndBear used a blue line on its card and page.",
    "after": "A full-width band with the headline, a short line and the catalogue button on the left and a photo of a clothes rack on the right; below 1100 px the photo moves under the text. PushAndBear now uses a brown (#7C4A2D).",
    "why": "The Product Owner’s decision on how the home page looks.",
    "note": "The photo was made with AI. A database already loaded needs the seed reloaded to show the new colour.",
    "status": "programado, probado (364 pruebas automáticas) e integrado en la rama principal el 7 de diciembre de 2026 (PR 24); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-50",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Subtle animations in the store",
    "reqs": "RF-16, RF-32, RF-65",
    "before": "Brands, products, the cart number and sub-orders appeared or changed with no transition.",
    "after": "Brands and products fade in; a product photo zooms slightly on hover; the cart number bumps when an item is added, and right after confirming an order the sub-orders come in one by one. Nothing moves if the system asks for reduced motion.",
    "why": "The Product Owner’s decision, to liven up the store and make the split of the order by brand visible.",
    "note": "No rule or API changes.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 25); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-51",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Second product photo, loading shimmer and fading header",
    "reqs": "RF-01, RF-15",
    "before": "A product card showed only its first photo, photos appeared with no loading cue and the header showed at once.",
    "after": "On hover or keyboard focus the card fades to the second photo when there is one (otherwise it keeps the zoom). Photos shimmer while loading and the header fades in. Listings, related products and favourites return the second photo path (imagen_secundaria).",
    "why": "The Product Owner’s decision after looking at the animations of well-known fashion stores; only the ideas are taken, not their code or images.",
    "note": "Touch screens do not download the second photo. With reduced motion there is no shimmer or fading.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 26); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-52",
    "date": "2026-12-07",
    "who": "Alberto Guerrero",
    "title": "Header carousel and new arrivals strip",
    "reqs": "RF-16",
    "before": "The home header showed a single photo and the featured products came straight after the brands.",
    "after": "The header cycles through four photos every 5 s, with dots to pick one (it then stays there). Below the brands, a «Novedades» strip scrolls the photos of the 12 newest products, each linked to its page. Both wait while the pointer or keyboard is on them and stay still if the system asks for reduced motion.",
    "why": "The Product Owner’s decision to make the home page livelier. At their request there is no pause button.",
    "note": "The three new photos were made with AI. On touch screens the strip cannot be stopped: still to be reviewed against accessibility guidance on moving content.",
    "status": "programado, probado (364 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 7 de diciembre de 2026 (PR 27); revisado por Mikel y Lucía (comunicado el 10 de diciembre); pendiente de pruebas manuales"
   },
   {
    "id": "CR-53",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Back to catalogue returns to the same spot",
    "reqs": "RF-01 · RF-10",
    "before": "The «Back to catalogue» link on the product page loaded the catalogue from the top.",
    "after": "The link returns to where you left the catalogue, with its filters, loaded pages and position, even after visiting other products. When a product page is opened directly it goes to the catalogue as before.",
    "why": "Lucía’s proposal after testing, approved by the Product Owner on 8 December.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-54",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "The product page links the same model in other colours",
    "reqs": "RF-10",
    "before": "Each colour of one model (for example the oversize tees) was a product with no visible link to the others.",
    "after": "The product page shows «También en otros colores» with a thumbnail linking to each. They still appear separately in the catalogue.",
    "why": "Lucía’s proposal after testing, approved by the Product Owner on 8 December.",
    "note": "Products of the same brand and category whose name differs only in the trailing colour count as the same model.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-55",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Size guide on the product page",
    "reqs": "RF-10",
    "before": "The product page gave no measurements for sizes.",
    "after": "Every product page has a «Guía de tallas» section with measurements for tops and bottoms (S to XL) and the shoe sizes (EU 39 to 42).",
    "why": "Lucía’s proposal after testing, approved by the Product Owner on 8 December.",
    "note": "The measurements are indicative and fictitious, taken from the reference Lucía provided and limited to the sizes the store sells.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-56",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "Order progress chart",
    "reqs": "RF-60 · RF-65",
    "before": "The state of each sub-order was only readable as a text label.",
    "after": "On the confirmation page, the order detail and «Mis pedidos», each sub-order shows a chart with its five states (Pending, Confirmed, Prepared, Shipped and Delivered) with the current one marked.",
    "why": "Lucía’s proposal after testing, approved by the Product Owner on 8 December.",
    "note": "Cancelled sub-orders show no chart. The text label stays.",
    "status": "programado, probado (366 pruebas automáticas y comprobación en navegador) e integrado en la rama principal el 8 de diciembre de 2026 (PR 28); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-57",
    "date": "2026-12-08",
    "who": "Alberto Guerrero",
    "title": "The cotton cap is sold in a single colour",
    "reqs": "Demo data (A7)",
    "before": "The cap was sold in white, light blue, black and khaki, but there was only a photo of the white one.",
    "after": "The cap is sold only in white, the colour in its photo.",
    "why": "Product Owner’s decision on Lucía’s proposal to add one photo per colour.",
    "note": "The basic T-shirt stays in white and navy with a single photo. Shipping does not change: the proposed free shipping is not built (CR-33 stands).",
    "status": "programado, probado (366 pruebas automáticas) e integrado en la rama principal el 8 de diciembre de 2026 (PR 29); revisado por Mikel y Lucía (comunicado el 10 de diciembre); probado a mano por Lucía (comunicado el 10 de diciembre)"
   },
   {
    "id": "CR-58",
    "date": "2026-12-09",
    "who": "Lucía Guerra",
    "title": "Free standard shipping per brand over 40 €",
    "reqs": "RF-29 · RF-39 · RF-52 · A2·RN-05",
    "before": "Each brand always charged its shipping (standard or express); there was no free shipping (CR-33).",
    "after": "A brand's standard shipping is free when its products add up to more than 40.00 € (at exactly 40.00 € it is charged). It is decided per brand, that is per sub-order, not on the cart total. Express shipping is always charged. The cart shows «Free» or how much is missing, and the calculation is the same in the cart, at checkout and in the sub-orders.",
    "why": "Lucía’s proposal after testing: buying more from one brand to avoid paying its shipping, as the reference shops do (replaces the CR-33 no-free-shipping rule).",
    "note": "It overrides what CR-33 and the CR-57 note decided about free shipping. Approved by the Product Owner on 10 December 2026. The 40 € threshold is a design hypothesis and lives in a single place in the code (src/carrito/dominio/envioGratis.js). The terms of purchase (version 1) are updated with the new rule.",
    "status": "programado y probado (371 pruebas automáticas) el 9 de diciembre de 2026; aprobado por el Product Owner e integrado en la rama principal el 10 de diciembre (PR 31); pendiente de revisión y de pruebas manuales"
   },
   {
    "id": "CR-59",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "A model in several colours appears once in the catalogue",
    "reqs": "RF-01 · RF-06 · RF-10",
    "before": "Each colour of one model (for example the three oversize tees) appeared as a separate card in the catalogue (CR-54 only linked them on the product page).",
    "after": "The listing shows one card per model, with the name without the colour and, below it, one circle per colour; each circle opens the page of that colour. The card shows the first colour in alphabetical order (with a colour filter, the filtered one) and its «from» price is the lowest of the colours that meet the filters. The result total, the pages and the number next to each brand in the filter count models, not colours. A colour with no known shade is shown by name.",
    "why": "Feedback from the lecturer after the Milestone 4 presentation: the same model need not be repeated in the catalogue; one card that lets you choose the colour is enough. The Product Owner decided how to apply it on 15 December 2026.",
    "note": "Products of the same brand and category whose name differs only in the trailing colour count as the same model (rule from CR-54). The featured products on the home page and the favourites are still shown per product. Formal approval of the change is pending.",
    "status": "programado y probado en la rama feat/hito4-feedback (382 pruebas automáticas y comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-60",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Accepting the conditions comes last before paying",
    "reqs": "RF-43 · U-10",
    "before": "The «Acepto las condiciones de compra» box sat in the payment summary, before the payment method, and was a switch.",
    "after": "Acceptance is now the last thing before «Realizar pago»: a checkbox reading «He leído y acepto las condiciones de compra», followed by the text of the conditions and the link to them. Without ticking it, «Realizar pago» stays disabled with its reason (E-07).",
    "why": "Feedback from the lecturer after the Milestone 4 presentation: acceptance should come last and with a more usual wording. The Product Owner decided how to apply it on 15 December 2026.",
    "note": "The business rule does not change (accepting the current version is mandatory), only its place and wording. Formal approval of the change is pending.",
    "status": "programado y probado en la rama feat/hito4-feedback (382 pruebas automáticas y comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-61",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Circle with the initial at the top right when signed in",
    "reqs": "RF-74 · account menu (A5)",
    "before": "When signed in, the shop header showed the text «Mi cuenta» and there was no clear sign of being inside the account.",
    "after": "When signed in, a circle with the initial of the person’s name appears at the far right of the header. In the shop it replaces the «Mi cuenta» text and leads to «Mis pedidos»; on the account pages (orders, favourites, profile) it sits to the right of «Cerrar sesión», the last item of the menu, and leads to the profile. Screen readers hear «Mi cuenta · sesión iniciada como» and the name. Without a session «Iniciar sesión» is still shown.",
    "why": "Feedback from the lecturer after the Milestone 4 presentation: there should be a visible sign, for example a user circle, that the person is inside their account. The Product Owner decided how to apply it on 15 December 2026.",
    "note": "Customers only; the brand and operator portals do not have it, by decision of the Product Owner. Formal approval of the change is pending.",
    "status": "programado y probado en la rama feat/logged-in-and-favourite-feedback (comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-62",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Animation when adding a product to favourites",
    "reqs": "Favourites (CR-37, CR-41) · product page (RF-10)",
    "before": "The «Añadir a favoritos» button only changed its text and showed a notice; the change went unnoticed.",
    "after": "The button carries a star that, when the product is saved, fills, jumps and releases small sparkles. When the product is removed from favourites the star empties without animation. The animation does not play when the page of an already favourite product loads, nor when the person has reduced motion turned on. The button text and the notice remain.",
    "why": "Feedback from the lecturer after the Milestone 4 presentation: adding to favourites should be noticeable, with an animation or a star. The Product Owner decided how to apply it on 15 December 2026.",
    "note": "Formal approval of the change is pending.",
    "status": "programado y probado en la rama feat/logged-in-and-favourite-feedback (comprobación en navegador) el 15 de diciembre de 2026; pendiente de revisión y de integración en la rama principal"
   },
   {
    "id": "CR-63",
    "date": "2026-12-15",
    "who": "Alberto Guerrero",
    "title": "Final sign-in values and removal of «Recordarme»",
    "reqs": "RF-73 · RF-74 · RF-76 · A5·RN-02, RN-04, RN-05, RN-06 · RNF-25, RNF-26 · CA-21",
    "before": "Five values were provisional or «to be defined · PO»: failed attempts, lock duration, session expiry, recovery link expiry and password length. «Recordarme» for 10 days (CA-21) was listed as approved in the design, but was neither in the requirements nor built.",
    "after": "They are now fixed: 5 failed attempts, 15 minutes of lock, 30 minutes of session without activity (each activity renews the period), 30 minutes of validity of the recovery link and a password of 8 to 64 characters. «Recordarme» is removed: the session always expires by inactivity and CA-21 no longer applies.",
    "why": "The Product Owner set the values when defining the Milestone 5 sign-in tests, which take them as the expected result. It closes the pending items PEN-01 and PEN-02. The application already applies these values.",
    "note": "The automated login tests (CP-L01 to CP-L12) check them. Formal approval of the change in the document is pending.",
    "status": "valores confirmados por el Product Owner el 15 de diciembre de 2026; ya son los que aplica la aplicación y los comprueban las pruebas CP-L03, CP-L05, CP-L09 y CP-L12"
   },
   {
    "id": "CR-64",
    "date": "2026-12-27",
    "who": "Lucía Guerra",
    "title": "Checkout: insufficient stock (CA-A3-03) and test card (CA-A3-10)",
    "reqs": "RF-36 · RF-40 · RF-41 · CA-A3-03 · CA-A3-10",
    "before": "CA-A3-03 said that, without enough stock, starting the checkout or paying returns to the cart with message A3·E-02. CA-A3-10 said that no screen asks for card details, although CR-25 and CR-41 had already introduced a test card.",
    "after": "CA-A3-03: without enough stock, when starting the checkout or paying, the person stays in the checkout, sees «Ya no queda stock suficiente de «{producto}».» and a «Volver al carrito» link that leads to the cart, and nothing is paid. CA-A3-10 is superseded: «Realizar pago» may ask for a test card, which is checked only in the browser and is neither sent nor stored; no table has card columns.",
    "why": "While preparing the Milestone 5 checkout tests, the two criteria matched neither the behaviour of the application nor the later changes, and a single expected result was needed.",
    "note": "Cases CP-K12 and CP-K17 check these criteria. When run, the application meets CA-A3-03 on starting the checkout, but on paying it shows the message without the «Volver al carrito» link (defect D-02, open).",
    "status": "decided by Lucía Guerra, delegated by the Product Owner (Alberto Guerrero), on 27 December 2026"
   },
   {
    "id": "CR-65",
    "date": "2026-12-30",
    "who": "Alberto Guerrero",
    "title": "New acceptance criteria and assigned needs",
    "reqs": "RF-09 · RF-13 · RF-15 · RF-16 · RF-17 · RF-20 · RF-21 · RF-22 · RF-24 · RF-25 · RF-26 · RF-27 · RF-31 · RF-32 · RF-33 · RF-55 · RF-86",
    "before": "17 functional requirements had no acceptance criterion and 54 had no need assigned.",
    "after": "Criteria CAP-01 to CAP-17 are added (CAP-01 (RF-09), CAP-02 (RF-13), CAP-03 (RF-15), CAP-04 (RF-16), CAP-05 (RF-17), CAP-06 (RF-20), CAP-07 (RF-21), CAP-08 (RF-22), CAP-09 (RF-24), CAP-10 (RF-25), CAP-11 (RF-26), CAP-12 (RF-27), CAP-13 (RF-31), CAP-14 (RF-32), CAP-15 (RF-33), CAP-16 (RF-55), CAP-17 (RF-86)), and every functional requirement is linked to a need N-01 to N-09 or marked as convenience or support. The full wording is in the Spanish version and in the traceability matrix.",
    "why": "The Hito 5 traceability matrix needed the complete chain from need to test.",
    "status": "approved by the Product Owner (Alberto Guerrero) on 30 December 2026"
   }
  ],
  "requirements": [
   {
    "id": "RF-01",
    "source": "catalogue",
    "title": "El sistema muestra un catálogo unificado con productos de todas las marcas del grupo",
    "statement": "El sistema muestra un catálogo unificado con productos de todas las marcas del grupo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-01_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-01_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-59",
        "text": "One model in several colours (same brand and category, name differing only in the colour) appears as a single card, with one circle per colour that opens the page of that colour (CR-59). The total and the pages count models."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-06",
    "source": "catalogue",
    "title": "Se puede filtrar por color",
    "statement": "Se puede filtrar por color",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-06_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-06_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-59",
        "text": "With a colour filter, the model card shows the filtered colour and its circles still show all the colours of the model (CR-59)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-10",
    "source": "catalogue",
    "title": "Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas",
    "statement": "Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-10_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-10_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-24",
        "text": "Below the product page, up to four related products are shown: visible ones of the same category or the same brand (those of the same category first), never repeating the product being viewed. If there are none, the section is not shown."
       },
       {
        "section": "rules",
        "cr": "CR-27",
        "text": "The seed product images are synthetic silhouettes, except for freely licensed photographs added after review (garment alone, no people or legible brands, matching the variant's colour), which credit their author."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-10_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-28",
        "text": "The fictitious seed brands are called Sara, PushAndBear, Tradivarus and Reska (pending the Product Owner's decision on their resemblance to real brands)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-19",
    "source": "catalogue",
    "title": "El cliente puede añadir productos de varias marcas a un único carrito",
    "statement": "El cliente puede añadir productos de varias marcas a un único carrito",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-19_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-19_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A2·E-02 · not enough stock: a message with the units left, with its own singular form for one unit."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-19_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "When an item is added, a panel confirms what was added (photo, name, size, colour and price) and offers View cart and Continue shopping. It closes with its button or Escape."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-21",
    "source": "catalogue",
    "title": "El cliente puede modificar la cantidad de un artículo",
    "statement": "El cliente puede modificar la cantidad de un artículo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-21_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-21_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A2·E-02 · quantity above stock: a message with the units left, with its own singular form for one unit."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-29",
    "source": "catalogue",
    "title": "El carrito muestra los costes de envío por marca y el total",
    "statement": "El carrito muestra los costes de envío por marca y el total",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-29_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-29_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "A2·RN-05: each brand present adds one shipping charge, that of its standard method. If the brand subtotal exceeds 40.00 €, its standard shipping is 0 and the block shows «Free»; otherwise the block says how much is missing to exceed it."
       },
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "Acceptance criterion (CR-58): with 40.00 € from one brand its shipping is charged and 0.01 € is missing; with 40.01 € its shipping is 0.00 €; two brands are each evaluated on their own subtotal."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-36",
    "source": "catalogue",
    "title": "El cliente inicia un único checkout para todo el carrito",
    "statement": "El cliente inicia un único checkout para todo el carrito",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-36_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-36_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-13",
        "text": "An authorised payment closes the cart: the next purchase uses a new cart and a new payment."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-36_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "The cart button that starts the checkout is called «Tramitar pedido» (process the order)."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-36_v4.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-64",
        "text": "A3·E-02 · not enough stock when starting the checkout: the person stays in the checkout with a message naming the product and the «Volver al carrito» link; nothing is paid (CR-64)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-37",
    "source": "catalogue",
    "title": "El cliente introduce datos de contacto sintéticos",
    "statement": "El cliente introduce datos de contacto sintéticos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-37_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · empty or mistyped email: «Escribe un correo electrónico válido.» (enter a valid email address), with no format example."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-15",
        "text": "Contact and delivery details are not kept on sign-out and never pass to another account."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-37_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "The contact and delivery details are asked for in the first step, «Tramitar pedido», which ends in «Continuar al pago» (continue to payment)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-39",
    "source": "catalogue",
    "title": "El cliente elige el método de envío por marca",
    "statement": "El cliente elige el método de envío por marca",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-39_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-39_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "If the brand subtotal exceeds 40.00 €, its «Estándar» method appears as free (with its usual price) and counts as 0 in «Envío total». The «Exprés» method is always charged."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-40",
    "source": "catalogue",
    "title": "El cliente revisa un resumen del pedido antes de pagar",
    "statement": "El cliente revisa un resumen del pedido antes de pagar",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-40_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-40_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-14",
        "text": "Only what was reviewed is paid: if items, quantities, prices or total have changed, nothing is charged and the updated review is shown with «Tu carrito ha cambiado. Revisa el total antes de pagar.» (your cart has changed, check the total before paying)."
       },
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A3·E-02 · not enough stock at review: a message naming the product in quotation marks."
       },
       {
        "section": "errors",
        "cr": "CR-19",
        "text": "A3·E-03 · price changed: a message naming the product in quotation marks and asking to check the total."
       },
       {
        "section": "rules",
        "cr": "CR-22",
        "text": "Before paying, the full address (street, postcode and city) and the contact (name and email) are shown, with an option to edit them."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-40_v3.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-64",
        "text": "A3·E-02 · not enough stock at review or on paying: the person stays in the checkout with a message naming the product and the «Volver al carrito» link; nothing is paid (CR-64).",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-41",
    "source": "catalogue",
    "title": "El pago es simulado, con resultado de éxito o fallo",
    "statement": "El pago es simulado, con resultado de éxito o fallo",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-41_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-41_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-13",
        "text": "When the payment is authorised the cart is marked as bought; reloading shows that same payment without charging again."
       },
       {
        "section": "rules",
        "cr": "CR-17",
        "text": "If in another tab the payment was already authorised or the cart emptied, no retry is offered: the current state is shown."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-41_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-25",
        "text": "The second step, «Realizar pago» (make the payment), asks for test card details (holder, number, expiry and code). They are checked only in the browser, are neither sent nor stored, and the payment result is still simulated."
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-41_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "The second step, «Realizar pago» (make the payment), offers card, Bizum or PayPal. The test card (holder, number, expiry and code) is checked only in the browser; Bizum and PayPal ask for no data. None of it is sent or stored, and the payment result is still simulated.",
        "line": 3
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-27",
      "file": "docs/requisitos/RF-41_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-64",
        "text": "The test card is allowed and supersedes CA-A3-10; no table has card columns (CR-64)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-43",
    "source": "catalogue",
    "title": "El cliente acepta las condiciones de compra",
    "statement": "El cliente acepta las condiciones de compra",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-43_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-43_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-60",
        "text": "The «He leído y acepto las condiciones de compra» checkbox is the last thing before «Realizar pago», with the text of the conditions and its link right below (CR-60)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-46",
    "source": "catalogue",
    "title": "Se informa claramente de errores de validación en el formulario",
    "statement": "Se informa claramente de errores de validación en el formulario",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-46_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-46_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · empty or mistyped email: «Escribe un correo electrónico válido.» (enter a valid email address), with no format example."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-51",
    "source": "catalogue",
    "title": "Al pagar se crea un único pedido del cliente",
    "statement": "Al pagar se crea un único pedido del cliente",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-51_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-51_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "When the payment is authorised, the order is created with a number (IC-000001…). If the payment is rejected, no order is created. Repeating the same payment key returns the same order."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-51_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "When the payment is authorised, a single order is created with number IC-YYYY-NNNNNN (one sequence per year), with the status «Pendiente» (pending), and stock is reduced; if anything fails nothing is created. If the payment is rejected, no order is created. Repeating the same payment key returns the same order.",
        "line": 1
       },
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "After payment, the order confirmation opens, with its number, sub-orders and status."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-52",
    "source": "catalogue",
    "title": "El pedido se divide automáticamente en un subpedido por marca",
    "statement": "El pedido se divide automáticamente en un subpedido por marca",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-52_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-52_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "Each sub-order keeps the amount of the products of its brand plus its shipping, and the lines with name, size, colour, quantity and the price paid."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-52_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "The order is split into one sub-order per brand, sorted by name, with the order reference and a letter (-A, -B…). Each sub-order keeps the amount of the products of its brand plus its shipping, and the lines with name, size, colour, quantity and the price paid.",
        "line": 1
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-09",
      "file": "docs/requisitos/RF-52_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-58",
        "text": "Each sub-order's shipping applies the same rule as the checkout summary (standard free if its products exceed 40.00 €; express always charged), so the sum of the sub-orders equals the amount charged."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-57",
    "source": "catalogue",
    "title": "La confirmación es atómica: si falla un subpedido, no se confirma ninguno",
    "statement": "La confirmación es atómica: si falla un subpedido, no se confirma ninguno",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-57_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-57_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "If a brand does not confirm its part, no order and no charge are created, the cart is kept and the person can retry."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-59",
    "source": "catalogue",
    "title": "El pedido tiene un estado global derivado de los subpedidos",
    "statement": "El pedido tiene un estado global derivado de los subpedidos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-59_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-59_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "The order status is derived from the statuses of its sub-orders and is never edited by hand: «Pendiente» if all are pending, «Cancelado» if all are cancelled, «Completado» if all are shipped and «En preparación» in any other case."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-59_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "The order status is derived from the statuses of its sub-orders and is never edited by hand: «Pendiente» if all are pending and «Cancelado» if all are cancelled. Otherwise cancelled ones do not count: «Entregado» if the rest are delivered, «Enviado» if they are shipped or delivered, and «En preparación» in any other case.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-60",
    "source": "catalogue",
    "title": "Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado)",
    "statement": "Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado)",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-60_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-60_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "Each sub-order has a status (Pendiente, Confirmado, Preparado, Enviado or Cancelado) that only moves forward, without skipping statuses: pending, confirmed, prepared, shipped. Enviado and Cancelado are final. It is always shown as text, not only as colour."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-07",
      "file": "docs/requisitos/RF-60_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-43",
        "text": "Each sub-order has a status (Pendiente, Confirmado, Preparado, Enviado, Entregado or Cancelado) that only moves forward, without skipping statuses. It can be cancelled from Pending or Confirmed. Delivered and Cancelled are final. It is always shown as text, not only colour.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-61",
    "source": "catalogue",
    "title": "Se reserva el stock al confirmar el pedido",
    "statement": "Se reserva el stock al confirmar el pedido",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-61_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-61_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "When buying, the stock of the lines is reserved before asking the brands for confirmation."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-62",
    "source": "catalogue",
    "title": "Se libera el stock reservado si el pedido falla",
    "statement": "Se libera el stock reservado si el pedido falla",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-62_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-62_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "If the purchase is reverted, the reservation is undone, the stock stays as it was and the payment is cancelled."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-63",
    "source": "catalogue",
    "title": "Se calcula la comisión de la plataforma por subpedido confirmado",
    "statement": "Se calcula la comisión de la plataforma por subpedido confirmado",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-63_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-63_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "The commission of a sub-order is calculated when it is confirmed: its amount, including its brand's shipping, times the brand's percentage fixed when the sub-order was created, rounded to the cent; it does not change afterwards. It is never shown to the customer: only the sample operations panel shows it (N-09, not validated)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-67",
    "source": "catalogue",
    "title": "El cliente puede cancelar un pedido antes de su preparación",
    "statement": "El cliente puede cancelar un pedido antes de su preparación",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-67_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-67_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "The customer can cancel the whole order: the sub-orders not yet in preparation are cancelled and the others are kept. If none can be cancelled, a notice is shown: «Este pedido ya está en preparación y no se puede cancelar.»"
       }
      ]
     }
    ]
   },
   {
    "id": "RF-68",
    "source": "catalogue",
    "title": "El cliente puede cancelar un subpedido concreto",
    "statement": "El cliente puede cancelar un subpedido concreto",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-68_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-68_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-30",
        "text": "The customer can cancel their own sub-order before the brand prepares it, after a confirmation dialog. The reserved stock is released, the total amount does not change and the current amount is also shown. If it is already in preparation: «Este subpedido ya está en preparación y no se puede cancelar.» Repeating the cancellation does not release stock again."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-71",
    "source": "catalogue",
    "title": "El cliente puede consultar sus pedidos",
    "statement": "El cliente puede consultar sus pedidos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-71_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-71_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "Orders placed with an account are saved in that account and «Mis pedidos» reads them from the database, newest first. Orders placed without an account do not appear in any."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-71_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-29",
        "text": "Orders placed with an account are saved in that account and «Mis pedidos» reads them from the database, newest first, with their IC-YYYY-NNNNNN number and status. Orders placed without an account do not appear in any.",
        "line": 1
       }
      ]
     }
    ]
   },
   {
    "id": "RF-72",
    "source": "catalogue",
    "title": "El cliente puede ver el detalle de cada subpedido y su estado",
    "statement": "El cliente puede ver el detalle de cada subpedido y su estado",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-72_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-72_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-16",
        "text": "Each line shows product, size, colour and quantity; sample orders use brands, products and prices from the test catalogue."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-12-06",
      "file": "docs/requisitos/RF-72_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-26",
        "text": "The order detail shows, in each sub-order, the shipping as well as the amount. Sample orders are no longer used in the application."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-73",
    "source": "document",
    "title": "Register with synthetic data",
    "statement": "The system shall let a person create a test account with a synthetic name, email and password. It will check that the email is not registered and will store the password only as a salted hash. If the data is not valid or the email already exists, it will not create the account and will show the error.",
    "rules": [
     "The email identifies the account and is unique (A5·RN-01).",
     "The password has a minimum length [to be defined · PO] and is stored only as a salted hash (A5·RN-02).",
     "Synthetic data only (A5·RN-01, RNF-31).",
     "The email is not verified at registration (A5·S-A5-05).",
     "The address is not asked at registration but at checkout (RF-01.4 of Milestone 2)."
    ],
    "errors": [
     "E-01 · email already registered: the account is not created; clear message for the user.",
     "E-02 · invalid data (format, weak password): message next to each field; the typed data is kept.",
     "Pending: whether registering signs the user in automatically or sends them to «Sign in»."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-73_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-73_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The password has between 8 and 64 characters (provisional · PO), with no composition rules, and is stored only as a salted hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below it."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-73_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 8
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-73_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "The password has 8 to 64 characters, with no composition rules, and is stored only as a salted hash (A5·RN-02).",
        "line": 2
       }
      ]
     }
    ]
   },
   {
    "id": "RF-74",
    "source": "document",
    "title": "Sign in and sign out",
    "statement": "The system shall let a person with an account sign in with email and password and sign out at any time. If the credentials are wrong, it will not open a session and will not reveal whether the email exists. After several failed attempts it will block access for a while. The session will expire and stop being valid when closed.",
    "rules": [
     "The access error is the same for an unknown email and a wrong password (A5·RN-03).",
     "The session is stored on the server with an opaque identifier (A5·AD-01).",
     "Attempts are limited: [to be defined · PO] failures → temporary lockout of [to be defined · PO] (A5·RN-04, RNF-26).",
     "The session expires after [to be defined · PO] and is invalidated on sign-out (A5·RN-05, RNF-25).",
     "On sign-in, the guest cart is merged into the account cart (RF-05.5 of Milestone 2; RF-25).",
     "There is no social network sign-in (A5·S-A5-02)."
    ],
    "errors": [
     "E-03 · wrong credentials: generic message; no session is opened.",
     "E-04 · too many attempts: temporary lockout and message with the waiting time.",
     "E-05 · expired or missing session: redirect to sign-in, remembering the intended page."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-74_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-74_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The password has between 8 and 64 characters (provisional · PO), with no composition rules (A5·RN-02)."
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "errors",
        "cr": "CR-03",
        "text": "E-02 · mistyped email or password of impossible length: the field is marked; the account is not looked up and it does not count as a failed attempt."
       },
       {
        "section": "rules",
        "cr": "CR-04",
        "text": "If sign-out fails, a warning is shown and the page stays; if it works, it is confirmed, applied to the other tabs and the data does not reappear when going back."
       },
       {
        "section": "errors",
        "cr": "CR-05",
        "text": "E-05 · expired or missing session: redirect to sign-in, remembering the intended page; it only returns there if it belongs to the same site and otherwise opens «My orders».",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-74_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 11
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-74_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-15",
        "text": "On sign-out the unfinished checkout forgets contact and address, and an already bought cart leaves the browser."
       },
       {
        "section": "errors",
        "cr": "CR-20",
        "text": "E-05 · no valid session: redirect to sign-in (the expired-session message if there was a session; otherwise just a request to sign in) and remember the intended page; return to it only if it is on the same site, otherwise open «Mis pedidos».",
        "line": 3
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-74_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-61",
        "text": "When signed in, a circle with the initial of the person’s name is shown at the far right of the header; without a session «Iniciar sesión» is shown (CR-61)."
       }
      ]
     },
     {
      "v": 6,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-74_v6.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "Attempts are limited: 5 failures in a row with the same email → temporary lock of 15 minutes (A5·RN-04, RNF-26).",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "The session expires after 30 minutes without activity (each activity renews the period) and is invalidated on sign-out (A5·RN-05, RNF-25).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "The password has 8 to 64 characters, with no composition rules (A5·RN-02).",
        "line": 7
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "There is no «Recordarme»: the session always expires by inactivity (CR-63; CA-21 withdrawn)."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-75",
    "source": "document",
    "title": "Edit the profile",
    "statement": "The system shall let a signed-in person change their name, email and password. Changing the password will require the current one. If the data is not valid or cannot be saved, it will keep the previous data.",
    "rules": [
     "The email remains unique (A5·RN-01).",
     "The new password meets the minimum length and is stored as a hash (A5·RN-02).",
     "Changing the password requires the current one (A5·RN-10, proposed).",
     "Protection against forged requests (CSRF) in Phase 2 (A5·RA-05, RNF-23)."
    ],
    "errors": [
     "E-02 · invalid data: message next to the field; the previous data is kept.",
     "E-09 · cannot be saved: warning, and what is shown is kept.",
     "A new email already used by another account: rejected as in E-01."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-75_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-75_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The new password has between 8 and 64 characters (provisional · PO), with no composition rules, and is stored as a hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below the new one."
       },
       {
        "section": "errors",
        "cr": "CR-06",
        "text": "If the profile cannot be loaded, a warning is shown with «Retry»."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-75_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 7
       }
      ]
     }
    ]
   },
   {
    "id": "RF-76",
    "source": "document",
    "title": "Recover the password (simulated)",
    "statement": "The system shall let a person who forgot their password request a recovery link and set a new one. It will answer the same whether the account exists or not. Sending is simulated: in the demo no email goes out and the link is shown on screen.",
    "rules": [
     "The answer to «I forgot my password» is the same whether the account exists or not (A5·RN-07).",
     "The token is single-use and expires after [to be defined · PO] (A5·RN-06).",
     "No real email is sent; the link is shown only in the demo (A5·AD-04, A5·S-A5-04).",
     "The new password meets the same minimum length as at registration (A5·RN-02)."
    ],
    "errors": [
     "E-06 · invalid, used or expired token: rejected, offering a new one; the password does not change.",
     "Email that does not exist: same message as if it did, but no link is generated."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-76_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-76_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The new password meets the same length as at registration: between 8 and 64 characters (provisional · PO) (A5·RN-02).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below it."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-76_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 7
       }
      ]
     },
     {
      "v": 4,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-76_v4.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-21",
        "text": "Changing the password, through a link or from the profile, invalidates every pending recovery link."
       }
      ]
     },
     {
      "v": 5,
      "date": "2026-12-15",
      "file": "docs/requisitos/RF-76_v5.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "The token is single-use and expires after 30 minutes (A5·RN-06).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-63",
        "text": "The new password meets the same length as at registration: 8 to 64 characters (A5·RN-02).",
        "line": 4
       }
      ]
     }
    ]
   }
  ]
 }
};
  var ultimo = "2026-12-30";
  [[window.CONTENT, datos.es], [window.CONTENT_EN, datos.en]].forEach(function (par) {
    if (!par[0]) { return; }
    par[0].changes.items = par[1].items;
    par[0].changes.versioned.requirements = par[1].requirements;
    if (ultimo > par[0].lastUpdated) { par[0].lastUpdated = ultimo; }
  });
})();
