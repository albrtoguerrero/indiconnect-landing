# Prompt maestro · IndiConnect · Datos de prueba (bloque A7)

> Este prompt lleva todo el contexto necesario: no te voy a poder pasar documentos después. Lo que aquí aparece está sacado del documento de diseño del Hito 3 (v1.2) y de sus anexos por bloque. Si algo no está aquí, no lo inventes: usa la decisión por defecto que indico o apúntalo en la lista de decisiones del final.

---

## 1. Quiénes somos y qué es el proyecto

Somos el grupo IndiConnect de la asignatura de Ingeniería del Software: Mikel Fernández, Lucía Guerra y Alberto Guerrero. Los roles Scrum son Mikel como Product Owner, Lucía como Scrum Master y Alberto como Developer. En el código, Mikel lleva el backend y Lucía el testing.

**IndiConnect** es un proyecto académico ficticio: una web que reúne en **un único catálogo, un único carrito y un único checkout** productos de varias marcas de un mismo grupo de moda. El mercado es España. Al pagar, el sistema crea **un pedido** y lo divide en **un subpedido por marca**. La confirmación es «todo o nada»: si una marca no confirma, no se crea ningún pedido.

Ya hemos programado el **login** (bloque A5: registro, sesión, recuperación, perfil y «Mis pedidos»). Ahora toca el **bloque A7 · Datos y soporte**, porque todo lo demás (catálogo, carrito, checkout y pedido) necesita datos.

## 2. Qué tienes que hacer

Programar los requisitos del bloque A7, que son todos de Fase 1:

| RF | Requisito | Proceso |
|---|---|---|
| **RF-92** | Existe un conjunto de datos sintéticos de marcas, productos y stock | P1 · Cargar datos sintéticos |
| **RF-93** | Se puede reiniciar la base de datos a su estado inicial | P2 · Reiniciar base de datos |
| **RF-95** | Se exponen endpoints internos para carrito, pedido y subpedidos | P3 · Exponer endpoints internos |

Sobre RF-95: las rutas concretas de carrito y pedido pertenecen a los bloques A2 y A4, que todavía no están programados (supuesto A7·S-A7-06). **Ahora solo haces la parte común:** la convención única de errores (DOM4) y la estructura de la API interna donde se colgarán esas rutas. No programes carrito ni pedidos.

## 3. Antes de escribir código: revisa el repositorio

1. Lee el README, `package.json`, `docker-compose.yml`, `.env.example`, la carpeta de migraciones y el módulo **Cuentas** del login.
2. **No rompas el login.** No cambies sus tablas, rutas ni pruebas. Si algo de este prompt choca con lo que ya existe, sigue lo que existe y apúntalo en la lista de decisiones.
3. Ejecuta las pruebas existentes antes de empezar y otra vez al terminar. Tienen que seguir pasando.
4. Trabaja en la rama **`feat/datos-prueba`**, creada desde `main`. No subas nada a `main`.
5. **Antes de programar**, enséñame un plan corto: qué tablas creas, dónde van los ficheros de la semilla y qué comandos habrá. Espera mi visto bueno.

## 4. Stack y arquitectura (ya decidido; no lo cambies)

- **Monolito modular** (RNF-54): un solo servidor dividido en módulos, cada uno con cuatro capas: presentación, API HTTP, dominio y datos.
- Interfaz web en **HTML, CSS y JavaScript**. **Node.js 22 LTS** con **Express**. **PostgreSQL** con **Docker** (`docker compose`) y el cliente **pg**.
- Pruebas con **Vitest** y **Supertest**. Las contraseñas se cifran con **`crypto.scrypt`**, con sal aleatoria por contraseña y comparación con `timingSafeEqual`. Si el login ya tiene una utilidad de credenciales, **reutilízala**.
- La configuración va en variables de entorno, separada del código (RNF-63), con un `.env.example`. Nunca subas secretos (RNF-27).
- **No instales otras dependencias** sin preguntarme.

Crea un módulo nuevo, **Datos de demostración**, con estos componentes del diseño:

