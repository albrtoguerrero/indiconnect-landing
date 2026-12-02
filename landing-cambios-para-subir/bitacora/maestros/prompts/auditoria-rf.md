# Prompt · IndiConnect · Auditoría final SIN repositorio: ¿están implementados los 84 requisitos?

> Este prompt lleva todo el contexto. **No tienes acceso al repositorio de GitHub.** Trabaja solo con los archivos que tienes en esta sesión (zips, `.patch`, informes `.md`, ficheros `.js` y capturas `.png`). **No escribas ni cambies código de la aplicación**: solo revisa, ejecuta lo que se pueda e informa. Si algo no se puede comprobar con lo que tienes, dilo; **no des nada por hecho**.

## 1. Contexto

Somos el grupo IndiConnect (Ingeniería del Software): Mikel Fernández (Product Owner, backend), Lucía Guerra (Scrum Master, pruebas) y Alberto Guerrero (Developer). IndiConnect es una web académica ficticia que reúne en un único catálogo, carrito y checkout los productos de varias marcas de un grupo de moda. Al pagar se crea un pedido que se divide en un subpedido por marca.

Stack: monolito modular, Node.js 22, Express, PostgreSQL (Docker), pg, Vitest + Supertest, HTML/CSS/JS sin frameworks.

El proyecto se ha programado por bloques. Las entregas que deberían existir son estas:

| Bloque | Qué es | Entrega esperada |
|---|---|---|
| A5 | Login y cuenta (RF-71 a RF-76) | backend de Mikel + pruebas de Lucía |
| A7 | Datos de prueba: semilla, reinicio, errores (RF-92, 93, 95) | ¿? |
| A1 F1 | Catálogo, Fase 1 (RF-01, 02, 03, 10) | ¿? |
| A2 F1 | Carrito, Fase 1 | ¿? |
| A3 F1 | Checkout, Fase 1 | `alberto-a3-checkout.zip`, `traspaso-frontend-a3.md`, `verificacion-a3.md` |
| A4 F1 | Pedido y subpedidos, Fase 1 | `alberto-a4-pedidos.zip`, `a4-pedidos.patch`, `informe-a4.md`, `traspaso-frontend-a4.md`, `pedidos.test.js`… |
| A4 F2 | Pedido, Fase 2 | `alberto-a4-fase2.zip`, `informe-a4-fase2.md`, `fase2-api.test.js`, `confirmacion-pedido.js` |
| A6 | Marcas y operación | `alberto-a6-marcas-operacion.zip`, `informe-a6.md`, `a6-enganches.md`, `a6-api.test.js` |
| A2/A3 F2 | Carrito y checkout, Fase 2 | `alberto-a2-a3-fase2.zip`, `fase2.test.js` (carrito) |
| A1 F2 | Catálogo, Fase 2 + RF-33 | probablemente aún no existe |

## 2. Qué tienes que hacer

### Paso 1 · Inventario de lo que tienes
1. Lista **todos** los archivos disponibles en esta sesión (nombre, tipo y tamaño).
2. Descomprime cada zip **en su propia carpeta** (no mezcles) y lista su contenido.
3. Para cada zip y cada `.patch`, dime:
   - qué bloque y fase es;
   - si es un **proyecto completo** (tiene `package.json`, migraciones, `src/`…) o **solo los ficheros cambiados**;
   - de qué entrega anterior depende (por ejemplo, A4 necesita A3).
4. Dime qué **zip es el más completo y reciente**: el que debería tener todo lo anterior dentro. Normalmente será `alberto-a2-a3-fase2.zip` o `alberto-a6-marcas-operacion.zip`. Compruébalo comparando qué módulos tiene cada uno.
5. Marca qué entregas **faltan** respecto a la tabla de arriba.

