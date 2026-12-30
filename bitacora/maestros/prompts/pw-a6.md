# Prompt · Pruebas con Playwright · Bloque A6 · Marcas y operación del grupo (tarea 6)

Prompt de pruebas de la tarea 6 y última de «Qué toca probar ahora · Lucía»: **marcas y operación del grupo** (portal de la marca y panel del operador). Login, catálogo y carrito los probó Alberto; checkout, pedidos, cuenta y favoritos, Lucía. Sus fichas y pruebas (`docs/pruebas/h5-pedidos-fichas.md`, `tests/e2e/pedidos.spec.ts`…) son el **modelo** que hay que seguir (formato, ayudantes, limpieza, estilo y sección «Decisiones»). Pégalo entero en la sesión de Claude Code, abierta en la carpeta de la aplicación.

Se apoya en la clase «Programar desde la regla, no desde la pantalla», en el prompt ya aprobado del login (`docs/pruebas/h5-login-prompt.md`) y en la plantilla de bloques.

---

## 1. Papel

Actúa como ingeniero de pruebas. Tu trabajo es demostrar con evidencia si el sistema cumple el requisito, no confirmar lo que la pantalla ya hace. **Una prueba que no puede fallar no sirve.**

## 2. Encargo

| Campo | Valor |
|---|---|
| Bloque | **A6 · Marcas y operación del grupo** (`marcas-operacion`) |
| Requisitos y criterios | RF-80 a RF-89 y RF-91 (RF-90 ya está en el login) · **CA-08 a CA-15, aprobados** · cambios CR-31, CR-28, CR-45, CR-46 y CR-48. Detalle en el apartado 12 |
| Mi parte | Pruebas de extremo a extremo (nivel 3) del portal de la marca (subpedidos, estados, historial, catálogo y stock) y del panel del operador (marcas, comisiones, pedidos, ventas, comisión acumulada y fallos de confirmación), con un navegador por rol |
| Fuera de alcance | Lo del cliente (ya probado). Inicio de sesión de cada rol (login). Lo ya cubierto en CP-P10 y CP-P16 se cita, no se repite |
| Repositorio de la aplicación | `~\IndiConnect\INDICONNECT-APP` · **sigue en la rama `test/e2e-checkout`** (no crees otra: todo se sube junto al final) |
| Repositorio de la documental | `~\IndiConnect\indiconnect-landing` · rama `test/e2e-checkout` |
| Product Owner que aprueba | Alberto Guerrero ha **delegado en Lucía Guerra** (pruebas) las decisiones y la aprobación de las fichas. Cada decisión se anota en la sección «Decisiones» de las fichas: quién, cuándo, qué y por qué |

Sigue además el apartado 12, que es el específico de este bloque.

## 3. Principio rector: programar desde la regla, no desde la pantalla

Primero se decide qué debe ocurrir; después se escribe la prueba que lo comprueba.

- El **resultado esperado sale del requisito**, nunca de lo que el sistema devuelve hoy.
- Fuentes del resultado esperado, **por orden de autoridad**:
  1. Criterios de aceptación y decisiones del Product Owner del bloque A6 (apartado 12.1).
  2. Fichas y enunciados vigentes de la documental (requisitos, «Cambios», trazabilidad).
  3. Contratos de `los contratos de `/marca` y `/operador` en `docs/api/``, con los textos exactos de los mensajes.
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

Foco de este encargo: **nivel 3**, con Playwright. Lo que ya cubren `tests/gestion/*.test.js` y `tests/pedidos/*.test.js` (vitest) se cita en la ficha y no se duplica, salvo que el criterio pida ver el resultado en pantalla.

## 5. Proceso (en este orden)

1. **Explorar y planificar.** Lee el bloque y dime en 10 líneas como máximo:
   - qué has encontrado;
   - la regla y el criterio de cada requisito, y cuáles no la tienen;
   - en qué nivel va cada uno;
   - qué no se puede automatizar.

   Para y espera mi visto bueno.
2. **Fichas.** Escribe una ficha por caso en `docs/pruebas/h5-marcas-operacion-fichas.md`, con el formato del apartado 8.
   - Cada requisito implementado lleva al menos **un caso positivo, uno negativo y uno límite**.
   - Para cada ficha, propón la opción que recomiendas y por qué.
3. **Parada de aprobación.** No programes nada hasta que el Product Owner apruebe las fichas. Preséntalas por grupos de requisitos, no todas a la vez.
4. **Programación.** Una prueba por ficha, con el **código de la ficha al inicio del título** y, entre corchetes, su requisito y su criterio (`CP-… · título [RF-xx · CA-xx]`).
   - Aplicación: `tests/e2e/marcas-operacion.spec.ts`. Reutiliza `playwright.config.ts` y `tests/e2e/servidor.mjs`.
   - Documental: la estructura del apartado 12.