| ID | Componente | Capa | Qué hace |
|---|---|---|---|
| UI1 | Comando de datos de demostración | Entrada | Carga y reinicia la semilla desde la línea de órdenes. Es la entrada principal (AD-05). |
| API1 | API interna | API HTTP | Rutas `/api/demo/...` y convención común de la API. |
| DOM1 | Cargador de semilla | Dominio | Inserta la semilla en una transacción y la registra. |
| DOM2 | Servicio de reinicio | Dominio | Comprueba el entorno, borra y recarga. |
| DOM3 | Verificador de entorno | Dominio | Decide por configuración si es entorno de demostración. |
| DOM4 | Convención de errores | Dominio | Formato único de error para toda la API. |
| DATA1 | Ficheros de semilla | Datos | Datos sintéticos versionados en el repositorio. |
| DATA2 | Base de datos | Datos | Todas las entidades. |
| DATA3 | Configuración de entorno | Datos | Variables de entorno. |

El componente UI2, un botón de reinicio en el panel del operador, es **opcional y no se hace ahora**.

## 5. Reglas del bloque A7 (obligatorias)

**Reglas de negocio**

- **RN-01.** La semilla es **determinista y está versionada**: cargarla da siempre los mismos datos. Usa UUID fijos escritos en los ficheros, no aleatorios.
- **RN-02.** Todos los datos son **sintéticos**: ni marcas, ni imágenes, ni personas reales (RNF-31 y RNF-33).
- **RN-03.** Reiniciar borra los datos transaccionales y de demo y vuelve a cargar la semilla. Exige **confirmación explícita**.
- **RN-04.** El reinicio solo está disponible en el **entorno de demostración** (RNF-63).
- **RN-05.** La carga y el reinicio son **transaccionales**: todo o nada (RNF-12).
- **RN-06.** La API valida todas las entradas y devuelve los errores con **un formato único** (RNF-16 y RNF-20).
- **RN-07.** Los endpoints internos cubren carrito, pedido y subpedidos. Los demás se rigen por su bloque.
- **RN-08.** La carga respeta el orden de integridad referencial: marcas antes que productos y productos antes que variantes (RNF-78).

**Reglas de integridad**

- **IN-01.** `SEMILLA.version` es única. Cada `CARGA_SEMILLA` cita una versión que existe.
- **IN-02.** Se inserta en orden de dependencias, para no violar claves foráneas.
- **IN-03.** Los datos se revisan para que no contengan marcas, nombres ni imágenes reales. Hazlo con una prueba automática.
- **IN-04.** Sin secretos. Las contraseñas de demo son de prueba y están en el repositorio como tales.
- **IN-05.** Los importes usan **tipo decimal exacto** (`NUMERIC(10,2)`), nunca coma flotante (RNF-76). En JavaScript, no hagas cuentas con `Number` sobre importes. Trabaja en céntimos enteros o con strings decimales.
- **IN-06.** El esquema va en migraciones, separado de la semilla. Sigue el sistema de migraciones que use el login.

**Excepciones**

| ID | Situación | Respuesta | Estado en que queda |
|---|---|---|---|
| E-01 | Reinicio fuera del entorno de demostración | Se rechaza sin tocar nada | Datos intactos |
| E-02 | La semilla es inconsistente o está corrupta | Se revierte la carga y se informa | Datos anteriores intactos |
| E-03 | Reinicio sin confirmación explícita | No se ejecuta | Datos intactos |
| E-04 | Fallo a mitad del reinicio | Reversión completa | Datos anteriores intactos |
| E-05 | Petición inválida a un endpoint | Error uniforme con código y mensaje, sin detalles técnicos | Sin cambios |
| E-06 | Recurso no encontrado | «No encontrado» | Sin cambios |
| E-07 | La versión de la semilla ya está aplicada | No duplica datos e informa | Datos intactos |

**Mensajes**, en el texto exacto del diseño:

