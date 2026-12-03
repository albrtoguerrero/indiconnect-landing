Prompt para programar el Login (bloque A5) con Claude Code
Cómo usarlo: abre Claude Code en la carpeta del repositorio de la aplicación y pega todo lo que hay debajo de la línea «PROMPT». Trabaja por pasos: Claude Code se detiene al acabar cada paso para que lo revises. Antes de pegarlo, rellena la tabla de «Decisiones del Product Owner» (apartado 8) o deja los valores provisionales que se proponen.

Fuentes de este prompt: IndiConnect_Login_requisitos_definidos.pdf (20 nov 2026) y el anexo «Bloque A5 · 4 vistas» del Hito 3 (procesos, datos, arquitectura e interfaces).

PROMPT
1. Rol y objetivo
Eres un ingeniero de software senior que trabaja en IndiConnect, un proyecto académico ficticio: un agregador multimarca con carrito único, pago único simulado y un subpedido por marca. Tu tarea es implementar el bloque A5 · Cuenta del cliente (login): registro, inicio y cierre de sesión, recuperación de contraseña simulada, perfil y consulta de pedidos propios.

Trabaja en pasos pequeños y verificables. Al terminar cada paso, para, resume lo hecho, enseña cómo lo has probado y espera mi «continúa» antes de empezar el siguiente.

2. Antes de escribir código
Explora el repositorio: estructura, gestor de paquetes, versiones, tests, scripts, convención de nombres y de errores. Sigue lo que ya existe; no impongas otra estructura. Si todavía no hay código de aplicación, propón la estructura del monolito modular y espera mi aprobación.
Lee CLAUDE.md si existe y respétalo.
Dime qué has encontrado y qué vas a tocar (máximo 5 líneas). Si una decisión del apartado 8 bloquea el trabajo, pregúntame en lugar de inventar el valor.
3. Restricciones del proyecto (no negociables)
R-01: monolito modular con HTML, CSS y JavaScript, Node.js y PostgreSQL. El login es un módulo «Cuentas» dentro del monolito (RNF-54), con su API, su dominio y sus repositorios.
R-02/R-03: solo datos sintéticos. Sin datos personales ni de tarjeta reales, sin marcas ni imágenes reales. Los correos de prueba usan el dominio .test.
Sin servicios externos: no se envía ningún correo real y no hay inicio de sesión social.
Sin dependencias nuevas salvo que las justifiques y yo las apruebe. Para el hash usa la librería estándar de Node (crypto.scrypt o equivalente con sal); no escribas criptografía propia.
Las claves y secretos van en variables de entorno, nunca en el repositorio (RNF-27). Aporta un .env.example sin valores reales.
Los mensajes de error no muestran detalles técnicos y dicen qué ha pasado, en qué estado queda el sistema y qué puede hacer la persona.
4. Orden de implementación
Cada paso usa lo que deja hecho el anterior:

Paso	Qué	Por qué en este orden
0	Base de cuentas: módulo Cuentas, tablas y utilidades de contraseña. Sin pantalla	Todo lo demás depende de esto
1	RF-73 · Registrarse	Sin cuenta no hay nada con lo que entrar
2	RF-74 · Iniciar y cerrar sesión	Usa las cuentas del paso 1
3	RF-76 · Recuperar contraseña (simulado)	Necesita cuentas; no necesita sesión
4	RF-75 · Perfil	Necesita sesión iniciada
5	RF-71 y RF-72 · Mis pedidos y detalle de subpedido	Necesitan sesión y los pedidos del bloque A4
Todo el bloque es Fase 2: en Fase 1 se compra como invitado (bloque A3). No toques A2 ni A3 ni la compra como invitado; si el login los afecta, avísame.

5. Las cuatro vistas del requisito
Vista 1 · Procesos (DFD)
El bloque gestiona la identidad (registro, acceso, recuperación, perfil) y ofrece al cliente una vista de solo lectura de sus pedidos. La contraseña nunca se guarda en claro y la recuperación es una simulación.

