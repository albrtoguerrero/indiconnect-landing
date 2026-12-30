# Prompt · Pruebas con Playwright · Bloque A3 · Checkout y pago simulado

Prompt de pruebas del **checkout**, en el mismo orden en que se programó el backend: login → datos de prueba → catálogo → carrito → **checkout** → pedido → marcas y operación. Login, catálogo y carrito ya los ha probado Alberto: sus fichas y pruebas (`docs/pruebas/h5-carrito-fichas.md`, `tests/e2e/carrito.spec.ts`…) son el **modelo** que hay que seguir (formato, ayudantes, limpieza y estilo). Sale de la plantilla unificada de testing. Pégalo entero al inicio de la sesión de Claude Code, abierta en la carpeta de la aplicación.

Se apoya en la clase «Programar desde la regla, no desde la pantalla», en el prompt ya aprobado del login (`docs/pruebas/h5-login-prompt.md`) y en la plantilla de bloques.

---

## 1. Papel

Actúa como ingeniero de pruebas. Tu trabajo es demostrar con evidencia si el sistema cumple el requisito, no confirmar lo que la pantalla ya hace. **Una prueba que no puede fallar no sirve.**

## 2. Encargo

| Campo | Valor |
|---|---|
| Bloque | **A3 · Checkout y pago simulado** (`checkout`), Fase 1 y Fase 2 juntas |
| Requisitos y criterios | RF-36 a RF-48 · CA-03 (parte del pago) · CA-06 · CA-A3-01 a CA-A3-16 (propuestos) · cambios CR-09, CR-13 a CR-15, CR-17, CR-19, CR-22, CR-25, CR-41, CR-58 y CR-60. Detalle en el apartado 12 |
| Mi parte | Pruebas de extremo a extremo (nivel 3) de «Tramitar pedido» hasta «Realizar pago»: datos de contacto y entrega, envío por marca, revisión, condiciones, pago simulado (éxito, rechazo y fallo forzado), invitado y direcciones guardadas |
| Fuera de alcance | El carrito (ya probado por Alberto) y lo que pasa **después** del pago: división en subpedidos, «Mis pedidos», estados y cancelación (bloque A4). De la confirmación del pedido solo se comprueba que se llega a ella con su número |
| Repositorio de la aplicación | `~\IndiConnect\INDICONNECT-APP` · rama de trabajo `test/e2e-checkout`, creada desde `test/e2e-catalogo` (ahí están las pruebas de Alberto, `playwright.config.ts` y `tests/e2e/servidor.mjs`; su PR 37 aún no está integrada en `main`) |
| Repositorio de la documental | `~\IndiConnect\indiconnect-landing` · rama `test/e2e-checkout` |
| Product Owner que aprueba | Alberto Guerrero. Quien trabaja contigo es Lucía Guerra (pruebas) |

Sigue además el apartado 12, que es el específico del checkout.

## 3. Principio rector: programar desde la regla, no desde la pantalla

Primero se decide qué debe ocurrir; después se escribe la prueba que lo comprueba.

- El **resultado esperado sale del requisito**, nunca de lo que el sistema devuelve hoy.
- Fuentes del resultado esperado, **por orden de autoridad**:
  1. Criterios de aceptación y decisiones del Product Owner del bloque A3 (apartado 12.1).
  2. Fichas y enunciados vigentes de la documental (requisitos, «Cambios», trazabilidad).
  3. Contratos de `docs/api/checkout.md`, con los textos exactos de los mensajes.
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

Foco de este encargo: **nivel 3**, con Playwright. Lo que ya cubren `tests/checkout/*.test.js` y `tests/carrito/fase2.test.js` (vitest) se cita en la ficha y no se duplica, salvo que el criterio pida ver el resultado en pantalla.

## 5. Proceso (en este orden)

1. **Explorar y planificar.** Lee el bloque y dime en 10 líneas como máximo:
   - qué has encontrado;
   - la regla y el criterio de cada requisito, y cuáles no la tienen;
   - en qué nivel va cada uno;
   - qué no se puede automatizar.

   Para y espera mi visto bueno.
