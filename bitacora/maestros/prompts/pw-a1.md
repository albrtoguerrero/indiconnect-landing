# Prompt · Pruebas con Playwright · Bloque A1 · Catálogo

Prompt de pruebas del **catálogo**, el siguiente bloque después del login, en el mismo orden en que se programó el backend: login → datos de prueba → **catálogo** → carrito → checkout → pedido → marcas y operación. Sale de la plantilla unificada de testing. Pégalo entero al inicio de la sesión de Claude Code, abierta en la carpeta de la aplicación.

Se apoya en la clase «Programar desde la regla, no desde la pantalla», en el prompt ya aprobado del login (`docs/pruebas/h5-login-prompt.md`) y en la plantilla de bloques.

---

## 1. Papel

Actúa como ingeniero de pruebas. Tu trabajo es demostrar con evidencia si el sistema cumple el requisito, no confirmar lo que la pantalla ya hace. **Una prueba que no puede fallar no sirve.**

## 2. Encargo

| Campo | Valor |
|---|---|
| Bloque | **A1 · Catálogo y navegación** (`catalogo`) |
| Requisitos y criterios | **Tanda 1 (Fase 1, ahora):** RF-01, RF-02, RF-03 y RF-10 · CA-16 · CA-A1-01 a CA-A1-09. **Tanda 2 (Fase 2, cuando toque en el orden):** RF-04 a RF-09, RF-11 a RF-18 y RF-33 · CA-17 · CA-18 · cambios CR-40, CR-44 a CR-48, CR-51 a CR-55, CR-57, CR-59 y CR-62. Detalle en el apartado 12 |
| Mi parte | Pruebas de extremo a extremo (nivel 3) del catálogo, la ficha, el inicio, la página de marca y favoritos |
| Fuera de alcance | Carrito, checkout y pedidos, salvo el gesto «Añadir al carrito» de la ficha y «Mover a favoritos» (RF-33). La gestión del catálogo desde el portal de la marca (RF-82, bloque A6) |
| Repositorio de la aplicación | `~\IndiConnect\INDICONNECT-APP` · rama de trabajo `test/e2e-catalogo` (créala desde `main` actualizado) |
| Repositorio de la documental | `~\IndiConnect\indiconnect-landing` · rama `test/e2e-catalogo` |
| Product Owner que aprueba | Alberto Guerrero. Quien trabaja contigo es Lucía Guerra (pruebas) |

Sigue además el apartado 12, que es el específico del catálogo.

## 3. Principio rector: programar desde la regla, no desde la pantalla

Primero se decide qué debe ocurrir; después se escribe la prueba que lo comprueba.

- El **resultado esperado sale del requisito**, nunca de lo que el sistema devuelve hoy.
- Fuentes del resultado esperado, **por orden de autoridad**:
  1. Criterios de aceptación y decisiones del Product Owner del bloque A1 (apartado 12.1).
  2. Fichas y enunciados vigentes de la documental (requisitos, «Cambios», trazabilidad).
  3. Contratos de `docs/api/catalogo.md`, con los textos exactos de los mensajes.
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

Foco de este encargo: **nivel 3**, con Playwright. Lo que ya cubren `tests/catalogo/api.test.js` y `tests/catalogo/fase2.test.js` (vitest) se cita en la ficha y no se duplica, salvo que el criterio pida ver el resultado en pantalla.

## 5. Proceso (en este orden)

1. **Explorar y planificar.** Lee el bloque y dime en 10 líneas como máximo:
   - qué has encontrado;
   - la regla y el criterio de cada requisito, y cuáles no la tienen;
   - en qué nivel va cada uno;
   - qué no se puede automatizar.

   Para y espera mi visto bueno.
2. **Fichas.** Escribe una ficha por caso en `docs/pruebas/h5-catalogo-fichas.md`, con el formato del apartado 8.
   - Cada requisito implementado lleva al menos **un caso positivo, uno negativo y uno límite**.
   - Para cada ficha, propón la opción que recomiendas y por qué.
3. **Parada de aprobación.** No programes nada hasta que el Product Owner apruebe las fichas. Preséntalas por grupos de requisitos, no todas a la vez.
4. **Programación.** Una prueba por ficha, con el **código de la ficha al inicio del título** y, entre corchetes, su requisito y su criterio (`CP-… · título [RF-xx · CA-xx]`).
   - Aplicación: `tests/e2e/catalogo.spec.ts`. Reutiliza `playwright.config.ts` y `tests/e2e/servidor.mjs`.
   - Documental: la estructura del apartado 12.
