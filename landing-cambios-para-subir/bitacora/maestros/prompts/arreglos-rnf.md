# Prompt · IndiConnect · Arreglos de los requisitos no funcionales (y pendientes finales)

> Misma sesión que `auditoria-final.md` y `auditoria-rnf.md`. Trabaja sobre el **proyecto reconstruido** (base A5 + toda la cadena de parches, incluidos A1 Fase 2 y CA-21), donde pasan **323/323** pruebas. **Sin repositorio**: entregas como hasta ahora (parche + zip + informe).
> Aquí **sí** se cambia código. Sigue `auditoria-rnf.md` (§2, §2.1, §2.2 y §5) como especificación de lo que falla. Si algo no está claro, aplica la decisión por defecto que te indico, márcala **[provisional]** y apúntala en la lista de decisiones.

## 1. Permisos que ya os damos (no hace falta que preguntes)

- **Dependencias de desarrollo:** `eslint`, `@eslint/js`, `globals` y `prettier`. Nada más.
- **Dependencia de producción:** `compression` (RNF-07).
- **Cambiar pruebas de otros bloques** solo para lo que se indica aquí: `TRUNCATE … CASCADE` (RNF-78), las etiquetas CA y las pruebas nuevas.
- **No** instales `pg_trgm`, axe ni Lighthouse, y **no** subas Vitest a la 5 (lo decidimos aparte).

## 2. Qué hacer, por grupos (un commit local por grupo; todas las pruebas en verde al final de cada uno)

### Grupo 1 · Fallos (pequeños)
1. **RNF-16:** la clave `E-08` duplicada en `public/js/pagina-carrito.js` (líneas 16 y 22). Renombra la de favoritos (por ejemplo `favoritoSesion`). Añade una prueba (de pantalla si hay Playwright; si no, de la función que elige el mensaje) de «marca sin condiciones» en el carrito, que debe mostrar su mensaje y no «Inicia sesión para guardar favoritos.».
2. **RNF-30:** `correoSimulado.js` no debe registrar el correo del destinatario (quítalo o enmascáralo, p. ej. `c***@indiconnect.test`). Añade el correo a la prueba S-01 de `api/logs.test.js`.
3. **RNF-23:** `POST /api/demo/semilla` y `POST /api/demo/reinicio` comprueban el origen igual que el resto de escrituras. Prueba con `Origin: http://atacante.test` → 403 y la BD sin cambios. Documenta en `docs/api/` que una petición sin `Origin` se acepta (como ya pasa en el resto) y por qué.
4. **RNF-25:** renueva las cookies `sid` y `csrf` en las peticiones de marca y operador (`controlAcceso.js`), igual que hace A5 con los clientes. Prueba: tras 20 minutos con actividad, la respuesta trae `Set-Cookie` con `Max-Age=1800`.

### Grupo 2 · Integridad referencial (RNF-78)
Sigue §2.2 de `auditoria-rnf.md`:
1. Migración `018_claves_foraneas.sql`: primero comprueba que no hay huérfanos (si los hay, la migración falla con un mensaje claro, no los borra). Después añade las **9 FK** de la tabla de §2.2 (todas menos `auditoria_gestion.entidad_id` y `carrito.sesion_id`), con `ON DELETE RESTRICT` **[provisional]**.
2. Quita los disparadores **de existencia** (`carrito_cliente_existe`, `exige_carrito_existente`, `exige_cliente_existente`, `pedido_referencias_existen`, `historial_subpedido_existe`, `fallo_checkout_existe`). **Mantén** los de solo inserción (IN-04).
3. Cambia a `TRUNCATE … CASCADE` los `TRUNCATE` de las pruebas que fallen (unos 8).
4. Prueba nueva: borrar un cliente con carrito falla con error de FK, y no queda ningún huérfano.
5. Comprueba que `npm run reiniciar` y la carga de la semilla siguen funcionando.

### Grupo 3 · Límite de intentos (RNF-26)
Sigue §2.1:
1. Tabla `intento_acceso` (`clave`, `fallos`, `bloqueado_hasta`, `actualizado_en`), con una migración. El limitador lee y escribe ahí; el `Map` en memoria desaparece.
2. **Dos claves:** por correo normalizado (como ahora: 5 fallos → 15 min) y **por IP** **[provisional: 20 fallos en 15 min → 15 min de bloqueo para esa IP]**, ambos en `.env.example`.
3. Limpieza: al consultar, las entradas caducadas se borran o se ignoran; no crece sin límite.
4. Las pruebas A-07 y U-05 siguen pasando. Prueba nueva: el bloqueo **sigue tras crear otra `app`** sobre la misma BD (simula el reinicio), y prueba del límite por IP.
5. El reinicio de la demo vacía `intento_acceso`.

### Grupo 4 · Lo de Fase 2 que no cumple
1. **RNF-68 · Salud:** `GET /api/salud` → 200 `{ "estado": "ok", "bd": "ok" }` si `SELECT 1` funciona; 503 `{ "estado": "error", "bd": "error" }` si no. Sin datos internos. Con prueba.
2. **RNF-34 · Privacidad:** página `/privacidad` («Privacidad (demo)»): qué datos se tratan (nombre, correo, contraseña con hash, direcciones, pedidos), para qué, cuánto tiempo (hasta el reinicio de la demo o hasta borrar la cuenta) y cómo borrarlos. Enlace en el pie de **todas** las páginas, en el registro y en el checkout. Mismo estilo y aviso de proyecto ficticio.
3. **RNF-35 · Borrar datos:**
   - **Borrar la cuenta** desde el perfil, con confirmación en la propia página (pidiendo la contraseña actual). En una transacción: se invalidan sus sesiones, se borran favoritos, direcciones guardadas y carrito, y sus pedidos **se conservan anonimizados** (`cliente_id` a nulo) para que las marcas y el operador no pierdan el historial **[provisional]**. Después, el cliente se borra (o se anonimiza si alguna FK lo impide; dilo).
   - **Borrar una dirección guardada** desde el checkout o el perfil.
   - Pruebas de las dos cosas y de que después no queda ningún dato personal de ese cliente.