2. **Fichas.** Escribe una ficha por caso en `docs/pruebas/h5-checkout-fichas.md`, con el formato del apartado 8.
   - Cada requisito implementado lleva al menos **un caso positivo, uno negativo y uno límite**.
   - Para cada ficha, propón la opción que recomiendas y por qué.
3. **Parada de aprobación.** No programes nada hasta que el Product Owner apruebe las fichas. Preséntalas por grupos de requisitos, no todas a la vez.
4. **Programación.** Una prueba por ficha, con el **código de la ficha al inicio del título** y, entre corchetes, su requisito y su criterio (`CP-… · título [RF-xx · CA-xx]`).
   - Aplicación: `tests/e2e/checkout.spec.ts`. Reutiliza `playwright.config.ts` y `tests/e2e/servidor.mjs`.
   - Documental: la estructura del apartado 12.
5. **Ejecución.** Primero el fichero del bloque y después la batería completa, **sin reintentos y con un solo proceso**. Repite la batería una segunda vez: un caso que pasa una vez y falla la otra es **inestable** y se anota.
6. **Clasificación de fallos.** Si algo falla, antes de tocar nada, clasifícalo: requisito, datos, entorno, localizador o código.
   - Si es un fallo de la prueba, corrígela **sin cambiar ningún resultado esperado**.
   - Si es un incumplimiento del sistema, anótalo como defecto (`D-xx`) y **no cambies la aplicación ni la landing sin mi permiso**.
7. **Comprobar que puede fallar.** En las comprobaciones importantes, estropea la condición solo durante una ejecución y verifica que la prueba falla. Por ejemplo, con una variable de entorno de la aplicación o un dato alterado en la base de pruebas, sin guardar el cambio. Declara cuáles se comprobaron así y cuáles no.
8. **Documentación.** Genera el informe de la ejecución (`docs/pruebas/h5-checkout-informe.md`). Actualiza las fichas con el resultado observado, la trazabilidad ficha → prueba y las diferencias entre ficha y código.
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
- `docs/pruebas/h5-checkout-fichas.md`, con las fichas aprobadas y el resultado observado.
- Las pruebas (`tests/e2e/checkout.spec.ts`).
- `docs/pruebas/h5-checkout-informe.md`, con el informe de la primera ejecución.
- El informe de Playwright y el registro de ejecución.
- La lista de defectos y las métricas.
- La sección «Testing» de la documental actualizada.
- La tarea de Asana del bloque actualizada con los enlaces, solo cuando lo pida.

## 12. Bloque A3 · Checkout y pago simulado

### 12.1 Fuentes de este bloque (por orden de autoridad)

1. **Criterios aprobados** (apartado 9.5 del diseño del Hito 3, en la documental): **CA-03** (pago único simulado: RF-36 y RF-41) y **CA-06** (vendedor legal único: RF-44).
2. **Criterios propuestos** de los prompts maestros (`bitacora/maestros/prompts/a3-f1.md` y `a2-a3-f2.md` en la documental): **CA-A3-01 a CA-A3-11** (Fase 1) y **CA-A3-12 a CA-A3-16** (Fase 2). Están propuestos: márcalo en la ficha.
3. **Cambios** de «Cambios» de la documental que tocan el pago:

   | CR | Qué cambia |
   |---|---|
   | CR-09 | Texto del error de correo (A3·E-04) |
   | CR-13 | Volver a comprar después de pagar: el pago cierra el carrito y un artículo nuevo empieza otro |
   | CR-14 | Solo se paga lo revisado: si cambia el carrito, «Tu carrito ha cambiado. Revisa el total antes de pagar.» |
   | CR-15 | Al cerrar sesión, el formulario de entrega queda en blanco |
   | CR-17 | Pago ya resuelto en otra pestaña |
   | CR-19 | Textos de stock y de precio |
   | CR-22 | Dirección completa y contacto en la revisión |
   | CR-25 | «Tramitar pedido» y «Realizar pago» en dos pasos, con tarjeta de prueba |
   | CR-41 | Tarjeta, Bizum o PayPal: solo la tarjeta tiene formulario; el método no se envía ni se guarda |
   | CR-58 | Envío estándar gratis por marca a partir de 40 € (más de 40,00 €); el exprés se paga siempre |
   | CR-60 | La casilla de condiciones va lo último, antes de «Realizar pago». **Mira si está integrado en tu rama** |
