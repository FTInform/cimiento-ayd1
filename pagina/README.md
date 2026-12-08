# Cimiento · Análisis y Diseño I

Página estática para estudiar y practicar **Análisis y Diseño de Sistemas I** (Tecnicatura Superior en Análisis y Desarrollo de Software). Tiene lecciones cortas con objetivos y preguntas «Pensalo», práctica con explicación y «por qué no», casos de estudio, preguntas de desarrollo con respuesta modelo, **pares de conceptos que se confunden** («¿En qué se diferencian?»), repaso espaciado de todo, un examen rápido, una **ruta de 8 checkpoints con rangos** (de Bronce a Challenger), tarjetas, el resumen imprimible y un glosario. Los temas siguen las unidades de la planificación 2026; UML (Unidad 4) no entra.

Sigue el esquema de práctica de Veta, con tres combinaciones de colores: **Plano** (la de Veta), **Claro** y **Noche**.

## Cómo abrirla

- **Con doble clic** en `index.html`. Funciona sin internet ni servidor.
- **Con un servidor local**, si el navegador bloquea algo al abrir el archivo directo:

```powershell
python -m http.server 8173 --directory pagina
```

Después entrá a <http://localhost:8173>.

El progreso se guarda en el navegador (`localStorage`, clave `ayd1-v1`). Para pasarlo a otro dispositivo, usá **Tu progreso → Exportar** y después **Importar** en el otro.

## Qué hay

| Sección | Para qué |
|---|---|
| Inicio | Tu avance, tu rango y el próximo checkpoint, «Seguí donde quedaste», **Para repasar hoy** (preguntas del banco y de los controles de lectura, tarjetas, desarrollo y diferencias que vencen hoy) y los 8 temas con su estado. |
| Ruta y rangos | 8 checkpoints, cada uno con su examen. Aprobarlo da un rango: Bronce, Plata, Oro, Platino, Esmeralda, Master, Grandmaster y Challenger. Del 1 al 5 cubren el programa por bloques; del 6 al 8 son integradores de toda la materia. Cada examen mezcla repaso de los temas anteriores; desde Platino suma desarrollo y tiempo límite. Sin esperas: si desaprobás, volvés a rendir enseguida con otra selección de preguntas. Los tres rangos altos se defienden cuando quieras; cada defensa aprobada da 14 días de vigencia. Calidad y auditoría es un checkpoint extra. Reglas completas en `../00_PLAN_ROADMAP_RANGOS.md`. |
| Temas | Agrupados por unidad. Cada tema tiene su **camino**: leer → practicar → tarjetas → desarrollo → casos → aprobar el checkpoint del bloque, con el próximo paso marcado. Abajo, **Lecciones para releer** (las de 4 respuestas o más con menos del 60 % bien, las peores primero, hasta 3) y las **diferencias** del tema. |
| Lecciones | 5 a 9 minutos: «En pocas palabras» (la definición directa), objetivos («Al terminar vas a poder»), cajas **Definición**, tablas para comparar, cajas **Pensalo antes de seguir** con la respuesta oculta, un desplegable **Para ampliar** con el detalle que no es central, «Para memorizar», 3 preguntas de control y **Practicar esta lección** (sus preguntas del banco y del control, con tu acierto). |
| Practicar | Sesión de 10, para repasar hoy (suma los controles de lectura que vencen), solo nuevas, mis errores y todas. Filtros por tema, tipo (incluye **casos de estudio**) y nivel (recordar, comprender, aplicar). **Pensar la respuesta primero**: en las de opción única, V/F y completar, las opciones aparecen recién al tocar «Ver las opciones» (salvo las que no se pueden responder sin leerlas, como «¿cuál de estas…?»). Después de un acierto, **«La adiviné»** lo anota como suerte: queda en «Para repasar hoy», vuelve al final de la sesión y no cuenta como dominada. |
| Mis errores | Todas las preguntas que respondiste mal la última vez, por tema y en el orden de las lecciones, con la correcta y la explicación. Para imprimir o guardar en PDF, o para practicarlas. Se entra desde el Inicio, Practicar o cada tema. |
| Examen rápido | 15 o 30 preguntas sin explicaciones hasta el final. Es práctica libre: no da rango. |
| Tarjetas | Concepto y definición, con «La sabía» y «Repasar», espaciadas por fecha. Al terminar el mazo, «Repasarlas ahora» repite las que no sabías. |
| Diferencias | «¿En qué se diferencian A y B?»: 47 pares de conceptos que se confunden, sacados de las tablas y las cajas «Ojo» de las lecciones. Decís la diferencia, ves una tabla de 2 a 4 criterios con la clave, la fuente y la lección, y te calificás: «La tenía», «A medias» o «No la tenía». Las dos últimas quedan para repasar hoy y salen de nuevo en el mazo; al final, «Repasarlas ahora». Espaciadas como las tarjetas. |
| Desarrollo | Preguntas para responder escribiendo o en voz alta (parcial y defensa oral): tu respuesta se guarda, ves la modelo y marcás los puntos clave que pusiste. **Vuelven** para que las escribas de nuevo sin mirar: si marcaste menos del 60 % de los puntos quedan para repasar hoy mismo, y si no, cada vez más espaciadas (3, 7, 15 y 30 días). Al final de cada vuelta ves tu respuesta anterior. Cualquiera se puede reescribir cuando quieras («Escribirla de nuevo ahora»). |
| Resumen | El resumen general, imprimible o para guardar en PDF. |
| Glosario | Buscador de términos que no distingue tildes ni mayúsculas. |
| Cómo estudiar | Guía: el método en tres pasos (leer lo esencial, cerrar y explicarlo, practicar), la plantilla de respuesta (qué es → para qué sirve → ejemplo → con qué se confunde), por qué funciona (recuperación, espaciado, intercalado, explicar con tus palabras), el camino de cada tema, una semana tipo, antes del parcial, la defensa oral y qué entra. |

