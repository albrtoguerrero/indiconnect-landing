# Prompt · Pruebas con Playwright · Bloque A4 · Pedido y subpedidos

Prompt de pruebas del **pedido y los subpedidos**, la tarea 3 de «Qué toca probar ahora · Lucía», en el mismo orden en que se programó el backend: login → datos de prueba → catálogo → carrito → checkout → **pedido** → marcas y operación. Login, catálogo y carrito los probó Alberto y el checkout, Lucía: sus fichas y pruebas (`docs/pruebas/h5-checkout-fichas.md`, `tests/e2e/checkout.spec.ts`, `tests/e2e/carrito.spec.ts`…) son el **modelo** que hay que seguir (formato, ayudantes, limpieza, estilo y sección «Decisiones»). Sale de la plantilla unificada de testing. Pégalo entero al inicio de la sesión de Claude Code, abierta en la carpeta de la aplicación.

Se apoya en la clase «Programar desde la regla, no desde la pantalla», en el prompt ya aprobado del login (`docs/pruebas/h5-login-prompt.md`) y en la plantilla de bloques.

---

## 1. Papel

Actúa como ingeniero de pruebas. Tu trabajo es demostrar con evidencia si el sistema cumple el requisito, no confirmar lo que la pantalla ya hace. **Una prueba que no puede fallar no sirve.**

## 2. Encargo

| Campo | Valor |
|---|---|
| Bloque | **A4 · Pedido y subpedidos** (`pedidos`), Fase 1 y Fase 2 juntas |
| Requisitos y criterios | RF-51 a RF-65, RF-67 y RF-68 · CA-04 · CA-05 · CA-07 · CA-A4-01 a CA-A4-21 (propuestos) · cambios CR-26, CR-29, CR-30, CR-36, CR-39, CR-56 y CR-58. Detalle en el apartado 12 |
| Mi parte | Pruebas de extremo a extremo (nivel 3) desde «Realizar pago» hasta la confirmación y el detalle del pedido: pedido único, un subpedido por marca, importes, número, todo o nada, stock, estados, comisión y cancelaciones |
| Fuera de alcance | El checkout hasta «Realizar pago» (ya probado, tarea 2). «Mis pedidos» y perfil (tarea 4). Los portales de marca y operador como bloque (tarea 6): aquí solo se usan para mover estados o ver la comisión de un subpedido |
| Repositorio de la aplicación | `~\IndiConnect\INDICONNECT-APP` · **sigue en la rama `test/e2e-checkout`** (no crees otra: todo se sube junto al final) |
| Repositorio de la documental | `~\IndiConnect\indiconnect-landing` · rama `test/e2e-checkout` |
| Product Owner que aprueba | Alberto Guerrero ha **delegado en Lucía Guerra** (pruebas) las decisiones y la aprobación de las fichas. Cada decisión se anota en la sección «Decisiones» de las fichas: quién, cuándo, qué y por qué |

Sigue además el apartado 12, que es el específico del pedido.

## 3. Principio rector: programar desde la regla, no desde la pantalla

Primero se decide qué debe ocurrir; después se escribe la prueba que lo comprueba.

- El **resultado esperado sale del requisito**, nunca de lo que el sistema devuelve hoy.
- Fuentes del resultado esperado, **por orden de autoridad**:
  1. Criterios de aceptación y decisiones del Product Owner del bloque A4 (apartado 12.1).
  2. Fichas y enunciados vigentes de la documental (requisitos, «Cambios», trazabilidad).
  3. Contratos de `docs/api/pedidos.md`, con los textos exactos de los mensajes.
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

Foco de este encargo: **nivel 3**, con Playwright. Lo que ya cubren `tests/pedidos/*.test.js` (vitest) se cita en la ficha y no se duplica, salvo que el criterio pida ver el resultado en pantalla.

## 5. Proceso (en este orden)

1. **Explorar y planificar.** Lee el bloque y dime en 10 líneas como máximo:
   - qué has encontrado;
   - la regla y el criterio de cada requisito, y cuáles no la tienen;
   - en qué nivel va cada uno;
   - qué no se puede automatizar.

   Para y espera mi visto bueno.
2. **Fichas.** Escribe una ficha por caso en `docs/pruebas/h5-pedidos-fichas.md`, con el formato del apartado 8.
   - Cada requisito implementado lleva al menos **un caso positivo, uno negativo y uno límite**.
   - Para cada ficha, propón la opción que recomiendas y por qué.
3. **Parada de aprobación.** No programes nada hasta que el Product Owner apruebe las fichas. Preséntalas por grupos de requisitos, no todas a la vez.
4. **Programación.** Una prueba por ficha, con el **código de la ficha al inicio del título** y, entre corchetes, su requisito y su criterio (`CP-… · título [RF-xx · CA-xx]`).
   - Aplicación: `tests/e2e/pedidos.spec.ts`. Reutiliza `playwright.config.ts` y `tests/e2e/servidor.mjs`.
   - Documental: la estructura del apartado 12.
