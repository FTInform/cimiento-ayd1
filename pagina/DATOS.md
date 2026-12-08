# Formato de los datos

Cada tema es un archivo `datos/NN-nombre.js` que llama a `TEMA({...})`. Lo carga `index.html` con un `<script>` clásico, después de `datos/_base.js`, que define `TEMA` y los ayudantes (`def`, `pensa`, `extra`, `clave`, `ojo`, `ej`, `parcial`, `fuera`, `fig`, `figsvg`, `tabla`). Los pares de «¿En qué se diferencian?» van aparte, en `datos/diferencias.js` (formato más abajo, después de las tarjetas).

Para validar un archivo: `node herramientas/validar.js datos/01-tgs.js`. Sin argumentos valida todos. Si cambia la cantidad de preguntas, de casos o de desarrollo, corré también `node herramientas/ruta.js`: comprueba que cada examen de la ruta se pueda armar tres veces sin repetir. El campo `dif` de cada pregunta decide en qué parte de esos exámenes puede salir.

| Archivo | `id` | `n` | Tema |
|---|---|---|---|
| `01-tgs.js` | `tgs` | 1 | Teoría General de Sistemas |
| `02-modelos.js` | `mod` | 2 | Modelos de proceso |
| `03-agiles.js` | `agi` | 3 | Metodologías ágiles |
| `04-requerimientos.js` | `ir` | 4 | Ingeniería de requerimientos |
| `05-dfd.js` | `dfd` | 5 | Diagramas de flujo de datos |
| `06-objetos.js` | `oo` | 6 | Orientación a objetos |
| `07-calidad.js` | `cal` | 7 | Gestión de calidad y auditoría |
| `08-patrones.js` | `pat` | 8 | Patrones de diseño (Unidad 5) |

## Estructura

```js
TEMA({
  id: 'ir', n: 4, t: 'Ingeniería de requerimientos',
  c: 'Tipos, actividades, técnicas, IEEE 830',      // subtítulo corto: palabras clave
  pp: 'Una o dos frases: de qué trata el tema.',     // aparece en la portada del tema
  lecciones: [ LECCION, ... ],
  preguntas: [ PREGUNTA, ... ],                      // el banco de práctica y examen
  tarjetas: [ ['Frente', 'Dorso', 'idLeccion'], ... ],
  desarrollo: [ DESARROLLO, ... ],                   // preguntas para responder escribiendo (4-6)
  casos: [ CASO, ... ]                               // casos de estudio integradores (0-2)
});
```

### Desarrollo (responder escribiendo, como en el parcial o la defensa oral)
```js
{ id: 'ir-d1', l: 'ir3',
  q: 'Explicá la diferencia entre requisitos funcionales y no funcionales y dá un ejemplo de cada uno.',
  a: '<p>Respuesta modelo, completa pero breve: 80-180 palabras.</p>',
  k: ['Punto clave que no puede faltar', '…'],      // 3-6 puntos, cada uno verificable
  src: 'Sommerville, cap. 5' }
```
El alumno escribe, después ve la respuesta modelo y marca qué puntos clave puso. Tienen que ser preguntas de **comprender, comparar, justificar o aplicar**, no de recitar una lista.

### Caso de estudio integrador
```js
{ id: 'ir-k1', t: 'Turnos de una clínica', l: 'ir5',
  esc: '<p>Escenario de 80-160 palabras: organización, problema, actores, datos…</p>',
  src: 'Elaboración propia sobre Sommerville, cap. 5',
  preguntas: [ PREGUNTA, ... ] }                    // 4-7 preguntas, ids 'ir-k1-1', 'ir-k1-2'…
```
Todas las preguntas del caso se responden con el escenario y lo visto en el tema. En la página el escenario aparece arriba de cada pregunta. Usan los mismos tipos y reglas que el banco, y suman `dif: 3`.

