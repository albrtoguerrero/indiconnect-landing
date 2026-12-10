# H4-07 · Qué explica, modifica y comprueba cada persona

Propuesta del 8 de diciembre de 2026, pendiente de que el equipo la confirme. Código: `main` en `0666920`.
Los tres cambios de ejemplo se probaron ese día (se aplicaron, se ejecutaron las pruebas y se deshicieron); los de Mikel y Lucía se repitieron el 10 de diciembre. Eso no sustituye a que cada persona los haga y los explique.

| Persona | Parte | Requisitos |
|---|---|---|
| Alberto Guerrero | Ficha de producto: otros colores del mismo modelo | RF-10, CR-54 |
| Mikel Fernández Moriel | Estados del subpedido y cancelación | RF-60, A4·RN-09, A4·RN-13 |
| Lucía Guerra | Carrito: máximo de unidades por artículo, y sus pruebas | Carrito (A2) |

Antes de empezar: base de datos en marcha y proyecto instalado según el README de la aplicación.

## Alberto · Otros colores del mismo modelo

**Explicar** (recorrido de la petición):

1. `src/catalogo/datos/repositorioCatalogo.js` → `hermanos(id)` busca productos de la misma marca y categoría con un solo color.
2. `src/catalogo/dominio/reglas.js` → `modeloSinColor` quita el color del final del nombre («Camiseta oversize negra» → «camiseta oversize»).
3. `src/catalogo/dominio/servicioFicha.js` se queda con los que dan el mismo nombre y los devuelve en `otros_colores`.
4. `public/js/producto.js` los muestra en «También en otros colores».

**Modificar:** que reconozca también los plurales. En `modeloSinColor`, cambiar las dos formas (`…o`, `…a`) por cuatro:

```js
['o', 'a', 'os', 'as'].map((fin) => tono.slice(0, -1) + fin)
```

y añadir en `tests/catalogo/reglas.test.js`:

```js
expect(modeloSinColor('Calcetines negros', 'negro')).toBe('calcetines');
```

**Comprobar:** `npm test -- tests/catalogo/reglas.test.js` → 11 de 11.

**Pregunta probable:** ¿por qué se compara el nombre y no hay una tabla de modelos? Porque el diseño de datos no tiene la entidad «modelo»; añadirla exige cambiar la base de datos. El límite es que depende de que los nombres terminen en el color.

## Mikel · Estados del subpedido y cancelación

**Explicar:**

1. `src/pedidos/dominio/maquinaEstados.js` es la única definición de las transiciones; el portal de marca la reutiliza.
2. `src/pedidos/dominio/servicioEstados.js` rechaza los cambios no permitidos y solo cancela lo cancelable.
3. `src/pedidos/dominio/estadoGlobal.js` deduce el estado del pedido a partir de sus subpedidos.
4. Diagrama: `04_Estados.drawio`.

**Modificar:** permitir cancelar también un subpedido «preparado»:

```js
preparado: ['enviado', 'cancelado'],
```

**Comprobar:** `npm test -- tests/pedidos/` → fallan 4 de 95 (CA-A4-16, CA-A4-17 y dos de la máquina de estados). Es lo esperado: las pruebas protegen la regla «solo se cancela antes de la preparación». Deshacer con `git restore src/pedidos/dominio/maquinaEstados.js` y volver a ejecutarlas.

**Pregunta probable:** ¿qué habría que tocar para aceptar ese cambio de verdad? El requisito (A4·RN-13), las pruebas, el diagrama de estados y el registro de cambios, además del código.

## Lucía · Máximo de unidades por artículo

**Explicar:**

1. `src/config/index.js` lee `CARRITO_MAX_POR_LINEA` (10 por defecto).
2. `src/carrito/dominio/servicioCarrito.js` rechaza lo que supere el máximo con el aviso `A2-MAXIMO`.
3. `tests/carrito/api.test.js` comprueba el límite leyendo la configuración, sin el número escrito a mano.

**Modificar:** bajar el máximo a 5 sin tocar el código, con la variable de entorno `CARRITO_MAX_POR_LINEA=5`.

**Comprobar:**

- Automático, en PowerShell: `$env:CARRITO_MAX_POR_LINEA=5; npm test -- tests/carrito/` → 55 de 55.
- A mano: con la aplicación arrancada con esa variable, intentar añadir 6 unidades y leer «Puedes añadir como máximo 5 unidades de cada artículo.»
- Después: `Remove-Item Env:CARRITO_MAX_POR_LINEA`.

**Pregunta probable:** ¿por qué siguen pasando las pruebas al cambiar el número? Porque comparan con la configuración y no con un 10 fijo.

## Demo de la Review 4

Recorrido de unos cinco minutos: catálogo con filtros → ficha (otros colores y guía de tallas) → carrito con dos marcas → pago simulado → pedido dividido con su gráfico → cambio de estado desde el portal de marca.