5. **Ejecución.** Primero el fichero del bloque y después la batería completa, **sin reintentos y con un solo proceso**. Repite la batería una segunda vez: un caso que pasa una vez y falla la otra es **inestable** y se anota.
6. **Clasificación de fallos.** Si algo falla, antes de tocar nada, clasifícalo: requisito, datos, entorno, localizador o código.
   - Si es un fallo de la prueba, corrígela **sin cambiar ningún resultado esperado**.
   - Si es un incumplimiento del sistema, anótalo como defecto (`D-xx`) y **no cambies la aplicación ni la landing sin mi permiso**.
7. **Comprobar que puede fallar.** En las comprobaciones importantes, estropea la condición solo durante una ejecución y verifica que la prueba falla. Por ejemplo, con una variable de entorno de la aplicación o un dato alterado en la base de pruebas, sin guardar el cambio. Declara cuáles se comprobaron así y cuáles no.
8. **Documentación.** Genera el informe de la ejecución (`docs/pruebas/h5-pedidos-informe.md`). Actualiza las fichas con el resultado observado, la trazabilidad ficha → prueba y las diferencias entre ficha y código.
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
- `docs/pruebas/h5-pedidos-fichas.md`, con las fichas aprobadas y el resultado observado.
- Las pruebas (`tests/e2e/pedidos.spec.ts`).
- `docs/pruebas/h5-pedidos-informe.md`, con el informe de la primera ejecución.
- El informe de Playwright y el registro de ejecución.
- La lista de defectos y las métricas.
- La sección «Testing» de la documental actualizada.
- La tarea de Asana del bloque actualizada con los enlaces, solo cuando lo pida.

## 12. Bloque A4 · Pedido y subpedidos

### 12.1 Fuentes de este bloque (por orden de autoridad)

1. **Criterios aprobados** (apartado 9.5 del diseño del Hito 3):
   - **CA-04:** división en subpedidos (RF-52 y RF-54).
   - **CA-05:** fallo parcial, todo o nada (RF-57).
   - **CA-07:** comisión por subpedido (RF-63). El ejemplo es ilustrativo.
2. **Criterios propuestos** de los prompts maestros (`bitacora/maestros/prompts/a4-f1.md` y `a4-f2.md`, en la documental): **CA-A4-01 a CA-A4-10** (Fase 1) y **CA-A4-11 a CA-A4-21** (Fase 2). Márcalos como propuestos en la ficha.
3. **Cambios** de «Cambios» de la documental:

   | CR | Qué cambia |
   |---|---|
   | CR-26 | Los pedidos se guardan en la cuenta |
   | CR-29 | El pedido se crea dentro del flujo de compra |
   | CR-30 | Estados, comisión y cancelaciones (Fase 2) |
   | CR-36 | Estado «Entregado» y cancelación del pedido |
   | CR-39 | Estado global con «Enviado» y «Entregado» (regla RN-08) |
   | CR-56 | Gráfico del recorrido del pedido |
   | CR-58 | Envío estándar gratis por marca a partir de 40 €: el subpedido lleva envío 0 |
4. **Contrato:** `docs/api/pedidos.md`.
   - En la demo, el pago admite `forzarRechazoMarca`, y en la revisión hay un control «Forzar que una marca no confirme».
   - `/demo/operacion` se retiró en A6: los estados se mueven desde el **portal de la marca**.
5. **Comprobaciones manuales existentes:** `docs/pruebas/pedidos-manual.md` (M-01 a M-06) y `docs/pruebas/pedidos-fase2-manual.md` (M2-01 a M2-15). Son fuente de casos, no de resultados.
6. **Datos:** `datos/semilla/v2`. Las cuentas de marca y de operador tienen sus contraseñas en `datos/semilla/v2/credenciales-demo.json`.

### 12.2 Huecos que ya conocemos (decide Lucía, por delegación del PO)

Pregunta a Lucía antes de escribir la ficha afectada y anota la respuesta en «Decisiones».

- **Estados desde el portal de la marca.** Para RF-59, RF-60, RF-67 y RF-68 hay que mover subpedidos a Confirmado, Preparado, Enviado y Entregado. Propón cómo: con la cuenta de la marca en su portal (otro contexto de navegador) o por su API con `request`.
- **Concurrencia (CA-A4-01 y CA-A4-07).** Son dos compras a la vez con la última unidad. Si no se puede hacer de forma fiable con dos navegadores, cítalo como cubierto en vitest.
- **Comisión (RF-63, CA-07, CA-A4-18 y CA-A4-19).** El cálculo exacto es lógica de vitest. En Playwright basta con verla en pantalla en un caso (panel del operador o detalle del subpedido), si se muestra. Si no se muestra en ninguna pantalla, va solo a otra capa.
- **Stock reservado (RF-61 y RF-62).** El cliente no ve las reservas. Lo que sí se ve es que el stock baja al comprar y sube al cancelar (por ejemplo, una talla que pasa a «Agotada» y vuelve). Propón cómo comprobarlo.

### 12.3 Casos propuestos

