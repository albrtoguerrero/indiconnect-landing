# Prompt · Pruebas con Playwright · Cuenta del cliente y favoritos (tareas 4 y 5)

Prompt de pruebas de las tareas 4 y 5 de «Qué toca probar ahora · Lucía»: **seguimiento y cuenta del cliente** (RF-71, RF-72 y RF-75) y **favoritos** (RF-14), juntas porque las dos son de la cuenta del cliente. Login, catálogo y carrito los probó Alberto; checkout y pedidos, Lucía. Sus fichas y pruebas (`docs/pruebas/h5-pedidos-fichas.md`, `tests/e2e/pedidos.spec.ts`, `tests/e2e/login.spec.ts`…) son el **modelo** que hay que seguir (formato, ayudantes, limpieza, estilo y sección «Decisiones»). Sale de la plantilla unificada de testing. Pégalo entero en la sesión de Claude Code, abierta en la carpeta de la aplicación.

Se apoya en la clase «Programar desde la regla, no desde la pantalla», en el prompt ya aprobado del login (`docs/pruebas/h5-login-prompt.md`) y en la plantilla de bloques.

---

## 1. Papel

Actúa como ingeniero de pruebas. Tu trabajo es demostrar con evidencia si el sistema cumple el requisito, no confirmar lo que la pantalla ya hace. **Una prueba que no puede fallar no sirve.**

## 2. Encargo

| Campo | Valor |
|---|---|
| Bloque | **A5 · Cuenta del cliente** (`cuenta`) y **A1 · Favoritos** (`favoritos`): dos áreas, un prompt |
| Requisitos y criterios | RF-71, RF-72, RF-75 y RF-14 · CA-19 · CA-A5-05, CA-A5-08, CA-A5-09 y CA-A5-10 (propuestos) · cambios CR-16, CR-26, CR-29, CR-37, CR-41, CR-62 y CR-63. Detalle en el apartado 12 |
| Mi parte | Pruebas de extremo a extremo (nivel 3) de «Mis pedidos» (lista y detalle), el perfil (editar datos y contraseña) y los favoritos (guardar, quitar, ver; con y sin sesión) |
| Fuera de alcance | Registro, inicio de sesión y recuperación (RF-73, RF-74 y RF-76, ya en login). Crear pedidos y cancelar (ya en pedidos): aquí solo se ven. Mover del carrito a favoritos (RF-33, ya en el carrito de Alberto) |
| Repositorio de la aplicación | `~\IndiConnect\INDICONNECT-APP` · **sigue en la rama `test/e2e-checkout`** (no crees otra: todo se sube junto al final) |
| Repositorio de la documental | `~\IndiConnect\indiconnect-landing` · rama `test/e2e-checkout` |
| Product Owner que aprueba | Alberto Guerrero ha **delegado en Lucía Guerra** (pruebas) las decisiones y la aprobación de las fichas. Cada decisión se anota en la sección «Decisiones» de las fichas: quién, cuándo, qué y por qué |

Sigue además el apartado 12, que es el específico de estas dos áreas.

## 3. Principio rector: programar desde la regla, no desde la pantalla

Primero se decide qué debe ocurrir; después se escribe la prueba que lo comprueba.

- El **resultado esperado sale del requisito**, nunca de lo que el sistema devuelve hoy.
- Fuentes del resultado esperado, **por orden de autoridad**:
  1. Criterios de aceptación y decisiones del Product Owner de estas áreas (apartado 12.1).
  2. Fichas y enunciados vigentes de la documental (requisitos, «Cambios», trazabilidad).
  3. Contratos de `docs/api/login.md` y `docs/api/favoritos.md`, con los textos exactos de los mensajes.
  4. Datos de `datos/semilla/v2`.
- Si ninguna fuente decide un resultado, **pregunta antes de escribir la prueba**. No inventes requisitos, textos, datos ni valores.
- Si dos fuentes se contradicen, enséñame las dos citas y pregunta.

## 4. Niveles de prueba

Decide para cada requisito en qué nivel se prueba y dilo en la ficha. Si un requisito ya lo cubre otra capa, indícalo y no lo dupliques.