5. **Ejecución.** Primero el fichero del bloque y después la batería completa, **sin reintentos y con un solo proceso**. Repite la batería una segunda vez: un caso que pasa una vez y falla la otra es **inestable** y se anota.
6. **Clasificación de fallos.** Si algo falla, antes de tocar nada, clasifícalo: requisito, datos, entorno, localizador o código.
   - Si es un fallo de la prueba, corrígela **sin cambiar ningún resultado esperado**.
   - Si es un incumplimiento del sistema, anótalo como defecto (`D-xx`) y **no cambies la aplicación ni la landing sin mi permiso**.
7. **Comprobar que puede fallar.** En las comprobaciones importantes, estropea la condición solo durante una ejecución y verifica que la prueba falla. Por ejemplo, con una variable de entorno de la aplicación o un dato alterado en la base de pruebas, sin guardar el cambio. Declara cuáles se comprobaron así y cuáles no.
8. **Documentación.** Genera el informe de la ejecución (`docs/pruebas/h5-catalogo-informe.md`). Actualiza las fichas con el resultado observado, la trazabilidad ficha → prueba y las diferencias entre ficha y código.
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
- `docs/pruebas/h5-catalogo-fichas.md`, con las fichas aprobadas y el resultado observado.
- Las pruebas (`tests/e2e/catalogo.spec.ts`).
- `docs/pruebas/h5-catalogo-informe.md`, con el informe de la primera ejecución.
- El informe de Playwright y el registro de ejecución.
- La lista de defectos y las métricas.
- La sección «Testing» de la documental actualizada.
- La tarea de Asana del bloque actualizada con los enlaces, solo cuando lo pida.

## 12. Bloque A1 · Catálogo

### 12.1 Fuentes de este bloque (por orden de autoridad)

1. **Criterios aprobados** de la documental (apartado 9.5 del diseño del Hito 3): **CA-16**, **CA-17** y **CA-18**.
2. **Criterios propuestos** del prompt maestro de A1 (`bitacora/maestros/prompts/a1-f1.md` en la documental): **CA-A1-01 a CA-A1-09**. Están propuestos y pendientes de aprobación (S-A1-06). Úsalos y marca en la ficha «criterio propuesto».
3. **Contrato:** `docs/api/catalogo.md` (textos exactos de error, páginas de 12 productos, orden por defecto, reglas A1·RN-02 a A1·RN-08).
4. **Comprobaciones manuales existentes:** `docs/pruebas/catalogo-manual.md` (21 de Fase 1 y F1 a F10 de Fase 2). Son una fuente de casos, no de resultados esperados: el resultado sigue saliendo de 1 a 3.
5. **Cambios** de «Cambios» de la documental que tocan el catálogo:

   | CR | Qué cambia |
   |---|---|
   | CR-40 | Fotos propias; cada color de pantalones, camisetas y mocasines es un producto distinto; miniaturas de todas las vistas |
   | CR-44 a CR-46 | Lo que la ficha muestra del envío, la devolución y el plazo de cada marca |
   | CR-47 | Lo que se programó de la Fase 2: filtros, búsqueda, orden, «Cargar más», portada, página de marca, relacionados y «Mover a favoritos» |
   | CR-48 | Logos de las marcas |
   | CR-51 y CR-52 | Segunda foto, carrusel y cinta de novedades |
   | CR-53 | «Volver al catálogo» regresa al mismo punto, con filtros, páginas y posición |
   | CR-54 | «También en otros colores» en la ficha |
   | CR-55 | Guía de tallas en la ficha |
   | CR-57 | La gorra solo en blanco |
   | **CR-59** | Una tarjeta por modelo, con círculos de color. **Está en la rama `feat/hito4-feedback`, pendiente de integrar** |
   | **CR-62** | Animación de favoritos. **Pendiente de integrar** |
6. **Datos:** `datos/semilla/v2` (marcas Sara, PushAndBear, Tradivarus y Reska).

### 12.2 Contradicciones y huecos que ya conocemos (pregúntame antes de decidir)

- **Qué versión se prueba.** Antes de nada, mira en `main` si CR-59 y CR-62 están integrados. Si no lo están, sus casos quedan **bloqueados**, con esa causa, y no se prueba la rama sin mi permiso. Con CR-59 integrado cambia lo que se espera del listado: una tarjeta por modelo, y el contador y las páginas cuentan modelos.

