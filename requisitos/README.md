# Cambios de requisitos

Cada cambio se escribe **una sola vez** en `cambios.json`. A partir de él se generan solos:

- el documento Word de cada requisito modificado y versión (`docs/requisitos/RF-74_v2.docx`, `_v3.docx`…);
- el apartado «Cambios» de la web (fichas y desplegables con las versiones).

## Cómo registrar un cambio

1. Añade una entrada **al final** de la lista `changes` de [cambios.json](cambios.json):

```json
{
  "id": "CR-09",
  "date": "AAAA-MM-DD",
  "who": "Nombre y apellidos",
  "es": {
    "title": "Título corto",
    "reqs": "RF-74 · A5·RN-04",
    "before": "Qué había.",
    "after": "Qué hay ahora.",
    "why": "Por qué.",
    "note": "Riesgo o aprobación pendiente (opcional)."
  },
  "en": { "title": "…", "reqs": "…", "before": "…", "after": "…", "why": "…" },
  "edits": [
    { "req": "RF-74", "section": "rules", "es": "Regla nueva.", "en": "New rule." },
    { "req": "RF-74", "section": "errors", "line": 2, "es": "Texto que sustituye a la línea 2.", "en": "…" }
  ]
}
```

- `section`: `statement` (enunciado), `rules` (reglas) o `errors` (alternativas y errores).
- Sin `line` la línea se añade; con `line` (empezando en 1) sustituye a esa línea de la versión vigente. El enunciado siempre se sustituye.
- `en` es opcional: si falta, la web en inglés muestra el texto en español.
- Cada cambio crea una versión nueva. Para que varios cambios formen una sola versión, dales el mismo `batch`.
- Un requisito sin ficha en [base.json](base.json) toma como v1 su enunciado del catálogo de requisitos.
- Un cambio sin `edits` (por ejemplo, de diseño) solo aparece en el registro de cambios.
- `es.status` es opcional: indica en el Word el estado al emitirse (por ejemplo, «corrección aprobada por el Product Owner»). Sin él, consta como pendiente de aprobación. Solo se escribe una aprobación que se haya dado.

2. Sube el fichero a `main`. La acción **Requisitos** de GitHub genera los documentos y la web.

En local: `node tools/requisitos/generar.mjs` (con `--comprobar` solo revisa).

## Reglas

- Las versiones emitidas no se tocan: el programa se niega a modificarlas. Para cambiar un requisito, añade otro cambio.
- Solo para corregir una errata: `node tools/requisitos/generar.mjs --rehacer`.
- La v1 de `base.json` es el texto literal del documento original.
