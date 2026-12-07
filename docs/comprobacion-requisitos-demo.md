# Comprobación de los requisitos funcionales en la demo

7 de diciembre de 2026 · demo generada desde la rama principal de la aplicación (commit 702c3fc) · comprobación automatizada en navegador (Edge). No sustituye a las pruebas manuales del equipo.

Después se añadieron los logos de las marcas (CR-48, commit b7ac29f). Con la demo regenerada se repitieron las 35 comprobaciones de catálogo, portada, marca y favoritos y se verificó la carga de los cuatro logos; no se repitió la comprobación completa. Lo mismo tras la nueva cabecera de la portada (CR-49, commit c9311c2).

| Resultado | Requisitos |
|---|---|
| Cumple | 82 |
| No aplica | 2 |
| **Total** | **84** |

## A1 · Catálogo y navegación

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-01 | El sistema muestra un catálogo unificado con productos de todas las marcas del grupo | Cumple | 25 productos de 4 marcas |
| RF-02 | Cada producto indica a qué marca pertenece | Cumple | cada tarjeta muestra su marca |
| RF-03 | Se puede filtrar el catálogo por marca | Cumple | filtro Sara: 6 RESULTADOS |
| RF-04 | Se puede filtrar por categoría (prendas, calzado, accesorios…) | Cumple | Filtro «Accesorios»: 1 resultado, el que anuncia la casilla |
| RF-05 | Se puede filtrar por talla | Cumple | Filtro talla S: 20 resultados, los que anuncia la casilla |
| RF-06 | Se puede filtrar por color | Cumple | Filtro «azul claro»: 1 resultado, el que anuncia la casilla |
| RF-07 | Se puede filtrar por rango de precio | Cumple | Entre 20 y 40 €: 6 productos, de 29,95 a 39,95 € |
| RF-08 | Se puede buscar por texto | Cumple | Buscar «CAMISETA»: 6 productos, todos camisetas |
| RF-09 | Se puede ordenar por precio, novedad o nombre | Cumple | Precio ascendente, descendente y nombre en orden |
| RF-10 | Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas | Cumple | descripción, precio, tallas, 5 imágenes |
| RF-11 | La ficha muestra la disponibilidad por talla | Cumple | tallas: S M AGOTADA TALLA AGOTADA.(agotada) L |
| RF-12 | La ficha muestra el plazo de entrega estimado de la marca | Cumple | Envío 2,95 € · Llega en 2–4 días. |
| RF-13 | El catálogo se pagina o carga por bloques | Cumple | Primera página de 12 y «Cargar más» hasta 24 de 25 |
| RF-14 | Se pueden marcar productos como favoritos | Cumple | FAVORITOS Guardar un artículo no reserva stock ni garantiza que siga disponible. CAMISETA BÁSICA DE ALGODÓN SA |
| RF-15 | Se muestran productos relacionados de otras marcas del grupo (demanda cruzada) | Cumple | Ficha de PushAndBear: relacionados de Sara, Reska y Tradivarus; ninguno de la propia |
| RF-16 | Existe una página de inicio con marcas y destacados | Cumple | Portada con 4 marcas y 7 destacados |
| RF-17 | Existe una página por marca con su identidad sintética y su catálogo | Cumple | Página de PushAndBear con su identidad y sus 7 productos |
| RF-18 | Se muestran las condiciones de cada marca (envío, devolución) en la ficha | Cumple | Envío 2,95 € · Llega en 2–4 días. 30 días para devolver prendas sin usar con la etique |

## A2 · Carrito unificado

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-19 | El cliente puede añadir productos de varias marcas a un único carrito | Cumple | bloques por marca: PUSHANDBEAR, RESKA, SARA |
| RF-20 | El carrito agrupa visualmente los artículos por marca | Cumple | bloques por marca: PUSHANDBEAR, RESKA, SARA |
| RF-21 | El cliente puede modificar la cantidad de un artículo | Cumple | tras «+»: 4 |
| RF-22 | El cliente puede eliminar un artículo | Cumple | tras quitar: 2 marcas, 3 unidades |
| RF-23 | El carrito muestra subtotal por marca y total general | Cumple | 4 subtotales y total |
| RF-24 | El carrito conserva su contenido entre visitas | Cumple | tras recargar: 3 |
| RF-25 | El carrito conserva su contenido tras iniciar sesión | Cumple | tras iniciar sesión: 3 (antes 3) |
| RF-26 | El carrito avisa si un artículo deja de estar disponible | Cumple | parte por separado. Camiseta básica de algodón ya no está disponible. Quítala o elige otra talla para poder |
| RF-27 | El carrito avisa de cambios de precio | Cumple | pan por marca. Cada marca envía su parte por separado. El precio de Camiseta básica de algodón ha cambiado. An |
| RF-28 | El carrito muestra los plazos de entrega de cada marca | Cumple | 3–5 días 4–7 días 2–4 días 3–5 días 4–7 días 2–4 días |
| RF-29 | El carrito muestra los costes de envío por marca y el total | Cumple | envío por marca y total |
| RF-30 | El carrito muestra de forma conjunta las condiciones de todas las marcas | Cumple | CONDICIONES DE LAS MARCAS PUSHANDBEAR Envío 3,45 € · Llega en 3–5 días. 15 días para devoluciones; el calzado  |
| RF-31 | El cliente puede vaciar el carrito | Cumple | tras vaciar: 0 |
| RF-32 | El carrito muestra el número de artículos en la cabecera | Cumple | cabecera: Carrito (3) |
| RF-33 | Se puede mover un artículo del carrito a favoritos | Cumple | Sin sesión pide cuenta; con ella quita la línea y aparece en favoritos |

