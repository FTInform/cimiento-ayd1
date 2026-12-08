# Plan: ruta de estudio y rangos

Estado: **implementado** en la página (`pagina/`, sección «Ruta y rangos»). Este archivo explica las reglas y cómo está hecho.

## En pocas palabras

- La materia se estudia en una **ruta de 8 checkpoints**. Cada checkpoint termina con un **examen**.
- Aprobar el examen de un checkpoint te da un **rango**: Bronce, Plata, Oro, Platino, Esmeralda, Master, Grandmaster y Challenger.
- Los checkpoints 1 a 5 cubren el programa por bloques. Los checkpoints 6 a 8 son **integradores** de toda la materia. El 8 es un **simulacro de final**.
- Cada examen es más exigente que el anterior: más preguntas, más de «aplicar», nota mínima más alta y, desde Platino, desarrollo escrito y tiempo límite.
- Cada examen mezcla preguntas de los temas anteriores, así no te olvidás lo que ya aprobaste.
- Los tres rangos más altos hay que **defenderlos** cada dos semanas. Así llegás al final con todo fresco.
- **Sin esperas.** Nada se bloquea por tiempo: si desaprobás, volvés a rendir enseguida, y la defensa se rinde cuando quieras.
- El rango sale **solo de los exámenes**. Las lecciones, la práctica y las tarjetas te preparan, pero no suman rango.

## La ruta

| Rango | Checkpoint | Qué estudiás | Unidad | Lecciones | Lectura | Preguntas en el banco |
|---|---|---|---|---|---|---|
| Bronce | CP1 · La base | Teoría General de Sistemas | U1 | 4 | 27 min | 75 |
| Plata | CP2 · Cómo se organiza el desarrollo | Modelos de proceso y Metodologías ágiles | U1 | 6 | 41 min | 103 |
| Oro | CP3 · Qué pide el cliente | Ingeniería de requerimientos | U2 | 8 | 55 min | 100 |
| Platino | CP4 · Cómo se modela | DFD y Orientación a objetos | U3 y U1 | 6 | 42 min | 100 |
| Esmeralda | CP5 · Cómo se diseña bien | Patrones de diseño | U5 | 10 | 74 min | 88 |
| Master | CP6 · Integrador | Toda la materia | todas | — | — | 466 |
| Grandmaster | CP7 · Integrador de aplicación | Toda la materia, con casos | todas | — | — | 466 |
| Challenger | CP8 · Simulacro de final | Toda la materia, como en el final | todas | — | — | 466 |
| *(extra)* | Calidad y auditoría | Gestión de calidad y auditoría | no figura | 5 | 34 min | 80 |

**Por qué este orden.** Sigue el programa y va de lo general a lo concreto. Primero, qué es un sistema (TGS). Después, cómo se organiza el desarrollo (modelos y ágiles). Después, qué pide el cliente (requerimientos). Después, cómo se modela (DFD y objetos). Al final, cómo se diseña bien (patrones). Orientación a objetos va con DFD, aunque sea de la Unidad 1, por dos motivos: se aprende comparando el diseño estructurado con el de objetos, y deja los pilares (herencia, composición) frescos para Patrones.

**Calidad y auditoría queda como checkpoint extra.** No figura en la planificación 2026 y está preguntado en `00_DUDAS_PARA_EL_DOCENTE.md`. Mientras no se confirme, se puede rendir pero no da rango ni entra en los integradores. Si la cátedra confirma que entra, se cambia una constante (`CAL_ENTRA = true`). Desde ahí, aprobar Calidad pasa a ser requisito para rendir Master y entra en los integradores (ver la tabla de reparto).

**Sin rango.** Hasta aprobar el CP1 figurás como «Sin rango».

### Qué significa cada rango

