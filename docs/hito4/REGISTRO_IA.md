# Hito 4 · Registro del uso de IA

Versión del código: `main` en `0666920`.

- Los prompts completos están en la bitácora del sitio de documentación (bitacora/ y bitacora/maestros/); aquí se citan por su identificador o fichero. Una búsqueda de claves y correos no encontró secretos reales: las contraseñas de conexión están ocultas o son de prueba y los correos son ficticios o direcciones sin buzón de GitHub; aparecen los nombres del equipo.
- «Respuesta relevante» resume lo que la herramienta entregó y quedó en la pull request; no es una transcripción.
- Ninguna pull request tiene una revisión registrada en GitHub. Una propuesta de la IA o un visto bueno a un plan no equivalen a una revisión del código: la responsabilidad es del equipo.

| Registro | Objetivo | Herramienta | Prompts | Respuesta relevante | Cambios y versión | Revisión humana |
|---|---|---|---|---|---|---|
| IA-01 · 23–30 nov | Cuentas y acceso (A5) | Claude (chat) para el prompt maestro; Claude Code para programar | login-principal.md, login-backend.md, login-testing.md · bitácora 109874cfba, bf859d2d54, 82f0960819, 2df4399785 | Registro, sesión, recuperación simulada, perfil y «Mis pedidos», con 49 pruebas y decisiones provisionales anotadas en docs/informe-a5.md. Después, rediseño de las pantallas y reglas de correo y contraseña. | PR 1, 2 · versión f6ea087 | Lucía instaló el proyecto y ejecutó las pruebas hasta ver las 49 superadas (27 nov). Alberto pidió cambiar la validación del correo y las pantallas. |
| IA-02 · 27–30 nov | Datos de prueba y catálogo, Fase 1 (A7, A1) | Claude (chat) para el prompt maestro; Claude Code para programar | a7-datos.md, a1-f1.md · bitácora caecbde755, 7be096eb8e | Migraciones 004 a 008, semilla sintética, comandos de carga y reinicio, API y pantallas de listado y ficha. | PR 3 · versión c435be7 | Alberto integró los commits de Mikel y adaptó las pantallas al diseño común. |
| IA-03 · 30 nov – 1 dic | Carrito y checkout, Fase 1 (A2, A3) | Claude (chat) para el prompt maestro; Claude Code para programar | a2-f1.md, a3-f1.md · bitácora aa6ad376e2, 32c0884bf8, c02c43f049 | Carrito de invitado agrupado por marca, pago en dos pasos y pasarela simulada, con sus pruebas. | PR 4, 5, 6, 7 · versión b235324 | Mikel dio su visto bueno al plan a condición de que cumpliera los requisitos. Alberto resolvió el conflicto al integrar y adaptó el diseño. |
| IA-04 · 1 dic | Prueba beta de la demo y correcciones | Claude Code | bitácora 79c4b2f609, 71a43095d3 | Informó de nueve fallos (C-01 a C-09) y cuatro decisiones (D-01 a D-04) y propuso corregirlos. | PR 8 · versión 6d10b4d | Mikel, entonces Product Owner, aprobó las correcciones (comunicado por Alberto). Registradas como CR-13 a CR-23. |
| IA-05 · 1–7 dic | Pedido, subpedidos y estados (A4) | Claude (chat) para el prompt maestro; Claude Code para programar | a4-f1.md, a4-f2.md · bitácora 7c0a029115, dca5797df8, 2665252d27 | Pedido dividido por marca con confirmación de todo o nada, estados, reserva de stock, comisión y cancelación. El parche partía de antes de las correcciones beta: tres puntos se reconciliaron a mano. | PR 11, 12, 13 · versión e66a5be | Mikel dio su visto bueno al plan a condición de que cumpliera los requisitos. |
| IA-06 · 1–7 dic | Portal de marca, operador y Fase 2 de carrito y pago (A6, A2, A3) | Claude (chat) para el prompt maestro; Claude Code para programar | a6.md, a6-criterios.md, a2-a3-f2.md · bitácora 4125eeb7b3, a3dfbe485a | Roles, portal de marca, panel del operador, carrito de la cuenta, avisos por línea y pago en tres pasos. | PR 14, 15 · versión 71b37e5 | Alberto integró el trabajo de Mikel sobre la rama común. |
| IA-07 · 1 dic | Auditoría de requisitos, «Recordarme» y arreglos no funcionales | Claude (chat) para el prompt maestro; Claude Code para programar | auditoria-rf.md, alt-auditoria-rnf.md, ca21-rnf.md, arreglos-rnf.md · bitácora a9aac17707, afba326a4a, 57cca59302, 4c45a8947b | Auditoría de los requisitos funcionales y no funcionales, y parches con «Recordarme» (CA-21) y arreglos. | No consta ninguna pull request que integre estos parches. «Recordarme» sigue sin programar (PEN-01). | Mikel eligió entre las opciones para «Recordarme» y aprobó el plan de arreglos. Pendiente decidir si se integran. |
| IA-08 · 7 dic | Rediseño del catálogo y la ficha, estado «Entregado», fotografías, favoritos y panel del carrito | Claude Code | bitácora de Alberto del 7 de diciembre | Cambios de interfaz, estado final «Entregado», semilla con fotografías del equipo, favoritos y confirmación flotante (CR-34 a CR-44). | PR 16, 17, 18, 19, 20 · versión f89ea88 | Decididos por Alberto. Mikel y Lucía revisaron el código el 7 de diciembre (comunicado por el Product Owner). |
| IA-09 · 7 dic | Condiciones por marca y catálogo completo, Fase 2 | Claude Code | a1-f2.md · bitácora ebd9adfbbb, d9f14ac2fc | Condiciones de cada marca en la ficha y filtros, búsqueda, orden, páginas, inicio, página de marca y «Mover a favoritos». | PR 21, 22 · versión 702c3fc | Alberto pidió programar todos los requisitos que faltaban y que mandara la política de devolución de cada marca (CR-46). Revisión de CR-45 y CR-47: pendiente. |
| IA-10 · 7 dic | Identidad de las marcas y cabecera de la portada | Claude Code; logos y fotografía generados con IA | bitácora 5476aad454, a86a59b4a3 | Logos en la portada y en cada página de marca, y nueva cabecera (CR-48, CR-49). La comprobación en tableta detectó que el texto pisaba la foto y se corrigió antes de integrar. | PR 23, 24 · versión c9311c2 | Alberto descartó el azul propuesto para PushAndBear y pidió un marrón. Revisión de Mikel o Lucía: pendiente. |
| IA-11 · 7 dic | Animaciones, segunda foto, carrusel y cinta de novedades | Claude Code; tres fotografías generadas con IA | bitácora 7214361e61, 3b1b5f8dbb | Animaciones que respetan el movimiento reducido (CR-50 a CR-52). Antes: una prueba falló (363 de 364) por el campo nuevo de la segunda foto y se actualizó; la demo no mostraba esa foto y se corrigió. Después: 364 de 364. | PR 25, 26, 27 · versión 5c6d5ab | Alberto eligió las animaciones, rechazó el botón de pausa y mantuvo la cinta. Revisión de Mikel o Lucía: pendiente. |
| IA-12 · 8 dic | Propuestas tras las pruebas: volver al catálogo, otros colores, guía de tallas y gráfico del pedido | Claude Code | bitácora de Alberto del 8 de diciembre, con las propuestas de Lucía | CR-53 a CR-56. La comprobación en navegador detectó un enlace mal escrito, miniaturas estiradas y nombres pisados en móvil, corregidos antes de integrar. Después: 366 de 366 pruebas. | PR 28 · versión 31e0d64 | Alberto aprobó cuatro de las seis propuestas. Revisión de Mikel o Lucía: pendiente. |
| IA-13 · 8 dic | Gorra de algodón en un solo color | Claude Code | bitácora de Alberto del 8 de diciembre | CR-57: se retiran tres colores sin foto de los datos de demostración. Dos pruebas fallaron por el número esperado de variantes y se actualizaron. Después: 366 de 366. | PR 29 · versión 840476d | Decidido por Alberto. Revisión de Mikel o Lucía: pendiente. |
| IA-14 · 8 dic | Completar el diseño que pide el enunciado: inicio de sesión, búsqueda, sesión de usuario y patrones | Claude Code | bitácora de Alberto del 8 de diciembre | Dos secuencias, un diagrama de estados y la justificación de cuatro patrones GoF reconocidos en el código, con los que no se aplican. Sin cambios de código. | Documentación: 03_Secuencias, 04_Estados y documento del Hito 4 · versión e527080 | Pedido por Alberto. Revisión de Mikel o Lucía: pendiente. |
| IA-15 · 9 y 10 dic | Envío estándar gratis por marca a partir de 40 € | Claude (conversación de Lucía) para programarlo; Claude Code para revisarlo e integrarlo | bitácora de Lucía del 9 de diciembre y de Alberto del 10 | CR-58: regla de envío gratis en carrito, pago y subpedidos, con 5 pruebas nuevas. Al integrarlo se repitieron las pruebas (371 de 371) y se corrigió en la demo el nombre del método de envío de las marcas nuevas, que impedía aplicarles la regla. | PR 31 · versión 0666920 | Propuesto por Lucía y aprobado por Alberto el 10 de diciembre. Revisión del código por Mikel: pendiente. |

## Revisión humana pendiente

La rellena quien revise.

| Cambio | Qué comprobar | Quién | Fecha | Resultado |
|---|---|---|---|---|
| CR-45 | Condiciones de cada marca en la ficha | | | |
| CR-47 | Catálogo, inicio, página de marca y «Mover a favoritos» | | | |
| CR-48 | Logos de las marcas | | | |
| CR-49 | Cabecera de la portada y color de PushAndBear | | | |
| CR-50 | Animaciones | | | |
| CR-51 | Segunda foto, brillo de carga y cabecera | | | |
| CR-52 | Carrusel y cinta de novedades (la cinta no se puede detener en pantallas táctiles) | | | |
| CR-53 | Volver al mismo punto del catálogo | | | |
| CR-54 | Otros colores del mismo modelo | | | |
| CR-55 | Guía de tallas | | | |
| CR-56 | Gráfico del pedido | | | |
| CR-57 | Gorra de algodón en un solo color | | | |
| CR-58 | Envío estándar gratis por marca a partir de 40 € | | | |