### Paso 2 · Pruebas (solo si se puede)
1. Si algún zip es un proyecto completo, intenta ejecutarlo en su carpeta: `npm install`, base de datos (Docker o un PostgreSQL local), migraciones, semilla y `npm test`.
2. Si se puede, dame: total de pruebas, cuántas pasan, cuántas fallan y cuántas se saltan, y para cada prueba que falle el fichero, el nombre y la causa en una línea.
3. **Si no se puede ejecutar** (sin Docker, sin base de datos o sin red), dilo y sigue revisando leyendo el código. Además, lee los informes `.md` (`informe-a4.md`, `informe-a4-fase2.md`, `informe-a6.md`, `verificacion-a3.md`…) y copia lo que digan sobre el resultado de sus pruebas, **indicando que es lo que dice el informe y no algo que tú hayas comprobado**.

### Paso 3 · Los 84 requisitos, uno a uno
Usa el zip más completo (o la suma de todos si ninguno lo tiene todo). Para **cada** RF de la tabla del apartado 3, busca en el código (rutas, servicios, pantallas, migraciones) y en las pruebas (los nombres y comentarios llevan el RF o el CA, p. ej. `// RF-07` o `CA-17`). Clasifica cada uno así:

- **✅ Hecho**: hay código (ruta o pantalla) **y** al menos una prueba que lo comprueba (que pasa, si has podido ejecutarla).
- **🟡 Sin probar**: hay código, pero ninguna prueba lo comprueba.
- **🟠 Parcial**: hay código, pero falta alguna parte del requisito o su prueba falla.
- **❌ No está**: no encuentras código en ninguna entrega.
- **🧩 Repartido**: está, pero en un zip o patch distinto del más completo (hay que juntarlo).

Para cada RF indica: estado, en qué entrega y fichero está, qué pruebas lo comprueban y, si no está ✅, qué falta en una línea. **No inventes**: si dudas, márcalo como 🟡 o 🟠 y explica por qué.

### Paso 4 · Piezas provisionales que ya deberían haberse quitado
Busca `PROVISIONAL` (sin distinguir mayúsculas) en todas las entregas y dime cada aparición, con el zip y el fichero. Comprueba en concreto estas, que un bloque posterior tenía que sustituir:

| Pieza temporal | La quita | Cómo saber si sigue |
|---|---|---|
| Función `anadirAlCarrito` que solo muestra «El carrito estará disponible próximamente.» | A2 F1 | «Añadir al carrito» no añade de verdad |
| Página `/checkout` con «El checkout estará disponible próximamente.» | A3 F1 | «Ir a pagar» no abre el formulario |
| Adaptador del puerto de pedidos que devuelve `{ pendienteA4: true }` | A4 F1 | tras pagar no se crea pedido |
| Pantalla «Pago simulado autorizado… El pedido se creará cuando…» | A4 F1 | sigue apareciendo tras pagar |
| `PATCH /api/subpedidos/{id}/estado` solo en demo y **sin control de rol** | A6 | un cliente u otra marca puede cambiar el estado |
| Vista ilustrativa `/demo/operacion` como única vista de comisión | A6 | no hay panel real del operador |
| Campo `rol` en CLIENTE para marca/operador | A7/A6 | marcas y operador no están en USUARIO + ROL |
| «♡ Favorito» de la línea del carrito sin funcionar | A1 F2 (RF-33) | el botón no mueve la línea a favoritos |

### Paso 5 · Criterios de aceptación
1. **Aprobados (CA-01 a CA-25):** para cada uno, di qué prueba lo comprueba (fichero y nombre) y, si has podido ejecutarla, si pasa. Si no encuentras su prueba, márcalo.
2. **Propuestos (CA-A1-01..20, CA-A2-01..15, CA-A3-01..16, CA-A4-01..21, CA-A5-01..10, CA-A6-01..07):** di cuáles tienen prueba y cuáles no.

### Paso 6 · Capturas
Mira las capturas `.png` y di qué pantalla muestra cada una (por ejemplo, W-A3-5 errores en móvil) y si coincide con lo que pide el requisito.

## 3. Los 84 requisitos funcionales (texto literal del diseño)

La numeración tiene huecos (no existen RF-34, 35, 49, 50, 66, 69, 70, 77, 78, 79 ni 94); es normal.