Propuesta para las fichas. Códigos `CP-P01`…

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-P01 | RF-51 · RF-52 · RF-53 · RF-65 · CA-04 | Compra de dos marcas: confirmación «✓ Pedido confirmado» con un pedido y un subpedido por marca, cada uno solo con sus artículos | Positivo |
| CP-P02 | RF-54 · RF-56 · CA-A4-02 · CR-58 | Importe de cada subpedido = sus líneas + su envío (0 si pasa de 40 €). Importe del pedido = suma de los subpedidos = lo pagado | Positivo |
| CP-P03 | RF-64 · CA-A4-01 | Número `IC-AAAA-NNNNNN` y una referencia por subpedido derivada del número; dos compras seguidas tienen números distintos | Positivo |
| CP-P04 | RF-55 | Desde el detalle del pedido se ven sus subpedidos, y desde cada subpedido se vuelve a su pedido | Positivo |
| CP-P05 | RF-57 · CA-05 | Forzar que una marca no confirme: «No se ha confirmado ninguna…», sin pedido, con el carrito conservado y sin cobro; «Reintentar» crea el pedido | Negativo |
| CP-P06 | RF-58 · CA-A4-05 | Pago rechazado (fallo forzado del checkout): no se crea ningún pedido | Negativo |
| CP-P07 | RF-61 · RF-62 · CA-A4-06 · CA-A4-14 | El stock baja en lo comprado al confirmar; si una marca no confirma, el stock no cambia | Límite |
| CP-P08 | RF-51 · CA-A4-03 | Al cambiar el precio de la variante después de comprar, el pedido conserva el precio pagado | Límite |
| CP-P09 | RF-51 · CA-A4-10 | El pedido de otra persona (otra cuenta o ventana privada) no se puede ver | Negativo |
| CP-P10 | RF-59 · RF-60 · CA-A4-11 · CR-39 | Al mover subpedidos desde el portal de la marca, el estado global se recalcula: Pendiente, En preparación, Enviado y Entregado | Positivo |
| CP-P11 | RF-60 · CA-A4-12 | Una transición no permitida no se ofrece, o se rechaza sin cambiar nada | Negativo |
| CP-P12 | RF-68 · CA-A4-15 | Cancelar un subpedido pendiente: sale el diálogo con el importe y pasa a «Cancelado»; el importe total no cambia, el vigente baja y el stock vuelve | Positivo |
| CP-P13 | RF-68 · CA-A4-16 | Un subpedido preparado no muestra «Cancelar subpedido»; si se prepara con el diálogo abierto, sale «Este subpedido ya está en preparación y no se puede cancelar.» | Límite |
| CP-P14 | RF-67 · CA-A4-17 · CR-36 | Cancelar el pedido con uno preparado y otro pendiente: solo se cancela el pendiente; si todos están preparados, no se puede | Límite |
| CP-P15 | RF-67 · CA-A4-21 | Sin navegador: cancelar un pedido ajeno → 404 | Negativo |
| CP-P16 | RF-63 · CA-07 | La comisión del subpedido confirmado se ve en pantalla con su porcentaje (solo si se muestra; si no, cubierto en otra capa) | Positivo |

### 12.4 Lo que no se prueba con Playwright en este bloque

| Requisito o regla | Por qué | Dónde está cubierto |
|---|---|---|
| Idempotencia de la creación (CA-A4-04) | Se repite con la misma clave por la API | `tests/pedidos/*.test.js` (vitest) |
| Última unidad con dos compras a la vez (CA-A4-07) | Carrera que el navegador no controla de forma fiable | vitest, salvo que se proponga cómo (12.2) |
| Pago capturado o anulado (CA-A4-09), reservas `consumida` (CA-A4-20), comisión congelada y sin configuración (CA-A4-18 y CA-A4-19) | Estado interno, no visible | vitest |

### 12.5 Datos y entorno

- **Base `indiconnect_e2e`**, recreada con la semilla v2 en cada ejecución. Cada caso hace su propia compra y deja el navegador limpio. Lo que cambie (precio o estados) se cambia solo en esa base y se restaura al terminar.
- **Usuarios:** el cliente, una cuenta de marca y el operador de la semilla, cada uno en su contexto de navegador, con las contraseñas leídas de `credenciales-demo.json`.
- **Ficheros:** `tests/e2e/pedidos.spec.ts`, `docs/pruebas/h5-pedidos-fichas.md` y `docs/pruebas/h5-pedidos-informe.md`. En la documental, el área `pedidos` en `AREAS` y su prueba en `CODIGO` de `tools/pruebas/generar.mjs`, apuntando a la rama `test/e2e-checkout`, como se hizo con el checkout.
- **Reutiliza** los ayudantes del checkout para llegar a «Realizar pago». No toques las pruebas de Alberto ni las del checkout. Si hace falta cambiar algo compartido, enséñalo y espera.
- **Al terminar:** commit en las dos ramas y push, sin pull request. En «Qué toca probar ahora · Lucía», marca la tarea 3 como hecha, con su resultado.
