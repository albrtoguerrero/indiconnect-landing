# Prompt maestro · IndiConnect · Catálogo completo, Fase 2 (bloque A1 + RF-33)

> Este prompt lleva todo el contexto que necesitas: no te voy a poder pasar documentos después. Todo sale del documento de diseño del Hito 3 (v1.2), del anexo del bloque A1, del anexo del bloque A2 (en lo que toca a RF-33) y de la landing documental, donde están los criterios **CA-16, CA-17 y CA-18, ya aprobados**. **Sigue los requisitos y el diseño al pie de la letra.** Si el diseño no dice algo, no lo inventes: aplica la decisión por defecto que te indico, márcala como **[provisional]** y apúntala en la lista de decisiones del final. Si dos partes del diseño se contradicen, sigue la que te indico aquí y apunta la contradicción. Al final hay un **ANEXO** con todo el bloque A1 y sus 4 vistas.
>
> **Es el último bloque del proyecto.** Cuando termine, estarán programados los 84 requisitos funcionales.

---

## 1. Quiénes somos y qué es el proyecto

Somos el grupo IndiConnect de la asignatura de Ingeniería del Software: Mikel Fernández, Lucía Guerra y Alberto Guerrero. En Scrum, Mikel es Product Owner, Lucía Scrum Master y Alberto Developer. En el código, Mikel se encarga del backend y Lucía de las pruebas.

**IndiConnect** es un proyecto académico ficticio. Es una web que reúne en **un único catálogo, un único carrito y un único checkout** los productos de varias marcas de un mismo grupo de moda, para el mercado español. Al pagar se crea **un pedido** que se divide en **un subpedido por marca**. La confirmación es «todo o nada».

**El bloque A1 explica cómo la persona descubre productos de todas las marcas del grupo en un único catálogo:** ver, filtrar, buscar, ordenar, abrir la ficha, conocer la marca y guardar favoritos, sabiendo siempre de qué marca es cada producto. **Es de lectura casi pura.** Convierte el catálogo sintético en listados, fichas y páginas de marca, y lo único que escribe son los favoritos. El catálogo se carga y se mantiene desde A6 y A7.

**Lo que ya está hecho en el repositorio:**

1. **Login (A5).** Es común para clientes, marcas y operador, con la sesión en el servidor (SESION, con `cliente_id` o `usuario_id`). También incluye «Mis pedidos».
2. **Datos de prueba (A7).**
   - Tablas MARCA (`nombre`, `descripcion`, `identidad` con color y lema sintéticos, `activa`), CATEGORIA, PRODUCTO (`destacado`, `activo`, `creado_en`), VARIANTE (`talla`, `color`, `precio`, `stock`), IMAGEN (`texto_alternativo` obligatorio, `orden`) y CONDICION_MARCA (`coste_envio`, `plazo_dias_min`, `plazo_dias_max`, `politica_devolucion`).
   - Una semilla con 4 marcas ficticias (Aurora, Brisa, Cobalto y Duna, nombres provisionales), 4 categorías (Prendas superiores, Pantalones y faldas, Calzado y Accesorios), unos 24 productos (con un destacado por marca) y unas 96 variantes.
   - Imágenes SVG sintéticas.
   - Casos especiales con su UUID documentado: una variante con stock 0, otra con stock 1, un producto inactivo y otro con precios distintos entre variantes.
   - La convención de errores `{ "codigo", "mensaje", "campo" }`.
   - El reinicio, con su lista configurable de tablas, que **ya prevé FAVORITO**.
3. **Catálogo (A1), Fase 1.** Módulo **Catálogo**:
   - **`GET /api/productos`** con el parámetro `marca` (uno o varios UUID separados por comas). Devuelve `productos` (con `precio_desde` y marca), `total` y `marcas` (para el filtro). Ya tiene **el sitio preparado** para los demás filtros: categoría, talla, color, precio, texto, orden y página.
   - **`GET /api/productos/{id}`**, la ficha. En Fase 1 cada variante lleva **`disponible`** pero **no se expone el número exacto de stock**.
   - Páginas **`/catalogo`** (W-A1-2), con filtro de marca, chips, contador, rejilla y filtros en la URL, y **`/producto/{id}`** (W-A1-4), con las tallas agotadas deshabilitadas y marcadas «agotada», y el botón «Añadir al carrito».
   - **Orden por defecto: novedad** (`creado_en` descendente, y por nombre si hay empate).
   - Ocultación de productos inactivos, de marcas dadas de baja y de productos sin variantes (RN-02).
   - Criterios propuestos CA-A1-01 a CA-A1-09 con sus pruebas.
4. **Carrito (A2), Fases 1 y 2.**
   - Resolvedor único del «carrito actual» (cliente o cookie), avisos de disponibilidad y precio, y fusión al iniciar sesión.
   - En las líneas, **«Quitar»**, pero **todavía sin «♡ Favorito»** (RF-33).
5. **Checkout (A3)**, **pedido y subpedidos (A4)** y **marcas y operación (A6)**, completos.
   - **Ojo:** A6 usa las rutas **`/marca`** (portal de marca) y **`/operador`** para la gestión interna.
   - Las marcas pueden crear productos y cambiar el stock, así que el catálogo tiene que reflejarlo de inmediato.

## 2. Qué tienes que hacer: los 15 requisitos que quedan

**Bloque A1 (Fase 2)** (texto literal del diseño):

| RF | Requisito | Necesidad | Proceso | Componente | Pantalla |
|---|---|---|---|---|---|
| **RF-04** | Se puede filtrar por categoría (prendas, calzado, accesorios…) | Conveniencia | P2 · Filtrar, buscar y ordenar | DOM2 | W-A1-2 |
| **RF-05** | Se puede filtrar por talla | Conveniencia | P2 | DOM2 | W-A1-2 |
| **RF-06** | Se puede filtrar por color | Conveniencia | P2 | DOM2 | W-A1-2 |
| **RF-07** | Se puede filtrar por rango de precio | Conveniencia | P2 | DOM2 | W-A1-2 |
| **RF-08** | Se puede buscar por texto | Conveniencia | P2 | DOM2 | W-A1-2, W-A1-3 |
| **RF-09** | Se puede ordenar por precio, novedad o nombre | Conveniencia | P2 | DOM2 | W-A1-2 |
| **RF-13** | El catálogo se pagina o carga por bloques | Soporte | P1 · Consultar catálogo unificado | DOM1 | W-A1-2 |
| **RF-11** | La ficha muestra la disponibilidad por talla | Conveniencia | P3 · Mostrar ficha de producto | DOM3 | W-A1-4 |
| **RF-12** | La ficha muestra el plazo de entrega estimado de la marca | **N-03** | P3 | DOM3 | W-A1-4 |
| **RF-18** | Se muestran las condiciones de cada marca (envío, devolución) en la ficha | **N-05** | P3 | DOM3 | W-A1-4 |
| **RF-15** | Se muestran productos relacionados de otras marcas del grupo (demanda cruzada) | Conveniencia | P6 · Proponer relacionados | DOM6 | W-A1-4 |
| **RF-14** | Se pueden marcar productos como favoritos | Conveniencia | P5 · Gestionar favoritos | DOM5 | W-A1-4, W-A1-6 |
| **RF-16** | Existe una página de inicio con marcas y destacados | Conveniencia | P1 | DOM1 | W-A1-1 |
| **RF-17** | Existe una página por marca con su identidad sintética y su catálogo | N-05 (indirecta) | P4 · Mostrar página de marca | DOM4 | W-A1-5 |

**Bloque A2 (Fase 2):**

| RF | Requisito | Proceso | Componente | Pantalla |
|---|---|---|---|---|
| **RF-33** | Se puede mover un artículo del carrito a favoritos | P7 · Mover a favoritos (A2) | DOM6 de A2 · Puerto de favoritos | W-A2-2 |

Las necesidades que aparecen son estas:
- **N-03.** Ver los plazos de entrega de todo el pedido de forma conjunta (Should).
- **N-05.** Conocer las condiciones de cada marca.

**Orden de construcción** (por prioridad, por si falta tiempo):
1. **Ficha:** RF-11, RF-12 y RF-18 (CA-18).
2. **Filtros, búsqueda, orden y paginación:** RF-04 a RF-09 y RF-13 (CA-17).
3. **Inicio y página de marca:** RF-16 y RF-17.
4. **Favoritos y relacionados:** RF-14, RF-33 y RF-15.

**Haz commits al final de cada grupo**, para que cada uno quede terminado y probado por separado.

## 3. Antes de escribir código: revisa el repositorio

1. Lee lo siguiente:
   - el README, `package.json`, `docker-compose.yml`, `.env.example` y las migraciones;
   - todos los módulos, sobre todo **Catálogo** (cómo está preparado `GET /api/productos` para añadir parámetros), **Carrito** (líneas y resolvedor) y **Cuentas** (cómo saber si hay sesión de cliente);
   - `datos/semilla/README.md` y los `docs/api/*.md`.
2. **Comprueba la variedad de la semilla** (RA-02, «datos sintéticos poco variados hacen inútiles los filtros en la demo»): tallas, colores y precios distintos, y al menos dos categorías con productos de varias marcas, que hacen falta para los relacionados. Si no hay suficiente variedad, **no cambies la semilla v1**. Avísame y propón una **semilla v2**.
3. **Comprueba que existen los índices de IN-05** (`marca_id`, `categoria_id` y `precio`) y si existe la tabla **FAVORITO**.
4. **No rompas lo que ya existe.** No cambies las tablas, rutas ni pruebas de otros bloques. Solo puedes hacer esto:
   - ampliar `GET /api/productos` y `GET /api/productos/{id}` **sin romper sus respuestas actuales**, es decir, solo **añadiendo** campos y parámetros;
   - ampliar las pantallas `/catalogo` y `/producto/{id}`;
   - añadir «♡ Favorito» a las líneas del carrito (RF-33);
   - cambiar la página de **inicio `/`** por W-A1-1. Si hoy redirige al catálogo, deja de hacerlo.