| Nivel | Cómo se prueba | Aplicación | Documental |
|---|---|---|---|
| **1 · Unitaria** | Dato de entrada mínimo. La función o el script **real**, no una copia. **Valor exacto** (importe, estado, decisión, recuento). Caso límite y caso de error | vitest (`npm test`). No lo cambies | `node --test`, sin dependencias. Los scripts de navegador se cargan con `node:vm` y `window`, `localStorage` y `URLSearchParams` simulados (decláralo) |
| **2 · Integración** | Estado **conocido y controlado**. Comunicación entre piezas. **Contrato**: entrada aceptada, salida y persistencia. Declarar qué dependencia sigue simulada | vitest con supertest | Playwright con **datos de prueba propios** (`tests/datos/`), servidos con `page.route` en lugar de los reales |
| **3 · Sistema y aceptación** | Recorrido completo con un usuario de prueba. **Resultado visible y estado posterior**. Comprobación vinculada al criterio de aceptación. Sin añadir funciones para que el recorrido exista | Playwright (Microsoft Edge, TypeScript) | Playwright (Microsoft Edge, TypeScript) |
| **3 · Sistema sin navegador** | Peticiones al servidor y comprobación de la respuesta sin abrir página | `request` de Playwright | `request` de Playwright (enlaces, Word, PDF y JSON) |

Foco de este encargo: **nivel 3**, con Playwright. Lo que ya cubren `tests/login/*.test.js`, `tests/pedidos/*.test.js` y `tests/catalogo/fase2.test.js` (vitest) se cita en la ficha y no se duplica, salvo que el criterio pida ver el resultado en pantalla.

## 5. Proceso (en este orden)

1. **Explorar y planificar.** Lee el bloque y dime en 10 líneas como máximo:
   - qué has encontrado;
   - la regla y el criterio de cada requisito, y cuáles no la tienen;
   - en qué nivel va cada uno;
   - qué no se puede automatizar.

   Para y espera mi visto bueno.
2. **Fichas.** Escribe una ficha por caso en `docs/pruebas/h5-cuenta-fichas.md` (cuenta) y `docs/pruebas/h5-favoritos-fichas.md` (favoritos), con el formato del apartado 8.
   - Cada requisito implementado lleva al menos **un caso positivo, uno negativo y uno límite**.
   - Para cada ficha, propón la opción que recomiendas y por qué.
3. **Parada de aprobación.** No programes nada hasta que el Product Owner apruebe las fichas. Preséntalas por grupos de requisitos, no todas a la vez.
4. **Programación.** Una prueba por ficha, con el **código de la ficha al inicio del título** y, entre corchetes, su requisito y su criterio (`CP-… · título [RF-xx · CA-xx]`).
   - Aplicación: `tests/e2e/cuenta.spec.ts` y `tests/e2e/favoritos.spec.ts`. Reutiliza `playwright.config.ts` y `tests/e2e/servidor.mjs`.
   - Documental: la estructura del apartado 12.
5. **Ejecución.** Primero el fichero del bloque y después la batería completa, **sin reintentos y con un solo proceso**. Repite la batería una segunda vez: un caso que pasa una vez y falla la otra es **inestable** y se anota.
6. **Clasificación de fallos.** Si algo falla, antes de tocar nada, clasifícalo: requisito, datos, entorno, localizador o código.
   - Si es un fallo de la prueba, corrígela **sin cambiar ningún resultado esperado**.
   - Si es un incumplimiento del sistema, anótalo como defecto (`D-xx`) y **no cambies la aplicación ni la landing sin mi permiso**.
7. **Comprobar que puede fallar.** En las comprobaciones importantes, estropea la condición solo durante una ejecución y verifica que la prueba falla. Por ejemplo, con una variable de entorno de la aplicación o un dato alterado en la base de pruebas, sin guardar el cambio. Declara cuáles se comprobaron así y cuáles no.
8. **Documentación.** Genera el informe de la ejecución (`docs/pruebas/h5-cuenta-informe.md` y `docs/pruebas/h5-favoritos-informe.md`). Actualiza las fichas con el resultado observado, la trazabilidad ficha → prueba y las diferencias entre ficha y código.
9. **Documental.** Actualiza la sección «Testing» (apartado 10).
10. **Informe final** (apartado 11).

## 6. Reglas de las pruebas