| Rango | Qué demostraste |
|---|---|
| Bronce | Sabés qué es un sistema y los conceptos de la TGS: la base de toda la materia. |
| Plata | Sabés cómo se organiza un desarrollo: cascada, prototipos, espiral y ágiles. |
| Oro | Sabés qué es un requerimiento, cómo se obtiene y cómo se documenta (ERS). |
| Platino | Sabés modelar: DFD y orientación a objetos. Ya respondés por escrito. |
| Esmeralda | Cubriste todo el programa por bloques: sabés patrones de diseño. |
| Master | Aprobás un examen de **toda la materia mezclada**. **Desde acá estás listo para el final.** |
| Grandmaster | Resolvés casos y situaciones nuevas en toda la materia, con tiempo y por escrito. |
| Challenger | Sacaste nota de excelencia en un simulacro de final y la sostuviste en el tiempo. |

## Los exámenes

Reglas comunes a todos:

- **Sin pistas y sin explicaciones hasta el final**, como el Examen rápido de hoy. Al terminar ves la nota, el resultado por tema y la explicación de cada pregunta que fallaste.
- **Mezcla de niveles.** Recordar (definiciones), comprender (distinguir, comparar) y aplicar (casos). Los porcentajes de la tabla se cumplen en el examen completo. Dentro de cada tema, la mezcla queda lo más pareja posible.
- **De cada caso de estudio entra a lo sumo una pregunta**, porque comparten el escenario.
- **Preguntas frescas.** Se evitan las preguntas que salieron en tus intentos anteriores de ese checkpoint y las que respondiste en las últimas 24 horas, mientras haya otras del mismo tema y nivel. Así un reintento mide lo que sabés, no lo que te acordás del examen anterior.
- **Repaso.** En los CP2 a CP5, parte de las preguntas son de los checkpoints anteriores. Salen repartidas entre esos temas, primero las que te toca repasar hoy por repetición espaciada.
- **Cuentan para la repetición espaciada**, como el examen rápido: lo que fallás vuelve a aparecer en «Para repasar hoy».
- **El desarrollo se corrige solo.** Escribís sin mirar; después ves la respuesta modelo y marcás los puntos clave que pusiste. El puntaje es la parte de puntos clave que marcaste. Es un sistema de honor: el rango solo te sirve si marcás con honestidad.
- **El tiempo límite**, donde lo hay, es aparte para las preguntas y para el desarrollo. Si se termina, lo que no respondiste cuenta como mal.
- **Para aprobar hay que pasar las dos partes**: preguntas y, si hay, desarrollo.

| CP | Rango | Preguntas | De qué temas | Nivel: recordar / comprender / aplicar | Desarrollo | Tiempo límite | Para aprobar |
|---|---|---|---|---|---|---|---|
| CP1 | Bronce | 20 | TGS 20 | 30 / 40 / 30 % (6 · 8 · 6) | — | sin límite | 12 de 20 (60 %) |
| CP2 | Plata | 20 | Modelos 8 · Ágiles 7 · repaso 5 | 25 / 40 / 35 % (5 · 8 · 7) | — | sin límite | 13 de 20 (65 %) |
| CP3 | Oro | 20 | Requerimientos 15 · repaso 5 | 25 / 40 / 35 % (5 · 8 · 7) | — | sin límite | 14 de 20 (70 %) |
| CP4 | Platino | 20 | DFD 7 · Objetos 7 · repaso 6 | 20 / 40 / 40 % (4 · 8 · 8) | 1 (DFD u Objetos) | 30 min + 8 min | 14 de 20 (70 %) y desarrollo ≥ 60 % |
| CP5 | Esmeralda | 20 | Patrones 14 · repaso 6 | 20 / 40 / 40 % (4 · 8 · 8) | 1 (Patrones) | 30 min + 8 min | 15 de 20 (75 %) y desarrollo ≥ 60 % |
| CP6 | Master | 30 | toda la materia (ver reparto) | 20 / 40 / 40 % (6 · 12 · 12) | 2, de unidades distintas | 40 min + 16 min | 23 de 30 (75 %) y desarrollo ≥ 70 % |
| CP7 | Grandmaster | 30 | toda la materia, al menos 4 de casos | 10 / 35 / 55 % (3 · 11 · 16) | 2, de unidades distintas | 40 min + 16 min | 24 de 30 (80 %) y desarrollo ≥ 70 % |
| CP8 | Challenger | 40 | toda la materia, al menos 5 de casos | 15 / 35 / 50 % (6 · 14 · 20) | 3, de tres unidades distintas | 50 min + 24 min | 34 de 40 (85 %) y desarrollo ≥ 80 % |
| Extra | — | 20 | Calidad 20 | 25 / 40 / 35 % (5 · 8 · 7) | — | sin límite | 14 de 20 (70 %) |