## A3 · Checkout y pago simulado

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-36 | El cliente inicia un único checkout para todo el carrito | Cumple | un solo checkout para las 2 marcas |
| RF-37 | El cliente introduce datos de contacto sintéticos | Cumple | contacto y dirección aceptados |
| RF-38 | El cliente introduce una dirección de entrega sintética | Cumple | contacto y dirección aceptados |
| RF-39 | El cliente elige el método de envío por marca | Cumple | RESKA Estándar 4,95 € · Entrega 4 a 7 días · único método disponible SARA ENVÍO ESTÁNDAR 2,95 € · ENTREGA 2 A  |
| RF-40 | El cliente revisa un resumen del pedido antes de pagar | Cumple | resumen antes de pagar |
| RF-41 | El pago es simulado, con resultado de éxito o fallo | Cumple | éxito y fallo simulados |
| RF-42 | El cliente puede forzar un fallo de pago simulado para pruebas | Cumple | El pago simulado ha sido rechazado. No se ha creado ningún pedido y no se ha realizado ningún cargo. Tu carrit |
| RF-43 | El cliente acepta las condiciones de compra | Cumple | sin aceptar condiciones no se puede pagar |
| RF-44 | Se muestra el vendedor legal (el grupo) en el resumen | Cumple | VENDEDOR: EL GRUPO |
| RF-45 | Se muestra el desglose por marca en el resumen | Cumple | bloques Sara y Reska con subtotal |
| RF-46 | Se informa claramente de errores de validación en el formulario | Cumple | Revisa 5 campos Falta el nombre, falta el correo, falta la calle, falta la ciudad y falta el código postal. |
| RF-47 | El checkout puede hacerse como invitado | Cumple | botón de compra como invitado |
| RF-48 | Se guardan direcciones para futuras compras | Cumple | Escribir una dirección nueva / Calle Falsa 1, Madrid (28001) |

## A4 · Pedido y subpedidos

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-51 | Al pagar se crea un único pedido del cliente | Cumple | un pedido con 2 subpedidos |
| RF-52 | El pedido se divide automáticamente en un subpedido por marca | Cumple | Reska Subpedido IC-2026-000001-A Importe: 64,90 € Estado: // Sara Subpedido IC-2026-000001-B Importe: 20,90 €  |
| RF-53 | Cada subpedido contiene solo artículos de su marca | Cumple | Reska Subpedido IC-2026-000001-A Importe: 64,90 € Estado: // Sara Subpedido IC-2026-000001-B Importe: 20,90 €  |
| RF-54 | Cada subpedido tiene su importe, su estado y su identificador | Cumple | Reska Subpedido IC-2026-000001-A Importe: 64,90 € Estado: PENDIENTE Ver productos (1) CANCELAR SUBPEDIDO |
| RF-55 | El pedido y los subpedidos conservan la relación entre sí | Cumple | un pedido con 2 subpedidos |
| RF-56 | El importe del pedido es la suma de los subpedidos | Cumple | 64,90 € + 20,90 € = 85,80 € |
| RF-57 | La confirmación es atómica: si falla un subpedido, no se confirma ninguno | Cumple | La Reska no ha podido confirmar su parte No se ha confirmado ninguna y tu carrito se conserva. No se ha realiz |
| RF-58 | Si el pago falla, no se crea ningún pedido | Cumple | pedidos guardados: 0 -> 0 |
| RF-59 | El pedido tiene un estado global derivado de los subpedidos | Cumple | IC-2026-000001 2026-12-07 82,80 € En preparación A B |
| RF-60 | Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado) | Cumple | estados recorridos: confirmado → preparado → enviado |
| RF-61 | Se reserva el stock al confirmar el pedido | Cumple | El stock baja al comprar: 6 antes y 4 después de comprar 2 |
| RF-62 | Se libera el stock reservado si el pedido falla | Cumple | Cancelar el subpedido devuelve el stock (4 a 6), una sola vez |
| RF-63 | Se calcula la comisión de la plataforma por subpedido confirmado | Cumple | Sara 1 17,90 € 1,79 € |
| RF-64 | Se genera un número de pedido legible para el cliente | Cumple | IC-2026-000001 |
| RF-65 | El cliente recibe una confirmación en pantalla con el desglose por marca | Cumple | confirmación en pantalla con desglose |
| RF-67 | El cliente puede cancelar un pedido antes de su preparación | Cumple | 2/2 subpedidos cancelados |
| RF-68 | El cliente puede cancelar un subpedido concreto | Cumple | -2026-000001 Subpedido IC-2026-000001-A cancelado. Se ha liberado el stock reservado. Núm |