- **Nunca debilites una comprobación para que salga en verde.** Cambiar una prueba es una decisión humana y queda anotada: propón el cambio y espera mi respuesta.
- Localiza los elementos por rol, etiqueta o texto visible, no por clases de diseño. Los ids de sección sí se pueden usar.
- Cada comprobación afirma el **valor exacto** esperado (texto del mensaje, código de estado, importe, estado del pedido o recuento), no solo que algo se vea.
- Cada rol usa su propio contexto de navegador. Cada prueba empieza con el almacenamiento vacío y no depende del orden.
- **Datos:**
  - Datos sintéticos (`@indiconnect.test`).
  - Las contraseñas de demostración se leen de `datos/semilla/v2/credenciales-demo.json`: nunca se copian en la prueba ni en tus respuestas. Las contraseñas de casos nuevos se generan en el código.
- **Base de datos (aplicación):** la base de pruebas `indiconnect_e2e` se recrea y se carga con la semilla v2 en cada ejecución. No toques la base de desarrollo.
- **Lo que no se puede probar de extremo a extremo** (esperas reales largas, desbloqueos por tiempo) se simula adelantando fechas en la base de pruebas o se cubre en otra capa. Decláralo siempre.
- **Dependencias:** solo las que ya tiene el proyecto (`@playwright/test` con versión fija, la misma que en la aplicación). Cualquier otra, por ejemplo `@axe-core/playwright`, pregúntala antes.
- **Navegador:** Microsoft Edge (`channel: 'msedge'`). Si no está instalado, Chromium, y se anota como límite.

## 7. Errores que invalidan la evidencia (evítalos)

- Afirmar solo que la página cargó o que no hubo error.
- Usar el mismo dato para todos los casos y depender del orden de ejecución. Si hay estado compartido, decláralo en el informe.
- Comprobar contra lo que el sistema devuelve hoy, en lugar de contra el requisito.

## 8. Fichas y evidencia por caso

Formato acordado, el mismo que las fichas del login:

```
## CP-… · Título corto

**Estado:** propuesta, pendiente de aprobación.

| Campo | Contenido |
|---|---|
| Requisito | RF / RNF (o requisito del marco docente) |
| Criterio | Criterio de aceptación que comprueba |
| Tipo | Positivo / Negativo / Límite |
| Nivel | Unitaria / Integración / Sistema |
| Datos | Datos de prueba que usa |
| Precondición | Estado de partida |
| Organización | Cómo se agrupan los pasos y los roles |
| Dependencias | Reales: … · Simuladas: … |
| Archivo de código | Ruta del test |

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | … | … |

**Postcondición:** …
**Recomendación:** opción recomendada y por qué.
```

Además, en el informe y en el registro de ejecución de cada caso tienen que constar:
- el resultado esperado frente al **observado**;
- la versión (commit), la fecha y el entorno (sistema, Node, Playwright y navegador);
- si se comprobó que la prueba puede fallar.

**Casos bloqueados:** se documentan el bloqueo y su causa. No se declaran superados ni se eliminan del recuento sin explicarlo.

## 9. Reglas generales

- **Git:** no hagas commit, push, pull request ni integración sin que lo pida. Cada autorización cubre solo esa acción.
- **Asana:** no lo cambies sin que lo pida.
- **Trabajo ajeno:** no toques el trabajo de otras personas.
- **Sin atribución a herramientas de IA** en commits, archivos ni comentarios.
- **Nunca digas «hecho»** sin indicar qué ejecutaste y qué observaste. Lo no comprobado se declara como no comprobado.
- **Fallos en la primera ejecución:** si un caso falla, no lo ocultes. Va al informe con su causa y su corrección.

## 10. Sección «Testing» de la documental

La sección «Testing» (`#testing`) se alimenta de `data/pruebas.json`. Ese fichero lo genera `tools/pruebas/generar.mjs` a partir de las fichas, los informes y los resultados de Playwright.

1. **Añade el bloque a la lista `AREAS` del script**, con su fichero de pruebas, sus fichas y su informe.
2. Tras ejecutar las pruebas: `node tools/pruebas/generar.mjs ../INDICONNECT-APP --registrar --nota "qué se ha ejecutado"`.
3. Escribe a mano en `data/pruebas.json` el texto en inglés (`en`) de los casos nuevos, y los defectos y límites si cambian.
4. Comprueba la sección «Testing» en local, en español y en inglés.
5. **Si una prueba cambia o aclara un requisito,** anótalo en «Cambios» (`requisitos/cambios.json` y `node tools/requisitos/generar.mjs`), sin editar versiones ya emitidas.