Para la nota mínima, el porcentaje se redondea para arriba (75 % de 30 = 22,5 → 23).

**Por qué sube así.** La nota mínima sube de 60 % (aprobar) a 85 % (excelencia). También suben el nivel (más preguntas de aplicar), el largo y la mezcla de temas. El tiempo límite y el desarrollo entran recién en Platino: primero se aprende y después se gana velocidad y se practica escribir. El formato del final todavía no se sabe, así que la ruta entrena las dos cosas: elegir y escribir.

### Reparto de temas en los integradores

| Tema | Master y Grandmaster (30) | Challenger (40) | Defensa (15) |
|---|---|---|---|
| TGS | 4 | 5 | 2 |
| Modelos de proceso | 3 | 4 | 2 |
| Metodologías ágiles | 3 | 4 | 2 |
| Ingeniería de requerimientos | 6 | 8 | 3 |
| DFD | 4 | 5 | 2 |
| Orientación a objetos | 3 | 4 | 1 |
| Patrones de diseño | 7 | 10 | 3 |

Si Calidad entra: Master y Grandmaster quedan TGS 4 · Modelos 3 · Ágiles 3 · Requerimientos 5 · DFD 3 · Objetos 3 · Patrones 6 · Calidad 3. Challenger queda 5 · 4 · 4 · 7 · 4 · 4 · 8 · 4. La defensa queda 2 · 2 · 2 · 2 · 2 · 1 · 2 · 2.

Unidades para elegir el desarrollo: U1 (TGS, Modelos, Ágiles, Objetos), U2 (Requerimientos), U3 (DFD) y U5 (Patrones).

### Estrellas

Cada checkpoint aprobado muestra de 1 a 3 estrellas según tu mejor intento:

- ★ Aprobado.
- ★★ 90 % o más de las preguntas.
- ★★★ Todas las preguntas bien y, si hay desarrollo, 90 % o más de los puntos clave.

Las estrellas no cambian el rango. Sirven para tener un motivo de volver a rendir un checkpoint que aprobaste raspando.

## Reglas de la ruta

### Orden

- Los checkpoints se desbloquean **en orden**: el CP2 se abre cuando aprobás el CP1, y así.
- El extra de Calidad se abre después del CP1 y se puede rendir en cualquier momento.

### Preparación recomendada

Cada checkpoint muestra una lista de preparación. Es una **recomendación, no una traba**. Si no la completaste, la página te avisa qué te falta y te deja rendir igual.

| Checkpoints | Listo para rendir cuando… |
|---|---|
| CP1 a CP5 y Calidad | En cada tema del bloque: leíste todas las lecciones y tenés el 70 % de sus preguntas dominadas. Son los pasos 1 y 2 del camino del tema. |
| CP6 · Master | Tenés el 70 % de las tarjetas sabidas y la mitad de las preguntas de desarrollo hechas. |
| CP7 · Grandmaster | Respondiste todas las preguntas de los casos y el 80 % de las de desarrollo. |
| CP8 · Challenger | No tenés nada pendiente en «Para repasar hoy». |

### Si desaprobás

- **No hay esperas**: podés volver a rendir enseguida, con el botón «Rendir de nuevo» del resultado o desde la ruta.
- Antes conviene **corregir tus errores**: el botón «Corregir mis errores» te las da en práctica con explicación. Es una recomendación, no una condición.
- El reintento usa preguntas distintas (ver «Preguntas frescas»).
- Fallar nunca te baja de rango.

### Si aprobás

- Subís al rango del checkpoint y se abre el siguiente.
- Podés volver a rendirlo cuando quieras para mejorar las estrellas o para practicar, aunque ya tengas las tres. Si te va peor, no perdés nada.