## A5 · Seguimiento y cuenta del cliente

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-71 | El cliente puede consultar sus pedidos | Cumple | MIS PEDIDOS Pedidos del más reciente al más antiguo NÚMERO FECHA IMPORTE ESTADO DETALLE IC-2026-000001 7 dic 2 |
| RF-72 | El cliente puede ver el detalle de cada subpedido y su estado | Cumple | PEDIDO IC-2026-000001 Ver estado y cancelar RESKA PENDIENTE Botín chelsea clásico Talla 42 · negro · Cantidad: |
| RF-73 | El cliente puede registrarse con datos sintéticos | Cumple | tras registrarse: login.html?registrado=1 |
| RF-74 | El cliente puede iniciar y cerrar sesión | Cumple | entra, cierra sesión y vuelve a pedir acceso |
| RF-75 | El cliente puede editar su perfil | Cumple | nombre guardado: Persona Editada |
| RF-76 | El cliente puede recuperar su contraseña (simulado) | Cumple | entra con la contraseña nueva: mis-pedidos.html |

## A6 · Marcas y operación del grupo

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-80 | Una marca puede consultar sus subpedidos | Cumple | SUBPEDIDOS DE LA MARCA ESTADO Todos Pendiente Confirmado Preparado Enviado Entregado Cancelado DESDE HASTA FIL |
| RF-81 | Una marca puede cambiar el estado de un subpedido | Cumple | estados recorridos: confirmado → preparado → enviado |
| RF-82 | Una marca puede gestionar su catálogo sintético | Cumple | alta visible en catálogo: true; retirada: true |
| RF-83 | Una marca puede gestionar su stock | Cumple | Camiseta básica de algodón L · azul marino 14,95 € 11 EDITAR VARIANTE RETIRAR |
| RF-84 | El operador del grupo puede alta/baja de marcas | Cumple | baja oculta sus productos: true; alta los devuelve: true |
| RF-85 | El operador del grupo puede configurar la comisión por marca | Cumple | Sara Activa 11,00 % DAR DE BAJA |
| RF-86 | El operador consulta los pedidos y subpedidos | Cumple | PEDIDOS Y SUBPEDIDOS ESTADO Todos Pendiente En preparación Enviado Entregado Cancelado DESDE HASTA FILTRAR QUI |
| RF-87 | El operador consulta la comisión acumulada por marca | Cumple | Sara 1 17,90 € 1,79 € |
| RF-88 | El operador visualiza un resumen de ventas por marca | Cumple | resumen y gráfico de ventas: Sara 1 17,90 € 1,79 € |
| RF-89 | El operador consulta pedidos con fallos de confirmación | Cumple | FALLOS DE CONFIRMACIÓN Los pedidos fallidos no se guardan como pedido; este registro permite diagnosticarlos.  |
| RF-90 | Existen roles diferenciados (cliente, marca, operador) | Cumple | la marca no entra al panel del operador: acceso-denegado.html?rol=marca |
| RF-91 | Se registra un historial de cambios de estado | Cumple | HISTORIAL DEL SUBPEDIDO IC-2026-000001-B INSTANTE DE A POR 2026-12-07 18:09 — Pendiente sistema 2026-12-07 18: |

## A7 · Datos y soporte

| Requisito | Enunciado | Demo | Lo observado |
|---|---|---|---|
| RF-92 | Existe un conjunto de datos sintéticos de marcas, productos y stock | Cumple | 25 productos de 4 marcas |
| RF-93 | Se puede reiniciar la base de datos a su estado inicial | No aplica | La demo no tiene base de datos; solo se reinicia borrando los datos del sitio |
| RF-95 | Se exponen endpoints internos para carrito, pedido y subpedidos | No aplica | La demo no tiene servidor: las respuestas se simulan en el navegador |