| Código | Mensaje |
|---|---|
| OK-01 | Datos de demostración cargados. |
| OK-02 | La base de datos ha vuelto a su estado inicial. |
| E-01 | El reinicio solo está disponible en el entorno de demostración. |
| E-02 | No se ha podido cargar la semilla. Se ha revertido todo. |
| E-03 | Confirma que quieres borrar los datos de prueba. |
| E-04 | El reinicio ha fallado. Los datos anteriores siguen intactos. |
| E-05 | Petición no válida: revisa el campo indicado. |
| E-06 | No se ha encontrado el recurso. |
| E-07 | Esta versión de la semilla ya está cargada. |

Ningún mensaje muestra detalles técnicos: ni trazas, ni SQL, ni rutas de ficheros.

## 6. Modelo de datos que tienes que crear

Estas son las entidades que el diseño reparte entre bloques, con los atributos ya unidos. Crea las tablas que **no existan todavía**: no dupliques ni cambies las del login. Usa claves `uuid` y fechas `timestamptz`.

**Propias del bloque A7**

- **SEMILLA:** `id` PK, `version` string único, `descripcion`, `creada_en`.
- **CARGA_SEMILLA:** `id` PK, `semilla_id` FK, `modo` (`inicial` o `reinicio`), `resultado` (`correcto` o `revertido`), `aplicada_en`.

**Catálogo** (bloque A1; el bloque A6 escribe en MARCA)

- **MARCA:** `id` PK, `nombre` único, `descripcion`, `identidad` (color y lema sintéticos), `activa` bool, `alta_en`, `baja_en` (nulo).
- **CATEGORIA:** `id` PK, `nombre` único.
- **PRODUCTO:** `id` PK, `marca_id` FK, `categoria_id` FK, `nombre`, `descripcion`, `destacado` bool, `activo` bool, `creado_en`.
- **VARIANTE:** `id` PK, `producto_id` FK, `talla`, `color`, `precio` decimal, `stock` int ≥ 0.
- **IMAGEN:** `id` PK, `producto_id` FK, `ruta`, `texto_alternativo` (obligatorio, RNF-41), `orden` int.

**Condiciones y envíos** (bloques A1, A2, A3 y A6)

- **CONDICION_MARCA:** `id` PK, `marca_id` FK **única** (relación 1 a 1), `coste_envio` decimal, `plazo_dias_min`, `plazo_dias_max`, `politica_devolucion` texto.
- **METODO_ENVIO:** `id` PK, `marca_id` FK, `nombre`, `coste` decimal, `plazo_dias_min`, `plazo_dias_max`. Cada marca tiene al menos uno.
- **CONDICION_COMPRA:** `id` PK, `version` única, `texto`, `vigente` bool. Es del bloque A3 y el checkout la necesita. **Siémbrala** con una versión vigente.
- **COMISION_CONFIG:** `id` PK, `marca_id` FK (como mucho una por marca), `porcentaje` decimal entre 0 y 100 con dos decimales, `vigente_desde`.

**Usuarios internos** (bloque A6)

- **ROL:** `id` PK, `nombre` único (`cliente`, `marca`, `operador`).
- **USUARIO:** `id` PK, `correo` único, `hash_contrasena`, `rol_id` FK, `marca_id` FK (solo si el rol es `marca`), `activo` bool.

Sobre los roles: en el login se propuso, de forma provisional, un campo `rol` en CLIENTE. El diseño de A6 separa a los **clientes** (CLIENTE, bloque A5) de los **usuarios internos** de marca y operador (USUARIO + ROL). **Haz lo del diseño:** crea USUARIO y ROL para marca y operador, y no toques CLIENTE. Apunta en la lista de decisiones cómo encaja con el `rol` del login, para que el equipo lo resuelva.

**Tablas transaccionales que el reinicio debe vaciar** (bloques A2 a A6)

- CARRITO y LINEA_CARRITO (A2).
- CHECKOUT, DIRECCION, ENVIO_SELECCION e INTENTO_PAGO (A3).
- PEDIDO, SUBPEDIDO, LINEA_PEDIDO y RESERVA_STOCK (A4).
- HISTORIAL_ESTADO y FALLO_CONFIRMACION (A6).
- FAVORITO (A1).
- Del login: CLIENTE, SESION y TOKEN_RECUPERACION (A5).