## 11. Informe final y entregables

**Informe:** Hecho · Verificado · Pendiente o riesgo · Siguiente paso.

Incluye:
- la tabla de casos: código, requisito, nivel, tipo, resultado (pasa, falla, bloqueado o inestable) y duración;
- los defectos, con severidad y prioridad por separado;
- las dependencias reales y simuladas;
- los límites de las pruebas;
- las métricas:

| Métrica | Cálculo |
|---|---|
| Cobertura diseñada | requisitos con al menos un caso / requisitos del bloque |
| Cobertura ejecutada | requisitos con evidencia vigente / requisitos del bloque |
| Pasa a la primera | casos que pasan sin reintento / casos ejecutados |
| Comprobado que falla | casos que se vieron fallar al estropear su condición / casos ejecutados |

**Entregables:**
- `docs/pruebas/h5-cuenta-fichas.md` y `h5-favoritos-fichas.md`, con las fichas aprobadas y el resultado observado.
- Las pruebas (`tests/e2e/cuenta.spec.ts` y `tests/e2e/favoritos.spec.ts`).
- `docs/pruebas/h5-cuenta-informe.md` y `h5-favoritos-informe.md`, con el informe de la primera ejecución.
- El informe de Playwright y el registro de ejecución.
- La lista de defectos y las métricas.
- La sección «Testing» de la documental actualizada.
- La tarea de Asana del bloque actualizada con los enlaces, solo cuando lo pida.

## 12. Cuenta del cliente y favoritos

### 12.1 Fuentes (por orden de autoridad)

1. **Criterio aprobado:** **CA-19** (RF-71 y RF-72): cada cliente solo ve sus pedidos.
2. **Criterios propuestos** del prompt del login (`bitacora/maestros/prompts/login-principal.md` en la documental). Márcalos como propuestos en la ficha:
   - **CA-A5-05:** al cerrar sesión, «Mis pedidos» pide iniciar sesión.
   - **CA-A5-08:** cambiar la contraseña con la actual mal escrita no guarda nada y avisa.
   - **CA-A5-09:** el pedido de otra persona da «no encontrado».
   - **CA-A5-10:** una cuenta sin pedidos ve un mensaje y un enlace al catálogo.
3. **Favoritos:** el diseño de RF-14 en `bitacora/maestros/prompts/a1-f2.md` (apartado 10) y los cambios del Product Owner que lo sustituyen.
4. **Cambios:**

   | CR | Qué cambia |
   |---|---|
   | CR-16 | Pedidos de ejemplo acordes con el catálogo |
   | CR-26 y CR-29 | Los pedidos se guardan en la cuenta y se crean en el flujo de compra |
   | CR-37 y **CR-41** | Favoritos: botón en la ficha; sin sesión lleva a iniciarla y **vuelve al producto**; página propia «Favoritos» en el menú de la cuenta, con lo último guardado primero y «Quitar»; no reservan stock; un producto retirado deja de mostrarse; las cuentas de marca y de operador no tienen favoritos. **Manda CR-41** sobre el diseño original |
   | CR-62 | Animación al añadir a favoritos. Mira si está en tu rama; la animación no se comprueba, solo el estado del botón |
   | CR-63 | Valores definitivos del inicio de sesión («Recordarme» retirado) |
5. **Contratos:** `docs/api/login.md` (perfil y «Mis pedidos») y `docs/api/favoritos.md`.
6. **Datos:** `datos/semilla/v2`. Las contraseñas de los clientes, la marca y el operador están en `datos/semilla/v2/credenciales-demo.json`.

### 12.2 Huecos que ya conocemos (decide Lucía, por delegación del PO)

Pregúntaselo a Lucía antes de escribir la ficha y anota la respuesta en «Decisiones».

- **Pedidos en «Mis pedidos».** Para la lista y el detalle hacen falta pedidos de esa cuenta. Propón cómo crearlos: reutilizando los ayudantes de compra de `pedidos.spec.ts`, o con pedidos de ejemplo de la semilla (CR-16), si los hay.
- **Cambiar el correo o la contraseña en el perfil** afecta a otras pruebas que usan esa cuenta, como pasó con `cliente2` en CP-P09. Usa una cuenta nueva creada en el propio caso, o restaura los datos al terminar.
- **Favoritos con sesión de marca u operador.** CR-41 dice que no tienen favoritos. Comprueba qué se ve en pantalla y pregunta si es lo esperado.

