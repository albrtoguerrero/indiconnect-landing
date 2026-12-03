# Prompt · Criterios de aceptación de A6 (CA-08 a CA-15)

Fecha: 12 de noviembre de 2026, 21:09 (hora de Madrid)

````text
Soy Mikel Moriel (grupo IndiConnect: Mikel, Lucía Guerra y Alberto Guerrero). Estamos cerrando el Hito 3 de Ingeniería del Software y la entrega es el 13/11/2026.
Tengo que cerrar un pendiente del apartado 10.3 del documento de diseño: «definir criterios de aceptación para los bloques A1, A5, A6 y A7, que hoy no los tienen». Empieza por A6 (Marcas y operación del grupo), que es mi bloque. Si queda tiempo, sigue con A1, A5 y A7.
Dónde está el contexto

* Documento de diseño (Word maestro): `1_Documento_de_diseno/IndiConnect_Hito3_Documento_de_diseno.docx`. Tienes también una versión en PDF.
   * 5.7 y 8.6: descripción y vistas del bloque A6.
   * 4.5: criterios de aceptación ya existentes, del CA-01 al CA-07. Están ligados a las necesidades N-01 a N-09.
   * Tabla necesidad → requisito, matriz de requisitos y apartado 10.3 (pendientes).
   * Tabla de reglas de negocio (RN) por bloque.
   * Registro de cambios, al final.
* Anexo del bloque: `3_Anexos_PDF_por_bloque/Bloque-A6_Marcas-y-operacion-del-grupo_4-vistas.pdf`.
* Requisitos de A6:
   * RF-80: la marca consulta sus subpedidos.
   * RF-81: la marca cambia el estado de un subpedido.
   * RF-82: catálogo sintético (soporte).
   * RF-83: la marca gestiona su stock.
   * RF-84: alta y baja de marcas.
   * RF-85: comisión por marca.
   * RF-86: el operador consulta pedidos y subpedidos.
   * RF-87: comisión acumulada.
   * RF-88: resumen de ventas por marca.
   * RF-89: pedidos con fallos de confirmación.
   * RF-90: roles cliente, marca y operador.
   * RF-91: historial de cambios de estado.
* Estados de subpedido (A4, RN-09): pendiente, confirmado, preparado, enviado, cancelado.
* La confirmación es atómica (CA-05): si una marca no confirma, no se confirma ninguna.

Lee primero esas partes. No supongas reglas que no estén en el documento.
Qué quiero

1. Entre 5 y 7 criterios para A6, en Gherkin y en español (Dado / Cuando / Entonces, y «Y» cuando haga falta). Deben cubrir como mínimo:
   * Acceso por rol (RF-90 y RF-80): una marca solo ve sus propios subpedidos y no puede acceder a las pantallas del operador.
   * Cambio de estado (RF-81 y RF-91): una transición válida queda registrada en el historial con el usuario y la fecha. Una transición no válida (por ejemplo, de enviado a pendiente) se rechaza.
   * Comisión (RF-85 y RF-87): el porcentaje debe estar entre 0 y 100, con dos decimales como máximo, y el cambio solo afecta a los subpedidos futuros. La comisión acumulada se calcula solo sobre los subpedidos confirmados.
   * Baja de marca (RF-84): pide confirmación, la marca deja de aparecer en el catálogo y sus subpedidos no enviados se mantienen (pendientes, confirmados o preparados).
   * Fallos de confirmación (RF-89): el operador ve los pedidos anulados porque alguna marca no confirmó, y sabe cuál fue.
   * Opcional: no se acepta stock negativo (RF-83).
2. Numeración. Sigue después de CA-07, es decir, CA-08, CA-09… Si en el documento ya existe otra convención, usa esa. Cada criterio debe indicar:
   * Los RF que cubre.
   * La necesidad N-xx con la que se relaciona.
   * La RN en la que se apoya.
   * Si alguna regla no está decidida en el documento, márcala como (propuesto, pendiente de validar con el equipo). No la presentes como cerrada.
3. No toques todavía el Word. Primero enséñame los criterios en la conversación para que los revise y decida. Cuando te dé el visto bueno:
   * Añádelos al apartado de criterios del bloque A6 (o al 4.5, junto a los existentes, según lo que encaje con la estructura actual), con el mismo estilo de tabla y de texto.
   * Actualiza la trazabilidad: rellena la columna CA de los RF de A6 en la matriz y de las necesidades en la tabla necesidad → requisito.
   * En el 10.3, cambia el pendiente para que diga que A6 ya tiene criterios (los que queden sin hacer, A1, A5 y A7, siguen como pendientes).
   * Añade una fila al registro de cambios: versión 1.2, 12 nov 2026, «Mikel Moriel (redacción asistida por IA)», con qué se añadió y por qué.
   * Guarda el resultado como un archivo nuevo, sin sobrescribir el original, y genera también el PDF.
4. Si da tiempo, A1, A5 y A7. Entre 2 y 4 criterios por bloque, con el mismo formato y sacados de sus requisitos de los apartados 8.1, 8.5 y 8.7. Enséñamelos aparte, porque esos bloques son de Alberto y los tiene que validar él.

Reglas

* Lenguaje claro y natural, de estudiante, sin relleno. Cada criterio tiene que poder comprobarse con una prueba.
* No inventes datos, entrevistas ni decisiones del cliente. Si te falta algo, pregúntame.
* Mantén el formato del documento (fuentes, estilos de tabla, cabeceras) y no cambies nada fuera de lo que te pido.
* Al final, dame una lista corta de lo que has cambiado y en qué apartado, para que se lo pase a Lucía y Alberto.
````
