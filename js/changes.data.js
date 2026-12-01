// Generado por tools/requisitos/generar.mjs a partir de requisitos/. No editar a mano.
(function () {
  var datos = {
 "es": {
  "items": [
   {
    "id": "CR-01",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Longitud de la contraseña",
    "reqs": "A5·RN-02, E-02 · RF-73 a RF-76",
    "before": "El documento dejaba la longitud mínima por definir (PO). La aplicación pedía 8 caracteres como valor provisional, con un máximo interno de 128.",
    "after": "Entre 8 y 64 caracteres, sin reglas de composición ni recorte de espacios; cada carácter Unicode cuenta como uno. Se comprueba en la pantalla y en el servidor, y el máximo es configurable.",
    "why": "Admitir frases de contraseña largas con un límite que acote el coste de cifrarlas. NIST SP 800-63B y OWASP recomiendan admitir al menos 64.",
    "note": "NIST SP 800-63B-4 pide 15 caracteres como mínimo cuando la contraseña es el único factor: el mínimo de 8 queda por debajo y sigue pendiente del PO. Una cuenta anterior con una contraseña de 65 a 128 caracteres ya no podría entrar."
   },
   {
    "id": "CR-02",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Formato del correo",
    "reqs": "A5·IN-01, RNF-20, E-02 · RF-73 a RF-76",
    "before": "Se pedía un «formato válido» sin definirlo. La aplicación aceptaba casi cualquier texto con la forma algo@algo.algo, incluso con dos puntos seguidos.",
    "after": "nombre@dominio.extensión, con una sola @ y hasta 254 caracteres. El nombre (de 1 a 64) solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más.",
    "why": "Rechazar los correos mal escritos antes de crear la cuenta o de gastar un intento.",
    "note": "El formato no demuestra que el buzón exista, y no admite tildes ni eñes. Una cuenta anterior con un correo que hoy no es válido ya no podría entrar."
   },
   {
    "id": "CR-03",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Entrada no válida al iniciar sesión",
    "reqs": "RF-74 · A5·RN-03, A5·RN-04 · E-02, E-03",
    "before": "Un correo mal escrito o una contraseña de longitud imposible se trataban como credenciales incorrectas (E-03) y contaban como intento fallido.",
    "after": "La pantalla marca el campo y no envía nada. Si llega al servidor, responde E-02 sin consultar la cuenta ni contar el intento.",
    "why": "Un error al escribir no debe acercar al bloqueo. Como las reglas son públicas, la respuesta no revela si la cuenta existe."
   },
   {
    "id": "CR-04",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Cierre de sesión",
    "reqs": "RF-74 · RNF-25 · CA-A5-05",
    "before": "Al pulsar «Cerrar sesión» se volvía al acceso aunque la petición hubiera fallado.",
    "after": "Si falla, se permanece en la página con un aviso. Si funciona, se confirma «Has cerrado sesión», se aplica en las demás pestañas y al volver atrás no reaparecen los datos.",
    "why": "No dar por cerrada una sesión que puede seguir abierta."
   },
   {
    "id": "CR-05",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Redirección tras iniciar sesión",
    "reqs": "RF-74 · E-05 · RNF-20",
    "before": "La página de destino se comprobaba por su texto y se podía sortear para enviar a otra web.",
    "after": "La dirección se interpreta como lo hará el navegador y debe pertenecer al mismo sitio; si no, se abre «Mis pedidos».",
    "why": "Corregir un fallo de seguridad de redirección abierta."
   },
   {
    "id": "CR-06",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Mensajes y ayudas en los formularios",
    "reqs": "RNF-16, RNF-42, RNF-48 · E-02, I-02",
    "before": "Los errores de campo aparecían solo tras la respuesta del servidor y repetían un mismo texto.",
    "after": "Se comprueba al salir de cada campo y al enviar, con un texto propio para cada error. Se añaden la ayuda de longitud, el botón para mostrar la contraseña, el aviso de mayúsculas activadas y «Reintentar» cuando falla una carga.",
    "why": "Que la persona sepa qué corregir antes de enviar.",
    "note": "Los textos nuevos son provisionales, pendientes del PO."
   },
   {
    "id": "CR-07",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Diseño de las pantallas",
    "reqs": "W-A5-1 a W-A5-6 · RNF-37, RNF-39, RNF-40",
    "before": "Interfaz básica, sin guía de estilo ni logotipo.",
    "after": "Estilo minimalista en blanco y negro, logotipo de carrito de un solo color, estados de pedido etiquetados, resumen lateral en el detalle, mejor contraste y foco visible, y una guía de diseño escrita.",
    "why": "Tener un acabado coherente que sirva de patrón para los siguientes bloques.",
    "note": "Los wireframes del Hito 3 son de baja fidelidad y no se han vuelto a dibujar."
   },
   {
    "id": "CR-08",
    "date": "2026-11-30",
    "who": "Alberto Guerrero",
    "title": "Texto del error de correo",
    "reqs": "E-02 · RF-73 a RF-76",
    "before": "El error mostraba un ejemplo de formato («nombre@dominio»), que en la pantalla terminaba en «.com».",
    "after": "«Escribe un correo electrónico válido.», sin ejemplo. Las reglas de formato no cambian: se admite cualquier extensión de 2 letras o más.",
    "why": "El ejemplo daba a entender que el correo debía ser .com o seguir un nombre concreto.",
    "note": "Cambia el mensaje literal E-02 definido en el diseño; pendiente de que lo apruebe el PO."
   },
   {
    "id": "CR-09",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Texto del error de correo en el pago",
    "reqs": "A3·E-04 · RF-37, RF-46",
    "before": "Con el correo vacío o mal escrito, el pago mostraba un ejemplo de formato («nombre@dominio»), distinto del texto del login.",
    "after": "«Escribe un correo electrónico válido.», el mismo texto que en el login, tanto en la pantalla como en el servidor. Las reglas de formato no cambian.",
    "why": "El ejemplo ya se había quitado del login porque daba a entender que el correo debía seguir un nombre concreto; las dos pantallas deben decir lo mismo.",
    "note": "Cambia el mensaje literal A3·E-04 definido para el pago; pendiente de que lo apruebe el PO."
   },
   {
    "id": "CR-10",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-08 y CR-09 por el Product Owner",
    "reqs": "CR-08 (E-02 · RF-73 a RF-76) · CR-09 (A3·E-04 · RF-37, RF-46)",
    "before": "El texto del error de correo en el login (CR-08) y en el pago (CR-09) estaba pendiente de que lo aprobara el Product Owner.",
    "after": "Aprobados los dos por el Product Owner. El texto y las reglas no cambian.",
    "why": "Los dos cambios modificaban mensajes literales ya definidos y necesitaban su visto bueno."
   },
   {
    "id": "CR-11",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-01 y CR-06 por el Product Owner",
    "reqs": "CR-01 (A5·RN-02, E-02 · RF-73 a RF-76) · CR-06 (RNF-16, RNF-42, RNF-48 · E-02, I-02)",
    "before": "La longitud de la contraseña (CR-01) y los textos nuevos de los formularios (CR-06) estaban pendientes de que los aprobara el Product Owner.",
    "after": "Aprobados los dos por el Product Owner: contraseña de 8 a 64 caracteres y textos de los formularios. Nada cambia respecto a lo registrado.",
    "why": "El mínimo de 8 caracteres y los textos nuevos eran provisionales y necesitaban su visto bueno."
   },
   {
    "id": "CR-12",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Aprobación de CR-02 a CR-05 y CR-07 por el Product Owner",
    "reqs": "CR-02 a CR-05 · CR-07",
    "before": "No constaba la aprobación del Product Owner del formato del correo (CR-02), la entrada no válida al iniciar sesión (CR-03), el cierre de sesión (CR-04), la redirección tras iniciar sesión (CR-05) ni el diseño de las pantallas (CR-07).",
    "after": "Aprobados los cinco por el Product Owner. Nada cambia respecto a lo registrado.",
    "why": "Eran los cambios que quedaban sin aprobación: con ellos están aprobados todos, de CR-01 a CR-09."
   }
  ],
  "requirements": [
   {
    "id": "RF-37",
    "source": "catalogue",
    "title": "El cliente introduce datos de contacto sintéticos",
    "statement": "El cliente introduce datos de contacto sintéticos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-37_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · correo vacío o mal escrito: «Escribe un correo electrónico válido.», sin ejemplo de formato."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-46",
    "source": "catalogue",
    "title": "Se informa claramente de errores de validación en el formulario",
    "statement": "Se informa claramente de errores de validación en el formulario",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-46_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-46_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · correo vacío o mal escrito: «Escribe un correo electrónico válido.», sin ejemplo de formato."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-73",
    "source": "document",
    "title": "Registrarse con datos sintéticos",
    "statement": "El sistema deberá permitir que una persona cree una cuenta de prueba con nombre, correo y contraseña sintéticos. Comprobará que el correo no está registrado y guardará la contraseña solo como hash con sal. Si los datos no son válidos o el correo ya existe, no creará la cuenta y mostrará el error.",
    "rules": [
     "El correo identifica la cuenta y es único (A5·RN-01).",
     "La contraseña tiene una longitud mínima [por definir · PO] y solo se guarda como hash con sal (A5·RN-02).",
     "Solo datos sintéticos (A5·RN-01, RNF-31).",
     "No se verifica el correo al registrarse (A5·S-A5-05).",
     "La dirección no se pide al registrarse, sino en el checkout (RF-01.4 del Hito 2)."
    ],
    "errors": [
     "E-01 · correo ya registrado: no se crea la cuenta; mensaje claro para el usuario.",
     "E-02 · datos no válidos (formato, contraseña débil): mensaje junto a cada campo; se conservan los datos escritos.",
     "Pendiente: si tras registrarse se inicia sesión automáticamente o se envía a «Iniciar sesión»."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-73_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-73_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición, y solo se guarda como hash con sal (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo ella se indica la longitud admitida."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-73_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 8
       }
      ]
     }
    ]
   },
   {
    "id": "RF-74",
    "source": "document",
    "title": "Iniciar y cerrar sesión",
    "statement": "El sistema deberá permitir que una persona con cuenta inicie sesión con su correo y contraseña y la cierre cuando quiera. Si las credenciales no son correctas, no abrirá sesión y no revelará si el correo existe. Tras varios intentos fallidos bloqueará el acceso un tiempo. La sesión caducará y dejará de valer al cerrarla.",
    "rules": [
     "El error de acceso es el mismo para correo desconocido y contraseña errónea (A5·RN-03).",
     "La sesión se guarda en el servidor con un identificador opaco (A5·AD-01).",
     "Se limitan los intentos: [por definir · PO] fallos → bloqueo temporal de [por definir · PO] (A5·RN-04, RNF-26).",
     "La sesión caduca a los [por definir · PO] y se invalida al cerrar sesión (A5·RN-05, RNF-25).",
     "Al entrar, el carrito de invitado se une al de la cuenta (RF-05.5 del Hito 2; RF-25).",
     "No hay inicio de sesión con redes sociales (A5·S-A5-02)."
    ],
    "errors": [
     "E-03 · credenciales incorrectas: mensaje genérico; no se abre sesión.",
     "E-04 · demasiados intentos: bloqueo temporal y mensaje con el tiempo de espera.",
     "E-05 · sesión caducada o inexistente: se redirige al inicio de sesión y se recuerda a qué página quería ir."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-74_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-74_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición (A5·RN-02)."
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "errors",
        "cr": "CR-03",
        "text": "E-02 · correo mal escrito o contraseña de longitud imposible: se marca el campo; no se consulta la cuenta ni cuenta como intento fallido."
       },
       {
        "section": "rules",
        "cr": "CR-04",
        "text": "Si el cierre de sesión falla, se avisa y se permanece en la página; si funciona, se confirma, se aplica en las demás pestañas y al volver atrás no reaparecen los datos."
       },
       {
        "section": "errors",
        "cr": "CR-05",
        "text": "E-05 · sesión caducada o inexistente: se redirige al inicio de sesión y se recuerda a qué página quería ir; solo se vuelve a ella si es del mismo sitio y, si no, se abre «Mis pedidos».",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-74_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 11
       }
      ]
     }
    ]
   },
   {
    "id": "RF-75",
    "source": "document",
    "title": "Editar el perfil",
    "statement": "El sistema deberá permitir que una persona con sesión iniciada cambie su nombre, su correo y su contraseña. Para cambiar la contraseña pedirá la actual. Si los datos no son válidos o no se pueden guardar, mantendrá los anteriores.",
    "rules": [
     "El correo sigue siendo único (A5·RN-01).",
     "La nueva contraseña cumple la longitud mínima y se guarda como hash (A5·RN-02).",
     "Cambiar la contraseña exige la actual (A5·RN-10, propuesto).",
     "Protección contra peticiones falsas (CSRF) en Fase 2 (A5·RA-05, RNF-23)."
    ],
    "errors": [
     "E-02 · datos no válidos: mensaje junto al campo; se conservan los datos anteriores.",
     "E-09 · no se pueden guardar: aviso y se mantiene lo mostrado.",
     "Correo nuevo que ya usa otra cuenta: se rechaza como en E-01."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-75_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-75_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La nueva contraseña tiene entre 8 y 64 caracteres (provisional · PO), sin reglas de composición, y se guarda como hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo la nueva se indica la longitud admitida."
       },
       {
        "section": "errors",
        "cr": "CR-06",
        "text": "Si no se puede cargar el perfil, se avisa y se ofrece «Reintentar»."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-75_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 7
       }
      ]
     }
    ]
   },
   {
    "id": "RF-76",
    "source": "document",
    "title": "Recuperar la contraseña (simulado)",
    "statement": "El sistema deberá permitir que una persona que ha olvidado su contraseña pida un enlace de recuperación y fije una nueva. Responderá igual exista o no la cuenta. El envío es simulado: en la demo no sale ningún correo y el enlace se muestra en pantalla.",
    "rules": [
     "La respuesta a «He olvidado la contraseña» es igual exista o no la cuenta (A5·RN-07).",
     "El token es de un solo uso y caduca a los [por definir · PO] (A5·RN-06).",
     "No se envía correo real; el enlace se muestra solo en la demo (A5·AD-04, A5·S-A5-04).",
     "La nueva contraseña cumple la misma longitud mínima que en el registro (A5·RN-02)."
    ],
    "errors": [
     "E-06 · token inválido, usado o caducado: se rechaza y se ofrece pedir uno nuevo; la contraseña no cambia.",
     "Correo que no existe: mismo mensaje que si existiera, pero no se genera enlace."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-76_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-76_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "La nueva contraseña cumple la misma longitud que en el registro: entre 8 y 64 caracteres (provisional · PO) (A5·RN-02).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "El correo tiene la forma nombre@dominio.extensión, con una sola @ y hasta 254 caracteres; el nombre solo admite caracteres ASCII, sin puntos al principio, al final ni seguidos; el dominio no lleva guiones en los extremos y la extensión tiene 2 letras o más (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Cada campo se comprueba al salir de él y al enviar, con un texto propio. La contraseña tiene un botón para verla y un aviso de mayúsculas activadas; bajo ella se indica la longitud admitida."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "El error de formato del correo dice «Escribe un correo con formato nombre@dominio.com.»."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-76_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "El error de formato del correo dice «Escribe un correo electrónico válido.», sin ejemplo: no tiene que terminar en .com.",
        "line": 7
       }
      ]
     }
    ]
   }
  ]
 },
 "en": {
  "items": [
   {
    "id": "CR-01",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Password length",
    "reqs": "A5·RN-02, E-02 · RF-73 to RF-76",
    "before": "The document left the minimum length to be defined (PO). The application required 8 characters as a provisional value, with an internal maximum of 128.",
    "after": "Between 8 and 64 characters, with no composition rules and no trimming of spaces; each Unicode character counts as one. It is checked on screen and on the server, and the maximum is configurable.",
    "why": "To allow long passphrases with a limit that bounds the cost of hashing them. NIST SP 800-63B and OWASP recommend accepting at least 64.",
    "note": "NIST SP 800-63B-4 requires at least 15 characters when the password is the only factor: the minimum of 8 falls short and is still pending the PO. An earlier account with a password of 65 to 128 characters could no longer sign in."
   },
   {
    "id": "CR-02",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Email format",
    "reqs": "A5·IN-01, RNF-20, E-02 · RF-73 to RF-76",
    "before": "A «valid format» was required without defining it. The application accepted almost any text shaped like something@something.something, even with two dots in a row.",
    "after": "name@domain.extension, with a single @ and up to 254 characters. The name (1 to 64) only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more.",
    "why": "To reject mistyped addresses before creating the account or spending an attempt.",
    "note": "The format does not prove the mailbox exists, and accented letters are not accepted. An earlier account with an address that is no longer valid could not sign in."
   },
   {
    "id": "CR-03",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Invalid input at sign-in",
    "reqs": "RF-74 · A5·RN-03, A5·RN-04 · E-02, E-03",
    "before": "A mistyped address or a password of impossible length was treated as wrong credentials (E-03) and counted as a failed attempt.",
    "after": "The screen marks the field and sends nothing. If it reaches the server, it answers E-02 without looking up the account or counting the attempt.",
    "why": "A typing mistake should not bring the user closer to a lockout. Since the rules are public, the answer does not reveal whether the account exists."
   },
   {
    "id": "CR-04",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Sign-out",
    "reqs": "RF-74 · RNF-25 · CA-A5-05",
    "before": "Pressing «Sign out» returned to the sign-in page even if the request had failed.",
    "after": "If it fails, the page stays with a warning. If it works, it confirms the sign-out, applies it to the other tabs and the data does not reappear when going back.",
    "why": "Not to treat as closed a session that may still be open."
   },
   {
    "id": "CR-05",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Redirect after sign-in",
    "reqs": "RF-74 · E-05 · RNF-20",
    "before": "The destination page was checked as text and could be bypassed to send the user to another website.",
    "after": "The address is interpreted as the browser will do it and must belong to the same site; otherwise «My orders» opens.",
    "why": "To fix an open redirect security flaw."
   },
   {
    "id": "CR-06",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Form messages and help",
    "reqs": "RNF-16, RNF-42, RNF-48 · E-02, I-02",
    "before": "Field errors appeared only after the server answered and repeated the same text.",
    "after": "Each field is checked when leaving it and on submit, with its own message. Added: length hint, a button to show the password, a Caps Lock warning and «Retry» when loading fails.",
    "why": "So that people know what to fix before submitting.",
    "note": "The new texts are provisional, pending the PO."
   },
   {
    "id": "CR-07",
    "date": "2026-11-27",
    "who": "Alberto Guerrero",
    "title": "Screen design",
    "reqs": "W-A5-1 to W-A5-6 · RNF-37, RNF-39, RNF-40",
    "before": "Basic interface, with no style guide and no logo.",
    "after": "Minimalist black-and-white style, single-colour cart logo, labelled order statuses, side summary in the order detail, better contrast and visible focus, and a written design guide.",
    "why": "To have a consistent finish that serves as the pattern for the next blocks.",
    "note": "The Milestone 3 wireframes are low fidelity and have not been redrawn."
   },
   {
    "id": "CR-08",
    "date": "2026-11-30",
    "who": "Alberto Guerrero",
    "title": "Email error text",
    "reqs": "E-02 · RF-73 to RF-76",
    "before": "The error showed a format example («name@domain»), which on screen ended in «.com».",
    "after": "A generic message asking for a valid email address, with no example. The format rules do not change: any extension of 2 letters or more is accepted.",
    "why": "The example suggested the address had to be .com or follow a particular name.",
    "note": "It changes the literal E-02 message defined in the design; pending PO approval."
   },
   {
    "id": "CR-09",
    "date": "2026-12-01",
    "who": "Alberto Guerrero",
    "title": "Email error text at checkout",
    "reqs": "A3·E-04 · RF-37, RF-46",
    "before": "With an empty or mistyped address, the checkout showed a format example («name@domain»), different from the sign-in text.",
    "after": "The same generic message as at sign-in, asking for a valid email address, both on screen and on the server. The format rules do not change.",
    "why": "The example had already been removed from sign-in because it suggested the address had to follow a particular name; both screens should say the same.",
    "note": "It changes the literal A3·E-04 message defined for the checkout; pending PO approval."
   },
   {
    "id": "CR-10",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-08 and CR-09",
    "reqs": "CR-08 (E-02 · RF-73 to RF-76) · CR-09 (A3·E-04 · RF-37, RF-46)",
    "before": "The email error text at sign-in (CR-08) and at checkout (CR-09) was waiting for the Product Owner's approval.",
    "after": "Both approved by the Product Owner. The text and the rules do not change.",
    "why": "Both changes altered literal messages already defined and needed that approval."
   },
   {
    "id": "CR-11",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-01 and CR-06",
    "reqs": "CR-01 (A5·RN-02, E-02 · RF-73 to RF-76) · CR-06 (RNF-16, RNF-42, RNF-48 · E-02, I-02)",
    "before": "The password length (CR-01) and the new form texts (CR-06) were waiting for the Product Owner's approval.",
    "after": "Both approved by the Product Owner: password of 8 to 64 characters and the form texts. Nothing changes from what was recorded.",
    "why": "The 8-character minimum and the new texts were provisional and needed that approval."
   },
   {
    "id": "CR-12",
    "date": "2026-12-01",
    "who": "Mikel Moriel",
    "title": "Product Owner approval of CR-02 to CR-05 and CR-07",
    "reqs": "CR-02 to CR-05 · CR-07",
    "before": "There was no Product Owner approval on record for the email format (CR-02), invalid input at sign-in (CR-03), sign-out (CR-04), redirection after sign-in (CR-05) or the screen design (CR-07).",
    "after": "All five approved by the Product Owner. Nothing changes from what was recorded.",
    "why": "These were the changes still without approval: with them, all of CR-01 to CR-09 are approved."
   }
  ],
  "requirements": [
   {
    "id": "RF-37",
    "source": "catalogue",
    "title": "El cliente introduce datos de contacto sintéticos",
    "statement": "El cliente introduce datos de contacto sintéticos",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-37_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-37_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · empty or mistyped email: «Escribe un correo electrónico válido.» (enter a valid email address), with no format example."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-46",
    "source": "catalogue",
    "title": "Se informa claramente de errores de validación en el formulario",
    "statement": "Se informa claramente de errores de validación en el formulario",
    "rules": [],
    "errors": [],
    "versions": [
     {
      "v": 1,
      "date": "2026-10-23",
      "file": "docs/requisitos/RF-46_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-12-01",
      "file": "docs/requisitos/RF-46_v2.docx",
      "edits": [
       {
        "section": "errors",
        "cr": "CR-09",
        "text": "A3·E-04 · empty or mistyped email: «Escribe un correo electrónico válido.» (enter a valid email address), with no format example."
       }
      ]
     }
    ]
   },
   {
    "id": "RF-73",
    "source": "document",
    "title": "Register with synthetic data",
    "statement": "The system shall let a person create a test account with a synthetic name, email and password. It will check that the email is not registered and will store the password only as a salted hash. If the data is not valid or the email already exists, it will not create the account and will show the error.",
    "rules": [
     "The email identifies the account and is unique (A5·RN-01).",
     "The password has a minimum length [to be defined · PO] and is stored only as a salted hash (A5·RN-02).",
     "Synthetic data only (A5·RN-01, RNF-31).",
     "The email is not verified at registration (A5·S-A5-05).",
     "The address is not asked at registration but at checkout (RF-01.4 of Milestone 2)."
    ],
    "errors": [
     "E-01 · email already registered: the account is not created; clear message for the user.",
     "E-02 · invalid data (format, weak password): message next to each field; the typed data is kept.",
     "Pending: whether registering signs the user in automatically or sends them to «Sign in»."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-73_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-73_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The password has between 8 and 64 characters (provisional · PO), with no composition rules, and is stored only as a salted hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below it."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-73_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 8
       }
      ]
     }
    ]
   },
   {
    "id": "RF-74",
    "source": "document",
    "title": "Sign in and sign out",
    "statement": "The system shall let a person with an account sign in with email and password and sign out at any time. If the credentials are wrong, it will not open a session and will not reveal whether the email exists. After several failed attempts it will block access for a while. The session will expire and stop being valid when closed.",
    "rules": [
     "The access error is the same for an unknown email and a wrong password (A5·RN-03).",
     "The session is stored on the server with an opaque identifier (A5·AD-01).",
     "Attempts are limited: [to be defined · PO] failures → temporary lockout of [to be defined · PO] (A5·RN-04, RNF-26).",
     "The session expires after [to be defined · PO] and is invalidated on sign-out (A5·RN-05, RNF-25).",
     "On sign-in, the guest cart is merged into the account cart (RF-05.5 of Milestone 2; RF-25).",
     "There is no social network sign-in (A5·S-A5-02)."
    ],
    "errors": [
     "E-03 · wrong credentials: generic message; no session is opened.",
     "E-04 · too many attempts: temporary lockout and message with the waiting time.",
     "E-05 · expired or missing session: redirect to sign-in, remembering the intended page."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-74_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-74_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The password has between 8 and 64 characters (provisional · PO), with no composition rules (A5·RN-02)."
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "errors",
        "cr": "CR-03",
        "text": "E-02 · mistyped email or password of impossible length: the field is marked; the account is not looked up and it does not count as a failed attempt."
       },
       {
        "section": "rules",
        "cr": "CR-04",
        "text": "If sign-out fails, a warning is shown and the page stays; if it works, it is confirmed, applied to the other tabs and the data does not reappear when going back."
       },
       {
        "section": "errors",
        "cr": "CR-05",
        "text": "E-05 · expired or missing session: redirect to sign-in, remembering the intended page; it only returns there if it belongs to the same site and otherwise opens «My orders».",
        "line": 3
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-74_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 11
       }
      ]
     }
    ]
   },
   {
    "id": "RF-75",
    "source": "document",
    "title": "Edit the profile",
    "statement": "The system shall let a signed-in person change their name, email and password. Changing the password will require the current one. If the data is not valid or cannot be saved, it will keep the previous data.",
    "rules": [
     "The email remains unique (A5·RN-01).",
     "The new password meets the minimum length and is stored as a hash (A5·RN-02).",
     "Changing the password requires the current one (A5·RN-10, proposed).",
     "Protection against forged requests (CSRF) in Phase 2 (A5·RA-05, RNF-23)."
    ],
    "errors": [
     "E-02 · invalid data: message next to the field; the previous data is kept.",
     "E-09 · cannot be saved: warning, and what is shown is kept.",
     "A new email already used by another account: rejected as in E-01."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-75_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-75_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The new password has between 8 and 64 characters (provisional · PO), with no composition rules, and is stored as a hash (A5·RN-02).",
        "line": 2
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below the new one."
       },
       {
        "section": "errors",
        "cr": "CR-06",
        "text": "If the profile cannot be loaded, a warning is shown with «Retry»."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-75_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 7
       }
      ]
     }
    ]
   },
   {
    "id": "RF-76",
    "source": "document",
    "title": "Recover the password (simulated)",
    "statement": "The system shall let a person who forgot their password request a recovery link and set a new one. It will answer the same whether the account exists or not. Sending is simulated: in the demo no email goes out and the link is shown on screen.",
    "rules": [
     "The answer to «I forgot my password» is the same whether the account exists or not (A5·RN-07).",
     "The token is single-use and expires after [to be defined · PO] (A5·RN-06).",
     "No real email is sent; the link is shown only in the demo (A5·AD-04, A5·S-A5-04).",
     "The new password meets the same minimum length as at registration (A5·RN-02)."
    ],
    "errors": [
     "E-06 · invalid, used or expired token: rejected, offering a new one; the password does not change.",
     "Email that does not exist: same message as if it did, but no link is generated."
    ],
    "versions": [
     {
      "v": 1,
      "date": "2026-11-20",
      "file": "docs/requisitos/RF-76_v1.docx",
      "edits": []
     },
     {
      "v": 2,
      "date": "2026-11-27",
      "file": "docs/requisitos/RF-76_v2.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-01",
        "text": "The new password meets the same length as at registration: between 8 and 64 characters (provisional · PO) (A5·RN-02).",
        "line": 4
       },
       {
        "section": "rules",
        "cr": "CR-02",
        "text": "The address has the form name@domain.extension, with a single @ and up to 254 characters; the name only allows ASCII characters, with no leading, trailing or consecutive dots; the domain has no hyphens at the edges and the extension has 2 letters or more (A5·IN-01)."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "Each field is checked when leaving it and on submit, with its own message. The password has a button to show it and a Caps Lock warning; the accepted length is shown below it."
       },
       {
        "section": "rules",
        "cr": "CR-06",
        "text": "The email format error reads «Escribe un correo con formato nombre@dominio.com.» (write an address shaped like name@domain.com)."
       }
      ]
     },
     {
      "v": 3,
      "date": "2026-11-30",
      "file": "docs/requisitos/RF-76_v3.docx",
      "edits": [
       {
        "section": "rules",
        "cr": "CR-08",
        "text": "The email format error reads «Escribe un correo electrónico válido.» (enter a valid email address), with no example: it does not have to end in .com.",
        "line": 7
       }
      ]
     }
    ]
   }
  ]
 }
};
  var ultimo = "2026-12-01";
  [[window.CONTENT, datos.es], [window.CONTENT_EN, datos.en]].forEach(function (par) {
    if (!par[0]) { return; }
    par[0].changes.items = par[1].items;
    par[0].changes.versioned.requirements = par[1].requirements;
    if (ultimo > par[0].lastUpdated) { par[0].lastUpdated = ultimo; }
  });
})();