- **«Agotada» o «agotada».** CA-18, aprobado, dice «Agotada»; CA-A1-08, propuesto, dice «agotada». En el visto bueno del catálogo Fase 2 se pidió «Agotada», con mayúscula y **visible también para lectores de pantalla** (texto real, no solo `aria-hidden` ni solo tachado o color). Manda CA-18. Si la aplicación no lo cumple, es un **defecto**, no un cambio de la prueba.
- **Marcas de los criterios.** CA-A1-03 y CA-A1-04 hablan de «Aurora» y «Brisa», que eran los nombres provisionales de la semilla v1. Con la v2, usa dos marcas reales de la semilla (por ejemplo Sara y PushAndBear) y anótalo en la ficha.
- **Precondiciones que la semilla v2 no tiene.** CA-16 y CA-A1-02 necesitan una **marca dada de baja**, un **producto inactivo** y un **producto sin variantes**, y la semilla v2 no los trae. Propón cómo crearlos en la base `indiconnect_e2e` antes del caso: por ejemplo, el operador da de baja una marca por su API, o un ajuste SQL solo en la base de pruebas. Al acabar, se deja como estaba. **No añadas datos a la semilla sin mi permiso.**
- **CA-A1-09 (`marca=abc` → 400)** es de API: va como **sistema sin navegador** (`request`), no con página.
- **RF-11 (disponibilidad por talla)** no expone unidades: solo disponible o agotada.

### 12.3 Casos propuestos

Son una propuesta para el paso 2: cada requisito necesita al menos uno **positivo**, uno **negativo** y uno **límite**. Códigos `CP-C01`…; en la ficha, el criterio y si es aprobado o propuesto.

**Tanda 1 · Fase 1 (ahora)**

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-C01 | RF-01 · RF-02 · CA-A1-01 | Sin filtros, salen productos de las 4 marcas, cada tarjeta con su marca, nombre y «desde X,XX €»; el contador «N resultados» coincide con el total de la API | Positivo |
| CP-C02 | RF-01 · CA-16 · CA-A1-02 | Con una marca dada de baja, ninguno de sus productos aparece, y su ficha dice «No hemos encontrado este producto.» | Negativo |
| CP-C03 | RF-01 · CA-A1-02 | Producto inactivo y producto sin variantes: no aparecen; su URL directa da la misma página de error con «Ir al catálogo» | Negativo |
| CP-C04 | RF-03 · CA-A1-03 | Filtrar por una marca: solo sus productos; el contador = el número junto a la casilla; aparece el chip | Positivo |
| CP-C05 | RF-03 · CA-A1-04 | Dos marcas: productos de las dos y de ninguna otra; dos chips; quitar un chip desmarca su casilla | Positivo |
| CP-C06 | RF-03 · CA-A1-05 | Marca sin productos visibles (UUID válido inexistente en la URL): «No hay resultados con estos filtros.» y «Quitar filtros», que vuelve al listado completo | Límite |
| CP-C07 | RF-03 | Los filtros viven en la URL: al recargar y al abrir la URL en otro contexto, mismo listado y mismas casillas marcadas | Positivo |
| CP-C08 | RF-03 · CA-A1-09 | Sin navegador: `GET /api/productos?marca=abc` → 400 con `{ codigo: "E-05", campo: "marca" }` y el mensaje del contrato | Negativo |
| CP-C09 | RF-10 · CA-A1-06 | Ficha completa: nombre, marca, categoría, descripción, imágenes con texto alternativo (contador «1 de N» y ‹ ›), precio y tallas | Positivo |
| CP-C10 | RF-10 · CA-A1-07 | Precio «desde»: en el listado, el de la variante más barata; en la ficha cambia al elegir otra talla (p. ej. Vaquero recto 44,95 / 47,95 / 49,95 €) | Positivo |
| CP-C11 | RF-10 · CA-A1-08 · CA-18 | Talla sin stock (Camiseta básica de algodón, blanco, M): aparece como «Agotada», no se puede elegir, el lector de pantalla la anuncia y «Añadir al carrito» no se activa con ella | Límite |
| CP-C12 | RF-10 | Sin elegir color ni talla, «Añadir al carrito» está deshabilitado con «Elige primero un color y después una talla.»; al elegir y añadir, «Añadido al carrito.» y sube «Carrito (N)» | Negativo |
| CP-C13 | RF-01 | Servidor caído (simúlalo con `page.route` devolviendo error): «No hemos podido cargar el catálogo. Inténtalo de nuevo.» con «Reintentar» y sin tarjetas a medias; al reintentar con el servidor bien, carga | Negativo |

**Tanda 2 · Fase 2 (después, en su turno del orden)**