### Abandonar o cerrar la página

- «Terminar» (o `Esc`) cierra la parte en curso: lo que no respondiste cuenta como mal.
- Si se cierra la página o se corta la luz, el examen queda guardado. Al volver, sigue donde estaba y **el reloj no se detiene**.

### Mantener los rangos altos (Master, Grandmaster y Challenger)

Los rangos que se ganan con integradores hay que sostenerlos hasta el final:

1. El rango tiene una **vigencia de 14 días** desde la última vez que aprobaste un integrador o una defensa.
2. Cuando quieras podés **defenderlo**: un examen de 15 preguntas de toda la materia (reparto de la tabla), 20 minutos, sin desarrollo. Tiene la mezcla de niveles de tu rango. Para aprobar: 12 de 15 en Master y Grandmaster, 13 de 15 en Challenger. Si lo aprobás, la vigencia vuelve a 14 días. No hay que esperar: se puede defender el mismo día que lo ganaste.
3. El **día 14** el rango aparece **en riesgo**.
4. Si al **día 21** no lo defendiste, **bajás un rango**: Challenger → Grandmaster → Master → Esmeralda. El rango nuevo arranca con 14 días de vigencia.
5. Para recuperar el rango perdido, volvés a rendir ese integrador.
6. Si desaprobás una defensa, la podés repetir enseguida.

De Bronce a Esmeralda los rangos no vencen, porque miden que cubriste el programa. El repaso de esos temas lo hacen las preguntas de repaso de cada checkpoint y «Para repasar hoy».

## Ritmo sugerido

Tiempo de estudio estimado por checkpoint: lectura, práctica hasta el 70 %, tarjetas y examen.

| Checkpoint | Tiempo |
|---|---|
| CP1 · Bronce | ≈ 2 h |
| CP2 · Plata | ≈ 2,5 h |
| CP3 · Oro | ≈ 3 h |
| CP4 · Platino | ≈ 2,5 h |
| CP5 · Esmeralda | ≈ 3,5 h |
| CP6 · Master | ≈ 1,5 h (examen y repasar lo que fallaste) |
| CP7 · Grandmaster | ≈ 1,5 h |
| CP8 · Challenger | ≈ 2 h |
| **Total** | **≈ 18 h**, más 15 minutos por día de «Para repasar hoy» |

| Si te quedan… | Plan |
|---|---|
| 3 semanas o más | Un checkpoint cada 2 días: CP1 a CP5 en 10 días. Master el día 12, Grandmaster el 15 y Challenger el 18. |
| 2 semanas | Un checkpoint por día; Patrones en 2 días. CP5 el día 6, Master el 8, Grandmaster el 10 y Challenger el 13. |
| 1 semana | CP1 y CP2 el día 1, CP3 el 2, CP4 el 3, CP5 el 4, Master el 5, Grandmaster el 6 y Challenger el 7, si llegás con «Para repasar hoy» al día. |

## Cómo se ve en la página

1. **Menú**: nueva entrada «Ruta y rangos» (`#ruta`), segunda después de Inicio.
2. **Inicio**: una tarjeta con tu insignia, el nombre del rango y las estrellas. Debajo: «Próximo: CP3 · Oro — Ingeniería de requerimientos», cuánto tenés de la preparación y un botón para ir a la ruta o rendir. Si un rango alto está por vencer, aparece un aviso para defenderlo.
3. **Ruta** (`#ruta`): arriba, tu rango actual. Abajo, el camino vertical con los 8 checkpoints y, al final, el extra. Cada checkpoint muestra su estado: bloqueado, preparando (x de y), listo para rendir, aprobado ★★ con fecha y mejor nota, o en riesgo. Al abrir uno se ve:
   - qué estudiar, con links a las lecciones;
   - la preparación, con links a cada paso del camino;
   - cómo es el examen: preguntas, niveles, tiempo y nota mínima;
   - el historial de intentos.