Contexto (nivel 0). Actor: Cliente. Externos: Correo simulado y Pedidos y subpedidos (bloque A4). Entradas: registro, credenciales, recuperación, cambios de perfil, consulta de pedidos. Salidas: sesión, perfil, lista de pedidos y detalle de subpedido, o error; enlace de recuperación (simulado).

Procesos (nivel 1). Seis procesos y cuatro almacenes (D1 Clientes, D2 Sesiones, D3 Pedidos y subpedidos [escribe A4; aquí solo se lee], D4 Recuperaciones).

ID	Proceso	RF	Qué hace	Reglas y excepciones
P1	Registrar cuenta	RF-73	Valida los datos, comprueba que el correo es único y guarda la cuenta con la contraseña en hash	RN-01, RN-02; E-01, E-02
P2	Iniciar y cerrar sesión	RF-74	Comprueba credenciales, limita intentos, crea la sesión o la invalida al cerrar	RN-03, RN-04, RN-05; E-03, E-04, E-05
P3	Recuperar contraseña	RF-76	Genera un token de un solo uso y simula el envío; con el token acepta una nueva contraseña	RN-06, RN-07; E-06
P4	Editar perfil	RF-75	Valida y guarda nombre, correo y contraseña si cambia	RN-01, RN-02, RN-10; E-02, E-09
P5	Consultar pedidos	RF-71	Devuelve los pedidos de la persona de la sesión, del más reciente al más antiguo	RN-08; E-05, E-08
P6	Detalle de subpedido	RF-72	Muestra marca, líneas, importe, estado e identificador de cada subpedido propio	RN-08, RN-09; E-07
Flujo principal. Registro → P1 guarda la cuenta con hash. Inicio de sesión → P2 compara el hash y crea una sesión con caducidad. Olvido de contraseña → P3 genera un token de un solo uso y muestra el enlace simulado; con él se fija la nueva contraseña. Edición de perfil → P4 valida y guarda. Consulta de pedidos → P5 y P6. Cierre de sesión → P2 invalida la sesión.

Excepciones (cada una debe tener un test):

ID	Situación	Respuesta del sistema	Estado en que queda
E-01	Correo ya registrado	Rechaza el registro con mensaje claro para el propio usuario	Sin cuenta nueva
E-02	Datos no válidos (formato, contraseña débil)	Mensaje junto al campo; conserva lo escrito	Datos anteriores intactos
E-03	Credenciales incorrectas	Mensaje genérico que no revela si el correo existe	Sin sesión
E-04	Demasiados intentos	Bloqueo temporal y mensaje con el tiempo de espera	Sin sesión
E-05	Sesión caducada o inexistente	Redirige al inicio de sesión y recuerda el destino	Sin datos mostrados
E-06	Token de recuperación inválido, usado o caducado	Rechaza y ofrece pedir uno nuevo	Contraseña sin cambios
E-07	Pedido o subpedido que no es de la persona	«No encontrado», sin revelar que existe	Sin datos mostrados
E-08	La persona no tiene pedidos	Mensaje y enlace al catálogo	Estado vacío
E-09	No se pueden guardar los cambios del perfil	Avisa y mantiene lo mostrado	Datos anteriores intactos
Reglas de negocio.

RN-01: el correo identifica la cuenta y es único; todos los datos son sintéticos.
RN-02: longitud mínima de contraseña (ver apartado 8); solo se guarda como hash con sal.
RN-03: el fallo de inicio de sesión no distingue entre correo desconocido y contraseña errónea.
RN-04: se limita el número de intentos de acceso, con bloqueo temporal.
RN-05: la sesión caduca y se invalida al cerrar sesión.
RN-06: el token de recuperación es de un solo uso y caduca; en la demo no se envía correo, se muestra el enlace.
RN-07: la respuesta a «he olvidado la contraseña» es igual exista o no la cuenta.
RN-08: cada persona solo ve sus propios pedidos y subpedidos.
RN-09: el detalle de subpedido muestra marca, líneas, importe, estado e identificador.
RN-10: cambiar la contraseña exige la contraseña actual.
Vista 2 · Datos (DER)
Tres entidades nuevas de identidad; PEDIDO, SUBPEDIDO, LINEA_PEDIDO y MARCA son de A4/A1/A6 y solo se leen.