### 12.3 Casos propuestos

Códigos `CP-A01`… (cuenta) y `CP-F01`… (favoritos).

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-A01 | RF-71 · CR-26 | Con sesión y dos compras hechas, «Mis pedidos» las lista, con la última primero, su número, fecha, estado e importe | Positivo |
| CP-A02 | RF-71 · CA-A5-10 | Cuenta sin pedidos: mensaje y enlace al catálogo | Límite |
| CP-A03 | RF-71 · CA-A5-05 | Sin sesión (o tras cerrar sesión), «Mis pedidos» pide iniciar sesión y, al iniciarla, vuelve | Negativo |
| CP-A04 | RF-72 | Detalle de un pedido desde la lista: subpedidos por marca con sus líneas, estado e importes, iguales a la confirmación | Positivo |
| CP-A05 | RF-71 · RF-72 · CA-19 · CA-A5-09 | Otra cuenta no ve el pedido ni en su lista ni por su dirección: «no encontrado», igual que con un id inexistente | Negativo |
| CP-A06 | RF-75 | Editar nombre y correo: se guardan, se ven al recargar y se usan al iniciar sesión | Positivo |
| CP-A07 | RF-75 | Datos no válidos en el perfil (correo mal escrito, nombre vacío o correo de otra cuenta): error junto al campo y no se guarda nada | Negativo |
| CP-A08 | RF-75 · CA-A5-08 | Cambio de contraseña con la actual mal escrita: no se guarda y avisa; con la actual bien, la nueva sirve para entrar y la antigua ya no | Límite |
| CP-F01 | RF-14 · CR-41 | Con sesión, guardar un producto desde su ficha: el botón cambia de estado y el producto aparece en «Favoritos» | Positivo |
| CP-F02 | RF-14 · CR-41 | En «Favoritos», lo último guardado sale primero; «Quitar» lo saca de la lista y la ficha vuelve a «Guardar» | Positivo |
| CP-F03 | RF-14 · CR-41 | Sin sesión, «Guardar» lleva a iniciar sesión y, al iniciarla, vuelve a la ficha del producto | Negativo |
| CP-F04 | RF-14 | Guardar dos veces el mismo producto no lo duplica; con la lista vacía sale el estado vacío con enlace al catálogo | Límite |
| CP-F05 | RF-14 · CR-41 | Un producto guardado cuya marca se da de baja deja de mostrarse en «Favoritos» y vuelve al reactivarla | Límite |
| CP-F06 | RF-14 · CR-41 | Con la cuenta de una marca o del operador no se pueden guardar favoritos (según lo que decida Lucía, 12.2) | Negativo |
| CP-F07 | RF-14 | Sin navegador: `PUT /api/favoritos/{id}` sin sesión → 401 | Negativo |

### 12.4 Lo que no se prueba con Playwright

| Requisito o regla | Por qué | Dónde está cubierto |
|---|---|---|
| Contraseña guardada como hash | No es visible | `tests/login/*.test.js` (vitest) |
| Idempotencia de PUT y DELETE de favoritos | Es del contrato de la API | vitest |
| RF-33 (mover del carrito a favoritos) | Ya está en el carrito de Alberto (CP-30 y CP-31) | `tests/e2e/carrito.spec.ts` |

### 12.5 Datos y entorno

- **Base `indiconnect_e2e`**, recreada con la semilla v2 en cada ejecución. Cada caso deja el navegador limpio. Lo que cambie (perfil, contraseña, marcas o favoritos) se cambia solo en esa base y se restaura al terminar, o se hace con una cuenta creada en el propio caso.
- **Ficheros:** `tests/e2e/cuenta.spec.ts`, `tests/e2e/favoritos.spec.ts` y sus fichas e informes. En la documental, las áreas `cuenta` y `favoritos` en `AREAS` y sus pruebas en `CODIGO` de `tools/pruebas/generar.mjs`, apuntando a la rama `test/e2e-checkout`, como el checkout y los pedidos.
- **No toques** las pruebas de Alberto ni las del checkout y los pedidos. Si hace falta cambiar algo compartido, enséñalo y espera.
- **Al terminar:** commit en las dos ramas y push, sin pull request. En «Qué toca probar ahora · Lucía», marca las tareas 4 y 5 como hechas, con su resultado.