5. Ejecuta las pruebas existentes antes de empezar y otra vez al terminar. Todas tienen que seguir pasando.
6. Trabaja en la rama **`feat/catalogo-fase2`**, creada desde `main`. No subas nada a `main`.
7. **Antes de programar**, enséñame un plan corto con los parámetros, las rutas, las páginas y las pruebas. Espera mi visto bueno.

## 4. Stack y arquitectura (ya decidido, no lo cambies)

- **Monolito modular** (RNF-54 y RNF-55). Todo va en el módulo **Catálogo**, salvo RF-33, que va en **Carrito** y llama a Catálogo a través de su servicio de favoritos.
- **Node.js 22**, **Express**, **PostgreSQL** (Docker) y **pg**. Pruebas con **Vitest** y **Supertest**. Interfaz en **HTML, CSS y JavaScript sin frameworks**.
- **No instales dependencias nuevas** sin preguntarme. Si quieres usar una **extensión de PostgreSQL** (por ejemplo `unaccent` para buscar sin tildes), **pregúntame antes**. Por defecto, resuélvelo sin extensiones (ver el apartado 7).
- Usa **siempre consultas parametrizadas** (RNF-21) y **escapa la salida** (RNF-22). Usa la misma protección CSRF que el resto en las escrituras de favoritos.

**Componentes del diseño:**

| ID | Componente | Capa | Responsabilidad | RF | RNF |
|---|---|---|---|---|---|
| UI1 | Listado y filtros | Presentación | Muestra el catálogo, los filtros, la búsqueda, el orden y la paginación | RF-01 a RF-09, RF-13 | RNF-37, RNF-39, RNF-47 |
| UI2 | Ficha de producto | Presentación | Muestra imágenes, tallas, disponibilidad y condiciones, con favorito y relacionados | RF-10, RF-11, RF-12, RF-14, RF-15, RF-18 | RNF-41, RNF-48 |
| UI3 | Inicio y página de marca | Presentación | Muestra las marcas, los destacados y la identidad de cada marca | RF-16, RF-17 | RNF-33, RNF-47 |
| API1 | API de catálogo | API HTTP | Valida los parámetros y delega en los servicios | — | RNF-20, RNF-22, RNF-01 |
| DOM1 | Servicio de consulta | Dominio | Catálogo unificado, paginación y portada con destacados | RF-01, RF-02, RF-13, RF-16 | RNF-01, RNF-07 |
| DOM2 | Motor de filtros y orden | Dominio | Combina filtros, búsqueda por texto y orden | RF-03 a RF-09 | RNF-06, RNF-21 |
| DOM3 | Servicio de ficha | Dominio | Compone la ficha con la disponibilidad por talla y las condiciones | RF-10, RF-11, RF-12, RF-18 | RNF-41 |
| DOM4 | Servicio de marcas | Dominio | Datos de la marca y su catálogo | RF-17 | RNF-71 |
| DOM5 | Servicio de favoritos | Dominio | Alta, baja y lista de favoritos de una persona identificada | RF-14 | RNF-24 |
| DOM6 | Servicio de relacionados | Dominio | Elige productos de la misma categoría y de otra marca | RF-15 | RNF-55 |
| DATA1 | Repositorio de catálogo | Datos | Lee marcas, productos, variantes e imágenes con consultas parametrizadas e índices | — | RNF-06, RNF-21 |
| DATA2 | Repositorio de condiciones | Datos | Lee CONDICION_MARCA | — | RNF-71 |
| DATA3 | Repositorio de favoritos | Datos | Guarda FAVORITO | — | RNF-78 |
| DATA4 | Recursos de imágenes | Datos | Imágenes sintéticas optimizadas | — | RNF-08, RNF-33 |

**Solo DOM5 escribe.** El catálogo se alimenta desde A6 y A7, fuera de este módulo.

**Decisiones de diseño que hay que respetar:**
- **AD-01.** **Un único endpoint de listado con parámetros**, no un endpoint por filtro. Una sola ruta cubre filtros, búsqueda, orden y paginación, y funciona igual para todas las marcas.
- **AD-02.** **Filtrar y ordenar en el servidor**, con consultas parametrizadas e índices. **Nunca** se descarga el catálogo entero para filtrarlo en el navegador.
- **AD-03.** **La marca es un atributo del producto** dentro de un catálogo único. Añadir una marca no cambia el código.
- **AD-04.** **Paginación por páginas con «Cargar más»**, no desplazamiento infinito. Es accesible con teclado y estable. Está **pendiente de confirmar**.
- **AD-05.** **Búsqueda por texto simple sobre el nombre y la descripción**, sin un motor de búsqueda externo y sin dependencias nuevas.

## 5. Criterios de aceptación aprobados (landing documental; obligatorios)

- **CA-16 · El catálogo une todas las marcas activas** (N-01; RF-01 y RF-02). *Dado que hay productos de las marcas A y B, activas, y de la Marca C, dada de baja, cuando el cliente abre el catálogo, entonces ve los de A y B con el nombre de su marca, y ninguno de la Marca C.* Viene de la Fase 1; **tiene que seguir cumpliéndose**, también en el inicio, en la página de marca, en la búsqueda, en los relacionados y en los favoritos.
- **CA-17 · Filtros sin resultados** (RF-03 a RF-08). *Dado el catálogo con productos de varias marcas, cuando el cliente filtra por Marca A y talla XS y ningún producto cumple los dos filtros, entonces se muestra «No hay resultados con estos filtros» con «Quitar filtros», y los filtros siguen activos.*
- **CA-18 · La ficha muestra disponibilidad, plazo y condiciones** (N-03 y N-05; RF-10, RF-11, RF-12 y RF-18). *Dado un producto cuya talla M no tiene stock, cuando el cliente abre su ficha, entonces la talla M aparece como «Agotada» y se ven el plazo de entrega y las condiciones de envío y devolución de su marca.*

## 6. Reglas de negocio del bloque (texto del diseño y cómo aplicarlas)

- **RN-01.** Todo producto pertenece a una sola marca y **la muestra siempre**.
- **RN-02.** El catálogo unificado **no muestra productos de marcas dadas de baja ni productos sin variantes**. En Fase 1 también se ocultaron los productos inactivos. Aplica la misma regla en **todas** las vistas nuevas: inicio, página de marca, relacionados y favoritos.
- **RN-03.** Los filtros distintos se combinan con **Y**, y varias opciones del mismo filtro, con **O** (propuesto; S-A1-01).
- **RN-04.** El orden por defecto es **novedad** (propuesto; S-A1-03). El orden alternativo es **por precio y por nombre**.
- **RN-05.** El catálogo se pagina o se carga por bloques. **El tamaño del bloque queda por definir** (UPD; RNF-07).
- **RN-06.** El listado muestra el precio **«desde»**, que es el de la variante más barata. La ficha muestra el de la variante elegida.
- **RN-07.** **Una talla está disponible si su variante tiene stock mayor que cero.**
- **RN-08.** Se consideran relacionados los productos **de la misma categoría y de otra marca** (propuesto; S-A1-04).
- **RN-09.** Marcas, productos e imágenes son sintéticos. No se usan marcas ni imágenes reales (RNF-33).

## 7. Filtros, búsqueda, orden y paginación (RF-04 a RF-09, RF-13, P1, P2, DOM2)

**Amplía `GET /api/productos`** (AD-01). Todos los parámetros son **opcionales** y **se combinan**:

| Parámetro | Valores | Regla |
|---|---|---|
| `marca` | UUID, uno o varios separados por comas | Ya existe (RF-03) |
| `categoria` | UUID, uno o varios separados por comas | RF-04 |
| `talla` | texto, uno o varios separados por comas (p. ej. `S,M,42`) | RF-05 |
| `color` | texto, uno o varios separados por comas | RF-06 |
| `precioMin`, `precioMax` | decimal ≥ 0, con como máximo 2 decimales | RF-07 |
| `q` | texto | RF-08 |
| `orden` | `novedad` (por defecto), `precio_asc`, `precio_desc`, `nombre` | RF-09 |
| `pagina` | entero ≥ 1 (por defecto 1) | RF-13 |
| `tamano` | entero de 1 a 48 (por defecto **12**) **[provisional]** | RF-13, RNF-07 |

**Cómo se combinan (RN-03):**
- Entre filtros distintos, **Y**. Dentro del mismo filtro, **O**.
- **Filtros de variante (talla, color y precio).** Un producto cumple si tiene **al menos una variante que cumpla a la vez** la talla, el color y el rango de precio que se hayan pedido **[provisional]**. Así, «talla M y color Negro» devuelve productos que tienen la variante M Negro. Apúntalo.
- **La talla no tiene en cuenta el stock** **[provisional]**: una talla agotada sigue apareciendo en el filtro. Apúntalo.
- **El precio del filtro es el de la variante.** El precio que se muestra sigue siendo el «desde» (RN-06).

**Búsqueda por texto (RF-08, AD-05):**
- Busca en el **nombre y la descripción** del producto, **sin distinguir mayúsculas**. Las **tildes** se ignoran **sin extensiones**: normaliza el texto en el servidor y compara contra una versión normalizada (por ejemplo, una columna generada o `translate` en SQL) **[provisional]**.
- Escapa `%` y `_` para que el texto no actúe como comodín.
- Si `q` está vacío o solo tiene espacios, se ignora.
- **Longitud máxima de 100 caracteres [provisional].** Si se supera, se aplica **E-05**.