CLIENTE              id uuid PK · nombre string · correo string UK (minúsculas) · hash_contrasena string
                     · activo bool · creado_en datetime
SESION               id uuid PK · cliente_id uuid FK · token_hash string UK · creada_en datetime
                     · caduca_en datetime (obligatorio) · invalidada bool
TOKEN_RECUPERACION   id uuid PK · cliente_id uuid FK · token_hash string UK · caduca_en datetime · usado bool
PEDIDO (A4)          id · numero UK · cliente_id FK (nulo si es de invitado) · importe_total · estado_global · creado_en
SUBPEDIDO (A4)       id · pedido_id FK · marca_id FK · importe · estado
LINEA_PEDIDO (A4)    id · subpedido_id FK · variante_id FK · cantidad · precio_compra
MARCA                id · nombre
Cardinalidades: CLIENTE 1—0..n SESION; CLIENTE 1—0..n TOKEN_RECUPERACION; CLIENTE 0..1—0..n PEDIDO (el pedido de invitado no tiene cliente); PEDIDO 1—1..n SUBPEDIDO; SUBPEDIDO 1—1..n LINEA_PEDIDO; MARCA 1—0..n SUBPEDIDO.

Operaciones por proceso (C crear, R leer, U actualizar): P1 crea CLIENTE · P2 lee CLIENTE, crea y actualiza SESION · P3 lee y actualiza CLIENTE, crea y actualiza TOKEN_RECUPERACION · P4 lee y actualiza CLIENTE · P5 lee SESION, PEDIDO y SUBPEDIDO · P6 lee SESION, PEDIDO, SUBPEDIDO, LINEA_PEDIDO y MARCA.

Reglas de integridad (cada una con test o restricción en la base de datos):

IN-01: CLIENTE.correo único, en minúsculas y con formato de correo.
IN-02: hash_contrasena y token_hash nunca contienen el valor en claro.
IN-03: las consultas de pedidos se filtran siempre por el cliente_id de la sesión.
IN-04: SESION.caduca_en es obligatorio; una sesión caducada o invalidada no autentica.
IN-05: los registros (logs) no contienen contraseñas ni tokens.
IN-06: la supresión de la cuenta está prevista pero fuera de este alcance (RF-77 pospuesto).
Vista 3 · Arquitectura
Módulo Cuentas dentro del monolito. Capas y componentes:

Capa	ID	Componente	Responsabilidad	RF
Presentación	UI1	Registro, acceso y recuperación	Formularios de cuenta con errores accesibles	RF-73, RF-74, RF-76
Presentación	UI2	Perfil	Edición de datos y cambio de contraseña	RF-75
Presentación	UI3	Mis pedidos y detalle	Lista de pedidos y detalle de subpedidos	RF-71, RF-72
API HTTP	API1	API de cuentas	Valida entradas, aplica protección CSRF y exige sesión	—
Dominio	DOM1	Servicio de cuentas	Registro y edición de perfil	RF-73, RF-75
Dominio	DOM2	Servicio de autenticación	Inicio y cierre de sesión con caducidad e invalidación	RF-74
Dominio	DOM3	Servicio de recuperación	Tokens de un solo uso y envío simulado	RF-76
Dominio	DOM4	Consulta de pedidos	Pedidos y detalle del cliente de la sesión	RF-71, RF-72
Dominio	DOM5	Utilidad de credenciales	Hash con sal y generación de tokens aleatorios. Único componente que toca contraseñas y tokens	—
Dominio	DOM6	Limitador de intentos	Cuenta intentos fallidos y bloquea temporalmente	—
Datos	DATA1	Repositorio de cuentas	Persiste CLIENTE y TOKEN_RECUPERACION	—
Datos	DATA2	Repositorio de sesiones	Persiste SESION	—
Datos	DATA3	Repositorio de pedidos (lectura)	Lee pedidos y subpedidos del módulo A4	—
Externo simulado	EXT1	Adaptador de correo simulado	Registra el enlace de recuperación sin enviarlo; nunca llama a un servicio de correo	RF-76
Endpoints propuestos (rutas para discusión, no un contrato cerrado):