### Lección
```js
{ id: 'ir1',                       // id del tema + número, sin guiones
  t: 'Qué es un requerimiento',
  min: 6,                          // minutos de lectura estimados (4-9)
  pp: 'En pocas palabras: 1-2 frases.',
  obj: ['Distinguir …', 'Explicar …'],              // 2-3 objetivos cortos: "Al terminar vas a poder…" (verbo en infinitivo)
  html: `${def('<p><b>X es</b> …</p>')}<p>…</p>${pensa('¿…?', '…')}${tabla([…], […])}${extra('<p>…</p>')}`,   // contenido
  mem: ['Dato corto para memorizar', '…'],            // 3-5 líneas tipo fórmula "Para memorizar"
  src: 'Sommerville, cap. 5',                         // de dónde sale
  chk: [ PREGUNTA, PREGUNTA, PREGUNTA ] }             // 3 preguntas de control, ids 'ir1-c1'…'ir1-c3'
```
Ayudantes para `html`: `def(h, título='Definición')` (caja de definición, va al principio de cada concepto), `extra(h, título='Para ampliar')` (desplegable con el detalle que no es central), `pensa('Pregunta', 'Respuesta')` (**Pensalo antes de seguir**: una pregunta de recuperación activa con la respuesta oculta hasta que la abrís; 2-3 por lección, en medio del texto, después de explicar algo importante; que haga pensar —por qué, qué pasaría si, en qué se diferencia— y no que copie una frase), `clave(h)` o `clave(título, h)` (caja amarilla ◆), `ojo(h)` (caja roja ⚠, errores típicos), `ej(h)` (ejemplo), `parcial(h)` (cómo responderlo en un examen), `fuera(h)` (algo que no sale del material), `fig('archivo.png', 'texto alternativo', 'pie')`, `figsvg('<svg …>…</svg>', 'pie')`, `tabla(['Col','Col'], [['a','b'], …])`.
HTML permitido: `p, ul, ol, li, b, strong, em, code, pre, mark, h3, br, table` (mejor con `tabla()`), `abbr`. Nada de estilos en línea ni colores fijos: los SVG usan `currentColor` y las clases `s-linea`, `s-relleno`, `s-acento`, `s-texto`.

### Pregunta
Campos comunes:

| Campo | | |
|---|---|---|
| `id` | obligatorio | Banco: `'ir-01'`, `'ir-02'`… Control de lección: `'ir1-c1'`. **No se cambia nunca** (el progreso se guarda por id). |
| `l` | obligatorio en el banco | id de la lección a la que pertenece. |
| `t` | obligatorio | Tipo, ver abajo. |
| `q` | obligatorio | Enunciado. Puede tener `<b>`, `<em>`, `<code>`. |
| `o` | obligatorio | Opciones. **La primera es la correcta** (la página las mezcla), salvo en `m`, `ord` y `par`. |
| `w` | obligatorio | Explicación de por qué la correcta es correcta (1-3 frases). |
| `n` | recomendado | Por qué NO cada opción: arreglo del mismo largo que `o`, con `n[0] = null`. Muy recomendado en `caso` y `vf`. |
| `src` | obligatorio | Fuente: `'Arnold y Osorio (1998)'`, `'Sommerville, cap. 5'`, `'Apunte de cátedra'`, `'Resumen de cátedra'`, `'IBM: ¿Qué es un DFD?'`… |
| `fuera` | opcional | `true` si el contenido no sale del material de la materia. |
| `dif` | obligatorio en el banco y en los casos | Nivel: `1` **recordar** (definiciones, datos), `2` **comprender** (distinguir, explicar, comparar), `3` **aplicar** (casos, situaciones nuevas, decidir). Apuntar a ~25 % / 40 % / 35 %. |

Tipos:

| `t` | Tipo | Reglas |
|---|---|---|
| `s` | Opción única | 3-4 opciones, `o[0]` correcta. |
| `vf` | Verdadero/falso con su porqué | `q` es una afirmación. Cada opción empieza con `Verdadero:` o `Falso:` y sigue con el motivo. 3 opciones, `o[0]` correcta. Así no alcanza con adivinar V o F: hay que saber el porqué. |
| `caso` | Caso práctico | `q` describe una situación concreta (cliente, empresa, sistema) y pregunta qué conviene o qué es. 3-4 opciones, `o[0]` correcta, `n` obligatorio. |
| `m` | Varias correctas | `o`: 4-6 opciones; `c`: índices de las correctas (al menos 2, y al menos 1 incorrecta). El enunciado dice «Marcá todas las que…». |
| `ord` | Ordenar | `o`: 3-6 elementos **en el orden correcto**. El enunciado dice qué criterio ordena. |
| `par` | Unir | `o`: 3-6 pares `[izquierda, derecha]`; los valores de la derecha no se repiten. |
| `img` | Identificar una imagen | `img: 'archivo.png'` (en `img/`), `alt` obligatorio que **no revele la respuesta**. 3-4 opciones, `o[0]` correcta. |
| `comp` | Completar | `q` tiene exactamente un `___`. 3-4 opciones para el hueco, `o[0]` correcta. |

### Tarjeta
`['Término o pregunta corta', 'Definición o respuesta (máximo ~40 palabras)', 'idLeccion']`

El progreso de cada tarjeta se guarda por su frente. Para **cambiarle el frente** sin perder el progreso, agregá el frente anterior como cuarto elemento: `['Función', 'Output dirigido…', 'tgs2', 'Función (Arnold y Osorio)']`.

## Diferencias («¿En qué se diferencian?»)

Los pares de conceptos que se confunden van todos en `datos/diferencias.js`, que llama a `DIFERENCIAS([...])` (definida en `_base.js`) y se carga después de los temas. La página los ordena por tema.