**Validación (E-05, RNF-20):**
- Si `precioMax` es menor que `precioMin`: 400 con `campo: "precioMax"` y el mensaje **«El precio máximo no puede ser menor que el mínimo.»**.
- Un texto demasiado largo, un precio negativo o no numérico, un UUID no válido, un `orden` desconocido o una página fuera de rango responden 400 con su `campo`, usando el formato de error común.
- En pantalla, la validación aparece **junto al campo** y **se siguen viendo los resultados anteriores** (estado de E-05).

**Orden (RF-09, RN-04):**
- `novedad`: `creado_en` descendente.
- `precio_asc` y `precio_desc`: por `precio_desde`.
- `nombre`: alfabético ascendente.
- Desempata siempre por `id`, para que la paginación sea estable.
- Si cambias el orden, **no se pierden los filtros** (U-06).

**Paginación (RF-13, AD-04, S-A1-05):**
- La respuesta incluye `pagina`, `tamano`, `total` y `totalPaginas`.
- Pon el tamaño por defecto, 12, en la configuración. Apúntalo, porque RNF-07 está por definir.

**Facetas para pintar los filtros** **[provisional]**. Igual que `marcas` en Fase 1, la respuesta incluye las opciones disponibles **del catálogo visible**:
- `categorias` y `marcas`, con `id`, nombre y recuento;
- `tallas` y `colores`;
- `precio` con su `min` y su `max`.

Así no hacen falta rutas nuevas.

**Sin resultados (E-01, I-03):** responde **200 con la lista vacía**. Es la pantalla la que muestra el aviso.

**Índices (IN-05, RNF-06):** comprueba que existen o créalos en una migración: `PRODUCTO(marca_id)`, `PRODUCTO(categoria_id)`, `VARIANTE(producto_id)`, `VARIANTE(precio)` y lo que necesite la búsqueda.

## 8. Ficha: disponibilidad, plazo y condiciones (RF-11, RF-12, RF-18, P3, DOM3)

**Amplía `GET /api/productos/{id}`** solo añadiendo campos:
- En cada variante, **`stock`**, además de `disponible`. **RF-11** lo pide: W-A1-4 muestra «Disponible: quedan 6 unidades de la talla M.». En Fase 1 no se exponía; **ahora sí**, pero **solo en la ficha**. Apúntalo.
- **`condiciones`**, que sale de CONDICION_MARCA:
  - **`plazo`**: `{ min, max }` en días (RF-12);
  - **`envio`**: el coste, como string decimal;
  - **`devolucion`**: la política (RF-18).
  - Si la marca no tiene condiciones, `condiciones: null`.

**Pantalla `/producto/{id}` (W-A1-4, estados I-04 e I-05):**
- **U-11 · Selector de talla:**
  - **Las tallas agotadas aparecen deshabilitadas y marcadas «Agotada» con texto y tachado**, no solo con color (E-04, CA-18). Es lo que ya hace la Fase 1. Unifica el texto con CA-18 y usa «Agotada», con mayúscula.
  - Al elegir una talla disponible, debajo aparece **«Disponible: quedan {N} unidades de la talla {T}.»**.
- **U-12 · «Entrega y condiciones de {Marca}»**, solo de lectura:
  - «Plazo estimado · {min} a {max} días»;
  - «Envío · {coste}»;
  - «Devolución · {política}».
  - Si `condiciones` es nulo, muestra «Las condiciones de esta marca no están disponibles ahora.» **[provisional, el texto es el de A2·E-08]**.
- **U-13 · «Añadir al carrito»:** sigue igual. Exige una talla y entrega la variante al bloque A2.
- **U-14 · «♡ Guardar en favoritos»** y **U-15 · Relacionados**: ver el apartado 10.

## 9. Inicio y página de marca (RF-16, RF-17, P1, P4, DOM1, DOM4)

**`GET /api/inicio` (RF-16):**
- **`marcas`**: las marcas **activas con algún producto visible**, con `id`, `nombre` e `identidad`, ordenadas por nombre.
- **`destacados`**: productos **visibles** con `destacado = true`, con su marca, el precio «desde» y la primera imagen. Se ordenan por novedad y se devuelven **8 como máximo [provisional]**.

**Página `/` (W-A1-1, estado I-01):**
- **U-01 · Cabecera de inicio:** una imagen sintética del grupo. Puede ser un SVG generado o una composición en CSS, **sin logos ni fotos reales**. Es solo de lectura.
- **U-02 · «Marcas del grupo»:** una opción por marca, que **lleva a su página**.
- **U-03 · «Destacados»:** tarjetas idénticas a las del listado, con imagen, nombre, **marca** y «desde X,XX €». Cada una lleva a su ficha.
- Un enlace visible a **«Ver todo el catálogo»** (`/catalogo`) **[provisional]**.

**`GET /api/marcas/{id}` (RF-17):** devuelve la **identidad sintética** de la marca (`nombre`, `descripcion` e `identidad`, con su color y su lema). Para su **catálogo**, usa `GET /api/productos?marca={id}`, que ya tiene orden y paginación.
- Si la marca **no existe o está dada de baja**, responde **404** con **«No hemos encontrado esta marca.»** (E-03).

**Página de marca (W-A1-5, estado I-06).** Ruta **`/marcas/{id}`** **[provisional]**: **no uses `/marca`**, porque es el portal interno de A6. Apúntalo.
- **U-16 · Cabecera de marca:** «{Marca} · identidad sintética», con el nombre, el lema (por ejemplo «Calzado y prendas») y la descripción.
  - El **color de identidad** solo se usa como acento: una franja o un borde. **Comprueba el contraste** (RNF-40) y no pongas texto sobre ese color si no se lee bien.
- **U-17 · Catálogo de la marca:** las mismas tarjetas, con «Cargar más».
- **E-03:** «No hemos encontrado esta marca.», con un enlace a «Ir al catálogo».

**Enlaces a la marca** **[provisional]**: el nombre de la marca en las tarjetas y en la ficha pasa a ser un **enlace a su página**. Comprueba que las tarjetas siguen siendo accesibles (no metas un enlace dentro de otro).

## 10. Favoritos, mover a favoritos y relacionados (RF-14, RF-33, RF-15)

**Modelo.** Crea **FAVORITO** con una migración, si no existe:
- `id` uuid PK
- `cliente_id` uuid FK a CLIENTE
- `producto_id` uuid FK a PRODUCTO
- `creado_en` datetime
- **IN-02:** restricción **única (`cliente_id`, `producto_id`)**, para que no haya duplicados.

Relaciones: CLIENTE — FAVORITO, de 1 a 0..n; PRODUCTO — FAVORITO, de 1 a 0..n.

**RF-14 · Favoritos (P5, DOM5).**
- **Exigen una cuenta de cliente** (S-A1-02: «no hay favoritos de invitado»; RA-04).
- Rutas:
  - **`GET /api/favoritos`**: la lista de la persona, solo con **productos visibles** (RN-02) **[provisional]**: los que dejan de verse no se borran, solo se ocultan;
  - **`PUT /api/favoritos/{productoId}`**: guarda un favorito; es **idempotente**: si ya existe, no da error;
  - **`DELETE /api/favoritos/{productoId}`**: quita un favorito; también es idempotente.
- **Sin sesión de cliente (E-08):** 401 con **«Inicia sesión para guardar favoritos.»**.
- Un **usuario interno** (marca u operador) recibe el E-01 del control de acceso **[provisional]**.
- **U-14 · «♡ Guardar en favoritos»** en la ficha:
  - Es una acción secundaria y un botón **con estado**: `aria-pressed`, y el texto cambia a «♥ En favoritos».
  - Sin sesión, muestra el aviso E-08 con un enlace a **«Iniciar sesión»**, que **vuelve a la ficha** después.
- **Página `/favoritos` (W-A1-6):**
  - **Sin sesión (I-07, U-18):** aviso «i **Inicia sesión para guardar favoritos.** Tus favoritos se guardan en tu cuenta de prueba.», con un enlace al inicio de sesión.
  - **Con sesión (U-19):** tarjetas con imagen, nombre, marca y «desde», y **«Quitar de favoritos»** en cada una. Si no hay ninguno, un estado vacío con un enlace al catálogo **[provisional]**.
  - Añade un enlace «Favoritos» en la cabecera para los clientes **[provisional]**.

**RF-33 · Mover del carrito a favoritos (A2, P7).** **`POST /api/carrito/lineas/{id}/favorito`** (ruta del diseño de A2):
- En **una sola transacción**, **crea el favorito** del producto (F21; si ya existía, no hace nada) y **quita la línea del carrito** (F22).
- La línea tiene que ser del **carrito actual**, usando el resolvedor de A2. Si no lo es, responde 404.
- **Contradicción:** el diseño de A2 dice que el favorito se guarda para el «cliente **o sesión**», pero A1 (S-A1-02) dice que **no hay favoritos de invitado**. **Manda S-A1-02.** Sin sesión de cliente se responde **E-08**, y **la línea se queda en el carrito**. Apúntalo.
- Si falla al guardar, se aplica **E-07 de A2**: **«No hemos podido guardar tu carrito. Lo que ves no ha cambiado.»**, y no se cambia nada (RNF-12).
- **U-06 · «♡ Favorito»** en cada línea del carrito (W-A2-2), junto a «Quitar». Cuando sale bien, la línea desaparece, los totales y el contador se recalculan, y aparece un aviso de éxito con `role="status"` **[texto provisional: «Movido a favoritos.»]**.

**RF-15 · Relacionados (P6, DOM6).** **`GET /api/productos/{id}/relacionados`**:
- Son productos **visibles** de la **misma categoría** y de **otra marca** (RN-08). Excluye el propio producto y cualquiera de su misma marca.
- Se ordenan por novedad, desempatando por `id`, y se devuelven **4 como máximo [provisional]**.
- **Si no hay ninguno (E-09)**, se devuelve la lista vacía y **la sección se oculta** en la ficha.
- **U-15 · «Productos relacionados de otras marcas»** en la ficha: tarjetas con imagen, nombre, **marca** y «desde», que **llevan a su ficha**.
- **Los relacionados no se guardan:** se calculan cada vez.