4. **Examen de checkpoint** (`#cp/<id>`): una pantalla con las reglas, después las preguntas con la cuenta regresiva y después el desarrollo. Al final, el resultado: aprobado o no, por tema, las que fallaste con su explicación y los botones «Corregir mis errores» y «Rendir de nuevo». Si subís de rango, una pantalla de ascenso con la insignia nueva (sin animación si el sistema pide menos movimiento).
5. **Tema**: el último paso del camino pasa a ser «Aprobar el checkpoint N (rango)». Cuenta como hecho si aprobaste el checkpoint o si ya tenías 7 o más en el examen del tema, para no perder lo hecho.
6. **Examen rápido**: no cambia. Queda como práctica libre y no da rango; se aclara en su texto.
7. **Tu progreso**: suma el rango y el historial. El código de exportar ya los incluye, porque viajan en el mismo guardado.
8. **Cómo estudiar**: una sección nueva, «La ruta y los rangos», con las reglas en corto.
9. **Insignias**: diseño propio en SVG. Un hexágono metálico con la inicial del rango (B, P, O, Pt, E, M, GM, C) que suma un adorno por rango: Plata, un anillo interior; Oro, remaches; Platino, alas; Esmeralda, una gema; Master, una corona; Grandmaster, corona grande y alas largas; Challenger, rayos. Colores: bronce, plata, oro, verde azulado, esmeralda, violeta, rojo y dorado con azul. **Desde Esmeralda, la insignia de un rango ganado tiene aura**: un halo del color del rango, que late despacio en las insignias grandes; la de Challenger suma rayos que giran. En la ruta, el aura aparece solo en los checkpoints que tenés ganados. Sin animación si el sistema pide menos movimiento. Se ven igual en los tres temas visuales. El nombre del rango siempre va escrito, no se depende solo del color. No se imprimen.

## Datos que se guardan

Todo va en el mismo guardado de hoy (`localStorage`, clave `ayd1-v1`). Son campos nuevos, así que no hace falta migrar: `cargar()` ya completa lo que falta con `nuevo()`.

```js
SAVE.cp = {
  cp1: {
    ap: 1765200000000,            // cuándo lo aprobaste por primera vez (0 si todavía no)
    mejor: 0.9,                   // mejor fracción de preguntas bien
    est: 2,                       // estrellas (0 a 3)
    int: [                        // intentos, los últimos 10
      { t: 1765200000000, n: 20, ok: 18, d: 0.75, dur: 812000,
        ids: ['tgs-03', '…'],     // preguntas que salieron (para no repetirlas)
        dids: ['tgs-d2'],         // desarrollo que salió
        mal: ['tgs-11', '…'] }    // las que fallaste (para «Corregir mis errores»)
    ]
  },
  // … cp2 a cp8 y 'cal'
};
SAVE.rk = { vig: 1765200000000, tope: null };  // vigencia de los rangos altos y rango máximo después de bajar
                                               // (si bajaste, también baja: { de, a, t } para avisarte una vez)
SAVE.cur = null;  // examen en curso: { cp, ids, resp, i, t0, lim, des, fase: 'q' | 'd' | 'g', dt0, di, dtxt, dk }
                  // q = preguntas, d = desarrollo (escribir), g = corregir el desarrollo
```

El rango no se guarda: se calcula. Es la cantidad de checkpoints aprobados **seguidos** desde el CP1. Con `SAVE.rk.tope` puede quedar más bajo, si dejaste vencer uno alto. Si cambia el banco de preguntas, los ids que ya no existen se ignoran.

## Cambios en el código

**`pagina/app.js`**, sección nueva «Ruta y rangos»:

