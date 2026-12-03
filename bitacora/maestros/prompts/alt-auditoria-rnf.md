# Prompt · IndiConnect · Auditoría de los 75 requisitos no funcionales (sin repositorio)

> Este prompt lleva todo el contexto. **No escribas ni cambies código de la aplicación**: solo revisa, ejecuta lo que se pueda e informa. Si algo no se puede comprobar, dilo; **no des nada por hecho**.

## 1. Contexto

Es la misma sesión de la auditoría de los 84 requisitos funcionales (`auditoria-final.md`). Trabaja sobre el **proyecto reconstruido** de esa auditoría (el `main` con el login más todos los parches aplicados en orden, apartado 7 del informe). Si ya está aplicado el parche de catálogo Fase 2, inclúyelo.

IndiConnect: web académica ficticia que reúne en un único catálogo, carrito y checkout los productos de varias marcas de un grupo de moda; al pagar se crea un pedido dividido en un subpedido por marca. Stack: monolito modular, Node.js 22, Express, PostgreSQL (Docker), pg, Vitest + Supertest, HTML/CSS/JS sin frameworks. Equipo: Mikel Fernández (Product Owner, backend), Lucía Guerra (Scrum Master, pruebas), Alberto Guerrero (Developer).

El backlog del Hito 2 tiene **75 RNF dentro del alcance** (41 de Fase 1 y 34 de Fase 2), en 10 grupos. Los prompts de programación se hicieron por requisitos funcionales, así que **algunos RNF pueden no haberse tratado nunca**. Esta auditoría sirve para saberlo.

Los marcados **(UPD)** tienen un umbral «por definir»: el diseño no fija el valor. Para esos, mide o estima el valor actual y dilo; no inventes un umbral.

## 2. Qué tienes que hacer

Para **cada** RNF de la tabla del apartado 3:

1. **Cómo se comprueba.** Elige uno:
   - **Prueba automática**: hay (o podría haber) una prueba en Vitest/Supertest.
   - **Revisión de código**: se ve leyendo el código, la configuración o las migraciones.
   - **Medición**: tiempos, tamaños, cobertura.
   - **Manual**: se comprueba en el navegador (teclado, contraste, 360 px…).
   - **Proceso o despliegue**: no depende del código (por ejemplo, HTTPS en despliegue, revisión del código por el equipo). Dilo y explica qué evidencia haría falta.
2. **Comprueba lo que puedas en esta sesión** y clasifícalo:
   - **✅ Cumple**: hay evidencia (prueba que pasa, código, configuración o medición). Di cuál.
   - **🟡 Parece cumplir**: el código lo hace, pero no hay prueba ni medición.
   - **🟠 Parcial**: se cumple en unos bloques y en otros no, o falta una parte.
   - **❌ No cumple**: no hay nada que lo trate.
   - **⚪ No comprobable aquí**: depende de despliegue, de proceso del equipo o de algo que no puedes ejecutar. Di qué haría falta.
3. **Evidencia y qué falta**, en una línea cada una (fichero, prueba, comando o medición).

**Comprobaciones concretas que debes hacer:**

- **Rendimiento (RNF-01 a 04, 07):** si puedes arrancar la app con la semilla, mide con varias peticiones el tiempo medio y el peor de: `GET /api/productos`, `POST /api/carrito/lineas`, el checkout completo y la creación del pedido. Mide el tamaño de una página del catálogo (RNF-07). Da los valores; no digas si cumplen, porque el umbral está por definir.
- **RNF-06:** lista los índices de la base de datos y si cubren `marca_id`, `categoria_id` y `precio`.
- **RNF-08:** tamaño de las imágenes SVG y si usan `loading="lazy"` y caché.
- **Fiabilidad (RNF-09 a 17):** di qué pruebas cubren transacción todo o nada, doble envío, idempotencia y consistencia tras error. Para RNF-17, comprueba que los pedidos confirmados siguen tras reiniciar el servidor (no la base de datos).
- **Seguridad (RNF-18 a 30):**
  - hash de contraseñas (algoritmo y sal);
  - consultas parametrizadas: busca SQL construido concatenando texto (`+` o plantillas con `${}` dentro de consultas);
  - escapado de la salida en las pantallas (busca `innerHTML` con datos del usuario);
  - CSRF en todas las rutas que modifican datos;
  - control de rol en marca y operador;
  - caducidad e invalidación de sesiones;
  - límite de intentos;
  - secretos: que no haya contraseñas ni claves en el código ni en el repositorio, solo en `.env` (y que `.env` no se suba);
  - ejecuta `npm audit` y resume el resultado (RNF-28);
  - que no se guarden datos de tarjeta;
  - que los logs no contengan contraseñas, tokens ni datos personales.