4. **Contratos:** `docs/api/checkout.md` (y `docs/api/carrito.md` para los totales).
5. **Comprobaciones manuales existentes:** `docs/pruebas/checkout-manual.md` (32), `docs/pruebas/carrito-checkout-fase2-manual.md` (C2-06 a C2-15) y `docs/pruebas/envio-gratis-manual.md` (EG-01 a EG-06). Son fuente de casos, no de resultados.
6. **Datos:** `datos/semilla/v2`. Tarjeta de prueba de la documentación (4242 4242 4242 4242, 12/30, 123): es ficticia, no es un secreto.

### 12.2 Contradicciones y huecos que ya conocemos (pregúntame antes de decidir)

- **Tarjeta sí o no.** CA-A3-10 decía que ninguna pantalla pide tarjeta. CR-25 (pendiente de aprobación según su estado) y CR-41 (implementado) piden una tarjeta de prueba en «Realizar pago». La comprobación manual 22 ya lo da por sustituido. Enséñame las citas y pregunta cuál manda antes de escribir esa ficha.
- **Pasos del checkout.** La Fase 1 tenía 2 pasos («paso 1 de 2») y la Fase 2, 3 («Pago · paso 1 de 3», envío por marca, revisión). Comprueba en el código cuál está y toma los textos de ahí **solo para localizar**, nunca como resultado esperado. Si chocan con los criterios, es una pregunta o un defecto.
- **CR-60** puede no estar integrado: entonces sus casos quedan **bloqueados**, con esa causa.
- **Precondiciones que cambian datos** (precio cambiado, stock a 0, marca sin métodos de envío) se hacen solo en `indiconnect_e2e` y se restauran al terminar, como en el carrito de Alberto.
- **El fallo forzado** solo existe con `APP_ENTORNO=demo`. CA-A3-09 (fuera de la demo no aparece) necesita arrancar el servidor de pruebas con otro entorno: propón cómo o déjalo como cubierto en otra capa.

### 12.3 Casos propuestos

