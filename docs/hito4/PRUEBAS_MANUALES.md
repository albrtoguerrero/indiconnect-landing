# Hito 4 · Pruebas manuales

Lucía Guerra · 7 de diciembre de 2026. Resultado comunicado por Lucía a través del Product Owner.

**Entorno:** `main` actualizada (zip de GitHub descargado ese día; no consta el commit), Docker, `APP_ENTORNO=demo`, `SEMILLA_VERSION=v2`; `npm.cmd run migrate`, `npm.cmd run reiniciar -- --confirmar` (OK-02) y `npm.cmd run dev`.

## Imprescindibles

| Prueba | Resultado |
|---|---|
| TR-09 · Descripción y envíos, cambios y devoluciones | OK |
| TR-10 · «Completa tu look» | OK |
| M-01 · Compra Sara + PushAndBear (condiciones aceptadas, «Realizar pago», -A PushAndBear y -B Sara) | OK |
| M-03 · «Ver productos» de un subpedido | OK |

## Resto de la guía de la tienda (TR-01 a TR-34)

| Bloque | Pruebas | Resultado |
|---|---|---|
| Catálogo y ficha | TR-01 a TR-08 | OK |
| Panel «Añadido al carrito» | TR-11 a TR-15 | OK |
| Favoritos | TR-16 a TR-22 | OK |
| Método de pago | TR-23 a TR-27 | OK |
| Estados del pedido | TR-28 a TR-32 | OK |
| Accesibilidad y móvil | TR-33 y TR-34 | OK |

**Total: 36 de 36 OK, ningún KO.**

## Notas de Lucía

- Para arrancar tuvo que parar el contenedor `bd-postgres` (de otra asignatura), que ocupaba el puerto 5432, y recrear el de la base de datos con `docker compose up -d --force-recreate db`.
- «Recordar mis datos» solo guarda la dirección si se marca la casilla; lo considera correcto.

## Cambios posteriores (CR-53 a CR-58)

Lucía Guerra · resultado comunicado por el Product Owner el 10 de diciembre de 2026: todo funciona. No consta el guion seguido ni el commit.

| Cambio | Contenido | Resultado |
|---|---|---|
| CR-53 | Volver al mismo punto del catálogo | OK |
| CR-54 | Otros colores del mismo modelo | OK |
| CR-55 | Guía de tallas | OK |
| CR-56 | Gráfico del pedido | OK |
| CR-57 | Gorra de algodón en un solo color | OK |
| CR-58 | Envío estándar gratis por marca a partir de 40 € | OK |