## 11. Pantallas del listado (W-A1-2 y W-A1-3)

**`/catalogo` (W-A1-2, estado I-02).** Amplía lo que ya hay:
- **U-04 · Búsqueda por texto:** campo con la etiqueta **«Buscar»** y el texto de ejemplo «Escribe un nombre…». Valida la longitud y **filtra al enviar**, no a cada tecla.
- **U-05 · Filtros:**
  - **Marca, Categoría, Talla y Color**, con casillas y el recuento de cada opción.
  - **Precio**, con los campos «Desde» y «Hasta», sus etiquetas y el error asociado.
  - Se aplican y **se muestran como chips que se pueden quitar**, por ejemplo «Marca B ✕», «Talla 42 ✕» o «Precio 20–100 €».
- **U-06 · Orden y contador:** «{N} resultados» y **«Ordenar: Novedad ▾»**, con las opciones Novedad, Precio: menor a mayor, Precio: mayor a menor y Nombre. Cambiar el orden **no quita los filtros**.
- **U-07 · Rejilla de productos:** imagen, nombre, **marca** y «desde». Cada tarjeta lleva a la ficha. **Las tarjetas son idénticas para todas las marcas** (RNF-47).
- **U-08 · Paginación:** «Página {p} de {n}» y el botón **«Cargar más»**, que **añade** el siguiente bloque.
  - Al cargar, **el foco pasa al primer producto nuevo** y se anuncia «Se han cargado {k} productos más» con `role="status"` **[provisional]**.
  - En la última página no aparece «Cargar más».
- **Todo el estado va en la URL** (filtros, `q`, `orden` y `pagina`), para poder compartir y recargar la página. Si recargas con `pagina=3`, se cargan las páginas 1 a 3.
- Estados **de carga** y **de error** (E-07: «No hemos podido cargar el catálogo. Inténtalo de nuevo.», con «Reintentar» y sin datos a medias).

**Sin resultados (W-A1-3, estados I-03 e I-08; E-01; CA-17):**
- **U-09:** aviso con icono «i» y el texto **«No hay resultados con estos filtros.»**. Si hay texto de búsqueda, añade debajo «Ningún producto cumple «{q}» con los filtros activos.».
- **Los filtros siguen activos y visibles** como chips que se pueden quitar.
- Botón **«Quitar todos los filtros»** (CA-17 dice «Quitar filtros»).

**Accesibilidad y adaptación:**
- **Responsive (RNF-37, I-08):** en móvil, los filtros van en un **panel plegable** y la rejilla tiene una o dos columnas. Tiene que funcionar desde 360 px.
- **Teclado (RNF-39):** se pueden usar con el teclado los filtros, las tarjetas, la paginación y los favoritos. El foco tiene que verse siempre.
- **Imágenes (RNF-41):** todas llevan texto alternativo. Si una no carga, se aplica E-06.
- **Formularios (RNF-42):** la búsqueda y el rango de precio llevan su etiqueta y su error asociado.
- **Estado del sistema (RNF-48):** carga, vacío y error se anuncian a los lectores de pantalla.
- **Imágenes optimizadas (RNF-08):** SVG ligeros, `loading="lazy"` en el listado, `width` y `height` fijos y caché.
- **Contraste (RNF-40).** Precios en formato español. Pie con el aviso de proyecto académico ficticio. Nada de marcas reales (RNF-33) ni de trackers.

**Mensajes**, con el texto exacto:

| Código | Tipo | Mensaje | Acción |
|---|---|---|---|
| E-01 | Aviso | No hay resultados con estos filtros. | Quitar filtros |
| E-02 | Error | No hemos encontrado este producto. | Ir al catálogo |
| E-03 | Error | No hemos encontrado esta marca. | Ir al catálogo |
| E-04 | Aviso | Talla agotada. | Elegir otra talla |
| E-05 | Error | El precio máximo no puede ser menor que el mínimo. | Corregir el rango |
| E-06 | Aviso | Imagen no disponible (texto alternativo mostrado). | Ninguna |
| E-07 | Error | No hemos podido cargar el catálogo. Inténtalo de nuevo. | Reintentar |
| E-08 | Aviso | Inicia sesión para guardar favoritos. | Iniciar sesión |

## 12. Criterios de aceptación

**Aprobados (obligatorios):** CA-16, CA-17 y CA-18 (apartado 5).

**Propuestos** (pendientes de aprobación; úsalos como base de las pruebas):
- **CA-A1-10 · Filtros combinados.** Dado el catálogo, cuando filtro por Calzado y talla 42, entonces solo aparecen productos de Calzado que tienen una variante 42. Si además elijo dos marcas, aparecen las dos (O).
- **CA-A1-11 · Rango de precio.** Si pongo «Desde 50» y «Hasta 20», veo E-05 junto al campo y no cambian los resultados. Con 20 a 100, solo aparecen productos con alguna variante en ese rango.
- **CA-A1-12 · Búsqueda.** «chaqueta», «Chaqueta» y «CHAQUETÁ» dan los mismos resultados. Un texto de 101 caracteres da E-05. «%» no actúa como comodín.
- **CA-A1-13 · Orden.** Con «Precio: menor a mayor», el «desde» de cada tarjeta es mayor o igual que el de la anterior. Al cambiar de orden, los filtros siguen activos.
- **CA-A1-14 · Paginación.** Con 24 productos visibles y un tamaño de 12, «Cargar más» añade 12 sin repetir ninguno y después desaparece.
- **CA-A1-15 · Disponibilidad.** Al elegir una talla con 6 unidades, la ficha muestra «quedan 6 unidades».
- **CA-A1-16 · Inicio.** El inicio muestra todas las marcas activas con productos y los destacados visibles. No aparece ninguna marca dada de baja.
- **CA-A1-17 · Página de marca.** Solo aparecen productos de esa marca, con su identidad. Una marca dada de baja o que no existe da «No hemos encontrado esta marca.».
- **CA-A1-18 · Favoritos.** Con sesión, guardar dos veces el mismo producto deja un solo favorito. Quitarlo lo borra. Sin sesión, aparece E-08 y no se guarda nada.
- **CA-A1-19 · Mover a favoritos.** Con sesión, la línea pasa a favoritos y desaparece del carrito. Sin sesión, aparece E-08 y la línea sigue en el carrito.
- **CA-A1-20 · Relacionados.** Todos los relacionados son de la misma categoría y de otra marca. Si no hay ninguno, la sección no aparece.

## 13. Pruebas (Vitest y Supertest)

Pon en cada prueba, en el nombre o en un comentario, el criterio o la regla que comprueba (por ejemplo `// CA-17 · A1·RN-03`). Usa la base de datos de pruebas con la semilla cargada y **agentes de Supertest** para el invitado y para el cliente.

- **No escribas cifras a mano.** Calcula lo esperado a partir de los datos y localiza los casos especiales por sus **UUID documentados**. Los productos o las marcas que necesites solo para una prueba (por ejemplo, una marca de baja para CA-16) créalos dentro de la prueba y bórralos al terminar.
- **API:** CA-16, CA-17, CA-18 y de CA-A1-10 a CA-A1-20.
- **CA-16 en todas las vistas:** una marca dada de baja no aparece en el listado, la búsqueda, el inicio, la página de marca, los relacionados ni los favoritos.
- **Seguridad:**
  - `q` y los demás parámetros con texto de inyección SQL devuelven 400 o 200 sin romper nada (RNF-21);
  - `q` con `<script>` se muestra escapado (RNF-22).
- **Paginación estable:** al recorrer todas las páginas con cualquier orden, cada producto visible aparece exactamente una vez.
- **Compatibilidad:** las respuestas de Fase 1 de `/api/productos` y `/api/productos/{id}` siguen teniendo los mismos campos, porque solo se añaden campos nuevos.
- **Favoritos:** IN-02, idempotencia, que un usuario interno recibe E-01 y que la transacción de RF-33 hace todo o nada.
- **Reinicio:** tras `reiniciar`, FAVORITO queda vacío.
- **Interfaz:** escribe una **lista de comprobaciones manuales** en `docs/pruebas/catalogo-fase2-manual.md` con:
  - W-A1-1 a W-A1-6 y los estados I-01 a I-08;
  - los chips y la URL;
  - el foco tras «Cargar más»;
  - el panel plegable a 360 px;
  - el uso solo con el teclado;
  - el contraste del color de marca;
  - «♡ Favorito» en el carrito.
- **Lo que ya existía:** todas las pruebas de los demás bloques siguen pasando.

## 14. Documentación

- **`docs/api/catalogo.md`:** todos los parámetros, las facetas, la ficha ampliada, `/inicio`, `/marcas/{id}`, `/relacionados`, `/favoritos` y la ruta de RF-33, con ejemplos y errores.
- **README:** el recorrido de la demo, que es inicio → marca → catálogo con filtros y búsqueda → ficha con disponibilidad y condiciones → favorito → relacionados → carrito → mover a favoritos.
- **Resumen final del proyecto:** añade al README una tabla con **los 84 requisitos funcionales**, indicando para cada uno su bloque, su fase, en qué módulo y ruta o pantalla está, y con qué pruebas se comprueba. Es la trazabilidad final de la implementación. Saca los datos del código y de las pruebas, **no los inventes**. Si encuentras algún requisito sin implementar o sin probar, márcalo así.
- **Comentarios breves** en el código, con el requisito y la regla (por ejemplo `// RF-07 · A1·RN-03 · AD-02`).

## 15. Cómo trabajar y qué me entregas

