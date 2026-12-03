# Respuestas de visto bueno a los planes de Claude Code

Mensajes cortos que se pegaron cuando Claude Code enseñó su plan y esperaba el visto bueno. Van en el orden en que se usaron.

## 1 · Catálogo Fase 2 + RF-33 (tras la auditoría de los 84 RF)

```
Visto bueno al plan de catálogo Fase 2, adelante. Añade esto:

1. Entrega igual que las anteriores: un .patch incremental sobre la cadena actual (alberto-a1-fase2.patch), un zip (alberto-a1-catalogo-fase2.zip), informe-a1-fase2.md y traspaso-frontend-a1.md. Comprueba que el parche se aplica limpio sobre la cadena.

2. CA-18: la talla sin stock tiene que poner «Agotada» (con mayúscula) y ser visible también para lectores de pantalla (texto real, no solo aria-hidden ni solo tachado/color).

3. CA-17: añade la prueba con el caso literal (Marca A + talla XS sin resultados → «No hay resultados con estos filtros» con «Quitar filtros» y los filtros siguen activos), comprobando también el texto en la pantalla.

4. CA-16: comprueba que una marca dada de baja no aparece en inicio, página de marca, búsqueda, relacionados ni favoritos.

5. Quita el texto obsoleto «Pago simulado autorizado… El pedido se creará cuando esté disponible el bloque de pedidos» de src/checkout/dominio/errores.js (o sustitúyelo por la respuesta real de A4) y que sigan pasando las pruebas.

6. Etiqueta con «CA-16», «CA-17» y «CA-18» los nombres de sus pruebas.

7. CA-21 («Recordarme» 10 días) NO lo hagas en esta tarea; lo decidimos aparte.

Al terminar, actualiza auditoria-final.md: los 84 RF y los 25 CA aprobados con su estado nuevo.
```

## 2 · CA-21 «Recordarme» (Parte A)

```
Visto bueno al plan. Usa la opción (a): sin marcar, la cookie sigue exactamente como ahora (Max-Age de 30 minutos); la prueba compara 864000 frente a 1800. Apúntalo en la lista de decisiones como «el prompt pedía Max-Age solo con la casilla, pero ya existía uno de 30 min; se mantiene».

Además:
1. Actualiza docs/api/login.md (o donde esté documentado POST /api/sesion) con el campo `recordarme`, su validación y las dos duraciones.
2. Añade a la lista de decisiones que la sesión recordada es de 10 días desde el inicio de sesión, sin renovarse con la actividad.
3. Si al hacer la prueba de la fusión del carrito ves que la cookie del carrito (30 días) y la de sesión (10 días) se contradicen en algún caso, no lo arregles: apúntalo.
4. Añade la etiqueta «CA-21» a todas las pruebas nuevas, como dices.

Cuando termines la Parte A, sigue con la Parte B sin esperar. En la Parte B, revisa con especial atención el RNF-78: FAVORITO (y lo que hicieron A6 y A2/A3 F2) usa un trigger en vez de clave foránea hacia CLIENTE para que funcione el TRUNCATE de las pruebas. Dime en qué tablas pasa y si se podría tener la FK ajustando las pruebas (por ejemplo, TRUNCATE ... CASCADE). Revisa también el RNF-26: el limitador de intentos guarda el estado en memoria y se pierde al reiniciar.
```

## 3 · Antes de los arreglos de RNF (respuesta a «¿corrijo la E-08 en un parche pequeño?»)

```
No hagas un parche aparte para la E-08: va incluida en el grupo 1 de este prompt, junto con el resto de arreglos de la auditoría de RNF. Los permisos que pedías (TRUNCATE … CASCADE en las pruebas, ESLint) están en el apartado 1. Empieza por el plan corto y espera mi visto bueno.
```

## 4 · Arreglos de RNF

```
Visto bueno al plan. Lo de los commits (git write-tree si falla) y Docker sin demonio, de acuerdo: apúntalo en el informe. Cuatro cosas más:

1. Límite por IP y pruebas: todas las pruebas entran desde la misma IP (127.0.0.1) y el contador ahora se guarda en la BD. Asegúrate de que (a) las utilidades de limpieza de las pruebas vacían intento_acceso, y (b) ninguna suite que hace muchos inicios de sesión fallidos se bloquea por IP sin querer. Si hace falta, el umbral por IP se lee de la configuración y en las pruebas se pone alto, salvo en la prueba específica del límite por IP. Las 323 pruebas anteriores tienen que seguir pasando sin tocarlas por esto.

2. Borrar cuenta: con las FK nuevas, antes de borrar el cliente hay que borrar (no solo invalidar) sus filas de sesion y token_recuperacion, y cualquier otra tabla que lo referencie; si no, RESTRICT lo impedirá. Comprueba también que intento_acceso no guarda su correo en claro después del borrado (o bórralo). La prueba de «no queda nombre ni correo en ninguna tabla» tiene que recorrer todas las tablas, incluida auditoria_gestion y los logs.

3. auditoria_gestion: si haces usuario_id opcional y añades actor, comprueba que el panel del operador y sus pruebas siguen mostrando bien las filas (una fila de cliente no debe romper la lista ni enseñar datos personales).

4. Prettier: de acuerdo con solo configurarlo; no ejecutes npm run format sobre todo el proyecto. npm run lint sí tiene que pasar sin errores.

Adelante.
```
