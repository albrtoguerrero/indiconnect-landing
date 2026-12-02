Soy Lucía Guerra, del grupo IndiConnect (Mikel, Lucía y Alberto), en la asignatura de Ingeniería del Software. Vamos a empezar a programar por el login, que es el bloque A5, «Seguimiento y cuenta del cliente».

Así nos repartimos el trabajo:
- **Yo (Lucía) hago el testing.** Diseño y programo las pruebas del login.
- **Mikel hace el backend:** API, servicios y base de datos.
- Alberto es el developer del resto.

No escribas código del backend. Esa parte es de Mikel. Tu trabajo son las pruebas y lo que necesiten para ejecutarse.

## Documentos que te adjunto (léelos antes de nada)

1. `IndiConnect_Login_requisitos_definidos.pdf`. Tiene la ficha de cada requisito, en el orden en que se van a programar:
   - Paso 0: base de cuentas.
   - RF-73: registro.
   - RF-74: iniciar y cerrar sesión.
   - RF-76: recuperar la contraseña (simulado).
   - RF-75: perfil.
   - RF-71 y RF-72: «Mis pedidos».

   Cada ficha incluye reglas, flujo, errores y los criterios de aceptación propuestos, del CA-A5-01 al CA-A5-10.
2. `2_Hito3_Anexo_A5_cuenta_4-vistas.pdf`, con las 4 vistas del bloque:
   - **Procesos:** P1 a P6, diccionario de flujos y excepciones E-01 a E-09.
   - **Datos:** CLIENTE, SESION y TOKEN_RECUPERACION, con las reglas de integridad A5·IN-01 a A5·IN-06.
   - **Arquitectura:** componentes UI1 a UI3, API1, DOM1 a DOM6, DATA1 a DATA3 y EXT1, y los endpoints.
   - **Interfaces:** W-A5-1 a W-A5-6 y los estados I-01 a I-11.
3. `4_Diagramas_A5.drawio`, con los diagramas editables. Solo para consultarlos.

Si algo de los documentos se contradice, avísame. No elijas tú cuál vale.

## Contexto técnico

- La arquitectura es un monolito modular (RNF-54) con Node.js y PostgreSQL. El login va en el módulo **Cuentas**.
- Mira el repositorio antes de proponer nada: estructura, `package.json` y si ya hay un framework de pruebas. Si no hay ninguno, propónme uno sencillo y estándar para Node (por ejemplo, Jest o Vitest, con Supertest para la API) y espera a que te diga que sí antes de instalarlo.
- Estos son los endpoints que vamos a probar, sacados de la vista 3. Hay que acordarlos con Mikel:

  | Método | Ruta | Requisito |
  |---|---|---|
  | `POST` | `/api/cuentas` | RF-73 |
  | `POST` | `/api/sesion` | RF-74 |
  | `DELETE` | `/api/sesion` | RF-74 |
  | `POST` | `/api/recuperacion` | RF-76 |
  | `PUT` | `/api/recuperacion/{token}` | RF-76 |
  | `GET` | `/api/perfil` | RF-75 |
  | `PUT` | `/api/perfil` | RF-75 |
  | `GET` | `/api/mis-pedidos` | RF-71 |
  | `GET` | `/api/mis-pedidos/{id}` | RF-72 |

- Hay valores que el Product Owner (Mikel) aún no ha fijado: longitud mínima de la contraseña, intentos antes del bloqueo, duración del bloqueo, caducidad de la sesión y caducidad del token. **No los inventes en las pruebas.** Léelos de una configuración común, por ejemplo un archivo o variables de entorno con valores provisionales bien marcados, para que solo haya que cambiarlos en un sitio.

## Qué quiero, por este orden

1. **Plan de pruebas del login** (`docs/pruebas/plan-pruebas-login.md`). Debe incluir:
   - Una tabla de trazabilidad con estas columnas: prueba, requisito (RF), criterio (CA-A5-xx), excepción (E-xx) y regla (RN, IN o RNF), y en qué nivel se prueba.
   - Tres niveles de prueba:
     - **Unitarias**, de DOM5 (hash con sal y tokens) y DOM6 (limitador de intentos).
     - **De API**, contra los endpoints de la tabla.
     - **De interfaz**: solo una lista de comprobaciones manuales de los estados I-01 a I-11, sin automatizar por ahora.
   - Datos de prueba sintéticos, por ejemplo correos `@indiconnect.test` (RNF-31). Nada de datos reales.
   - Qué necesito que Mikel me dé para poder ejecutarlas: rutas, formato de las respuestas, códigos HTTP y cómo arrancar el servidor con una base de pruebas.
2. **Enséñame el plan antes de programar nada.** Lo reviso y lo hablo con Mikel.
3. **Cuando lo apruebe, programa las pruebas en el orden de los pasos.** No hace falta que el backend esté hecho: es normal que al principio fallen, porque las escribimos antes que el código. Tienen que cubrir como mínimo:
   - **Paso 0:**
     - El hash nunca es la contraseña en claro, y dos hashes de la misma contraseña son distintos.
     - El correo se guarda en minúsculas.
     - Una sesión caducada o invalidada no autentica.
     - Los registros (logs) no contienen contraseñas ni tokens.
   - **RF-73:**
     - Registro correcto (CA-A5-01).
     - Correo repetido con mayúsculas (CA-A5-02, E-01).
     - Datos no válidos y contraseña corta (E-02).
   - **RF-74:**
     - Acceso correcto (CA-A5-03).
     - El mensaje de error es idéntico para un correo inexistente y para una contraseña errónea (CA-A5-04, E-03).
     - Bloqueo tras N intentos (E-04).
     - Cerrar sesión invalida la sesión (CA-A5-05).
     - Sesión caducada (E-05).
   - **RF-76:**
     - Respuesta uniforme exista o no el correo (CA-A5-06).
     - El token es de un solo uso (CA-A5-07).
     - Token caducado o inválido (E-06).
     - No se llama a ningún servicio de correo real.
   - **RF-75:**
     - Cambiar la contraseña exige la actual (CA-A5-08).
     - Correo nuevo que ya usa otra cuenta.
     - Siempre se edita la cuenta de la sesión, aunque se envíe otro id.
   - **RF-71 y RF-72:**
     - Un pedido de otra persona devuelve «no encontrado» (CA-A5-09, E-07).
     - Una cuenta sin pedidos ve el estado vacío (CA-A5-10, E-08).
     - Los pedidos salen ordenados del más reciente al más antiguo.
4. Cada prueba lleva en su nombre o en un comentario el CA, la E o la regla que comprueba. Así la trazabilidad se ve en el propio código.
5. Al final, dame:
   - Cómo ejecutar las pruebas.
   - Un resumen de cuáles pasan y cuáles fallan, y por qué. Si fallan porque falta backend, dilo.
   - Una lista corta de dudas o huecos del diseño para Mikel, con este formato: «el documento no dice X; propongo Y».

## Reglas

- Lenguaje claro, de estudiante, sin relleno. Comentarios breves en el código.
- No modifiques código del backend ni los documentos de diseño. Si ves un error, apúntalo en la lista para Mikel.
- Trabaja en una rama propia, por ejemplo `test/login`, y no subas nada a la rama principal sin que te lo pida.
- No inventes requisitos ni reglas. Si falta algo, pregúntame.