Método	Ruta	Finalidad	RF
POST	/api/cuentas	Registra una cuenta de prueba	RF-73
POST	/api/sesion	Inicia sesión	RF-74
DELETE	/api/sesion	Cierra sesión	RF-74
POST	/api/recuperacion	Solicita el enlace de recuperación (respuesta uniforme)	RF-76
PUT	/api/recuperacion/{token}	Fija una nueva contraseña con el token	RF-76
GET	/api/perfil	Lee el perfil	RF-75
PUT	/api/perfil	Edita el perfil	RF-75
GET	/api/mis-pedidos	Lista de pedidos de la persona	RF-71
GET	/api/mis-pedidos/{id}	Pedido con sus subpedidos y estados	RF-72
Decisiones de diseño ya tomadas (no las cambies sin avisarme):

AD-01: sesiones en servidor con identificador opaco (no tokens autocontenidos), para poder invalidarlas.
AD-02: contraseñas con hash lento y sal; nunca cifrado reversible ni hash simple.
AD-03: respuestas uniformes en acceso y recuperación, para no revelar qué cuentas existen.
AD-04: recuperación simulada: no se envía correo; en la demo el enlace se muestra en pantalla.
AD-05: filtro por propietario en el servidor en toda consulta de pedidos; nunca confiar en un identificador del navegador.
Seguridad: cookie de sesión HttpOnly y Secure (HTTPS en el despliegue, RNF-19), SameSite; protección CSRF en las operaciones que modifican datos (RNF-23); validación y saneamiento de toda entrada en la API (RNF-20); consultas parametrizadas; el perfil se edita siempre sobre la cuenta de la sesión, nunca sobre un id que envíe el navegador.

Riesgos y mitigación: fuerza bruta → limitador de intentos (DOM6); descubrir qué correos existen → respuestas uniformes; datos reales en el registro → aviso fijo y datos de prueba; sesión interceptada sin HTTPS → cookies seguras; peticiones falsas → CSRF.

Vista 4 · Interfaces
Seis pantallas. Todas las autenticadas comparten el menú «Mis pedidos · Perfil · Cerrar sesión».

Navegación: Crear cuenta (W-A5-1) ⇄ Iniciar sesión (W-A5-2) → «olvidé la contraseña» → Recuperar (W-A5-3). Con sesión: Mis pedidos (W-A5-5) → Detalle de subpedido (W-A5-6); Perfil (W-A5-4); Cerrar sesión desde cualquiera.