| RF | Bloque | Fase | Requisito | Pantalla |
|---|---|---|---|---|
| RF-01 | A1 | Fase 1 | El sistema muestra un catálogo unificado con productos de todas las marcas del grupo | W-A1-2 |
| RF-02 | A1 | Fase 1 | Cada producto indica a qué marca pertenece | W-A1-2 |
| RF-03 | A1 | Fase 1 | Se puede filtrar el catálogo por marca | W-A1-2 |
| RF-04 | A1 | Fase 2 | Se puede filtrar por categoría (prendas, calzado, accesorios…) | W-A1-2 |
| RF-05 | A1 | Fase 2 | Se puede filtrar por talla | W-A1-2 |
| RF-06 | A1 | Fase 2 | Se puede filtrar por color | W-A1-2 |
| RF-07 | A1 | Fase 2 | Se puede filtrar por rango de precio | W-A1-2 |
| RF-08 | A1 | Fase 2 | Se puede buscar por texto | W-A1-2, W-A1-3 |
| RF-09 | A1 | Fase 2 | Se puede ordenar por precio, novedad o nombre | W-A1-2 |
| RF-10 | A1 | Fase 1 | Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas | W-A1-4 |
| RF-11 | A1 | Fase 2 | La ficha muestra la disponibilidad por talla | W-A1-4 |
| RF-12 | A1 | Fase 2 | La ficha muestra el plazo de entrega estimado de la marca | W-A1-4 |
| RF-13 | A1 | Fase 2 | El catálogo se pagina o carga por bloques | W-A1-2 |
| RF-14 | A1 | Fase 2 | Se pueden marcar productos como favoritos | W-A1-4, W-A1-6 |
| RF-15 | A1 | Fase 2 | Se muestran productos relacionados de otras marcas del grupo (demanda cruzada) | W-A1-4 |
| RF-16 | A1 | Fase 2 | Existe una página de inicio con marcas y destacados | W-A1-1 |
| RF-17 | A1 | Fase 2 | Existe una página por marca con su identidad sintética y su catálogo | W-A1-5 |
| RF-18 | A1 | Fase 2 | Se muestran las condiciones de cada marca (envío, devolución) en la ficha | W-A1-4 |
| RF-19 | A2 | Fase 1 | El cliente puede añadir productos de varias marcas a un único carrito | W-A2-1 |
| RF-20 | A2 | Fase 1 | El carrito agrupa visualmente los artículos por marca | W-A2-2 |
| RF-21 | A2 | Fase 1 | El cliente puede modificar la cantidad de un artículo | W-A2-2 |
| RF-22 | A2 | Fase 1 | El cliente puede eliminar un artículo | W-A2-2 |
| RF-23 | A2 | Fase 1 | El carrito muestra subtotal por marca y total general | W-A2-2 |
| RF-24 | A2 | Fase 2 | El carrito conserva su contenido entre visitas | W-A2-4 |
| RF-25 | A2 | Fase 2 | El carrito conserva su contenido tras iniciar sesión | W-A2-4 |
| RF-26 | A2 | Fase 2 | El carrito avisa si un artículo deja de estar disponible | W-A2-3 |
| RF-27 | A2 | Fase 2 | El carrito avisa de cambios de precio | W-A2-3 |
| RF-28 | A2 | Fase 1 | El carrito muestra los plazos de entrega de cada marca | W-A2-2 |
| RF-29 | A2 | Fase 1 | El carrito muestra los costes de envío por marca y el total | W-A2-2 |
| RF-30 | A2 | Fase 1 | El carrito muestra de forma conjunta las condiciones de todas las marcas | W-A2-2 |
| RF-31 | A2 | Fase 1 | El cliente puede vaciar el carrito | W-A2-2, W-A2-5 |
| RF-32 | A2 | Fase 1 | El carrito muestra el número de artículos en la cabecera | W-A2-1 |
| RF-33 | A2 | Fase 2 | Se puede mover un artículo del carrito a favoritos | W-A2-2 |
| RF-36 | A3 | Fase 1 | El cliente inicia un único checkout para todo el carrito | W-A3-3 |
| RF-37 | A3 | Fase 1 | El cliente introduce datos de contacto sintéticos | W-A3-1 |
| RF-38 | A3 | Fase 1 | El cliente introduce una dirección de entrega sintética | W-A3-1 |
| RF-39 | A3 | Fase 2 | El cliente elige el método de envío por marca | W-A3-2 |
| RF-40 | A3 | Fase 1 | El cliente revisa un resumen del pedido antes de pagar | W-A3-3 |
| RF-41 | A3 | Fase 1 | El pago es simulado, con resultado de éxito o fallo | W-A3-3, W-A3-4, W-A3-6 |
| RF-42 | A3 | Fase 1 | El cliente puede forzar un fallo de pago simulado para pruebas | W-A3-4, W-A3-6 |
| RF-43 | A3 | Fase 2 | El cliente acepta las condiciones de compra | W-A3-3 |
| RF-44 | A3 | Fase 1 | Se muestra el vendedor legal (el grupo) en el resumen | W-A3-3 |
| RF-45 | A3 | Fase 1 | Se muestra el desglose por marca en el resumen | W-A3-3 |
| RF-46 | A3 | Fase 1 | Se informa claramente de errores de validación en el formulario | W-A3-5 |
| RF-47 | A3 | Fase 2 | El checkout puede hacerse como invitado | W-A3-1 |
| RF-48 | A3 | Fase 2 | Se guardan direcciones para futuras compras | W-A3-1 |
| RF-51 | A4 | Fase 1 | Al pagar se crea un único pedido del cliente | W-A4-1 |
| RF-52 | A4 | Fase 1 | El pedido se divide automáticamente en un subpedido por marca | W-A4-1 |
| RF-53 | A4 | Fase 1 | Cada subpedido contiene solo artículos de su marca | W-A4-1 |
| RF-54 | A4 | Fase 1 | Cada subpedido tiene su importe, su estado y su identificador | W-A4-1 |
| RF-55 | A4 | Fase 1 | El pedido y los subpedidos conservan la relación entre sí | W-A4-3 |
| RF-56 | A4 | Fase 1 | El importe del pedido es la suma de los subpedidos | W-A4-1 |
| RF-57 | A4 | Fase 1 | La confirmación es atómica: si falla un subpedido, no se confirma ninguno | W-A4-2 |
| RF-58 | A4 | Fase 1 | Si el pago falla, no se crea ningún pedido | W-A4-2 |
| RF-59 | A4 | Fase 2 | El pedido tiene un estado global derivado de los subpedidos | W-A4-3 |
| RF-60 | A4 | Fase 2 | Los subpedidos tienen estados propios (p. ej. pendiente, preparado, enviado) | W-A4-3 |
| RF-61 | A4 | Fase 2 | Se reserva el stock al confirmar el pedido | — (proceso interno; se nota en el stock de la ficha (A1)) |
| RF-62 | A4 | Fase 2 | Se libera el stock reservado si el pedido falla | — (proceso interno; se nota en el stock de la ficha (A1)) |
| RF-63 | A4 | Fase 2 | Se calcula la comisión de la plataforma por subpedido confirmado | W-A4-5 |
| RF-64 | A4 | Fase 1 | Se genera un número de pedido legible para el cliente | W-A4-1 |
| RF-65 | A4 | Fase 1 | El cliente recibe una confirmación en pantalla con el desglose por marca | W-A4-1 |
| RF-67 | A4 | Fase 2 | El cliente puede cancelar un pedido antes de su preparación | W-A4-4 |
| RF-68 | A4 | Fase 2 | El cliente puede cancelar un subpedido concreto | W-A4-4 |
| RF-71 | A5 | Fase 2 | El cliente puede consultar sus pedidos | W-A5-5 |
| RF-72 | A5 | Fase 2 | El cliente puede ver el detalle de cada subpedido y su estado | W-A5-6 |
| RF-73 | A5 | Fase 2 | El cliente puede registrarse con datos sintéticos | W-A5-1 |
| RF-74 | A5 | Fase 2 | El cliente puede iniciar y cerrar sesión | W-A5-2 |
| RF-75 | A5 | Fase 2 | El cliente puede editar su perfil | W-A5-4 |
| RF-76 | A5 | Fase 2 | El cliente puede recuperar su contraseña (simulado) | W-A5-3 |
| RF-80 | A6 | Fase 2 | Una marca puede consultar sus subpedidos | W-A6-1 |
| RF-81 | A6 | Fase 2 | Una marca puede cambiar el estado de un subpedido | W-A6-1 |
| RF-82 | A6 | Fase 2 | Una marca puede gestionar su catálogo sintético | W-A6-2 |
| RF-83 | A6 | Fase 2 | Una marca puede gestionar su stock | W-A6-2 |
| RF-84 | A6 | Fase 2 | El operador del grupo puede alta/baja de marcas | W-A6-3 |
| RF-85 | A6 | Fase 2 | El operador del grupo puede configurar la comisión por marca | W-A6-3 |
| RF-86 | A6 | Fase 2 | El operador consulta los pedidos y subpedidos | W-A6-4 |
| RF-87 | A6 | Fase 2 | El operador consulta la comisión acumulada por marca | W-A6-5 |
| RF-88 | A6 | Fase 2 | El operador visualiza un resumen de ventas por marca | W-A6-5 |
| RF-89 | A6 | Fase 2 | El operador consulta pedidos con fallos de confirmación | W-A6-6 |
| RF-90 | A6 | Fase 2 | Existen roles diferenciados (cliente, marca, operador) | W-A6-7 |
| RF-91 | A6 | Fase 2 | Se registra un historial de cambios de estado | W-A6-4 |
| RF-92 | A7 | Fase 1 | Existe un conjunto de datos sintéticos de marcas, productos y stock | W-A7-2 |
| RF-93 | A7 | Fase 1 | Se puede reiniciar la base de datos a su estado inicial | W-A7-1 |
| RF-95 | A7 | Fase 1 | Se exponen endpoints internos para carrito, pedido y subpedidos | W-A7-3 |

