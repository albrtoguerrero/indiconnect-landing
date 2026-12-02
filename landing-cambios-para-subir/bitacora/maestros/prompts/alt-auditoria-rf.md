# Prompt · IndiConnect · Auditoría final: ¿están implementados los 84 requisitos?

> Este prompt lleva todo el contexto. **No escribas ni cambies código de la aplicación** en esta tarea: solo revisa, ejecuta las pruebas e informa. Lo único que puedes crear es el informe (`docs/auditoria-final.md`). Si algo no se puede comprobar, dilo; **no des nada por hecho**.

## 1. Contexto

Somos el grupo IndiConnect (Ingeniería del Software): Mikel Fernández (Product Owner, backend), Lucía Guerra (Scrum Master, pruebas) y Alberto Guerrero (Developer). IndiConnect es una web académica ficticia que reúne en un único catálogo, carrito y checkout los productos de varias marcas de un grupo de moda. Al pagar se crea un pedido que se divide en un subpedido por marca.

Stack: monolito modular, Node.js 22, Express, PostgreSQL (Docker), pg, Vitest + Supertest, HTML/CSS/JS sin frameworks.

El proyecto se ha programado por bloques, cada uno en su rama y a veces entregado como zip o `.patch`:

| Bloque | Qué es | Rama o entrega habitual |
|---|---|---|
| A5 | Login y cuenta | `feat/login-backend`, `test/login` |
| A7 | Datos de prueba (semilla, reinicio, errores) | — |
| A1 F1 / F2 | Catálogo (Fase 2 incluye RF-33 del carrito) | `feat/catalogo-fase2` |
| A2 F1 | Carrito | — |
| A3 F1 | Checkout | `alberto-a3-checkout.zip` |
| A4 F1 / F2 | Pedido y subpedidos | `alberto-a4-pedidos.zip`, `a4-pedidos.patch`, `alberto-a4-fase2.zip` |
| A6 | Marcas y operación | `alberto-a6-marcas-operacion.zip` |
| A2/A3 F2 | Carrito y checkout, Fase 2 | `feat/carrito-checkout-fase2`, `alberto-a2-a3-fase2.zip` |

## 2. Qué tienes que hacer

### Paso 1 · Estado del repositorio
1. `git fetch --all`. Lista **todas las ramas** (locales y remotas) y, para cada una, si está **fusionada en `main`** o no (`git branch -a --merged main` / `--no-merged main`).
2. Busca en el repositorio zips o `.patch` sueltos y dime si su contenido ya está en `main`.
3. Todo lo que sigue se comprueba **sobre `main`**. Si hay ramas sin fusionar, compruébalo también sobre esas ramas y di qué requisitos están solo allí.

### Paso 2 · Pruebas
1. Levanta la base de datos (Docker), aplica migraciones, carga la semilla y ejecuta **todas** las pruebas (`npm test`).
2. Dame: total, cuántas pasan, cuántas fallan y cuántas se saltan (`skip`/`todo`). Para cada prueba que falle: fichero, nombre y causa en una línea.

### Paso 3 · Los 84 requisitos, uno a uno
Para **cada** RF de la tabla del apartado 3, busca en el código (rutas, servicios, pantallas, migraciones) y en las pruebas (los nombres y comentarios llevan el RF o el CA, p. ej. `// RF-07` o `CA-17`). Clasifica cada uno así:

- **✅ Hecho**: hay código (ruta o pantalla) **y** al menos una prueba que lo comprueba **y** pasa.
- **🟡 Sin probar**: hay código, pero ninguna prueba lo comprueba (o solo hay comprobación manual).
- **🟠 Parcial**: hay código, pero falta alguna parte del requisito o su prueba falla.
- **❌ No está**: no encuentras código.
- **🔀 Solo en rama**: está hecho, pero en una rama no fusionada en `main`.

Para cada RF indica: estado, dónde está (ruta/fichero/pantalla), qué pruebas lo comprueban y, si no está ✅, qué falta en una línea. **No inventes**: si dudas, márcalo como 🟡 o 🟠 y explica por qué.

### Paso 4 · Piezas provisionales que ya deberían haberse quitado
Busca `PROVISIONAL` (sin distinguir mayúsculas) en todo el código y dime cada aparición. Comprueba en concreto estas, que un bloque posterior tenía que sustituir:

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
1. **Aprobados (CA-01 a CA-25):** para cada uno, di qué prueba lo comprueba y si pasa. Si no encuentras su prueba, márcalo.
2. **Propuestos (CA-A1-01..20, CA-A2-01..15, CA-A3-01..16, CA-A4-01..21, CA-A5-01..10, CA-A6-01..07):** di cuáles tienen prueba que pasa y cuáles no tienen prueba.

### Paso 6 · Recorrido de la demo
Arranca la aplicación y recorre (con peticiones HTTP o con el navegador si puedes): inicio → página de marca → catálogo con filtros y búsqueda → ficha → favorito → carrito → iniciar sesión (se une el carrito) → checkout en 3 pasos → pago → confirmación con subpedidos → «Mis pedidos» → portal de marca (cambiar estado) → panel del operador (comisión y fallos) → reinicio de datos. Di qué paso funciona y en cuál se rompe.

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

Crea `docs/auditoria-final.md` y enséñame su contenido al terminar, con este orden:

1. **Resumen en 5 líneas:** cuántos RF están ✅, 🟡, 🟠, ❌ y 🔀 (deben sumar 84), cuántas pruebas pasan y si la demo se puede recorrer entera.
2. **Ramas y entregas:** tabla rama/zip → fusionada sí/no → bloques que contiene.
3. **Pruebas:** totales y lista de las que fallan.
4. **Tabla de los 84 RF:** RF · bloque · fase · estado · dónde está · pruebas · qué falta.
5. **Piezas provisionales** que siguen en el código.
6. **Criterios de aceptación:** aprobados y propuestos, con su prueba y estado.
7. **Recorrido de la demo:** paso a paso, funciona o no.
8. **Lista de tareas pendientes**, ordenada por importancia (primero lo que rompe la demo o los CA aprobados, después lo que falta de Fase 1, después Fase 2, al final lo que solo falta probar), indicando para cada una el bloque y a quién le toca: backend (Mikel), pruebas (Lucía) o desarrollo (Alberto).

## 5. Reglas

- **No cambies código de la aplicación ni pruebas.** No fusiones ramas ni hagas push. Solo lees, ejecutas y escribes el informe.
- No des un requisito por hecho porque exista un fichero con un nombre parecido: comprueba que el código hace lo que dice el requisito.
- Lenguaje claro, de estudiante, sin relleno.
- Pregúntame solo si algo te bloquea de verdad (por ejemplo, no puedes levantar la base de datos). En ese caso, sigue con lo que puedas revisar leyendo el código y dilo en el informe.