- Datos: `RANGOS` (nombre e inicial), `RUTA` (un objeto por checkpoint con temas, repaso, mezcla de niveles, desarrollo, tiempo y nota mínima), `REPARTO` (temas de los integradores y la defensa), `CP_CAL`, `CAL_ENTRA = false` y las constantes de tiempo (`VIG`, `BAJA`, `DES_MIN`).
- Cálculo: `aprobado(id)`, `rango()`, `estadoCP(cp)`, `preparacion(cp)`, `vigencia()`, `cpDefensa()` y `decaer()` (aplica la vigencia de los rangos altos; se llama en cada `render`).
- Armado: `armarCP(cp)` reparte primero las preguntas entre los temas (`mayorResto()`) y después fija los niveles con un redondeo controlado (`niveles()`), así la mezcla del examen completo es exacta. Prioriza preguntas frescas y toma una sola pregunta por caso. `elegirDes(cp)` elige el desarrollo de unidades distintas. El examen rápido sigue usando `armarExamen()`.
- Vistas: `vRuta()`, `vCP()` (reglas y despacho según la parte), `vCPRun()` (preguntas con cuenta regresiva), `vCPDes()` (escribir el desarrollo), `vCPCorr()` (corregirlo), `cerrarCP()` (registra el intento, las estrellas y la vigencia), `vCPFin()` (resultado y ascenso), `tarjetaRango()` (Inicio) e `insignia(r)` (SVG). El examen en curso vive en `SAVE.cur` y `relojCP()` aplica el tiempo vencido en cada `render`.
- Ajustes: `pasos()` (último paso del camino), `vInicio()` (tarjeta del rango), `vGuia()` (sección nueva), `vProgreso()` (rango e historial), `empezar('corregir', ids)` (práctica de los errores de un intento), `NOMBRES` y el mapa de vistas de `render()`.

**`pagina/index.html`**: la entrada «Ruta y rangos» del menú.

**`pagina/estilo.css`**: ruta vertical, estados de cada checkpoint, tamaños de la insignia y su aura (`.aura`, con `--aura` por rango), cuenta regresiva (cambia de color en el último minuto), pantalla de ascenso, sin animaciones con `prefers-reduced-motion`, versión de celular y ocultar todo esto al imprimir.

**`pagina/herramientas/ruta.js`** (nuevo): comprueba que cada checkpoint se pueda armar con el banco actual. Tienen que alcanzar las preguntas de cada tema y nivel para **3 intentos sin repetir**, y tiene que haber suficientes casos y desarrollo. Lee la configuración de `app.js`, así no se desincroniza. Hay que correrlo cada vez que cambie el banco. Con el banco actual, los 8 checkpoints, las defensas, el extra y las variantes con Calidad se pueden armar 3 veces sin repetir.

**Documentación**: `pagina/README.md`, `pagina/DATOS.md`, `00_PLAN_PAGINA.md` y `00_INDICE.md`.

## Cómo se probó

- `node herramientas/validar.js` y `node herramientas/ruta.js`, sin errores.
- `armarCP()` 40 veces para cada checkpoint, el extra y la defensa: cantidad exacta, niveles exactos, repaso, sin repetidas, una pregunta por caso, mínimo de casos y desarrollo de los temas y unidades que corresponden.
- En el navegador, con guardados de prueba:
  - alumno nuevo: aviso de preparación incompleta, examen con teclado, recarga en el medio (sigue donde estaba) y ascenso a Bronce;
  - desaprobar: «Rendir de nuevo» enseguida, con preguntas distintas, y «Corregir mis errores»;
  - tiempo agotado: pasa al desarrollo con el reloj que queda; el desarrollo cuenta como hecho;
  - Master con tres estrellas, rango alto vencido (fechas corridas 22 días) y defensa en cualquier momento;
  - código de exportar con la ruta incluida.
- En celular (375 px) y con los tres temas visuales.

## Decisiones tomadas (se pueden cambiar)

1. **Calidad no da rango** hasta que la cátedra confirme que entra (`CAL_ENTRA = false`).
2. **Orden estricto**: no se puede saltar un checkpoint.
3. **Nota mínima escalonada**: 60, 65, 70, 70, 75, 75, 80 y 85 %.
4. **Solo los rangos altos vencen** (Master, Grandmaster y Challenger).
5. **La preparación es una recomendación**, no una traba, y **no hay esperas**: todo se puede volver a rendir enseguida y la defensa, cuando quieras.
6. **Sin tabla de posiciones** entre compañeros: la página no tiene servidor y el progreso vive en cada navegador.