| Código | Requisito y criterio | Qué se comprueba | Tipo |
|---|---|---|---|
| CP-C14 | RF-04 · RF-05 · RF-06 · CA-17 | Categoría, talla y color: cada filtro estrecha el listado con su chip; talla y color cuentan solo con stock y en la **misma** variante | Positivo |
| CP-C15 | RF-03 a RF-08 · CA-17 | Marca A + talla XS sin coincidencias: «No hay resultados con estos filtros», «Quitar filtros» **y los filtros siguen activos** | Límite |
| CP-C16 | RF-07 | Precio 20–40 €: solo ese rango, con los extremos incluidos; mínimo mayor que máximo: aviso junto al campo y sin búsqueda | Límite |
| CP-C17 | RF-08 | Búsqueda sin mayúsculas ni acentos («CAMISETA», «pantalon») y con todas las palabras | Positivo |
| CP-C18 | RF-09 | Ordenar por precio ascendente, descendente y nombre: el orden exacto de las primeras tarjetas | Positivo |
| CP-C19 | RF-13 | «Cargar más» de 12 en 12, con «Página N de M»; el botón desaparece al final; ninguna tarjeta se repite | Límite |
| CP-C20 | RF-11 · RF-12 · RF-18 · CA-18 | La ficha muestra disponibilidad por talla, plazo de entrega y condiciones de envío y devolución de su marca | Positivo |
| CP-C21 | RF-14 | Favoritos: con sesión, guardar y quitar un producto desde la ficha y verlo o dejar de verlo en Favoritos; sin sesión pide iniciarla. La animación de CR-62 no se comprueba: solo el texto y el estado del botón | Positivo |
| CP-C22 | RF-15 | «En otras marcas del grupo»: hasta 4, misma categoría y nunca la misma marca | Positivo |
| CP-C23 | RF-16 · RF-17 | Inicio con marcas (logo y lema) y destacados; página de marca con solo sus productos; marca de baja → «No hemos encontrado esta marca.» | Positivo |
| CP-C24 | RF-01 · RF-10 · CR-53 | Con filtros y «Cargar más», abrir una ficha, pasar a otra y pulsar «Volver al catálogo»: mismos filtros, mismas páginas cargadas y misma posición. Entrando directo a una ficha, lleva al catálogo normal | Positivo |
| CP-C25 | RF-10 · CR-54 · CR-40 | «También en otros colores»: una miniatura por cada otro color del modelo, que lleva a su ficha; un producto de un solo color (la gorra, CR-57) no muestra el apartado | Límite |
| CP-C26 | RF-10 · CR-55 | «Guía de tallas»: medidas de S a XL y calzado EU 39 a 42 | Positivo |
| CP-C27 | RF-01 · RF-06 · CR-59 | **Solo si CR-59 está integrado:** una tarjeta por modelo con un círculo por color; cada círculo lleva a la ficha de su color; con filtro de color, la tarjeta enseña el color filtrado; el contador cuenta modelos | Positivo |
| CP-C28 | RF-33 | Desde el carrito, «Mover a favoritos»: sin sesión pide iniciarla; con sesión quita la línea y aparece en Favoritos con su color. **Es el único requisito sin ninguna prueba automática** | Positivo |

### 12.4 Lo que no se prueba con Playwright en este bloque

| Requisito | Por qué | Dónde está cubierto |
|---|---|---|
| Inyección SQL y validación de cada parámetro | Es del contrato de la API | `tests/catalogo/api.test.js` (vitest) |
| Reglas de orden y combinación de filtros con todos sus casos | Lógica pura | `tests/catalogo/*.test.js` (vitest). Playwright solo comprueba lo que se ve |
| Caché de imágenes (`Cache-Control`) | No se ve en pantalla | vitest o, si hace falta, `request` |

Pon cada uno en las fichas como «cubierto en otra capa», con el archivo de la prueba, para que cuente en la cobertura.

### 12.5 Datos y entorno

- **Base `indiconnect_e2e`** recreada con la semilla v2 en cada ejecución. Las precondiciones del 12.2 se crean dentro del caso y se deshacen al acabar.
- **Usuario de prueba:** el cliente de la semilla, con la contraseña leída de `datos/semilla/v2/credenciales-demo.json`, solo en los casos que necesitan sesión (CP-C21 y CP-C28).
- **Ficheros:** `tests/e2e/catalogo.spec.ts`, `docs/pruebas/h5-catalogo-fichas.md` y `docs/pruebas/h5-catalogo-informe.md`. En la documental, añade el área `catalogo` a `AREAS` de `tools/pruebas/generar.mjs`.