**No crees ahora las tablas de A2, A3, A4 y A6:** las crearán esos bloques. El reinicio tiene que funcionar con las tablas que existan en cada momento. Usa una lista configurable de tablas transaccionales y **omite las que todavía no existan**.

## 7. Contenido de la semilla v1

El diseño solo dice que las cifras de ejemplo (3 marcas, 24 productos, 96 variantes y 5 usuarios) **no son una decisión** (A7·S-A7-04). El alcance del proyecto es de **4 marcas**. Usa esto, que es **provisional** y tiene que poder cambiarse en los ficheros sin tocar código.

**Marcas: 4 marcas ficticias.** El RNF-33 prohíbe usar nombres, logos o imágenes de empresas reales, y los nombres definitivos están pendientes con el profesor (D-08). Usa estos nombres provisionales, en orden alfabético para que las pruebas sean fáciles: **Aurora**, **Brisa**, **Cobalto** y **Duna**. Cada una lleva una descripción, una identidad (un color y un lema inventados) y `activa = true`.

**Categorías: 4.** Prendas superiores, Pantalones y faldas, Calzado y Accesorios.

**Productos: 6 por marca, 24 en total.** Nombres genéricos inventados, como «Camiseta básica de algodón». En cada marca:
- uno es `destacado = true`,
- hay al menos un producto de cada categoría.

**Variantes: de 3 a 5 por producto, unas 96.** Cada una es una combinación de talla y color, con precio y stock. Los precios llevan céntimos (por ejemplo 19,95 o 29,99), para probar los decimales. Todas las variantes de un mismo producto tienen el mismo precio, salvo un caso.

**Casos especiales.** Son obligatorios, porque los necesitan las pruebas de los criterios CA-01 a CA-07 y del flujo carrito → pedido → subpedidos (RNF-58 y RNF-59). Ponles un UUID fijo y documenta cuál es cada uno en el README de la semilla:
- Una variante con **stock 0**, agotada.
- Una variante con **stock 1**, la última unidad, para la prueba de concurrencia.
- Una variante con **stock 50 o más**, para probar el máximo por línea. La propuesta es un máximo de 10 unidades por línea, aunque esa regla es del carrito y no la programas tú.
- Un producto con **`activo = false`**, que no debe salir en el catálogo.
- Un producto con **una sola variante**.
- Un producto cuyas variantes tienen **precios distintos**.

**Imágenes: una o dos por producto.** Son SVG sencillos generados por un script, por ejemplo un rectángulo con el color de la variante y una silueta geométrica de la prenda, y se guardan en el repositorio. **Nunca son fotos ni logos reales.** Todas llevan texto alternativo descriptivo.

**Condiciones de cada marca.** Una CONDICION_MARCA por marca, con costes y plazos **distintos entre marcas**:
- coste de envío de 2,95 a 4,95 €,
- plazos de 2–4 días a 4–7 días,
- una política de devolución inventada distinta para cada una.

No hay envío gratis: la regla del Hito 2 es un coste de envío por cada marca presente en el carrito, sin envío gratis ni descuentos.

**Métodos de envío.** Cada marca tiene «Estándar» y, en al menos dos marcas, también «Exprés», más caro y más rápido.

**Comisiones.** Una COMISION_CONFIG por marca, con porcentajes distintos y al menos uno con decimales: 10,00, 12,00, 8,50 y 15,00.

**Condiciones de compra.** Una CONDICION_COMPRA `v1` vigente, con un texto sintético que diga claramente que es un proyecto académico ficticio.

**Usuarios internos: 5.**
- 1 `operador`.
- 1 usuario de rol `marca` por cada marca, con su `marca_id`.
- Los correos son del tipo `operador@indiconnect.test` y `marca.aurora@indiconnect.test`.