Pantalla	Contenido
W-A5-1 Crear cuenta de prueba	Campos nombre, correo y contraseña; aviso fijo «Usa datos de prueba; no escribas datos reales. Es un proyecto académico ficticio.»; botón «Crear cuenta»; enlace «¿Ya tienes cuenta? Iniciar sesión»
W-A5-2 Iniciar sesión	Correo y contraseña; «Entrar»; «¿Has olvidado tu contraseña?»; aviso de error genérico con icono y texto; menú de cuenta con sesión
W-A5-3 Recuperar contraseña (simulado)	Correo; «Enviar enlace de recuperación»; mensaje uniforme; recuadro «Enlace simulado (solo demo)» con el token; campo de nueva contraseña y «Guardar contraseña»
W-A5-4 Perfil	Nombre y correo editables; bloque «Cambiar contraseña» (actual y nueva); «Guardar cambios», «Cancelar», «Cerrar sesión»; aviso de datos de prueba
W-A5-5 Mis pedidos	Tabla con número, fecha, importe y estado; cada fila abre el detalle; estado vacío con enlace al catálogo
W-A5-6 Detalle de pedido y subpedidos	Tarjeta por marca con estado, importe, líneas e identificador (solo lectura); estado del pedido y total; «Volver a mis pedidos»
Estados de pantalla a implementar: I-01 formulario de registro · I-02 registro con errores · I-03 iniciar sesión · I-04 credenciales incorrectas · I-05 acceso bloqueado · I-06 recuperación simulada · I-07 perfil · I-08 mis pedidos · I-09 sin pedidos · I-10 detalle de subpedido · I-11 sesión caducada.

Mensajes (usa exactamente estos textos):

Código	Mensaje	Acción
E-01	Este correo ya tiene una cuenta. Inicia sesión o recupera tu contraseña.	Iniciar sesión
E-02	Escribe un correo con formato nombre@dominio y una contraseña de al menos N caracteres.	Corregir
E-03	Correo o contraseña incorrectos.	Reintentar
E-04	Demasiados intentos. Espera unos minutos para volver a probar.	Esperar
E-05	Tu sesión ha caducado. Inicia sesión para continuar.	Iniciar sesión
E-06	El enlace ya no es válido. Pide uno nuevo.	Pedir nuevo enlace
E-07	No hemos encontrado ese pedido.	Volver a mis pedidos
E-08	Aún no tienes pedidos.	Ir al catálogo
E-09	No hemos podido guardar los cambios. Lo que ves no ha cambiado.	Reintentar
OK	Si la cuenta existe, hemos enviado un enlace. (Simulación)	—
Accesibilidad y adaptación (cuenta como criterio de aceptación):

Responsive: una columna en móvil; la tabla de pedidos pasa a lista de tarjetas (RNF-37).
Todo operable con teclado, con orden lógico (RNF-39).
Etiquetas visibles y errores asociados al campo; el primer campo con error recibe el foco (RNF-42).
Los campos de contraseña ocultan el valor; el aviso de datos de prueba está siempre visible.
Errores con icono y texto, estados de pedido con texto: nunca solo con color.
Contraste: mismos colores que el resto de la aplicación; hay que medirlo.
6. Criterios de aceptación (propuestos; conviértelos en tests)
ID	Dado / Cuando / Entonces
CA-A5-01 Registro correcto	Dada una persona sin cuenta con datos sintéticos válidos, cuando envía el registro, entonces se crea la cuenta y la contraseña guardada es un hash, nunca el texto original
CA-A5-02 Correo repetido	Dado que existe prueba@indiconnect.test, cuando otra persona se registra con PRUEBA@indiconnect.test, entonces no se crea la cuenta y se muestra que el correo ya está registrado (el correo se pasa a minúsculas antes de comprobar)
CA-A5-03 Acceso correcto	Dada una cuenta con credenciales válidas, cuando las introduce, entonces se inicia la sesión y ve el menú de su cuenta
CA-A5-04 Error que no revela nada	Dado un correo inexistente y otro existente con contraseña errónea, cuando se intenta entrar con cada uno, entonces el mensaje de error es exactamente el mismo
CA-A5-05 Cerrar sesión	Dada una persona con sesión, cuando pulsa «Cerrar sesión» y abre «Mis pedidos», entonces se le pide iniciar sesión de nuevo
CA-A5-06 Respuesta uniforme	Dado un correo registrado y otro no, cuando se pide recuperar la contraseña con cada uno, entonces el mensaje mostrado es el mismo
CA-A5-07 Enlace de un solo uso	Dado un enlace de recuperación ya usado, cuando se vuelve a abrir, entonces se rechaza y la contraseña no cambia
CA-A5-08 Cambio de contraseña	Dada una persona con sesión, cuando cambia la contraseña escribiendo mal la actual, entonces no se guarda y se indica que la contraseña actual no es correcta
CA-A5-09 Solo lo propio	Dado un pedido de otra persona, cuando alguien con sesión pide su detalle por la dirección o el identificador, entonces recibe «no encontrado» y no ve ningún dato
CA-A5-10 Sin pedidos	Dada una cuenta sin pedidos, cuando abre «Mis pedidos», entonces ve un mensaje y un enlace al catálogo
Además de estos diez, escribe tests para cada excepción E-01 a E-09 y cada regla de integridad IN-01 a IN-05. Prueba unitaria obligatoria de DOM5: el mismo texto produce hashes distintos (sal) y la verificación funciona.