1. Primero el **plan corto** del apartado 3. Espera mi visto bueno.
2. Después, en el orden del apartado 2, con un commit al terminar cada grupo:
   1. ficha (RF-11, RF-12 y RF-18), con sus pruebas;
   2. filtros, búsqueda, orden y paginación (RF-04 a RF-09 y RF-13), con las facetas, los índices, las pantallas W-A1-2 y W-A1-3 y sus pruebas;
   3. inicio y página de marca (RF-16 y RF-17), con sus pantallas y pruebas;
   4. favoritos (RF-14), mover a favoritos (RF-33) y relacionados (RF-15), con sus pantallas y pruebas;
   5. comprobaciones manuales;
   6. documentación y tabla final de los 84 requisitos.
3. **Al terminar, dame:**
   - El recorrido de la demo en el navegador, paso a paso.
   - El resultado de las pruebas: cuántas pasan, contando las de todos los bloques.
   - Una descripción o captura de W-A1-1 a W-A1-6, en móvil y en escritorio.
   - La **tabla de los 84 requisitos** con su estado.
   - **La lista de decisiones y huecos del diseño**, con el formato «el documento no dice X; he hecho Y». Como mínimo tiene que incluir:
     - cómo se combinan los filtros de variante y que la talla ignora el stock;
     - la búsqueda sin tildes y sin extensiones, y su longitud máxima;
     - los valores de orden;
     - el tamaño de página de 12 y el máximo de 48;
     - las facetas dentro del listado;
     - que el stock solo se ve en la ficha;
     - el texto de condiciones no disponibles;
     - los 8 destacados y el enlace a todo el catálogo;
     - la ruta `/marcas/{id}` frente a `/marca`;
     - el nombre de la marca como enlace;
     - los favoritos ocultos cuando el producto deja de verse;
     - E-01 para usuarios internos en favoritos;
     - RF-33 sin sesión, que manda S-A1-02;
     - el texto «Movido a favoritos.»;
     - los 4 relacionados como máximo;
     - si la semilla tiene suficiente variedad (RA-02).

## 16. Reglas generales

- Lenguaje claro, de estudiante, sin relleno. Comentarios breves.
- Solo datos sintéticos. No inventes requisitos ni reglas. No cambies los documentos de diseño.
- Pregúntame **solo si algo te bloquea de verdad**. Si no, aplica la decisión por defecto de este prompt y apúntala en la lista de decisiones.

---

# ANEXO · Bloque A1 completo: ficha, requisitos y las 4 vistas

Este anexo recoge **todo** lo que dice el documento «Bloque A1 · Catálogo y navegación · 4 vistas» del Hito 3 (v0, 9 de noviembre de 2026), pasado a texto. Los apartados 1 a 16 de arriba dicen **qué hacer ahora (Fase 2 + RF-33)**. Este anexo es la **referencia completa**. Si el anexo y los apartados de arriba no dicen lo mismo, **mandan los de arriba**, porque recogen los criterios aprobados y las decisiones de los bloques anteriores. Apunta la diferencia.

## A.0 Ficha del bloque

- **Qué cubre:** cómo la persona descubre productos de todas las marcas del grupo en un único catálogo: ver, filtrar, buscar, ordenar, abrir la ficha, conocer la marca y guardar favoritos, sabiendo siempre de qué marca es cada producto.
- **Versión:** v0 (primera versión, borrador de baja fidelidad), 9 de noviembre de 2026. Responsable: Alberto Guerrero.
- **Bloque funcional:** A1 · Catálogo y navegación. Tiene 18 requisitos: 4 de Fase 1 y 14 de Fase 2.
- **Necesidades enlazadas:** N-01, N-03 y N-05. 4 de los 18 requisitos están enlazados; 1 es de soporte y 13 de conveniencia (matriz v1.2).
- **Criterios de aceptación:** el anexo dice «Ninguno definido para este bloque». **Después se aprobaron CA-16, CA-17 y CA-18** (apartado 9.5 del documento de diseño v1.2 y landing).
- **Historia de usuario:** pendiente de enlazar desde Asana.
- **Fuentes:** backlog de requisitos (Hito 2), landing documental, vistas de RF-36 (modelo maestro) y Clase 14.
- **Relación con RF-36:** este bloque va antes de RF-36. Desde la ficha sale la acción «Añadir al carrito» (bloque A2). RF-36 solo lee de aquí el precio y el stock vigentes.

## A.1 Requisitos del bloque y trazabilidad

| RF | Requisito | Fase | Necesidad | Criterio | Proceso | Entidades | Componente | Pantalla |
|---|---|---|---|---|---|---|---|---|
| RF-01 | El sistema muestra un catálogo unificado con productos de todas las marcas del grupo | Fase 1 | N-01 | (CA-16) | P1 | PRODUCTO, MARCA, VARIANTE, IMAGEN | DOM1 | W-A1-2 |
| RF-02 | Cada producto indica a qué marca pertenece | Fase 1 | Conveniencia | (CA-16) | P1 | PRODUCTO, MARCA, VARIANTE, IMAGEN | DOM1 | W-A1-2 |
| RF-03 | Se puede filtrar el catálogo por marca | Fase 1 | Conveniencia | (CA-17) | P2 | PRODUCTO, VARIANTE, CATEGORIA, MARCA | DOM2 | W-A1-2 |
| RF-04 | Se puede filtrar por categoría (prendas, calzado, accesorios…) | Fase 2 | Conveniencia | (CA-17) | P2 | ídem RF-03 | DOM2 | W-A1-2 |
| RF-05 | Se puede filtrar por talla | Fase 2 | Conveniencia | (CA-17) | P2 | ídem | DOM2 | W-A1-2 |
| RF-06 | Se puede filtrar por color | Fase 2 | Conveniencia | (CA-17) | P2 | ídem | DOM2 | W-A1-2 |
| RF-07 | Se puede filtrar por rango de precio | Fase 2 | Conveniencia | (CA-17) | P2 | ídem | DOM2 | W-A1-2 |
| RF-08 | Se puede buscar por texto | Fase 2 | Conveniencia | (CA-17) | P2 | ídem | DOM2 | W-A1-2, W-A1-3 |
| RF-09 | Se puede ordenar por precio, novedad o nombre | Fase 2 | Conveniencia | — | P2 | ídem | DOM2 | W-A1-2 |
| RF-10 | Existe una ficha de producto con descripción, imágenes sintéticas, precio y tallas | Fase 1 | Conveniencia | (CA-18) | P3 | PRODUCTO, VARIANTE, IMAGEN, CONDICION_MARCA, MARCA | DOM3 | W-A1-4 |
| RF-11 | La ficha muestra la disponibilidad por talla | Fase 2 | Conveniencia | (CA-18) | P3 | ídem RF-10 | DOM3 | W-A1-4 |
| RF-12 | La ficha muestra el plazo de entrega estimado de la marca | Fase 2 | N-03 | (CA-18) | P3 | ídem RF-10 | DOM3 | W-A1-4 |
| RF-13 | El catálogo se pagina o carga por bloques | Fase 2 | Soporte | — | P1 | PRODUCTO, MARCA, VARIANTE, IMAGEN | DOM1 | W-A1-2 |
| RF-14 | Se pueden marcar productos como favoritos | Fase 2 | Conveniencia | — | P5 | FAVORITO, PRODUCTO, CLIENTE | DOM5 | W-A1-4, W-A1-6 |
| RF-15 | Se muestran productos relacionados de otras marcas del grupo (demanda cruzada) | Fase 2 | Conveniencia | — | P6 | PRODUCTO, CATEGORIA, MARCA | DOM6 | W-A1-4 |
| RF-16 | Existe una página de inicio con marcas y destacados | Fase 2 | Conveniencia | — | P1 | PRODUCTO, MARCA, VARIANTE, IMAGEN | DOM1 | W-A1-1 |
| RF-17 | Existe una página por marca con su identidad sintética y su catálogo | Fase 2 | N-05 (indirecta) | — | P4 | MARCA, PRODUCTO, CONDICION_MARCA | DOM4 | W-A1-5 |
| RF-18 | Se muestran las condiciones de cada marca (envío, devolución) en la ficha | Fase 2 | N-05 | (CA-18) | P3 | ídem RF-10 | DOM3 | W-A1-4 |

Los criterios entre paréntesis son los que se aprobaron después del anexo.

## A.2 Vista 1 de 4 · Procesos (DFD)

El bloque A1 es casi solo de lectura: convierte el catálogo sintético en listados, fichas y páginas de marca. Lo único que escribe son los favoritos. El catálogo se carga y se mantiene desde A6 y A7.

**Contexto (nivel 0).**
- La **Gestión de datos (bloques A6 y A7)** aporta marcas, productos, stock y condiciones.
- El **Cliente** envía página, búsqueda, filtros, orden, producto o marca elegidos y favorito. Recibe el catálogo unificado, la ficha, la página de marca, los relacionados y los favoritos.
- Al **Carrito (bloque A2)** se le entrega la variante elegida para añadir.

El catálogo se alimenta desde fuera del bloque; aquí solo se consulta.

**DFD de nivel 1.** Seis procesos, cinco almacenes y un externo.
- **Almacenes:** D1 Catálogo, D2 Stock por variante, D3 Condiciones de marca, D4 Favoritos y D5 Cliente y sesión.
- **Solo P5 escribe**, en D4. D1, D2 y D3 se escriben en A6 y A7.

**Especificación de procesos**

