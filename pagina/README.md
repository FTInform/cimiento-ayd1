# Cimiento · Análisis y Diseño I

Página estática para estudiar y practicar **Análisis y Diseño de Sistemas I** (Tecnicatura Superior en Análisis y Desarrollo de Software). Tiene lecciones cortas con objetivos y preguntas «Pensalo», práctica con explicación y «por qué no», casos de estudio, preguntas de desarrollo con respuesta modelo, repaso espaciado, un examen rápido, tarjetas, el resumen imprimible y un glosario. Los temas siguen las unidades de la planificación 2026; UML (Unidad 4) no entra.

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
| Inicio | Tu avance, «Seguí donde quedaste», **Para repasar hoy** (preguntas y tarjetas que vencen hoy) y los 8 temas con su estado. |
| Temas | Agrupados por unidad. Cada tema tiene su **camino**: leer → practicar → tarjetas → desarrollo → casos → examen del tema, con el próximo paso marcado. |
| Lecciones | 5 a 9 minutos: «En pocas palabras» (la definición directa), objetivos («Al terminar vas a poder»), cajas **Definición**, tablas para comparar, cajas **Pensalo antes de seguir** con la respuesta oculta, un desplegable **Para ampliar** con el detalle que no es central, «Para memorizar» y 3 preguntas de control. |
| Practicar | Sesión de 10, para repasar hoy, solo nuevas, mis errores y todas. Filtros por tema, tipo (incluye **casos de estudio**) y nivel (recordar, comprender, aplicar). |
| Examen rápido | 15 o 30 preguntas sin explicaciones hasta el final. Con un solo tema, la mejor nota queda en el camino del tema. |
| Tarjetas | Concepto y definición, con «La sabía» y «Repasar», espaciadas por fecha. |
| Desarrollo | Preguntas para responder escribiendo o en voz alta (parcial y defensa oral): tu respuesta se guarda, ves la modelo y marcás los puntos clave que pusiste. |
| Resumen | El resumen general, imprimible o para guardar en PDF. |
| Glosario | Buscador de términos que no distingue tildes ni mayúsculas. |
| Cómo estudiar | Guía: el método en tres pasos (leer lo esencial, cerrar y explicarlo, practicar), la plantilla de respuesta (qué es → para qué sirve → ejemplo → con qué se confunde), por qué funciona (recuperación, espaciado, intercalado, explicar con tus palabras), el camino de cada tema, una semana tipo, antes del parcial, la defensa oral y qué entra. |

**Repaso espaciado:** cada acierto sube una caja y aleja el próximo repaso (mañana, 3 días, 7 días, 15 días); un error lo trae de vuelta enseguida.

**Atajos:**

| Tecla | Qué hace |
|---|---|
| `1`–`7` | Elige una opción. |
| `Enter` | Comprueba o pasa a la siguiente. |
| `Espacio` | Da vuelta la tarjeta. |
| `1` / `2` | En tarjetas: «La sabía» / «Repasar». |
| `R` | Pregunta al azar. |
| `Esc` | Sale de la sesión. |

**Cómo se calcula el avance de un tema:**
- 35 %: lecciones leídas.
- 35 %: preguntas dominadas (las que acertaste la última vez que las respondiste, incluidas las de los casos).
- 15 %: tarjetas sabidas.
- 15 %: preguntas de desarrollo (según los puntos clave que marcaste).

## Estructura

```
index.html        esqueleto y menú
estilo.css        estilo base y los tres temas de color (solo cambian variables)
app.js            vistas, motor de preguntas, progreso
datos/_base.js    TEMA() y ayudantes para escribir lecciones
datos/01-tgs.js … 08-patrones.js  un archivo por tema
datos/resumen.js  generado desde 00_RESUMEN_GENERAL.md
img/              capturas de clase (modelos de proceso, XP, Scrum)
fuentes/          tipografías locales (SIL OFL, ver fuentes/LICENCIAS.txt)
herramientas/     validar.js (revisa los datos), resumen.py (genera resumen.js)
DATOS.md          formato de los datos y criterios de redacción
```

## Cargar o corregir contenido

1. Editá `datos/NN-tema.js` siguiendo `DATOS.md`. La primera opción es siempre la correcta, porque la página mezcla las opciones.
2. **No cambies los `id` de las preguntas**, porque el progreso se guarda por id.
3. Validá los datos:

```powershell
node herramientas/validar.js
```

4. Si cambiaste `00_RESUMEN_GENERAL.md`, regenerá el resumen:

```powershell
python -I herramientas/resumen.py ../00_RESUMEN_GENERAL.md datos/resumen.js
```

## Publicar

Es una carpeta estática. La configuración de Vercel está en el `vercel.json` de la raíz del repo, que publica solo `pagina/` (Root Directory vacío en Vercel, sin build). También funciona en GitHub Pages o Netlify apuntando a esta carpeta.