- **Privacidad (RNF-31 a 36):** datos solo sintéticos; aviso de proyecto académico ficticio visible en **todas** las pantallas; ninguna marca real (busca Inditex, Zara, Pull&Bear, Stradivarius, Bershka, Massimo Dutti, Oysho, Lefties y Zara Home); aviso de privacidad de demo; minimización y supresión de datos (¿se puede borrar una cuenta?); ningún tracker ni script de terceros.
- **Usabilidad y accesibilidad (RNF-37 a 48):** responsive y 360 px; contraste; texto alternativo; etiquetas y errores asociados en los formularios; uso solo con teclado; `prefers-reduced-motion` (RNF-43); **modo claro y oscuro** (RNF-44); número de pasos del flujo de compra (RNF-45); todo en español; tarjetas iguales para todas las marcas; estados de carga, éxito y error. Si puedes, usa un navegador sin interfaz (por ejemplo Playwright) para comprobar 360 px, teclado y contraste; si no, revisa el CSS y el HTML.
- **Compatibilidad (RNF-49 a 53):** si hay Docker o `docker-compose.yml` reproducible; si el README permite arrancar en pocos pasos (cuéntalos); si hay algo que solo funcione en un sistema operativo.
- **Mantenibilidad (RNF-54 a 65):** módulos separados y sin dependencias cruzadas indebidas (un módulo leyendo tablas de otro directamente); **linter y convenciones** (RNF-56: ¿hay ESLint o similar configurado?); **cobertura** (RNF-57: ejecuta las pruebas con cobertura, por ejemplo `npx vitest run --coverage`, y da el porcentaje del núcleo carrito/checkout/pedidos); pruebas del flujo carrito → pedido → subpedidos y del fallo atómico; documentación; migraciones; configuración separada; trazabilidad (los comentarios `// RF-xx` en código y pruebas). RNF-61 y RNF-65 son de proceso: márcalos ⚪ y di qué evidencia haría falta.
- **Operación (RNF-66 a 69):** qué eventos se registran (pedido creado, fallo de confirmación); si los fallos se pueden diagnosticar por los registros; si existe un **endpoint de salud** (por ejemplo `GET /api/salud`); si los registros tienen nivel y marca de tiempo.
- **Escalabilidad (RNF-71, 72, 74):** si se puede añadir una marca solo con datos (alta del operador o semilla), sin tocar el código; si la comisión es configurable.
- **Datos (RNF-75 a 79):** semilla reproducible; importes en tipo decimal exacto (y que el código JS no los sume como `number` con decimales); fechas guardadas con zona horaria de forma uniforme (`timestamptz` o similar en todas las tablas); integridad referencial (FK); auditoría de operaciones críticas.

## 3. Los 75 requisitos no funcionales (texto literal del backlog del Hito 2)

La numeración tiene huecos (no existen RNF-05, 15, 70 ni 73); es normal.

### B1 · Rendimiento (7)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-01 | Fase 1 | El catálogo carga en un tiempo máximo (UPD) con datos de demo |
| RNF-02 | Fase 1 | El añadido al carrito responde en un tiempo máximo (UPD) |
| RNF-03 | Fase 1 | El checkout completo responde en un tiempo máximo (UPD) |
| RNF-04 | Fase 1 | La creación de pedido con subpedidos termina en un tiempo máximo (UPD) |
| RNF-06 | Fase 2 | Las consultas del catálogo usan índices adecuados |
| RNF-07 | Fase 2 | El tamaño de las páginas se mantiene bajo un límite (UPD) |
| RNF-08 | Fase 2 | Las imágenes sintéticas están optimizadas |