| ID | Proceso | RF | Entrada | Transformación | Salida | Reglas y excepciones |
|---|---|---|---|---|---|---|
| P1 | Consultar catálogo unificado | RF-01, RF-02, RF-13, RF-16 | F1, F2 | Reúne productos de todas las marcas activas con su marca, los pagina y compone el inicio con marcas y destacados | F3 | RN-01, RN-02, RN-05, RN-09; E-07 |
| P2 | Filtrar, buscar y ordenar | RF-03 a RF-09 | F4, F5 | Valida los criterios y aplica sobre el catálogo filtros combinados, búsqueda por texto y orden | F6 | RN-03, RN-04; E-01, E-05 |
| P3 | Mostrar ficha de producto | RF-10, RF-11, RF-12, RF-18 | F7 a F10 | Compone la ficha con descripción, imágenes, precio, tallas con disponibilidad, plazo y condiciones de la marca | F11, F19 | RN-06, RN-07; E-02, E-04, E-06 |
| P4 | Mostrar página de marca | RF-17 | F12, F13 | Muestra la identidad sintética de la marca y su catálogo | F14 | RN-02, RN-09; E-03 |
| P5 | Gestionar favoritos | RF-14 | F15, F16 | Crea o borra el favorito de la persona identificada y devuelve su lista | F17, F18 | E-08 |
| P6 | Proponer relacionados | RF-15 | F19, F20 | Busca productos de la misma categoría y de otra marca del grupo | F21 | RN-08; E-09 |

**Diccionario de flujos**

| Flujo | De → A | Contenido | Tipo |
|---|---|---|---|
| F1 | Cliente → P1 | Inicio o catálogo, número de página | Petición |
| F2 | D1 Catálogo → P1 | Marcas, productos destacados y productos con su marca | Lee |
| F3 | P1 → Cliente | Productos paginados con la marca de cada uno | Respuesta |
| F4 | Cliente → P2 | Marca, categoría, talla, color, rango de precio, texto y orden | Petición |
| F5 | D1 Catálogo → P2 | Productos con sus atributos filtrables | Lee |
| F6 | P2 → Cliente | Productos que cumplen los criterios, o E-01 | Respuesta |
| F7 | Cliente → P3 | Identificador de producto | Petición |
| F8 | D1 Catálogo → P3 | Descripción, imágenes sintéticas, precio y tallas | Lee |
| F9 | D2 Stock por variante → P3 | Unidades por variante | Lee |
| F10 | D3 Condiciones de marca → P3 | Plazo estimado, envío y devolución de la marca | Lee |
| F11 | P3 → Cliente | Ficha con tallas, disponibilidad y condiciones | Respuesta |
| F12 | Cliente → P4 | Identificador de marca | Petición |
| F13 | D1 Catálogo → P4 | Identidad sintética y productos de la marca | Lee |
| F14 | P4 → Cliente | Identidad y catálogo de la marca | Respuesta |
| F15 | Cliente → P5 | Producto y acción | Petición |
| F16 | D5 Cliente y sesión → P5 | Cliente o sesión que actúa | Lee |
| F17 | P5 → D4 Favoritos | Cliente y producto | Escribe |
| F18 | P5 → Cliente | Lista de favoritos o E-08 | Respuesta |
| F19 | P3 → P6 | Producto que se está viendo | Dato |
| F20 | D1 Catálogo → P6 | Productos de la misma categoría y de otra marca | Lee |
| F21 | P6 → Cliente | Lista de productos relacionados | Respuesta |

**Flujo principal**
1. El cliente abre el inicio o el catálogo (F1). P1 lee las marcas y los productos (F2) y muestra el catálogo unificado (F3).
2. El cliente aplica filtros, texto u orden (F4). P2 devuelve los productos que cumplen los criterios (F6) o el aviso de que no hay resultados.
3. El cliente abre un producto (F7). P3 compone la ficha con imágenes, tallas, disponibilidad y condiciones (F8 a F11).
4. P6 propone productos relacionados de otras marcas (F19 a F21).
5. Si quiere, el cliente abre la página de una marca (F12 a F14) o guarda el producto en favoritos (F15 a F18).
6. Desde la ficha, elige talla y lo añade al carrito (bloque A2).

**Excepciones**

| ID | Situación | Respuesta del sistema | Estado en que queda | RF / RNF |
|---|---|---|---|---|
| E-01 | Ningún producto cumple los filtros | Muestra «No hay resultados» con los filtros activos y la opción de quitarlos | Filtros activos; catálogo intacto | RF-03 a RF-08 · RNF-48 |
| E-02 | El producto no existe o se ha retirado | Muestra «Producto no encontrado» con un enlace al catálogo | Sin cambios | RF-10 · RNF-16 |
| E-03 | La marca no existe o está dada de baja | Muestra «Marca no encontrada» con un enlace al catálogo | Sin cambios | RF-17 · RNF-16 |
| E-04 | Una talla no tiene stock | La talla aparece como «Agotada» y no se puede elegir; para añadir hace falta una talla disponible | Ficha usable | RF-11 · RNF-48 |
| E-05 | Criterios no válidos (rango de precio invertido, texto demasiado largo) | No ejecuta la consulta y muestra la validación junto al campo | Siguen visibles los resultados anteriores | RF-07, RF-08 · RNF-20, RNF-42 |
| E-06 | Imagen no disponible | Muestra un marcador con el texto alternativo | Ficha completa | RF-10 · RNF-41 |
| E-07 | Fallo al cargar el catálogo | Muestra un mensaje con «Reintentar» | Sin datos a medias | RF-01 · RNF-16 |
| E-08 | Favoritos sin sesión iniciada | Pide iniciar sesión para guardar favoritos | Sin cambios | RF-14 · RF-74 |
| E-09 | No hay relacionados de otras marcas | Oculta la sección de relacionados | Ficha completa | RF-15 |

**Reglas de negocio**

| ID | Regla | Origen |
|---|---|---|
| RN-01 | Todo producto pertenece a una sola marca y la muestra siempre | RF-02 |
| RN-02 | El catálogo unificado no muestra productos de marcas dadas de baja ni productos sin variantes | RF-01 |
| RN-03 | Los filtros distintos se combinan con Y; varias opciones del mismo filtro, con O (propuesto) | RF-03 a RF-07 |
| RN-04 | Orden por defecto: novedad (propuesto); orden alternativo por precio y por nombre | RF-09 |
| RN-05 | El catálogo se pagina o se carga por bloques; el tamaño del bloque queda por definir (UPD) | RF-13 · RNF-07 |
| RN-06 | El listado muestra el precio «desde» de la variante más barata; la ficha, el de la variante elegida | RF-10 |
| RN-07 | Una talla está disponible si su variante tiene stock mayor que cero | RF-11 |
| RN-08 | Son relacionados los productos de la misma categoría y de otra marca (propuesto) | RF-15 |
| RN-09 | Marcas, productos e imágenes son sintéticos; no se usan marcas ni imágenes reales | RNF-33 |

## A.3 Vista 2 de 4 · Datos (DER)

El catálogo se modela a partir del producto y la variante. La marca es una relación del producto, no un catálogo aparte. Las condiciones y los favoritos dependen de la marca y del cliente. PRODUCTO y VARIANTE son el núcleo. Los relacionados no se guardan: se calculan (RN-08).

**Relaciones del diagrama:**
- MARCA ofrece PRODUCTOS y define CONDICION_MARCA.
- CATEGORIA clasifica PRODUCTOS.
- PRODUCTO tiene VARIANTES, está ilustrado por IMAGENES y es guardado en FAVORITO.
- CLIENTE guarda FAVORITOS.

**Entidades y atributos**

| Entidad | Qué representa | Atributos | Origen |
|---|---|---|---|
| MARCA | Marca del grupo (sintética) | `id` uuid PK · `nombre` string UK · `descripcion` string · `identidad` string (color y lema sintéticos) · `activa` bool | Propia del bloque; se escribe en A6 |
| CATEGORIA | Familia de producto (prendas, calzado, accesorios…) | `id` uuid PK · `nombre` string UK | Propia del bloque |
| PRODUCTO | Artículo de una marca | `id` uuid PK · `marca_id` uuid FK · `categoria_id` uuid FK · `nombre` string · `descripcion` string · `destacado` bool · `activo` bool · `creado_en` datetime | Propia del bloque |
| VARIANTE | Combinación de producto, talla y color, con precio y stock | `id` uuid PK · `producto_id` uuid FK · `talla` string · `color` string · `precio` decimal · `stock` int | Propia del bloque |
| IMAGEN | Imagen sintética de un producto | `id` uuid PK · `producto_id` uuid FK · `ruta` string · `texto_alternativo` string (obligatorio, RNF-41) · `orden` int | Propia del bloque |
| CONDICION_MARCA | Envío, plazo y devolución de una marca | `id` uuid PK · `marca_id` uuid FK · `coste_envio` decimal · `plazo_dias_min` int · `plazo_dias_max` int · `politica_devolucion` string | Compartida: bloque A6 |
| FAVORITO | Producto guardado por una persona | `id` uuid PK · `cliente_id` uuid FK · `producto_id` uuid FK · `creado_en` datetime | Propia del bloque |
| CLIENTE | Persona compradora | `id` uuid PK · `nombre` string | Compartida: bloque A5 |

**Relaciones y cardinalidades**

| Relación | Cardinalidad | Regla |
|---|---|---|
| MARCA — PRODUCTO | 1 a 0..n | Cada producto pertenece a una sola marca (RN-01) |
| CATEGORIA — PRODUCTO | 1 a 0..n | Todo producto tiene categoría |
| PRODUCTO — VARIANTE | 1 a 1..n | Un producto sin variantes no se publica (RN-02) |
| PRODUCTO — IMAGEN | 1 a 0..n | Con texto alternativo obligatorio |
| MARCA — CONDICION_MARCA | 1 a 1 | Una marca tiene un único conjunto de condiciones |
| CLIENTE — FAVORITO | 1 a 0..n | Sin duplicados cliente-producto |
| PRODUCTO — FAVORITO | 1 a 0..n | — |

**Operaciones por proceso (CRUD).** C crear · R leer · U actualizar · D borrar.

