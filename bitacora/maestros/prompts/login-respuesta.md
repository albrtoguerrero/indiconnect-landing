Te adjunto los documentos y respondo a tus preguntas. Lo marcado como **[provisional · PO]** está decidido para poder avanzar, pero el Product Owner (Mikel) puede cambiarlo. Déjalo en la configuración o en un solo sitio del código para que el cambio sea fácil.

## Documentos

1. `IndiConnect_Login_requisitos_definidos.pdf`
2. `2_Hito3_Anexo_A5_cuenta_4-vistas.pdf`
3. `4_Diagramas_A5.drawio`, solo para consultar.
4. `Bloque-A4_Pedido-y-subpedidos_4-vistas.pdf`. Es el anexo del bloque A4 y en su vista 2 está el esquema de PEDIDO, SUBPEDIDO, LINEA_PEDIDO y MARCA. A4 todavía no está programado, así que para RF-71 y RF-72 usa ese esquema con datos de demostración sintéticos bien marcados, sin crear la lógica de A4.

## Repositorio

5. El repositorio es **`OWNER/NOMBRE`** (lo creamos vacío en GitHub y te lo paso). Mientras tanto, inicialízalo en local con esa estructura y no hagas push hasta que te dé la URL.
6. La rama principal es `main`. Crea ya `feat/login-backend`, que es donde trabajas tú, y `test/login`, que es de Lucía. No toques `test/login`: créala vacía desde `main` y nada más.

## Decisiones técnicas para el paso 0

7. La interfaz se hace en **HTML, CSS y JavaScript**, como dice el documento de diseño: «monolito modular con HTML, CSS y JavaScript, Node.js y PostgreSQL». Las pantallas no son tarea tuya: aquí solo va el backend.
8. **Apruebo express, pg, vitest y supertest.** También apruebo `crypto.scrypt` para el hash, con una sal aleatoria por contraseña y comparación en tiempo constante (`timingSafeEqual`). Cumple RNF-18 sin añadir librerías. Si necesitas algo más, pregúntame antes de instalarlo.
9. PostgreSQL de pruebas con **Docker (docker compose)**: un servicio para desarrollo y una base separada para pruebas. Explica en el README cómo levantarlo.
10. Node **22 LTS**. Fíjalo en `.nvmrc` y en el campo `engines` de `package.json`.

Valores de configuración, todos **[provisional · PO]**, en variables de entorno con un `.env.example`:
- Contraseña mínima: 8 caracteres.
- Intentos fallidos antes de bloquear: 5.
- Duración del bloqueo: 15 minutos.
- Caducidad de la sesión: 30 minutos sin actividad.
- Caducidad del token de recuperación: 30 minutos.

## Decisiones del Product Owner

- **Paso 0, la tabla TOKEN_RECUPERACION:** sí se crea dentro de A5, con los campos de la vista 2 del anexo A5: `id` (uuid, PK), `cliente_id` (uuid, FK a CLIENTE), `token_hash` (string, único, nunca el token en claro), `caduca_en` (datetime) y `usado` (bool).
- **Paso 1, qué pasa tras registrarse:** se inicia sesión automáticamente y se devuelve la sesión, como en una tienda normal. **[provisional · PO]**
- **Paso 2, cuentas inactivas y roles:**
  - Una cuenta con `activo = false` **no puede entrar**. Recibe el mismo error genérico que unas credenciales incorrectas (E-03), para no revelar nada (A5·RN-03).
  - **Roles (RF-90):** añade a CLIENTE un campo `rol` con los valores `cliente`, `marca` y `operador`, por defecto `cliente`. El rol se carga en la sesión. No hagas todavía nada de los paneles de marca ni de operador. Esto es un cambio sobre la vista 2 de A5: apúntalo en la lista de decisiones para que lo añadamos al documento. **[provisional · PO]**
- **Paso 3, el enlace de recuperación en modo demo:** si `MODO_DEMO=true`, la respuesta de `POST /api/recuperacion` incluye el enlace solo cuando la cuenta existe. El mensaje visible es siempre el mismo (A5·RN-07). EXT1 registra el enlace en el log de demo **sin el token completo**. Con `MODO_DEMO=false` nunca se devuelve el enlace.
- **Paso 4, cambios en el perfil:**
  - Si la contraseña actual es incorrecta, el mensaje es «La contraseña actual no es correcta» y no se guarda ningún cambio (CA-A5-08).
  - **Cambiar el correo también exige la contraseña actual.** **[provisional · PO]**

Con esto prepara el **contrato de la API** (`docs/api/login.md`) y enséñamelo antes de programar. Después empieza el paso 0. Al terminar cada paso, dime qué está hecho, cómo probarlo y qué decisiones has tomado.
