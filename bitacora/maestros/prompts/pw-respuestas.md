# Playwright · respuestas y decisiones de Lucía a Claude Code

Mensajes cortos que Lucía Guerra (testing) mandó a Claude Code durante las pruebas de sistema del Hito 5, después de cada plan, de cada tanda de preguntas o de cada resultado. El Product Owner (Alberto Guerrero) le delegó las decisiones y la aprobación de las fichas. Cada decisión quedó además en la sección «Decisiones» de las fichas de su bloque (`docs/pruebas/h5-<bloque>-fichas.md`), con quién, cuándo, qué y por qué; las de pedidos, cuenta y favoritos están allí.

Al final de cada prompt maestro se añadió siempre:

```
Empieza por el paso 1 (explorar y planificar) y para.
```

## Checkout (tarea 2) · 27/12/2026

### Decisiones

```
El Product Owner (Alberto) me ha delegado las decisiones y la aprobación de las fichas del checkout. Decido, hoy 27/12/2026:
1. Tarjeta: vale la tarjeta de prueba (CR-41). CA-A3-10 queda sustituido.
2. Stock insuficiente: vale el comportamiento actual: se queda en el checkout con el mensaje E-02 exacto, un enlace «Volver al carrito» que lleva al carrito, y no se paga. CA-A3-03 se ajusta a esto.
3. Pasos: tres pasos, con «Tramitar pedido · paso 1 de 3».
4. Tipos de caso: un caso puede cubrir varios requisitos; en cada ficha se justifica el tipo que falte.

Haz esto:
a) Actualiza las fichas con estas decisiones y quita las marcas [provisional]. Estado de todas: «aprobadas por Lucía Guerra por delegación del Product Owner, 27/12/2026». Al final del fichero, una sección «Decisiones» con cada una: quién, cuándo, qué y por qué.
b) Programa tests/e2e/checkout.spec.ts siguiendo las fichas y el estilo de las pruebas de Alberto.
c) Ejecuta checkout.spec.ts y después la batería completa dos veces, sin reintentos y con un solo proceso. Si algo falla, clasifícalo y no cambies ningún resultado esperado.
d) Escribe docs/pruebas/h5-checkout-informe.md.
e) Prepara también, sin subirlo, lo que hay que cambiar en la documental: el área «checkout» en tools/pruebas/generar.mjs y un cambio en requisitos/cambios.json que recoja el ajuste de CA-A3-03 y la sustitución de CA-A3-10.
No hagas commit ni push. Al terminar, dame el resultado: pasan, fallan y defectos.
```

### Defectos y subida

```
Confirmo la severidad y la prioridad de D-02 y D-03. Ahora:
1. En la documental: añade D-02 y D-03 a la lista de defectos de la sección Testing, escribe los textos en inglés de los 23 casos y haz que los enlaces al código del checkout apunten a la rama test/e2e-checkout.
2. Comprueba en local la sección Testing en español e inglés.
3. Haz un commit en cada repositorio (aplicación y documental), en la rama test/e2e-checkout, sin atribución a herramientas de IA, y haz push de las dos ramas a GitHub. No abras pull request todavía.
4. Dime qué has subido y en qué rama.
```

```
Antes de subir:
1. En «Qué toca probar ahora · Lucía», marca como hechas la tarea 1 (revisión y ejecución de la PR 37: 79 de 80) y la tarea 2 (checkout: 21 de 23, defectos D-02 y D-03).
2. Traduce al inglés los textos que salen en español en la versión inglesa («Abierto» y «RF-36 a RF-48»).
Haz un commit con esto en la documental y después haz push de la rama test/e2e-checkout en los dos repositorios (aplicación y documental). No abras pull request. Dime qué has subido.
```

## Favoritos (tarea 5) · 27/12/2026

```
Confirmo severidad media y prioridad media para D-06. Quita «propuestas, pendientes de confirmar» del informe de favoritos y de la sección Testing, haz commit y push en las dos ramas test/e2e-checkout.
```

## Marcas y operación del grupo (tarea 6) · 27/12/2026

### Decisiones

```
Decido yo, por delegación del Product Owner, hoy 27/12/2026. Acepto tus 4 ajustes de casos y tus 9 recomendaciones:
1. Se incluye RF-87 (CA-12 lo une a RF-88): el bloque queda en 11 requisitos.
2. CA-12 con importes exactos: marca nueva al 10 %, envío 0 € y productos de 100, 50 y 30 €, con tres compras reales. Resultado esperado: 150,00 € y 15,00 €.
3. Una marca nueva para O01, O02, O03 y O05; queda de baja y desaparece al recrear la base.
4. CP-M04: en pantalla, alta, precio y retirada; nombre y descripción por API. Que el formulario no edite nombre ni descripción es una observación, no un defecto.
5. CP-M01: el subpedido ajeno se comprueba pidiendo el cambio de estado por API: 404 «No hemos encontrado ese subpedido.».
6. CP-O04: en pantalla, lo que muestra el panel (importes del pedido y subpedidos como letra con su historial); el estado de cada subpedido, por API. Observación, no defecto.
7. Historial (CA-09): el nombre de la marca en pantalla y el usuario exacto en la base de pruebas.
8. Textos provisionales: valen los del contrato. «Agotada» sin distinguir mayúsculas, porque D-04 ya lo recoge.
9. Tipos de caso: un caso puede cubrir varios y se justifica el tipo que falte.

Anota estas decisiones en «Decisiones» (quién, cuándo, qué y por qué). Escribe todas las fichas sin parar entre grupos y enséñame el resumen y la sección «Decisiones».
```

### Aprobación de las fichas

```
Apruebo las 12 fichas tal como están, incluida la decisión 3 aplicada como una marca por caso.

Decisión 11 (Lucía Guerra, por delegación del Product Owner, 27/12/2026): para este bloque tomo como referencia RF-80 a RF-91 y los criterios CA-08 a CA-15 del apartado 9.4 del diseño, aunque la nota de CR-31 los deje pendientes de decisión del PO. Apruebo también CA-A6-04 (catálogo de marca) y CA-A6-05 (alta completa) como criterios de prueba. Por qué: el PO me delegó las decisiones de testing y el bloque ya está integrado en la aplicación; se lo comunicaré en el resumen final para que actualice la nota de CR-31 y los documentos base.

Añádela a «Decisiones», quita «(propuesto)» de CP-M04 y CP-O02 indicando que los aprobé yo, y sigue con el código: pruebas, comprobar que cada una puede fallar y batería completa dos veces, sin reintentos y con un solo trabajador.
```

## Cierre · 27/12/2026

```
Abre las dos pull requests desde test/e2e-checkout: una en la aplicación y otra en la documental, hacia la rama principal del repositorio de Alberto (del que sale el mío). Descripción: las 6 tareas de testing, resultados (147 casos, 142 pasan; vitest 382/382), defectos D-01 a D-06 y enlace a los informes. Si no puedes crearlas tú, dame los enlaces para abrirlas yo.
```