**Repaso espaciado:** cada acierto sube una caja y aleja el próximo repaso (mañana, 3 días, 7 días, 15 días); un error lo trae de vuelta enseguida. Vale para las preguntas del banco y de los casos, los controles de lectura, las tarjetas y las diferencias; el desarrollo tiene su propio calendario (arriba).

**Nada está bloqueado por tiempo:** el calendario solo ordena qué conviene repasar primero. Todo se puede practicar, reescribir o volver a rendir las veces que quieras, cuando quieras.

**Atajos:**

| Tecla | Qué hace |
|---|---|
| `1`–`7` | Elige una opción. |
| `Enter` | Comprueba o pasa a la siguiente. |
| `Espacio` | Muestra las opciones (con «Pensar la respuesta primero»), da vuelta la tarjeta o muestra la comparación en Diferencias. |
| `1` / `2` | En tarjetas: «La sabía» / «Repasar». |
| `1` / `2` / `3` | En Diferencias: «La tenía» / «A medias» / «No la tenía». |
| `R` | Pregunta al azar. |
| `Esc` | Sale de la sesión. En un examen de checkpoint, lo termina (pide confirmación). |

**Cómo se calcula el avance de un tema:**
- 35 %: lecciones leídas.
- 35 %: preguntas dominadas (las que acertaste la última vez que las respondiste, incluidas las de los casos; un acierto marcado con «La adiviné» no cuenta).
- 15 %: tarjetas sabidas.
- 15 %: preguntas de desarrollo (según los puntos clave que marcaste).

## Estructura

```
index.html        esqueleto y menú
estilo.css        estilo base y los tres temas de color (solo cambian variables)
app.js            vistas, motor de preguntas, progreso
datos/_base.js    TEMA() y ayudantes para escribir lecciones
datos/01-tgs.js … 08-patrones.js  un archivo por tema
datos/diferencias.js  pares de conceptos para «¿En qué se diferencian?»
datos/resumen.js  generado desde 00_RESUMEN_GENERAL.md
img/              capturas de clase (modelos de proceso, XP, Scrum)
fuentes/          tipografías locales (SIL OFL, ver fuentes/LICENCIAS.txt)
herramientas/     validar.js (revisa los datos), ruta.js (comprueba que se puedan armar los exámenes de la ruta),
                  resumen.py (genera resumen.js)
DATOS.md          formato de los datos y criterios de redacción
```

## Cargar o corregir contenido

1. Editá `datos/NN-tema.js` siguiendo `DATOS.md`. La primera opción es siempre la correcta, porque la página mezcla las opciones.
2. **No cambies los `id` de las preguntas**, porque el progreso se guarda por id.
3. Validá los datos:

```powershell
node herramientas/validar.js
```

   Si agregaste o sacaste preguntas, comprobá también que los exámenes de la ruta se sigan pudiendo armar tres veces sin repetir:

```powershell
node herramientas/ruta.js
```

4. Si cambiaste `00_RESUMEN_GENERAL.md`, regenerá el resumen:

```powershell
python -I herramientas/resumen.py ../00_RESUMEN_GENERAL.md datos/resumen.js
```

## Publicar

Es una carpeta estática. La configuración de Vercel está en el `vercel.json` de la raíz del repo, que publica solo `pagina/` (Root Directory vacío en Vercel, sin build). También funciona en GitHub Pages o Netlify apuntando a esta carpeta.
