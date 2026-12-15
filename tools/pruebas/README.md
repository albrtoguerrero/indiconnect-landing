# Sección «Testing» de la landing

La sección «Testing» (`#testing`) se pinta desde `data/pruebas.json`. Ese fichero lo genera `tools/pruebas/generar.mjs` a partir de las pruebas de Playwright de la aplicación.

## Cada vez que se ejecuta una tanda de pruebas

1. En la aplicación: `npx playwright test` (deja `test-results/resultados.json`).
2. En la landing: `node tools/pruebas/generar.mjs ../INDICONNECT-APP --registrar --nota "Qué se ha ejecutado"`.
3. Comprobar la sección en local y, si quedan casos sin texto en inglés, escribir su campo `en` en `data/pruebas.json`.

## Qué se reescribe y qué se conserva

- **Se reescribe siempre:** código, requisitos, tipo y resultado de cada caso, que salen de la aplicación.
- **Se conserva:** el texto en inglés de cada caso, las notas de cada ejecución, `defects` y `limits`, que escribe una persona.
- **Un área nueva** (por ejemplo, el catálogo) se añade a la lista `AREAS` del script con su fichero de pruebas y sus documentos.
- **Un defecto** se anota a mano en `defects`, con `es`, `en`, `caso` y `estado`; el contador de la sección lo cuenta solo.

## Fichas

El script también copia a `data/pruebas.json` el texto de cada ficha, con su formato (campos, pasos, postcondición), desde los ficheros `docs/pruebas/h5-*-fichas.md` de la aplicación. Reconoce los dos formatos usados (tablas, en el login; viñetas, en el carrito). Una ficha nueva solo necesita seguir uno de ellos y estar en `AREAS`; los casos que tienen ficha pero aún no prueba aparecen como «Sin ejecutar». Las fichas se publican en español.