### B2 · Fiabilidad y consistencia de datos (8)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-09 | Fase 1 | La creación de pedido y subpedidos es transaccional (todo o nada) |
| RNF-10 | Fase 1 | No se admiten pedidos duplicados por doble envío del formulario |
| RNF-11 | Fase 1 | El total del pedido coincide siempre con la suma de sus subpedidos |
| RNF-12 | Fase 1 | Ante un error, el sistema deja los datos en un estado consistente |
| RNF-13 | Fase 2 | El sistema no pierde el carrito por un fallo temporal |
| RNF-14 | Fase 2 | Las operaciones críticas son idempotentes |
| RNF-16 | Fase 1 | Los errores se muestran al usuario con mensajes comprensibles |
| RNF-17 | Fase 2 | El sistema se recupera tras un reinicio sin perder pedidos confirmados |

### B3 · Seguridad (13)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-18 | Fase 2 | Las contraseñas se almacenan con hash seguro |
| RNF-19 | Fase 2 | Las comunicaciones usan HTTPS en despliegue |
| RNF-20 | Fase 1 | Se validan y sanean todas las entradas del usuario |
| RNF-21 | Fase 1 | Se previene la inyección SQL (consultas parametrizadas) |
| RNF-22 | Fase 1 | Se previene XSS en la salida de datos |
| RNF-23 | Fase 2 | Se protege contra CSRF en las operaciones que modifican datos |
| RNF-24 | Fase 2 | Control de acceso por rol a funciones de marca y operador |
| RNF-25 | Fase 2 | Las sesiones caducan y se invalidan al cerrar sesión |
| RNF-26 | Fase 2 | Límite de intentos de acceso |
| RNF-27 | Fase 1 | Los secretos no están en el repositorio (variables de entorno) |
| RNF-28 | Fase 2 | Las dependencias se revisan por vulnerabilidades conocidas |
| RNF-29 | Fase 1 | El sistema no almacena datos reales de tarjeta |
| RNF-30 | Fase 2 | Los registros no contienen datos sensibles |

### B4 · Privacidad y legal (6)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-31 | Fase 1 | Solo se usan datos personales sintéticos |
| RNF-32 | Fase 1 | El aviso de proyecto académico ficticio es visible en la aplicación |
| RNF-33 | Fase 1 | No se usan marcas, logos ni imágenes de empresas reales |
| RNF-34 | Fase 2 | Se informa de qué datos se tratan (aviso de privacidad de demo) |
| RNF-35 | Fase 2 | Se cumplen principios de RGPD de minimización y supresión |
| RNF-36 | Fase 1 | No se incluyen trackers ni analítica de terceros |

### B5 · Usabilidad y accesibilidad (12)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-37 | Fase 1 | El diseño es responsive (móvil y escritorio) |
| RNF-38 | Fase 2 | Se cumplen criterios WCAG 2.1 nivel AA (UPD alcance) |
| RNF-39 | Fase 2 | Toda la interfaz es utilizable solo con teclado |
| RNF-40 | Fase 1 | Contraste suficiente de texto y controles |
| RNF-41 | Fase 1 | Las imágenes tienen texto alternativo |
| RNF-42 | Fase 1 | Los formularios tienen etiquetas y mensajes de error asociados |
| RNF-43 | Fase 2 | Se respetan las preferencias de movimiento reducido |
| RNF-44 | Fase 2 | Modo claro y oscuro |
| RNF-45 | Fase 1 | El flujo de compra se completa en un número máximo de pasos (UPD) |
| RNF-46 | Fase 1 | La interfaz está en español |
| RNF-47 | Fase 1 | La interfaz es consistente entre marcas |
| RNF-48 | Fase 1 | Se muestra el estado del sistema (cargando, éxito, error) |

### B6 · Compatibilidad y portabilidad (5)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-49 | Fase 1 | Funciona en las últimas versiones de los navegadores principales |
| RNF-50 | Fase 1 | Funciona en pantallas desde 360 px de ancho |
| RNF-51 | Fase 2 | Se ejecuta en Windows, macOS y Linux |
| RNF-52 | Fase 2 | Se despliega con una configuración reproducible (p. ej. contenedor) |
| RNF-53 | Fase 1 | Puede ejecutarse en local con pocos pasos documentados |