**Clientes de prueba: 2**, en la tabla CLIENTE del login, para la demo y las pruebas. Por ejemplo `cliente1@indiconnect.test`. Créalos **con el mismo servicio o utilidad de hash que usa el registro del login**, para que puedan iniciar sesión de verdad. Esto es **provisional**: el diseño solo siembra usuarios de marca y operador.

**Contraseñas de demo.** Una sola contraseña de prueba, documentada en el README como de prueba (IN-04). Tiene que cumplir la longitud mínima configurada en el login. **En la base de datos solo se guarda el hash.**

**Formato de los ficheros.** JSON (o un formato equivalente fácil de leer) en el repositorio, por ejemplo `datos/semilla/v1/`, con un fichero por entidad o por grupo. Añade un README corto que explique qué contiene cada fichero y la lista de casos especiales con sus UUID.

## 8. Comportamiento que hay que programar

### RF-92 · Cargar la semilla (P1)

1. Lee los ficheros de la versión indicada. Por defecto, la vigente, configurable.
2. **Valida la semilla antes de insertar**:
   - Claves foráneas que apunten a algo que existe.
   - Ningún producto sin variantes.
   - Stock ≥ 0.
   - Precios > 0 con dos decimales.
   - Comisión entre 0 y 100.
   - Texto alternativo en todas las imágenes.
   - Ningún nombre real (IN-03).

   Si algo falla → **E-02** y no se toca nada.
3. Si esa versión ya está aplicada → **E-07** y no se duplica nada (es idempotente).
4. Inserta **en una sola transacción y en orden de dependencias**: SEMILLA → MARCA y CATEGORIA → CONDICION_MARCA, METODO_ENVIO y COMISION_CONFIG → PRODUCTO → VARIANTE → IMAGEN → ROL → USUARIO → CLIENTE de prueba → CONDICION_COMPRA.
5. Registra una CARGA_SEMILLA con `modo = inicial` y `resultado = correcto`, y devuelve un resumen con cuántas filas se han cargado de cada tipo (OK-01).

### RF-93 · Reiniciar (P2)

1. **DOM3** comprueba que `APP_ENTORNO=demo` (o el nombre de variable que ya use el repositorio). Si no lo es → **E-01**. Por defecto, si la variable no existe, **no** es entorno de demostración.
2. Exige **confirmación explícita**. En el comando, `--confirmar`. En la API, `{"confirmar": true}` en el cuerpo. Sin ella → **E-03**.
3. En una **sola transacción**: vacía las tablas transaccionales que existan (ver el apartado 6) y los datos sembrados, y vuelve a cargar la versión vigente con DOM1.
4. Si algo falla a mitad → **reversión completa** (E-04). Ojo: el registro `resultado = revertido` tiene que guardarse **en otra transacción, después del rollback**, porque si no se pierde con él.
5. Si todo va bien, registra una CARGA_SEMILLA con `modo = reinicio` y `resultado = correcto` (OK-02).

### Entradas

**Comandos.** Son la entrada principal, y tienen que poder usarse con pocos pasos (RNF-53):
- `npm run semilla` carga la semilla.
- `npm run reiniciar -- --confirmar` reinicia.

**Rutas de la API**, que solo existen si el entorno es de demostración:
- `POST /api/demo/semilla` carga la semilla.
- `POST /api/demo/reinicio` reinicia, con `{"confirmar": true}`.

Fuera del entorno de demostración devuelven E-01. Los endpoints internos son locales a la demo (A7·S-A7-05).

### RF-95 · Convención de errores (DOM4)

Un middleware de errores común para toda la API, con este formato:

```json
{ "codigo": "E-05", "mensaje": "Petición no válida: revisa el campo indicado.", "campo": "confirmar" }
```

`campo` solo aparece si hay un campo concreto. Nunca se incluyen trazas ni detalles técnicos. Los errores inesperados devuelven un 500 con un mensaje genérico y se registran en el log del servidor, sin datos sensibles.

Si el login ya devuelve los errores con otro formato, **no lo cambies**. Apúntalo en la lista de decisiones y propón cómo unificarlo.

## 9. Pruebas (Vitest y Supertest)

