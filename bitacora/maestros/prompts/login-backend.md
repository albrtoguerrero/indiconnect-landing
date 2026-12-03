Soy Mikel Fernández, del grupo IndiConnect (Mikel, Lucía y Alberto), en la asignatura de Ingeniería del Software. Vamos a empezar a programar por el login, que es el bloque A5, «Seguimiento y cuenta del cliente».

Así nos repartimos el trabajo:
- **Yo (Mikel) hago el backend:** API, servicios y base de datos.
- **Lucía hace el testing.** Programa las pruebas del login en su rama `test/login`, a partir de los mismos documentos y antes de que exista el código.
- Alberto es el developer del resto.

No escribas las pruebas de Lucía. Sí puedes hacer pruebas mínimas tuyas para comprobar que lo que programas arranca. Las pantallas también quedan fuera: aquí solo va el backend.

## Documentos que te adjunto (léelos antes de nada)

1. `IndiConnect_Login_requisitos_definidos.pdf`. Tiene la ficha de cada requisito, en el orden de construcción:
   - Paso 0: base de cuentas.
   - RF-73: registro.
   - RF-74: iniciar y cerrar sesión.
   - RF-76: recuperar la contraseña (simulado).
   - RF-75: perfil.
   - RF-71 y RF-72: «Mis pedidos».

   Cada ficha incluye reglas, flujo, errores y los criterios de aceptación CA-A5-01 a CA-A5-10.
2. `2_Hito3_Anexo_A5_cuenta_4-vistas.pdf`, con las 4 vistas del bloque:
   - **Procesos:** P1 a P6, flujos F1 a F22 y excepciones E-01 a E-09.
   - **Datos:** CLIENTE, SESION y TOKEN_RECUPERACION, con sus atributos y las reglas de integridad A5·IN-01 a A5·IN-06.
   - **Arquitectura:** componentes API1, DOM1 a DOM6, DATA1 a DATA3 y EXT1, y los endpoints.
   - **Interfaces:** solo como referencia de qué datos necesita cada pantalla.
3. `4_Diagramas_A5.drawio`, con los diagramas editables. Solo para consultarlos.

Sigue el diseño tal cual: nombres de entidades, campos, componentes y rutas. Si algo se contradice o falta, avísame. No lo decidas tú.

## Contexto técnico

- La arquitectura es un monolito modular (RNF-54) con Node.js y PostgreSQL. El login va en el módulo **Cuentas**, separado en capas: API, dominio y datos.
- Mira el repositorio antes de proponer nada: estructura, `package.json`, si ya hay framework web, acceso a la base de datos o migraciones. Si falta algo, propónme una opción sencilla y estándar y espera a que te diga que sí antes de instalarla.
- Estos son los endpoints que hay que implementar, sacados de la vista 3. Lucía programa sus pruebas contra ellos, así que **no los cambies sin avisar**:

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

- Como Product Owner todavía tengo que fijar estos valores: longitud mínima de la contraseña, intentos antes del bloqueo, duración del bloqueo, caducidad de la sesión y caducidad del token. Ponlos en **una sola configuración**, por ejemplo variables de entorno con valores provisionales bien marcados. Lucía lee los mismos.

## Qué quiero, por este orden

1. **Propuesta del contrato de la API** (`docs/api/login.md`). Para cada endpoint:
   - Qué recibe.
   - Qué devuelve.
   - Los códigos HTTP.
   - El formato de los errores, relacionando cada excepción (E-01 a E-09) con un código y un mensaje.

   Incluye también cómo arrancar el servidor con una base de pruebas, que es lo que Lucía necesita. **Enséñamelo antes de programar.** Lo reviso y se lo paso a Lucía.
2. **Paso 0, la base:**
   - El módulo Cuentas.
   - Las migraciones de CLIENTE, SESION y TOKEN_RECUPERACION, exactamente con los atributos de la vista 2.
   - **DOM5**, la utilidad de credenciales: hash lento con sal (por ejemplo bcrypt o argon2) y tokens aleatorios. Es el único componente que toca contraseñas y tokens.
   - **DOM6**, el limitador de intentos.

   Reglas que tiene que cumplir:
   - Nunca se guarda una contraseña ni un token en claro (A5·IN-02, RNF-18).
   - El correo es único y se guarda en minúsculas (A5·IN-01).
   - Una sesión caducada o invalidada no autentica (A5·IN-04).
   - Los registros (logs) no contienen contraseñas ni tokens (RNF-30).
   - Los secretos van en variables de entorno, nunca en el repositorio (RNF-27).
3. **Luego los requisitos, en orden:**
   - **RF-73.** Registro con correo único y hash. Errores E-01 y E-02.
   - **RF-74.**
     - La sesión se guarda en el servidor con un identificador opaco (A5·AD-01), en una cookie segura y solo HTTP.
     - El mensaje de error es el mismo para un correo inexistente y para una contraseña errónea (A5·RN-03).
     - Bloqueo tras N intentos (RN-04).
     - Caducidad de la sesión, que se invalida al cerrarla (RN-05).
     - Errores E-03, E-04 y E-05.
     - **Roles (RF-90):** prepara el dato del rol en la sesión (cliente, marca u operador), aunque los paneles de marca y operador vengan después. Si no está claro cómo, pregúntame.
   - **RF-76.**
     - La respuesta es la misma exista o no el correo (RN-07).
     - El token es de un solo uso, con caducidad, y se guarda como hash (RN-06).
     - No se envía ningún correo real: EXT1 solo registra el enlace.
     - Error E-06.
   - **RF-75.**
     - Siempre se edita la cuenta de la sesión, nunca un id que envíe el navegador.
     - Cambiar la contraseña exige la actual (RN-10, propuesto).
     - Errores E-02 y E-09.
     - Protección contra peticiones falsas (CSRF) en las rutas que modifican datos (RNF-23).
   - **RF-71 y RF-72.**
     - Solo lectura de PEDIDO y SUBPEDIDO, que crea el bloque A4.
     - El filtro por cliente se hace en el servidor (A5·AD-05, RN-08).
     - Un pedido de otra persona devuelve «no encontrado» (E-07).
     - Una cuenta sin pedidos ve el estado vacío (E-08).
     - Los pedidos salen ordenados del más reciente al más antiguo.
     - Si el módulo A4 aún no existe, deja preparada una interfaz de lectura y unos datos de ejemplo bien marcados. Avísame.
4. En cada función importante, pon un comentario breve con el requisito y la regla que cumple (por ejemplo, `// RF-74 · A5·RN-03`).
5. Al final, dame:
   - Cómo arrancarlo.
   - Qué está hecho y qué no.
   - Una lista corta de decisiones o huecos del diseño, con este formato: «el documento no dice X; he hecho o propongo Y». La paso al equipo.

## Reglas

- Lenguaje claro, de estudiante, sin relleno. Comentarios breves en el código.
- Datos solo sintéticos (RNF-31). Sin marcas ni datos reales.
- No toques los documentos de diseño ni la rama de pruebas de Lucía.
- Trabaja en una rama propia, por ejemplo `feat/login-backend`, y no subas nada a la rama principal sin que te lo pida.
- No inventes requisitos ni reglas. Si falta algo, pregúntame.