Propuesta para el paso 2: cada requisito, al menos un caso **positivo**, uno **negativo** y uno **límite**. Códigos `CP-K01`… (así no se confunden con los del carrito, `CP-01`…, ni los del catálogo).

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-K01 | RF-36 · CA-A3-01 | Con artículos de dos marcas, «Tramitar pedido» abre un único checkout; volver a iniciarlo no crea otro | Positivo |
| CP-K02 | RF-36 · CA-A3-02 | Carrito vacío: «Tu carrito está vacío.» con «Ir al catálogo» y sin formulario | Negativo |
| CP-K03 | RF-37 · RF-38 · RF-46 · CA-A3-05 | Correo «ejemplo.correo» y ciudad vacía: «Revisa 2 campos…», cada error junto a su campo, foco en el primero y lo escrito conservado | Negativo |
| CP-K04 | RF-38 · RF-46 | Código postal 99999: «Escribe un código postal válido.»; un código válido de 5 cifras se acepta | Límite |
| CP-K05 | RF-37 · CR-15 | Con sesión, rellenar, cerrar sesión y volver: formulario en blanco y carrito conservado | Límite |
| CP-K06 | RF-39 · CA-A3-12 | Elegir «Exprés» en una marca: el resumen suma su coste y el total = subtotales + envíos elegidos | Positivo |
| CP-K07 | RF-39 · CR-58 | Marca con más de 40,00 €: estándar gratis («gratis (antes X €…)») y cuenta 0; con exprés se cobra; con 40,00 € justos se paga | Límite |
| CP-K08 | RF-39 · CA-A3-13 | Marca sin métodos de envío: aviso E-06 y no se puede continuar | Negativo |
| CP-K09 | RF-40 · RF-45 · CA-A3-06 · CR-22 | Revisión: un bloque por marca con líneas, envío, plazo y subtotal; dirección y contacto completos; total **exactamente** igual que el del carrito | Positivo |
| CP-K10 | RF-40 · CR-14 | Cambiar el carrito en otra pestaña y pagar: no se cobra, «Tu carrito ha cambiado…» y total nuevo | Negativo |
| CP-K11 | RF-40 · CA-A3-04 · CR-19 | Precio cambiado: «Antes X · ahora Y», no se paga hasta confirmar y luego el total usa el nuevo | Límite |
| CP-K12 | RF-36 · CA-A3-03 · CR-19 | Stock insuficiente: vuelve al carrito con E-02 y no se paga | Negativo |
| CP-K13 | RF-41 · CA-03 | Pago con éxito: se llega a la confirmación con número `IC-AAAA-NNNNNN` y el carrito queda vacío | Positivo |
| CP-K14 | RF-41 · RF-42 · CA-A3-08 | Fallo forzado: rechazo E-10 («El pago simulado ha sido rechazado…»), carrito conservado, sin pedido, y «Reintentar» lo paga | Negativo |
| CP-K15 | RF-41 · CA-A3-07 | Doble clic en «Realizar pago»: una sola referencia y un solo pedido | Límite |
| CP-K16 | RF-41 · CR-13 · CR-17 | Tras pagar, reabrir el checkout muestra el pago hecho; un artículo nuevo empieza otro checkout con otra referencia; pagar en otra pestaña no cobra dos veces | Límite |
| CP-K17 | RF-41 · CR-25 · CR-41 | Tarjeta (según lo que se decida en 12.2): vacía, número inválido, caducada o código de 2 cifras → error junto a cada campo y no se llama al servidor; Bizum y PayPal sin formulario | Negativo |
| CP-K18 | RF-43 · CA-A3-14 · CR-60 | Sin aceptar las condiciones, «Realizar pago» desactivado con su motivo; al aceptar se activa y se paga; el texto de las condiciones se puede leer | Positivo |
| CP-K19 | RF-44 · CA-06 | En el resumen, «Vendedor: el grupo» y el enlace a las condiciones de compra | Positivo |
| CP-K20 | RF-47 · CA-A3-15 | Sin sesión, «Compra como invitado» y pagar: el pedido no aparece en ninguna cuenta al iniciar sesión después | Positivo |
| CP-K21 | RF-48 · CA-A3-16 | Con sesión y «Guardar esta dirección», la siguiente compra la ofrece en el desplegable; sin marcarla, no se guarda; el invitado no ve la casilla | Positivo |
| CP-K22 | RF-48 · CA-A3-16 | Sin navegador: `POST /api/direcciones` sin sesión → 401 | Negativo |
| CP-K23 | RF-36 · CA-A3-11 | Sin navegador: una ruta de un checkout ajeno (otra cookie de carrito) → 404 | Negativo |

### 12.4 Lo que no se prueba con Playwright en este bloque

| Requisito o regla | Por qué | Dónde está cubierto |
|---|---|---|
| Idempotencia con la misma clave y E-09 en paralelo (CA-A3-07, parte de API) | Carreras que el navegador no controla | `tests/checkout/*.test.js` (vitest) |
| CA-A3-09 (fuera de la demo) | Necesita otro entorno del servidor | vitest, salvo que se proponga cómo arrancarlo (12.2) |
| CA-A3-10 (ninguna tabla con columnas de tarjeta) | Es de la base de datos, no de la pantalla | vitest o revisión del esquema |

### 12.5 Datos y entorno

- **Base `indiconnect_e2e`** recreada con la semilla v2 en cada ejecución. Cada caso llena su propio carrito y deja el navegador limpio al terminar.
- **Usuario de prueba:** el cliente de la semilla, con la contraseña leída de `datos/semilla/v2/credenciales-demo.json`, solo en los casos con sesión (CP-K05 y CP-K21).
- **Ficheros:** `tests/e2e/checkout.spec.ts`, `docs/pruebas/h5-checkout-fichas.md` y `docs/pruebas/h5-checkout-informe.md`. En la documental, añade el área `checkout` a `AREAS` y su prueba a `CODIGO` en `tools/pruebas/generar.mjs`, igual que hizo Alberto con el carrito y el catálogo.
- **No toques** los ficheros de pruebas de Alberto. Si necesitas cambiar `playwright.config.ts` o `tests/e2e/servidor.mjs`, enséñame el cambio y espera, porque los usa también él.