| Proceso | Operaciones |
|---|---|
| P1 Consultar catálogo unificado | MARCA R · PRODUCTO R · VARIANTE R · IMAGEN R |
| P2 Filtrar, buscar y ordenar | MARCA R · CATEGORIA R · PRODUCTO R · VARIANTE R |
| P3 Mostrar ficha de producto | MARCA R · PRODUCTO R · VARIANTE R · IMAGEN R · CONDICION_MARCA R |
| P4 Mostrar página de marca | MARCA R · PRODUCTO R · CONDICION_MARCA R |
| P5 Gestionar favoritos | PRODUCTO R · FAVORITO CRD · CLIENTE R |
| P6 Proponer relacionados | MARCA R · CATEGORIA R · PRODUCTO R |

**Reglas de integridad**

| ID | Regla | RNF |
|---|---|---|
| IN-01 | `PRODUCTO.marca_id` y `categoria_id` son claves foráneas obligatorias | RNF-78 |
| IN-02 | Restricción única (`cliente_id`, `producto_id`) en FAVORITO | RNF-78 |
| IN-03 | `IMAGEN.texto_alternativo` no puede estar vacío | RNF-41 |
| IN-04 | `VARIANTE.precio` y `stock`: decimal exacto y entero no negativo | RNF-76 |
| IN-05 | Índices en `marca_id`, `categoria_id` y `precio` para las consultas del catálogo | RNF-06 |

## A.4 Vista 3 de 4 · Arquitectura

Un módulo Catálogo con seis servicios pequeños detrás de la API HTTP. Todo es de lectura salvo los favoritos, lo que simplifica la consistencia (RNF-54, RNF-55). Los componentes, con su capa, su responsabilidad, sus RF y sus RNF, son los de la tabla del apartado 4 de arriba, que reproduce la del anexo.

**Endpoints propuestos.** Son rutas para discutir, no un contrato cerrado. El diseño detallado de la API se deja para la implementación.

| Método | Ruta | Finalidad | RF |
|---|---|---|---|
| GET | `/api/inicio` | Marcas y productos destacados | RF-16 |
| GET | `/api/productos` | Catálogo unificado con parámetros de marca, categoría, talla, color, precio, texto, orden y página | RF-01 a RF-09, RF-13 |
| GET | `/api/productos/{id}` | Ficha con tallas, disponibilidad y condiciones | RF-10, RF-11, RF-12, RF-18 |
| GET | `/api/productos/{id}/relacionados` | Productos de otras marcas | RF-15 |
| GET | `/api/marcas/{id}` | Identidad y catálogo de una marca | RF-17 |
| GET | `/api/favoritos` | Lista de favoritos de la persona | RF-14 |
| PUT | `/api/favoritos/{productoId}` | Guarda un favorito | RF-14 |
| DELETE | `/api/favoritos/{productoId}` | Quita un favorito | RF-14 |

**Decisiones de diseño**

| ID | Decisión | Alternativa descartada | Justificación | RNF |
|---|---|---|---|---|
| AD-01 | Un único endpoint de listado con parámetros | Un endpoint por filtro | Una sola ruta cubre filtros, búsqueda, orden y paginación, y es coherente entre marcas | RNF-47, RNF-55 |
| AD-02 | Filtrar y ordenar en el servidor con consultas parametrizadas e índices | Descargar todo el catálogo y filtrar en el navegador | Mantiene acotado el tiempo de carga y evita la inyección | RNF-01, RNF-06, RNF-21 |
| AD-03 | La marca como atributo del producto en un catálogo único | Un catálogo por marca, fusionado en cada consulta | Añadir una marca no cambia el código y el filtro por marca es trivial | RNF-71, RNF-72 |
| AD-04 | Paginación por páginas con «Cargar más» | Desplazamiento infinito | Es accesible con teclado y estable; decisión por confirmar | RNF-39 |
| AD-05 | Búsqueda por texto simple sobre nombre y descripción | Motor de búsqueda externo | Suficiente para los datos de la demo; sin dependencias nuevas | RNF-53 |

**Riesgos de arquitectura**

| ID | Riesgo | Mitigación |
|---|---|---|
| RA-01 | Filtros combinados lentos | Índices (IN-05) y volumen de datos de demo acotado |
| RA-02 | Unos datos sintéticos poco variados hacen inútiles los filtros en la demo | Semilla con variedad de tallas, colores y precios (A7, RF-92) |
| RA-03 | La regla de relacionados da resultados pobres | Regla simple y revisable (RN-08), sin recomendador |
| RA-04 | Los favoritos dependen de las cuentas, que son de Fase 2 | Los favoritos también son de Fase 2; sin sesión se pide iniciarla (E-08) |

## A.5 Vista 4 de 4 · Interfaces

La persona pasa por el inicio, el listado con filtros, la ficha, la página de marca y los favoritos. Seis pantallas cubren los 18 requisitos. Las acciones de compra enlazan con el bloque A2.

**Navegación.** Todas las rutas parten del inicio o del listado y terminan en la ficha, desde la que se añade al carrito.
- Del **Inicio (W-A1-1)** se va al **Listado y filtros (W-A1-2)** o a la **Página de marca (W-A1-5)**.
- Del Listado, si no hay resultados, se va a **Sin resultados (W-A1-3)**, y con «Quitar filtros» se vuelve al Listado.
- Del Listado y de la Página de marca se va a la **Ficha de producto (W-A1-4)**.
- Desde la Ficha:
  - con «Añadir», al **Carrito (bloque A2)**;
  - con «favorito», a **Favoritos (W-A1-6)**;
  - con «relacionado», a otra Ficha.

**Inventario de estados**

| ID | Estado | Cuándo aparece | Qué cambia | RF |
|---|---|---|---|---|
| I-01 | Inicio | Primera visita | Marcas y destacados | RF-16 |
| I-02 | Listado | Catálogo con o sin filtros | Productos con su marca, filtros, orden y paginación | RF-01 a RF-09, RF-13 |
| I-03 | Sin resultados | E-01 | Mensaje, filtros activos y opción de quitarlos | RF-03 a RF-08 |
| I-04 | Ficha | Producto elegido | Imágenes, precio, tallas, disponibilidad y condiciones | RF-10, RF-11, RF-12, RF-18 |
| I-05 | Talla agotada | E-04 | Talla deshabilitada y marcada «agotada» | RF-11 |
| I-06 | Página de marca | Marca elegida | Identidad y catálogo de la marca | RF-17 |
| I-07 | Favoritos sin sesión | E-08 | Aviso para iniciar sesión | RF-14 |
| I-08 | Móvil | Ancho reducido (RNF-37) | Una columna; filtros en un panel plegable | RF-03 a RF-09 |

**Wireframes de baja fidelidad.** Los datos son inventados y están marcados como ejemplo: no aparecen marcas ni productos reales.

- **W-A1-1 · Inicio con marcas y destacados** (I-01; RF-16). Cabecera: «IndiConnect · Carrito (0)».
  - U-01: «Inicio · imagen sintética del grupo».
  - U-02: «Marcas del grupo», con Marca A, Marca B y Marca C.
  - U-03: «Destacados», con cuatro tarjetas: «Chaqueta ligera · Marca A · desde 89,90 €», «Zapatillas · Marca B · desde 49,95 €», «Camiseta básica · Marca C · desde 9,90 €» y «Bolso pequeño · Marca A · desde 39,90 €».
- **W-A1-2 · Listado con filtros, orden y paginación** (I-02; RF-01 a RF-09 y RF-13). Cada producto muestra su marca (RF-02). Cabecera: «IndiConnect · Carrito (0)».
  - U-04: «Buscar», con «Escribe un nombre…».
  - U-05: filtros.
    - Marca: Marca A, Marca B y Marca C.
    - Categoría: Prendas, Calzado y Accesorios.
    - Talla: S, M, L, 40 y 42.
    - Color: Negro, Azul y Beige.
    - Precio: Desde 20 € · Hasta 100 €.
  - U-06: «12 resultados · Ordenar: Novedad ▾».
  - U-07: rejilla con «Zapatillas · Marca B · desde 49,95 €», «Camiseta básica · Marca C · desde 9,90 €», «Bolso pequeño · Marca A · desde 39,90 €» y «Pantalón recto · Marca B · desde 34,90 €».
  - U-08: «Página 1 de 3 · Cargar más».
- **W-A1-3 · Sin resultados en móvil** (I-03 e I-08; RF-08). Cabecera: «IndiConnect · Carrito (0)».
  - U-09: «i No hay resultados. Ningún producto cumple «bolso azul» con los filtros activos.».
  - Chips: «Marca B ✕», «Talla 42 ✕» y «Precio 20–100 € ✕».
  - Botón «Quitar todos los filtros».
- **W-A1-4 · Ficha de producto** (I-04 e I-05; RF-10, RF-11, RF-12, RF-14, RF-15 y RF-18). Desde aquí se añade al carrito (bloque A2). Cabecera: «IndiConnect · Carrito (0)».
  - Imagen sintética «1 de 3».
  - U-10: «Chaqueta ligera · 89,90 € · Marca A · Prendas», con la descripción «Chaqueta ligera de entretiempo (descripción de ejemplo).».
  - U-11: tallas «S M L XL ✕ agotada», con «Disponible: quedan 6 unidades de la talla M.».
  - U-12: «Entrega y condiciones de Marca A · Plazo estimado 3 a 5 días · Envío 4,95 € · Devolución 30 días».
  - U-13: «Añadir al carrito».
  - U-14: «♡ Guardar en favoritos».
  - U-15: «Productos relacionados de otras marcas», con «Zapatillas · Marca B · desde 49,95 €», «Camiseta básica · Marca C · desde 9,90 €» y «Gorra · Marca C · desde 14,90 €».