5. **Ejecución.** Primero el fichero del bloque y después la batería completa, **sin reintentos y con un solo proceso**. Repite la batería una segunda vez: un caso que pasa una vez y falla la otra es **inestable** y se anota.
6. **Clasificación de fallos.** Si algo falla, antes de tocar nada, clasifícalo: requisito, datos, entorno, localizador o código.
   - Si es un fallo de la prueba, corrígela **sin cambiar ningún resultado esperado**.
   - Si es un incumplimiento del sistema, anótalo como defecto (`D-xx`) y **no cambies la aplicación ni la landing sin mi permiso**.
7. **Comprobar que puede fallar.** En las comprobaciones importantes, estropea la condición solo durante una ejecución y verifica que la prueba falla. Por ejemplo, con una variable de entorno de la aplicación o un dato alterado en la base de pruebas, sin guardar el cambio. Declara cuáles se comprobaron así y cuáles no.
8. **Documentación.** Genera el informe de la ejecución (`docs/pruebas/h5-marcas-operacion-informe.md`). Actualiza las fichas con el resultado observado, la trazabilidad ficha → prueba y las diferencias entre ficha y código.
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
- `docs/pruebas/h5-marcas-operacion-fichas.md`, con las fichas aprobadas y el resultado observado.
- Las pruebas (`tests/e2e/marcas-operacion.spec.ts`).
- `docs/pruebas/h5-marcas-operacion-informe.md`, con el informe de la primera ejecución.
- El informe de Playwright y el registro de ejecución.
- La lista de defectos y las métricas.
- La sección «Testing» de la documental actualizada.
- La tarea de Asana del bloque actualizada con los enlaces, solo cuando lo pida.

## 12. Bloque A6 · Marcas y operación del grupo

### 12.1 Fuentes (por orden de autoridad)

1. **Criterios aprobados** (apartado 9.4 del diseño del Hito 3, en la documental). Son la base de este bloque:

   | CA | Requisitos | Dado · cuando · entonces |
   |---|---|---|
   | CA-08 | RF-80 · RF-90 | La Marca A solo ve sus subpedidos; uno de la Marca B responde «no encontrado» y las pantallas del operador le deniegan el acceso |
   | CA-09 | RF-81 · RF-91 | De «confirmado» a «preparado»: el importe no cambia y el historial guarda el estado anterior, el nuevo, el usuario y el instante |
   | CA-10 | RF-81 | De «enviado» a «preparado» se rechaza con «No se puede pasar de «Enviado» a «Preparado»» y sigue en «enviado» |
   | CA-11 | RF-85 | Comisión de 120 % o 12,345 %: se rechaza indicando el rango (0 a 100) o el máximo de dos decimales; un cambio válido solo afecta a los subpedidos que se creen después |
   | CA-12 | RF-87 · RF-88 | Comisión del 10 % y subpedidos de 100 € (enviado), 50 € (preparado) y 30 € (cancelado): ventas 150,00 € y comisión 15,00 €; el cancelado no cuenta |
   | CA-13 | RF-84 | Dar de baja la Marca C con un subpedido «preparado»: deja de verse en el catálogo sin borrarse y sus subpedidos en curso se mantienen |
   | CA-14 | RF-89 | La Marca C no confirma: no se crea pedido y el operador ve el intento con el instante, la marca, la causa y «Revertido» |
   | CA-15 | RF-83 | Stock de −3 en una variante con 5: se rechaza con un mensaje de validación y sigue en 5 |
2. **Cambios:** CR-31 (portal de marca, panel del operador y control de acceso por roles), CR-28 (nombres de las marcas), CR-45, CR-46 y CR-48 (condiciones, devoluciones y logo de cada marca).
3. **Contratos:** `docs/api/marca.md`, `docs/api/operador.md` (o los que existan para `/marca` y `/operador`) y el control de acceso por roles.
4. **Comprobaciones manuales existentes** de A6 en `docs/pruebas/`. Son fuente de casos, no de resultados.
5. **Datos:** `datos/semilla/v2`. Las cuentas de marca y de operador están en `credenciales-demo.json`.
6. **Lo ya probado que se reutiliza:** el estado desde el portal de la marca (CP-P10, en `pedidos.spec.ts`) y la comisión acumulada (CP-P16). Cítalo y no lo dupliques.

### 12.2 Huecos que ya conocemos (decide Lucía, por delegación del PO)