### B7 · Mantenibilidad y calidad (12)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-54 | Fase 1 | Arquitectura de monolito modular con módulos acoplados débilmente |
| RNF-55 | Fase 1 | Módulos separados para catálogo, carrito, pedidos y subpedidos |
| RNF-56 | Fase 2 | Convenciones de código y linter comunes |
| RNF-57 | Fase 2 | Cobertura de pruebas mínima en el núcleo (UPD) |
| RNF-58 | Fase 1 | Pruebas automáticas del flujo carrito → pedido → subpedidos |
| RNF-59 | Fase 1 | Pruebas del escenario de fallo atómico |
| RNF-60 | Fase 1 | El código y el modelo están documentados |
| RNF-61 | Fase 1 | Control de versiones con historial trazable |
| RNF-62 | Fase 2 | La base de datos se gestiona con migraciones |
| RNF-63 | Fase 1 | La configuración se separa del código |
| RNF-64 | Fase 1 | Trazabilidad entre necesidad, requisito, diseño y prueba |
| RNF-65 | Fase 1 | Todo el código del equipo ha sido revisado y comprendido por sus miembros |

### B8 · Operación y observabilidad (4)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-66 | Fase 2 | El sistema registra eventos relevantes (pedido creado, fallo) |
| RNF-67 | Fase 2 | Los fallos de confirmación son diagnosticables a partir de los registros |
| RNF-68 | Fase 2 | Hay un endpoint de comprobación de salud |
| RNF-69 | Fase 2 | Los registros tienen niveles y marca de tiempo |

### B9 · Escalabilidad y evolución (3)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-71 | Fase 2 | Es posible añadir una marca nueva sin cambiar el código del núcleo |
| RNF-72 | Fase 2 | El modelo de datos admite más marcas (UPD) sin rediseño |
| RNF-74 | Fase 2 | La comisión es configurable sin modificar el código |

### B10 · Datos (5)

| RNF | Fase | Requisito |
|---|---|---|
| RNF-75 | Fase 1 | Los datos de demo son reproducibles (semilla) |
| RNF-76 | Fase 1 | Los importes usan tipos exactos (sin errores de redondeo) |
| RNF-77 | Fase 2 | Las fechas y zonas horarias se tratan de forma uniforme |
| RNF-78 | Fase 1 | Los datos tienen integridad referencial en la base de datos |
| RNF-79 | Fase 2 | Las operaciones críticas quedan auditadas |

## 4. Qué me entregas

Escribe `auditoria-rnf.md` (en esta sesión) y enséñame su contenido al terminar, con este orden:

1. **Resumen en 5 líneas:** cuántos RNF están ✅, 🟡, 🟠, ❌ y ⚪ (deben sumar 75), separando Fase 1 y Fase 2.
2. **Tabla de los 75 RNF:** RNF · grupo · fase · cómo se comprueba · estado · evidencia · qué falta.
3. **Mediciones:** tiempos, tamaños, cobertura y resultado de `npm audit`, con el comando usado.
4. **Valores UPD:** para cada RNF con umbral por definir, el valor medido o actual y una propuesta razonable de umbral, marcada como propuesta para que la decida el Product Owner.
5. **Lista de tareas pendientes**, ordenada por importancia (primero lo de Fase 1 que no cumple, después seguridad, después Fase 2, al final lo que solo falta probar o documentar). Para cada una: el RNF, qué hay que hacer en una línea, si es pequeña, media o grande, y a quién le toca: backend (Mikel), pruebas (Lucía) o desarrollo/interfaz (Alberto).

## 5. Reglas

- **No cambies código de la aplicación ni pruebas.** Solo lees, ejecutas y escribes el informe.
- Diferencia siempre entre lo que **has comprobado tú** y lo que **dice un informe** o un comentario.
- No des un RNF por cumplido porque un comentario lo mencione: comprueba que el código lo hace.
- Lenguaje claro, de estudiante, sin relleno.
- Pregúntame solo si algo te bloquea de verdad. Si no, sigue con lo que puedas revisar y dilo en el informe.