- **W-A1-5 · Página de marca** (I-06; RF-17). Cabecera: «IndiConnect · Carrito (0)».
  - U-16: «Marca B · identidad sintética · Marca B · Calzado y prendas · Descripción de ejemplo de la marca.».
  - U-17: «Zapatillas · desde 49,95 €», «Pantalón recto · desde 34,90 €», «Sandalia · desde 24,90 €» y «Botín · desde 59,90 €», todos de la Marca B.
- **W-A1-6 · Favoritos** (I-07 y lista con sesión; RF-14). Cabecera: «IndiConnect · Carrito (0)».
  - U-18: «i Inicia sesión para guardar favoritos. Tus favoritos se guardan en tu cuenta de prueba.».
  - Con sesión iniciada, U-19: «Chaqueta ligera · Marca A · desde 89,90 €» y «Camiseta básica · Marca C · desde 9,90 €», con «Quitar de favoritos».

**Especificación de elementos**

| ID | Elemento | Qué muestra | Comportamiento | RF |
|---|---|---|---|---|
| U-01 | Cabecera de inicio | Imagen sintética del grupo | Solo lectura | RF-16 |
| U-02 | Acceso a marcas | Una opción por marca | Lleva a la página de la marca | RF-16, RF-17 |
| U-03 | Destacados | Productos con marca y precio «desde» | Lleva a la ficha | RF-16 |
| U-04 | Búsqueda por texto | Campo con etiqueta | Valida la longitud; filtra al enviar | RF-08 |
| U-05 | Filtros | Marca, categoría, talla, color y precio | Se aplican y se muestran como chips que se pueden quitar | RF-03 a RF-07 |
| U-06 | Orden y contador | Número de resultados y selector de orden | Cambia el orden sin perder los filtros | RF-09 |
| U-07 | Rejilla de productos | Imagen sintética, nombre, marca y precio | Cada tarjeta lleva a la ficha | RF-01, RF-02 |
| U-08 | Paginación | Página actual y «Cargar más» | Añade el siguiente bloque | RF-13 |
| U-09 | Aviso de sin resultados | Mensaje y filtros activos | Ofrece quitar los filtros | RF-03 a RF-08 |
| U-10 | Cabecera de ficha | Nombre, precio, marca y categoría | Solo lectura | RF-10 |
| U-11 | Selector de talla | Tallas con su disponibilidad | Las agotadas están deshabilitadas | RF-11 |
| U-12 | Entrega y condiciones | Plazo, envío y devolución de la marca | Solo lectura | RF-12, RF-18 |
| U-13 | Añadir al carrito | Acción principal | Exige talla; entrega la variante al bloque A2 | RF-10 |
| U-14 | Guardar en favoritos | Acción secundaria | Exige sesión (E-08) | RF-14 |
| U-15 | Relacionados | Productos de otras marcas | Llevan a su ficha | RF-15 |
| U-16 | Cabecera de marca | Identidad sintética | Solo lectura | RF-17 |
| U-17 | Catálogo de la marca | Productos de la marca | Llevan a la ficha | RF-17 |
| U-18 | Aviso de sesión | Mensaje informativo | Enlaza al inicio de sesión (bloque A5) | RF-14 |
| U-19 | Lista de favoritos | Productos guardados | Permite quitarlos | RF-14 |

**Catálogo de mensajes.** Es el del apartado 11 de arriba (E-01 a E-08). Todos los mensajes dicen qué ha pasado, en qué estado queda el sistema y qué puede hacer la persona. Ninguno muestra detalles técnicos.

**Accesibilidad y adaptación**

| Requisito | Decisión de diseño |
|---|---|
| RNF-37 · Responsive | Filtros en un panel plegable en móvil; rejilla de una o dos columnas |
| RNF-39 · Teclado | Filtros, tarjetas, paginación y favoritos se pueden usar con teclado, con el foco visible |
| RNF-41 · Imágenes | Toda imagen sintética tiene texto alternativo (IN-03) |
| RNF-42 · Formularios | La búsqueda y el rango de precio tienen etiqueta y mensaje de error asociados |
| RNF-47 · Consistencia | Las tarjetas de producto son idénticas para todas las marcas |
| Estado sin color | La talla agotada se indica con texto y tachado, no solo con color |

## A.6 Requisitos no funcionales que condicionan el bloque

| RNF | Requisito | Fase | Cómo lo atiende el diseño |
|---|---|---|---|
| RNF-01 | El catálogo carga en un tiempo máximo (UPD) con datos de demo | Fase 1 | Filtrado en el servidor con índices y un volumen de demo acotado. Umbral por definir |
| RNF-06 | Las consultas del catálogo usan índices adecuados | Fase 2 | Índices por marca, categoría y precio (IN-05) |
| RNF-07 | El tamaño de las páginas se mantiene bajo un límite (UPD) | Fase 2 | Paginación por bloques de tamaño limitado |
| RNF-08 | Las imágenes sintéticas están optimizadas | Fase 2 | Imágenes sintéticas optimizadas (DATA4) |
| RNF-20 | Se validan y sanean todas las entradas del usuario | Fase 1 | La API valida todos los parámetros |
| RNF-21 | Se previene la inyección SQL (consultas parametrizadas) | Fase 1 | Consultas parametrizadas en los repositorios |
| RNF-33 | No se usan marcas, logos ni imágenes de empresas reales | Fase 1 | Solo marcas e imágenes sintéticas |
| RNF-37 | El diseño es responsive (móvil y escritorio) | Fase 1 | Wireframe móvil y panel de filtros plegable |
| RNF-39 | Toda la interfaz se puede usar solo con teclado | Fase 2 | Todo se puede manejar con teclado |
| RNF-41 | Las imágenes tienen texto alternativo | Fase 1 | Texto alternativo obligatorio |
| RNF-42 | Los formularios tienen etiquetas y mensajes de error asociados | Fase 1 | Etiquetas y errores asociados |
| RNF-47 | La interfaz es coherente entre marcas | Fase 1 | Tarjetas y fichas idénticas para todas las marcas |
| RNF-48 | Se muestra el estado del sistema (cargando, éxito, error) | Fase 1 | Estados de carga, vacío y error previstos |
| RNF-55 | Módulos separados para catálogo, carrito, pedidos y subpedidos | Fase 1 | Módulo Catálogo separado del carrito y los pedidos |
| RNF-71 | Se puede añadir una marca nueva sin cambiar el código del núcleo | Fase 2 | Una marca nueva son datos nuevos, sin cambiar el núcleo |
| RNF-78 | Los datos tienen integridad referencial en la base de datos | Fase 1 | Claves foráneas entre marca, producto y variante |

En el bloque también aparecen RNF-16, RNF-22, RNF-24 y RNF-53.

## A.7 Criterios de aceptación

El anexo v0 dice: «Este bloque no tiene criterios de aceptación definidos en la landing documental». **Después se aprobaron CA-16, CA-17 y CA-18**; su texto está en el apartado 5 de arriba.

## A.8 Supuestos y puntos pendientes

| ID | Supuesto o pendiente | Consecuencia si cambia |
|---|---|---|
| S-A1-01 | Los filtros distintos se combinan con Y y las opciones del mismo filtro con O | Cambian la consulta y el texto de los filtros |
| S-A1-02 | Los favoritos exigen cuenta de prueba (Fase 2); no hay favoritos de invitado | Si se quisieran de invitado, habría que guardarlos por sesión |
| S-A1-03 | Orden por defecto: novedad | Afecta a RF-09 y al orden de la portada |
| S-A1-04 | Relacionados = misma categoría y otra marca | RF-15 admite otras reglas (compra conjunta) si hay datos |
| S-A1-05 | Paginación con «Cargar más» y tamaño por definir | Afecta a RNF-07 |
| S-A1-06 | 4 de los 18 requisitos tienen necesidad enlazada (matriz v1.2); ninguno tenía criterio de aceptación (después se aprobaron CA-16 a CA-18) | Revisar los enlaces con el equipo; no se ha asignado ninguno por analogía |
| S-A1-07 | La categoría es un único nivel, sin subcategorías | Las subcategorías exigirían una relación recursiva |

## A.9 Control de calidad del anexo

- **Cumple:** los 18 requisitos están en la matriz con su proceso, entidad, componente y pantalla.
- **Cumple:** cada flujo del DFD conecta nodos definidos y está en el diccionario.
- **Cumple:** los diagramas se generan a partir de las mismas tablas que se muestran.
- **Cumple:** no se usan marcas, productos ni datos personales reales.
- **Pendiente:**
  - pruebas del diseño con personas;
  - revisión cruzada por alguien distinto del autor;
  - cerrar los supuestos;
  - medir el contraste en la implementación.

**Anexo del bloque A2 sobre RF-33** (resumen literal de lo que afecta):
- **RF-33:** «Se puede mover un artículo del carrito a favoritos». Fase 2, conveniencia.
- **Proceso P7 · Mover a favoritos:**
  - entra F20 (Cliente → P7: la línea del carrito elegida);
  - crea el favorito del producto y quita la línea del carrito;
  - salen F21 (P7 → D4 Favoritos: cliente o sesión, y producto) y F22 (P7 → D1 Carrito: línea eliminada).
  - Excepción: E-07.
- **CRUD:** LINEA_CARRITO D · PRODUCTO R · FAVORITO C.
- **DOM6 · Puerto de favoritos:** pide al módulo de favoritos que cree el favorito y retira la línea (RNF-55).
- **Ruta:** `POST /api/carrito/lineas/{id}/favorito`.
- **U-06 · Mover a favoritos:** acción secundaria de la línea; crea el favorito y quita la línea.
- **A2·E-07:** «No hemos podido guardar tu carrito. Lo que ves no ha cambiado.», con la acción «Reintentar».

Proyecto académico ficticio, sin ninguna relación con Inditex ni con ninguna otra empresa o marca real.