- **RF-87** (comisión acumulada por marca) no está en la lista de la tarea 6, pero CA-12 lo cubre junto a RF-88. Inclúyelo y pregúntale a Lucía si está de acuerdo.
- **RF-90** (roles) ya está en el login; aquí solo se comprueba que cada rol ve y cambia lo suyo (CA-08). **D-06** (de favoritos) afecta también a estas cuentas: tenlo en cuenta y no lo dupliques.
- **CA-12 necesita subpedidos en tres estados** (enviado, preparado y cancelado) con importes exactos de 100 €, 50 € y 30 €. Propón cómo prepararlos en `indiconnect_e2e`: con compras de verdad y estados desde el portal, o con un ajuste directo en la base de pruebas. Si los importes exactos no se pueden conseguir con productos de la semilla, propón importes equivalentes y calcula el resultado esperado con la misma regla.
- **CA-14 (fallos de confirmación):** se provoca con «Forzar que una marca no confirme», como en CP-P05.
- **Catálogo y stock de la marca (RF-82 y RF-83):** cualquier cambio se hace solo en la base de pruebas y se restaura.

### 12.3 Casos propuestos

Códigos `CP-M01`… (portal de la marca) y `CP-O01`… (panel del operador).

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-M01 | RF-80 · RF-90 · CA-08 | La Marca A solo ve sus subpedidos; el de la Marca B, por su dirección, da «no encontrado»; las pantallas del operador le deniegan el acceso | Positivo y negativo |
| CP-M02 | RF-81 · RF-91 · CA-09 | De «confirmado» a «preparado»: el importe no cambia y el historial muestra el estado anterior, el nuevo, el usuario y la hora | Positivo |
| CP-M03 | RF-81 · CA-10 | Un subpedido «enviado» no puede volver a «preparado»: aviso exacto y sigue en «enviado» (en pantalla, si se ofrece; si no, por la API) | Negativo |
| CP-M04 | RF-82 | La marca edita un producto de su catálogo (nombre, precio o descripción) y el cambio se ve en el catálogo público; no puede editar productos de otra marca | Positivo y negativo |
| CP-M05 | RF-83 · CA-15 | Stock de una variante: un valor válido se guarda y se ve en la ficha; −3 se rechaza y sigue igual; 0 la deja «Agotada» | Límite |
| CP-O01 | RF-84 · CA-13 | El operador da de baja una marca con un subpedido «preparado»: desaparece del catálogo, no se borra y su subpedido sigue; al reactivarla, vuelve | Positivo |
| CP-O02 | RF-84 | Dar de alta una marca nueva: aparece en la lista y, con productos, en el catálogo (según lo que permita la pantalla) | Positivo |
| CP-O03 | RF-85 · CA-11 | Comisión de 120 % y de 12,345 %: se rechaza con su motivo; 0, 100 y dos decimales se aceptan; un cambio solo afecta a los subpedidos nuevos | Límite |
| CP-O04 | RF-86 | El operador ve los pedidos con sus subpedidos de todas las marcas, con estado e importes | Positivo |
| CP-O05 | RF-87 · RF-88 · CA-12 | Con subpedidos enviado, preparado y cancelado: ventas y comisión acumulada exactas; el cancelado no cuenta | Positivo y límite |
| CP-O06 | RF-89 · CA-14 | Una marca no confirma: no hay pedido y el operador ve el intento con instante, marca, causa y «Revertido» | Negativo |
| CP-O07 | RF-90 | Un cliente y una marca no pueden entrar en el panel del operador (pantalla y API: 403 o «no tienes acceso») | Negativo |

### 12.4 Lo que no se prueba con Playwright

| Requisito o regla | Por qué | Dónde está cubierto |
|---|---|---|
| Comisión congelada al crear el subpedido (CA-11, parte interna) | Estado interno | `tests/gestion/*.test.js` (vitest) |
| Todas las combinaciones de transiciones | Tabla de la máquina de estados | vitest |
| Estado desde el portal y comisión acumulada básica | Ya están en CP-P10 y CP-P16 | `tests/e2e/pedidos.spec.ts` |

### 12.5 Datos y entorno

- **Base `indiconnect_e2e`** recreada con la semilla v2. Cada rol (cliente, marca A, marca B y operador) en su propio contexto de navegador. Lo que cambie (marcas, comisiones, stock o catálogo) se restaura al terminar.
- **Ficheros:** `tests/e2e/marcas-operacion.spec.ts`, `docs/pruebas/h5-marcas-operacion-fichas.md` y `docs/pruebas/h5-marcas-operacion-informe.md`. En la documental, el área `marcas-operacion` en `AREAS` y su prueba en `CODIGO` de `tools/pruebas/generar.mjs`, apuntando a la rama `test/e2e-checkout`.
- **No toques** las pruebas de Alberto ni las anteriores de Lucía. Reutiliza sus ayudantes copiándolos si hace falta.
- **Al terminar:** commit en las dos ramas y push, sin pull request. En «Qué toca probar ahora · Lucía», marca la tarea 6 como hecha, con su resultado.