## 4. Qué me entregas

Escribe un informe `auditoria-final.md` (en esta sesión, no en ningún repositorio) y enséñame su contenido al terminar, con este orden:

1. **Resumen en 5 líneas:** cuántos RF están ✅, 🟡, 🟠, ❌ y 🧩 (deben sumar 84), si has podido ejecutar las pruebas y qué entregas faltan.
2. **Inventario:** tabla entrega → bloque y fase → proyecto completo o parcial → depende de.
3. **Pruebas:** resultado si las ejecutaste; si no, lo que dicen los informes, marcado como «según el informe».
4. **Tabla de los 84 RF:** RF · bloque · fase · estado · entrega y fichero · pruebas · qué falta.
5. **Piezas provisionales** que siguen en el código.
6. **Criterios de aceptación:** aprobados y propuestos, con su prueba.
7. **Cómo juntarlo todo:** en qué orden aplicar los zips y patches para tener el proyecto completo en un solo sitio, y qué conflictos ves entre ellos (ficheros que dos entregas cambian de forma distinta).
8. **Lista de tareas pendientes**, ordenada por importancia (primero lo que falta para que funcione la demo o los CA aprobados, después lo que falta de Fase 1, después Fase 2, al final lo que solo falta probar), indicando para cada una el bloque y a quién le toca: backend (Mikel), pruebas (Lucía) o desarrollo (Alberto).

## 5. Reglas

- **No cambies código de la aplicación ni pruebas.** Solo lees, ejecutas y escribes el informe.
- Diferencia siempre entre lo que **has comprobado tú** y lo que **dice un informe**.
- No des un requisito por hecho porque exista un fichero con un nombre parecido: comprueba que el código hace lo que dice el requisito.
- Lenguaje claro, de estudiante, sin relleno.
- Pregúntame solo si algo te bloquea de verdad. Si no, sigue con lo que puedas revisar y dilo en el informe.