```js
{ id: 'cal-qa-qc', tema: 'cal', l: 'cal1',            // id: tema-algo · l: la lección donde está la comparación
  a: 'Aseguramiento de la calidad (QA)', b: 'Control de la calidad (QC)',
  c: [                                                 // 2-4 filas: [criterio, cómo es A, cómo es B]
    ['Sobre qué actúa', 'El proceso', 'El producto'],
    ['Enfoque', 'Preventivo: evitar que aparezcan defectos', 'Detectivo: encontrar los defectos'],
  ],
  clave: 'La diferencia en una o dos frases, con la trampa típica si la hay.',
  src: 'Resumen de cátedra (Calidad), secciones 1 a 4',
  fuera: true }                                        // opcional: si no sale del material
```

- **No cambies los `id`**: el progreso se guarda por id.
- Cada par sale de una tabla comparativa o de una caja `ojo()` de la lección `l`: lo que dice la tabla tiene que poder leerse en esa lección.
- Criterios cortos («Qué mira», «Cuándo conviene», «Ejemplo») y celdas paralelas: la misma idea dicha para A y para B. Una fila de ejemplo ayuda.
- `validar.js` revisa ids únicos, que la lección sea del tema, 2-4 filas de 3 textos, `clave` y `src`, y avisa si dos pares comparan lo mismo.

## Estilo simple y directo (obligatorio en las lecciones)

Las lecciones son para estudiar un final: tienen que decir **qué es cada cosa** de entrada y sin vueltas. La referencia es `datos/01-tgs.js`.

1. **Definición primero.** El `pp` de cada lección responde la pregunta del título en 1-2 frases que empiezan con «X es…». Cada concepto central arranca con `def('<p><b>X es</b> …</p>')` o con una frase en negrita «**X es** …». Después, un ejemplo concreto y cotidiano (un club, un supermercado, una app).
2. **Una sola definición por concepto.** No encadenar «según A…, según B…, para C…». Se elige la más clara. Si dos fuentes dicen cosas distintas y eso importa para el examen, va **una** línea en un `ojo()` o en `extra()`.
3. **Sin «según tal autor» en el texto.** Los autores van en `src`. Se nombra a un autor solo si su nombre es parte de lo que hay que saber (Bertalanffy creó la TGS, Boehm el espiral, Sommerville clasifica los no funcionales).
4. **Frases cortas** (menos de ~25 palabras), voz activa, palabras comunes. Un término técnico se explica en la misma frase («biunívoca» → «de ida y vuelta»).
5. **Lo central primero, el detalle plegado.** Historia, fechas, listas de nombres secundarios, matices entre autores y clasificaciones poco usadas van al final, en `extra('…')` («Para ampliar»), que queda plegado. No se borra contenido del material: se reubica. Lo que va ahí es **opcional**: no se pregunta (regla 9).
6. **Comparar con tablas.** Todo lo que se confunde (A vs. B) va en una `tabla()` con una columna de ejemplo.
7. **Orden de cada lección:** qué es → para qué sirve / por qué existe → partes o tipos → con qué se confunde → ejemplo. 2-3 `pensa()` por lección.
8. **`obj`**: 2-3 objetivos cortos. **`mem`**: 3-5 líneas tipo fórmula («Retro negativa = corrige = estabiliza»).
9. **Preguntas, tarjetas y desarrollo**: sin «Según A y B,» en el enunciado salvo que la pregunta sea justamente sobre una diferencia entre autores. Que se puedan responder con el **cuerpo** de la lección, sin abrir «Para ampliar». Lo de `extra()` es opcional y no se toma en ningún lado: ni en el banco, ni en los controles, ni en los casos, ni en las tarjetas, ni en los puntos clave del desarrollo, ni en las diferencias. Si un dato de «Para ampliar» es importante (por ejemplo, porque está en `00_RESUMEN_GENERAL.md`), se pasa al cuerpo y recién ahí se pregunta.
## Criterios de redacción
- Español rioplatense con voseo en las consignas («Elegí», «Marcá», «Ordená»). Claro y directo.
- Todo tiene que salir del material de la materia (carpetas `01_…` a `08_…` y `00_RESUMEN_GENERAL.md`). Si algo no sale de ahí, va con `fuera: true` o dentro de `fuera()`.
- Distractores **plausibles** y de **largo parecido** a la correcta (que la más larga no sea siempre la correcta). Sin «todas las anteriores» ni «ninguna» (las opciones se mezclan).
- Una sola respuesta defendible: si un docente podría discutir otra opción, se reescribe.
- Mezcla de dificultad: definiciones, distinguir conceptos parecidos, aplicar a casos.
- **Que se entienda sin haber leído la lección de memoria**: nada de «según el ejemplo del blog» o «en el diagrama del sitio A» sin dar el contexto en el enunciado. Atribuir al autor solo cuando las fuentes discrepan.
- `n` en todas las preguntas de opción (s, vf, caso, img, comp): el «por qué no» es lo que más enseña.
- **UML no entra** (confirmado por la cátedra): no se evalúa UML ni sus diagramas. Se puede mencionar como contexto histórico, pero no como objeto de una pregunta.