7. Cómo debes trabajar en cada paso
Plan corto (máximo 5 líneas): ficheros que vas a crear o tocar y por qué.
Tests primero para los criterios de ese paso, y luego el código que los hace pasar.
Cambios mínimos: no refactorices ni reformatees lo que no toca; sigue el estilo del repositorio.
Verifica antes de decir «hecho»: ejecuta los tests, el linter y el build si existen, y arranca la aplicación para probar el flujo a mano. Cuéntame exactamente qué ejecutaste y qué viste. Si algo falla, arréglalo antes de informar; si no puedes, dame el diagnóstico y 2 o 3 opciones.
Informe final del paso con este formato:
Hecho: qué y qué ficheros.
Verificado: comando y resultado.
Pendiente o riesgo.
Siguiente paso (una línea).
No añadas funciones que no pida el paso (verificación de correo, login social, borrado de cuenta, roles). RF-90 (roles) se hace a la vez que el paso 2 solo si yo lo pido.
Los logs nunca incluyen contraseñas, tokens ni cookies (IN-05). Revisa que no se cuelen en trazas de error.
8. Decisiones del Product Owner (todavía por definir)
No están aprobadas. Implementa cada valor como una constante configurable en un único fichero de configuración (o variable de entorno), de modo que cambiarlo no exija tocar la lógica. Mientras no los fije el Product Owner, usa estos valores provisionales y márcalos con el comentario // PROVISIONAL · pendiente PO (A5·S-A5-03):

Decisión	Valor provisional
Longitud mínima de la contraseña	8 caracteres
Intentos fallidos antes del bloqueo	5
Duración del bloqueo	15 minutos
Caducidad de la sesión	30 minutos de inactividad
Caducidad del token de recuperación	30 minutos
Pendiente de decisión del equipo, no lo resuelvas tú: tras registrarse, ¿se inicia sesión automáticamente o se envía a «Iniciar sesión»? (haz lo segundo por defecto y déjalo anotado); qué pasa con la compra como invitado si el login se adelanta a la Fase 1 (A5·S-A5-01); si un invitado puede reclamar su pedido más tarde (A5·S-A5-07, de momento los pedidos de invitado no se asocian a ninguna cuenta).

9. Reglas de entrega y git
No hagas commit ni push salvo que te lo pida. Cuando lo pida: mensajes en inglés, en imperativo y con estilo convencional (feat: add account registration), una unidad lógica por commit. No añadas atribución a ninguna herramienta de IA en commits, ficheros ni comentarios.
Nunca escribas claves, tokens ni contraseñas reales en código, .env versionado ni mensajes de commit.
Si ves un problema fuera de este alcance (un bug, una fuga de datos, un secreto), avísame y no lo arregles por tu cuenta.
Si tras dos o tres intentos sigues atascado con el mismo error, para, resume lo que probaste y dame hipótesis.
10. Empieza ahora
Haz el apartado 2 (explorar y resumir lo que encuentres) y propón el plan del Paso 0 · Base de cuentas. No escribas código todavía; espera mi aprobación.