4. **RNF-56 · Linter:** configuración de ESLint (`eslint.config.js`) y Prettier, y los scripts `npm run lint` y `npm run format`. Corrige los 14 avisos (los 3 de `getSelection` son falso positivo: desactívalos solo en esa línea, explicando por qué). `npm run lint` tiene que terminar sin errores.
5. **RNF-44 · Modo oscuro:** variables de color en el CSS (todas las páginas, también las de marca y operador), con `prefers-color-scheme: dark` y `color-scheme`. Mantén el contraste de 4,5:1 en los dos modos (mídelo como en la auditoría) y que la identidad de las marcas se siga viendo.
6. **RNF-43:** regla `@media (prefers-reduced-motion: reduce)` que anula transiciones y animaciones.
7. **RNF-07 · Compresión:** `compression` en `app.js` para HTML, CSS, JS y JSON. Vuelve a medir el peso de `/catalogo`.
8. **RNF-52 · Contenedor:** `Dockerfile` de la app (Node 22, `npm ci --omit=dev`, usuario no root) y servicio `app` en `docker-compose.yml` que dependa de `db`. Que `docker compose up` arranque la demo entera (si en la sesión no hay Docker, deja los ficheros y dilo).
9. **RNF-17:** prueba automática de que un pedido confirmado sigue tras crear otra `app` sobre la misma BD.
10. **RNF-79:** registra en `auditoria_gestion` (o en una tabla de auditoría de cuentas si encaja mejor; dilo) los cambios de contraseña y de correo y el borrado de cuenta, sin datos sensibles.

### Grupo 5 · Pendientes de las auditorías y documentación
1. **Etiquetas CA** en los nombres de las pruebas que ya los cubren (apartado 8 de `auditoria-final.md`): CA-04, CA-05, CA-19, CA-20, CA-22, CA-23, CA-24, CA-25 y CA-A4-02, 04, 05 y 06. Solo cambia el nombre, no la prueba.
2. Quita los «Fase 2 (no implementado)» de `docs/api/carrito.md`, `docs/api/checkout.md` y `src/checkout/api/rutas.js`.
3. Rehaz las capturas obsoletas: el paso 1 del checkout (ya no «paso 1 de 2») y quita la de `/demo/operacion`.
4. **RNF-60:** `docs/modelo-datos.md` con un diagrama (Mermaid) de todas las tablas, sus relaciones y **qué módulo es dueño de cada tabla**.
5. **RNF-54 / RNF-55:** en ese mismo documento, una sección «Cruces entre módulos»: la lista de los accesos de un módulo a tablas de otro (§RNF-54 de la auditoría), cuáles se aceptan y por qué (p. ej. la transacción única de A4, RNF-09). Anota que **subpedidos vive dentro del módulo `pedidos`** como decisión **[provisional]**. No refactorices.
6. **Umbrales UPD:** crea `docs/rnf-umbrales.md` con los valores propuestos en §4 de `auditoria-rnf.md`, marcados **[provisional · pendiente del Product Owner]**, y un script `npm run medir` que mida RNF-01 a 04, 07 y 45 y diga si cumple cada umbral. No lo metas en `npm test`.
7. **RNF-64:** añade al README una tabla de trazabilidad de los **75 RNF** (RNF → cómo se cumple → fichero o prueba → estado), sacada de `auditoria-rnf.md` y actualizada con estos arreglos.
8. Actualiza `.env.example` con todas las variables nuevas.

## 3. Fuera de alcance (no lo hagas; ponlo en el informe como pendiente)
- RNF-19 HTTPS (es de despliegue), RNF-49 y RNF-51 (otros navegadores y sistemas), RNF-61 y RNF-65 (proceso del equipo), RNF-28 (Dependabot/CI y Vitest 5), RNF-06 (`pg_trgm`), RNF-38 completo (axe/Lighthouse y lector de pantalla).

## 4. Cómo trabajar y qué entregas
1. **Antes de programar**, un plan corto por grupo (ficheros, migraciones y pruebas). Espera mi visto bueno.
2. Al terminar:
   - `npm test`: todas pasan (di cuántas) y `npm run lint` sin errores.
   - **Entrega:** `alberto-rnf-arreglos.patch` (incremental sobre la cadena con CA-21), `alberto-rnf-arreglos.zip` (parche, informe, traspaso, pruebas nuevas y capturas, sobre todo del modo oscuro, de `/privacidad` y del borrado de cuenta, a 1280 y 360 px), `docs/informe-rnf-arreglos.md` con la lista de decisiones y `docs/traspaso-frontend-rnf.md` para Alberto. Comprueba que el parche se aplica limpio sobre la cadena.
   - Actualiza `auditoria-rnf.md` (estado nuevo de cada RNF y recuento de los 75) y `auditoria-final.md` (apartado 7 con el parche nuevo y las variables de `.env`).
   - Al final, **dime qué RNF quedan sin cumplir y por qué**.

## 5. Reglas
- Lenguaje claro, de estudiante, sin relleno. Comentarios breves con el RNF (`// RNF-26`).
- Solo datos sintéticos. No cambies los documentos de diseño.
- No rompas ningún RF ni CA: las 323 pruebas anteriores tienen que seguir pasando (salvo los cambios permitidos en el apartado 1).
- Pregúntame solo si algo te bloquea de verdad.