Ponles a todas, en el nombre o en un comentario, la regla o excepción que comprueban (por ejemplo `// A7·E-07`). Usa la base de datos de pruebas de Docker.

- **Carga correcta:** las cantidades por entidad coinciden con los ficheros, y todos los UUID de los casos especiales existen.
- **Determinismo (RN-01):** cargar, reiniciar y volver a cargar da exactamente los mismos datos. Compara un volcado ordenado.
- **E-07:** cargar dos veces no duplica nada.
- **E-02:** una semilla corrupta, por ejemplo una variante que apunta a un producto que no existe, no deja ningún dato a medias.
- **Integridad (RN-08):**
  - todo producto tiene al menos una variante,
  - todo producto tiene marca y categoría,
  - cada marca tiene exactamente una CONDICION_MARCA y al menos un METODO_ENVIO.
- **IN-03, sin nombres reales:** ningún texto de la semilla contiene nombres de marcas o empresas reales. Comprueba como mínimo, sin distinguir mayúsculas: Inditex, Zara, Pull&Bear, Pull and Bear, Stradivarius, Bershka, Massimo Dutti, Oysho, Lefties y Zara Home.
- **IN-05, decimales:** los precios y costes leídos de la base de datos son exactos. Por ejemplo, 19,95 sigue siendo 19,95 y la suma 0,10 + 0,20 da 0,30.
- **Contraseñas:** en USUARIO y CLIENTE no hay ninguna contraseña en claro, y los clientes de prueba pueden iniciar sesión con el login real (`POST /api/sesion`).
- **RF-93:**
  - **E-01:** el reinicio fuera de demo se rechaza y los datos no cambian.
  - **E-03:** sin confirmación no se ejecuta.
  - Tras crear datos transaccionales, por ejemplo una sesión o un cliente nuevo, el reinicio los borra y deja la semilla intacta.
  - **E-04:** un fallo provocado a mitad del reinicio revierte todo y deja registrado `revertido`.
- **DOM4:** una petición inválida devuelve el formato único y no incluye trazas.
- **Login:** las pruebas que ya existían siguen pasando.

## 10. Documentación

- **README del proyecto:** cómo levantar la base de datos con Docker, cargar la semilla, reiniciar y ejecutar las pruebas. También las credenciales de demo, marcadas como de prueba.
- **`datos/semilla/README.md`:** el contenido de la v1, la tabla de casos especiales con sus UUID y para qué sirve cada uno, y cómo crear una v2.
- **Comentarios breves en el código** con el requisito y la regla que cumplen, por ejemplo `// RF-93 · A7·RN-04`.

## 11. Cómo trabajar y qué entregarme

1. Primero, el **plan corto** del apartado 3. Espera mi visto bueno.
2. Después, en este orden:
   1. Migraciones.
   2. Ficheros de la semilla y generador de SVG.
   3. DOM1, la carga.
   4. DOM3 y DOM2, el reinicio.
   5. DOM4, los errores.
   6. Comandos y rutas.
   7. Pruebas.
   8. Documentación.
3. Haz commits pequeños con mensajes claros.
4. **Al terminar, dame:**
   - Cómo ejecutarlo todo.
   - El resultado de las pruebas: cuántas pasan, y las del login incluidas.
   - Qué queda pendiente.
   - **La lista de decisiones y huecos del diseño**, con este formato: «el documento no dice X; he hecho Y». Como mínimo tiene que incluir:
     - los nombres provisionales de las marcas (D-08),
     - el volumen de la semilla,
     - los clientes de prueba,
     - USUARIO y ROL frente al campo `rol` del login,
     - el formato de errores del login,
     - qué tablas borra el reinicio (S-A7-02).

## 12. Reglas generales

- Lenguaje claro, de estudiante, sin relleno.
- Solo datos sintéticos.
- No inventes requisitos ni reglas.
- No cambies los documentos de diseño.
- Pregúntame solo si algo te **bloquea de verdad**. Si no, aplica la decisión por defecto de este prompt y apúntala en la lista de decisiones.
