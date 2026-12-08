# Plan de la página de estudio — Análisis y Diseño I

> Estado: **construida y lista para publicar** en `pagina/` (abrí `pagina/index.html` con doble clic). En diciembre se hizo la **revisión didáctica**: UML afuera (lo confirmó la cátedra), temas agrupados por unidad según la planificación 2026, camino de estudio por tema, objetivos y «Pensalo» en cada lección, niveles de dificultad, preguntas de desarrollo con respuesta modelo, casos de estudio, repaso espaciado por fecha y la guía «Cómo estudiar». Se sumó el **Tema 8 · Patrones de diseño** (Unidad 5) con el material del campus. Contenido: 8 temas, 39 lecciones, 525 preguntas en el banco (455 sueltas y 70 en 11 casos) + 117 de control, 46 de desarrollo y 228 tarjetas. Las preguntas solo toman el cuerpo de cada lección: lo de «Para ampliar» es opcional y no se pregunta. Todo verificado contra el material y con pruebas a ciegas. Qué falta del programa: `00_PLANIFICACION_VS_MATERIAL.md`. Dudas: `00_DUDAS_PARA_EL_DOCENTE.md`.

---

## 1. Qué tomamos de Veta y qué cambiamos

Analicé el repo **FTInform/VETA** (página de AyD II). Funciona muy bien como herramienta; lo que cambia es la **cara** y algunas mecánicas.

### Se conserva (la parte que funciona)
| De Veta | Cómo está hecho | Se mantiene porque |
|---|---|---|
| Página estática, **sin dependencias ni servidor** | HTML + CSS + JS, se abre con doble clic, se publica en Vercel | Cero mantenimiento. |
| Navegación por **hash** (`#curso`, `#practicar`…) | Una función `render()` por vista | Simple y rápido. |
| **Progreso en `localStorage`** + **código para pasarlo a otra PC** | Objeto `SAVE` serializado en base64 | Funciona sin cuentas. |
| Datos separados de la lógica | `BLOQUES` (temas), `LECS` (lecciones con preguntas de control), `QX` (banco), `CASOS`, `DES` (desarrollo), `GLOS` (glosario), `LEX` (en pocas palabras / analogía / para memorizar) | Cargar contenido sin tocar código. |
| **6 tipos de pregunta**: opción única, V/F con su por qué, caso práctico, varias correctas, ordenar, unir | Una sola función `pregunta()` los dibuja todos | Variedad sin complicar. |
| **Explicación** de la correcta **y por qué no** las otras | Campos `w` y `n[]` | Es lo que más enseña. |
| Lecciones con cajas **Idea clave / Ojo / Ejemplo / Cómo responderlo** | Funciones `clave()`, `ojo()`, `ej()`, `parcial()` | Estructura didáctica clara. |
| **Desarrollo**: escribís la respuesta, la comparás con la modelo y marcás los puntos clave que pusiste | `DES` con `a` (respuesta) y `k` (puntos clave) | Entrena el examen escrito. |
| **Mis errores**, **tema más flojo**, sesiones con nota /10 | `SAVE.err`, `dominio()` | Te dice qué repasar. |
| Tarjetas con "la sabía / repasar de nuevo" (la que fallás vuelve 3 lugares después) | `DECK` | Repaso activo. |
| Resumen imprimible | Vista `#resumen` | Para estudiar en papel. |

### Se cambia
| En Veta | En la nueva |
|---|---|
| Un solo estilo (plano técnico) | **Se conserva el estilo de Veta como tema principal ("Plano")** y se suman dos alternativas sobre la misma base, con un color por tema: **Claro** (plano impreso en papel) y **Noche** (Veta de noche). Se elige en la barra lateral y queda guardado. Ver §7. |
| Portada tipo **tablero/benchmark** con 4 métricas, 5 botones de modo, mapa, examen y sync | Portada **de un solo foco**: un número de avance, un botón "seguir", y la lista de temas. Lo demás, un nivel más abajo. |
| Un único `index.html` de **424 KB** con fuentes en base64 (difícil de editar) | **Varios archivos chicos** (`datos/01-tgs.js`, etc.) que se siguen abriendo con doble clic. Sin build. Ver §6. |
| Parcial armado sobre las 10 preguntas reales del parcial de AyD II | Sección **Desarrollo** con 46 preguntas armadas desde el material, con respuesta modelo y puntos clave. |
| El avance se mide por lecciones leídas | **Porcentaje de completitud** que combina lecciones, preguntas, tarjetas y desarrollo. Ver §3. |

---

## 2. Secciones

```
Inicio · Ruta y rangos · Temas · Practicar · Examen rápido · Tarjetas · Diferencias · Desarrollo · Resumen · Glosario · Cómo estudiar
```

El detalle vigente de cada sección está en `pagina/README.md` («Qué hay»).

| Sección | Qué hay |
|---|---|
| **Inicio** | Avance total (%), botón **"Seguí donde quedaste"**, **Para repasar hoy** (preguntas, controles de lectura, tarjetas, desarrollo y diferencias), botón **"Una pregunta al azar"**, lista de los 8 temas con su % y su estado. Abajo, discreto: tema más flojo y "Mis errores (n)" con link para verlos o imprimirlos. También la tarjeta del rango con el próximo checkpoint. |
| **Ruta y rangos** | 8 checkpoints con examen; cada uno aprobado da un rango (Bronce → Challenger). Plan y reglas: `00_PLAN_ROADMAP_RANGOS.md`. |
| **Temas** | Los 8 temas → lecciones cortas (5-9 min). Cada lección: *En pocas palabras* → objetivos → contenido (cajas *Definición*, tablas, *Pensalo antes de seguir*, desplegable *Para ampliar*) → *Para memorizar* → 3 preguntas de control → *Practicar esta lección*. Al terminar el control se marca como leída. La portada del tema suma **Lecciones para releer** (≥ 4 respondidas y < 60 % bien, hasta 3) y sus **diferencias**. |
| **Practicar** | Elegís temas, tipo de pregunta y nivel. Modos: **Sesión de 10**, **Para repasar hoy**, **Solo nuevas**, **Mis errores**, **Todas** y **Una al azar**. Feedback inmediato con explicación. Opción **Pensar la respuesta primero** (las opciones aparecen al tocar «Ver las opciones») y botón **«La adiviné»** después de un acierto. **Mis errores** también tiene su página, por tema, para imprimir. |
| **Diferencias** | «¿En qué se diferencian A y B?»: pares de conceptos que se confunden (`datos/diferencias.js`). Decir la diferencia → tabla de 2-4 criterios + clave + fuente y lección → «La tenía / A medias / No la tenía». Espaciadas como las tarjetas. |
| **Examen rápido** | 15 preguntas **al azar de todos los temas** (o de los que elijas), **sin feedback hasta el final**, reloj visible opcional. Nota /10, desglose por tema y las que fallaste con su explicación. Variante **"Examen largo"** (30). |
| **Tarjetas** | Concepto ↔ definición. Filtro por tema. Repetición espaciada simple (ver §3). |
| **Resumen** | El `00_RESUMEN_GENERAL.md` convertido en página, con índice lateral e **imprimible / PDF**. |
| **Glosario** | Buscador de todos los términos (sin tildes, sin mayúsculas), con link a la lección. |
| **Desarrollo** | 46 preguntas para el parcial y la defensa oral. Mismo esquema que Veta: escribir → respuesta modelo → puntos clave. Las hechas vuelven para escribirlas de nuevo sin mirar (ver §3). |
| **Cómo estudiar** | Guía: el método en tres pasos, la plantilla de respuesta, el camino de cada tema, una semana tipo, antes del parcial y la defensa oral. |

**Atajos de teclado:** `1-7` elegir opción · `Enter` comprobar / siguiente · `Espacio` ver las opciones, dar vuelta tarjeta o ver la comparación · `1-3` calificarse en Diferencias · `R` pregunta al azar · `Esc` salir de la sesión.

**Modo foco:** durante una sesión o examen se **oculta la barra lateral** y solo queda la pregunta, una barra fina de progreso y "Salir".

---

## 3. Mecánicas de progreso

### Porcentaje de completitud (por tema y total)
```
completitud(tema) = 35% · lecciones leídas / lecciones del tema
                  + 35% · preguntas dominadas / preguntas del tema (incluidas las de los casos)
                  + 15% · tarjetas sabidas / tarjetas del tema
                  + 15% · desarrollo (según los puntos clave marcados)

total = promedio de los temas ponderado por la cantidad de contenido
```
- **Pregunta dominada** = la última vez que la respondiste, la acertaste (y no la marcaste con «La adiviné»).
- Se muestra **un solo número** grande en Inicio y una barra fina por tema.
- Estados de tema: *Sin empezar* (0 %) · *En curso* · *Repasar* (dominio < 60 % con al menos 5 respondidas) · *Dominado* (≥ 85 %).

### Preguntas aleatorias
- **"Una al azar"** (botón en Inicio y tecla `R`): saca una pregunta con prioridad: 1) de **Mis errores**, 2) **no vistas**, 3) el resto. Después de responder: "Otra" o "Volver".
- Las opciones **siempre se mezclan** (como Veta).

### Repaso espaciado (simple, sin estrés)
- Cada pregunta (del banco, de los casos y de los **controles de lectura**), tarjeta y par de diferencias está en una **caja 0-4**. Un acierto la sube una caja y el próximo repaso vence en 1, 3, 7 o 15 días. Un error la vuelve a 0 (vence ya). Un acierto con pista no sube de caja; uno marcado con **«La adiviné»** vuelve a la caja 0 (vence ya y, en una sesión, sale de nuevo al final) y no cuenta como dominado.
- **Diferencias:** «La tenía» sube una caja; «A medias» y «No la tenía», caja 0 (vence ya y sale de nuevo en el mazo: 1 y hasta 2 veces). Al final del mazo, «Repasarlas ahora».
- **Desarrollo:** calendario propio (0, 3, 7, 15 y 30 días). Cada vuelta se escribe de nuevo sin mirar y se marcan los puntos clave: con el 60 % o más sube una caja; si no, queda en la caja 0 (vence ya). La respuesta anterior se guarda y se muestra al final de la vuelta. Las hechas antes de este calendario arrancan en la caja 1 si tenían el 60 % de los puntos, y si no en la 0.
- "Mis errores" = caja 0 vista al menos una vez.
- Todo lo vencido aparece en **Para repasar hoy** (Inicio; las preguntas y controles también en Practicar). No hay rachas ni notificaciones (para no distraer).
- **Sin bloqueos de tiempo:** el calendario ordena qué conviene repasar, pero nada espera a mañana. Todo se puede practicar, reescribir (desarrollo: «Escribirla de nuevo ahora») o volver a rendir cuando quieras.

### Guardado
- `localStorage` con clave `ayd1-v1`.
- Exportar / importar con código (`AYD1.` + base64), igual que Veta.
- Botón "Borrar mi progreso" con doble confirmación.

---

## 4. Tipos de pregunta

| Código | Tipo | Ejemplo |
|---|---|---|
| `s` | Opción única | ¿Quién propuso el modelo en espiral? |
| `vf` | Verdadero/falso **con su porqué** (las opciones son "Falso, porque…") | «La retroalimentación negativa desestabiliza al sistema.» |
| `caso` | Caso práctico con opciones | El cliente no sabe qué quiere: ¿qué modelo de proceso conviene? |
| `m` | Varias correctas | Marcá los requisitos **no funcionales**. |
| `ord` | Ordenar | Ordená las actividades de la IR. |
| `par` | Unir | Uní cada norma ISO con su objetivo. |
| `img` **(nuevo)** | Identificar una imagen | ¿Qué modelo muestra este diagrama? (capturas del tema 02, símbolos DFD) |
| `comp` **(nuevo)** | Completar el hueco (con opciones) | "Individuos e interacciones **sobre** ___". |

---

## 5. Formato de los datos

Un archivo por tema (`datos/NN-tema.js`) que llama a `TEMA({...})`. El formato vigente (campos, tipos, ayudantes y estilo simple y directo) está en `pagina/DATOS.md`; se valida con `node herramientas/validar.js`.
- La **primera opción es siempre la correcta** en el archivo; la página las mezcla (igual que Veta).
- `src` obligatorio en cada lección y pregunta (ej. `'Sommerville, cap. 5'`), y `fuera:true` para lo que no sale del material.

---

## 6. Estructura técnica

```
ayd1/
  index.html          ← esqueleto + navegación
  estilo.css
  app.js              ← vistas, motor de preguntas, progreso
  datos/
    01-tgs.js  02-modelos.js  03-agiles.js  04-requerimientos.js
    05-dfd.js  06-objetos.js  07-calidad.js  resumen.js
  img/                ← capturas de modelos, XP, Scrum, símbolos DFD
  fuentes/            ← .woff2 locales (sin Google Fonts)
  README.md
```
- Scripts clásicos (`<script src>`), **no módulos**: así funciona con doble clic (`file://`) y en Vercel, **sin build**.
- Sin frameworks ni librerías. Diagramas en **SVG inline** (ciclo cascada, espiral, DFD de ejemplo, niveles CMMI).
- Accesible: navegable con teclado, foco visible, `prefers-reduced-motion`, contraste AA.

---

## 7. Diseño visual

**Objetivo:** que puedas estar horas concentrado. Tres temas con la misma estructura; solo cambian colores y tipografías. Se elige en la barra lateral y queda guardado.

### Tema principal: **Plano** (estilo Veta)
Es el esquema que te ayuda a concentrarte, así que es el **predeterminado**.
| Uso | Valor |
|---|---|
| Fondo | `#143a78` azul plano, con **retícula** de 24 px (`rgba(219,231,255,.07)`) |
| Barra lateral / paneles | `#0f2e62` |
| Texto / texto secundario | `#dbe7ff` / `#8fb0e6` |
| **Acento ("ficha")** | `#ffd23f` amarillo: tema activo, botón "Seguí donde quedaste", barras de avance, títulos de tema |
| **Hojas** (pregunta, lección, tarjeta) | Papel `#f7f9ff` con tinta `#10244a`, **sombra dura** `8px 8px 0` (como Veta). El texto largo se lee siempre sobre claro. |
| Cajas en las hojas | Idea clave: amarillo `#fff6d1` con borde `#e9b500` y ◆ · Ojo: `#fdecea` con borde `#b3261e` y ⚠ |
| Bien / mal | `#0f7a4f` sobre `#dcf5e8` · `#b3261e` sobre `#fde7e4` |
| Tipografías | **Saira Stencil One** (marca y número grande de avance) · **Saira Semi Condensed** (títulos, menú) · **Atkinson Hyperlegible** (texto) · **JetBrains Mono** (números, etiquetas) |
| Detalles | Rombos ◆ en el menú y en la marca, bordes rectos (radio 2 px), etiquetas en mono |

Diferencias con Veta: la portada tiene **un solo foco** (avance + seguir + temas) en vez del tablero de métricas, y en sesión se oculta la barra lateral (modo foco).

### Alternativas: Claro y Noche (sobre la base de Veta, con más color)
Los tres temas comparten **todo** el CSS de Veta: retícula, marca stencil con rombo, rombos en el menú, bordes rectos, ficha amarilla, hojas con sombra dura, cajas ◆/⚠ y las mismas tipografías. Un tema **solo cambia variables** (archivo de referencia: `diseno/temas.css`; muestra: `diseno/muestra-estilo.html`).

| Uso | Claro: «plano impreso en papel» | Noche: «Veta de noche» |
|---|---|---|
| Fondo + retícula | `#e3e9f2` + retícula azul tinta | `#0d2148` marino + retícula tenue |
| Barra lateral / panel de temas | `#cdd9ec` / `#f0f3f8` | `#0a1a3a` |
| Texto / secundario | `#10244a` / `#475a7c` | `#d6e3fb` / `#8aa6d6` (sin blanco puro) |
| Acento de texto | azul `#1b4a9c` (el amarillo no se lee sobre claro) | amarillo `#f5cb45` |
| Ficha (botón «Seguí», nav activo, estado «Repasar») | `#f8cd3c` | `#f2c94c` |
| Títulos de tema | azul Veta `#143a78` | amarillo atenuado `#edcc68` |
| Hojas | `#f6f7fa` (sin blanco puro), sombra dura sólida `#56709f` | **oscuras** `#132c5a` para no encandilar, sombra `#061430` |
| Bien / mal | `#0a5637` sobre `#d9f0e3` · `#7c1a14` sobre `#f9e3df` | `#c4f2dc` sobre `#0f3a35` · `#ffd6d0` sobre `#43192a` |
| Caja clave / ojo | `#fbf0c6` borde `#dcaa0a` · `#f9e5e2` borde `#b3261e` | `#32321f` borde `#e0b52e` · `#3d1c29` borde `#ef6b5e` |

**Más color: un color por tema de la materia** (tira izquierda de la fila, número, barra de avance y rombito de la etiqueta de la pregunta). Cada tema conserva el mismo tono en Claro y en Noche, y ninguno es rojo, verde ni amarillo, porque esos colores quedan para error, acierto y ficha. La excepción es el Tema 8, que se sumó después y hoy usa un verde (`--t8` en `estilo.css`):

| Tema | Color | Claro | Noche |
|---|---|---|---|
| 1 TGS | azul | `#2f63b8` | `#7fb0ff` |
| 2 Modelos de proceso | ocre | `#a3591c` | `#e0a85a` |
| 3 Ágiles | petróleo | `#0b6f86` | `#4fc9dc` |
| 4 Requerimientos | violeta | `#6a4bbd` | `#b29cff` |
| 5 DFD | frambuesa | `#ad3b6b` | `#f592b8` |
| 6 Orientación a objetos | oliva | `#687318` | `#a9cc5a` |
| 7 Calidad y auditoría | magenta | `#94279c` | `#d884f0` |
| 8 Patrones de diseño | verde (excepción) | `#2e7d4f` | `#6fd39a` |

Plano se queda **igual que Veta**: barras amarillas y sin tira de color. Si después se quiere, se le pueden activar los mismos colores de tema.

- Contraste verificado con WCAG: texto/fondo ≥ 12:1 en los tres temas (sin llegar a 21:1, que cansa), secundario ≥ 4.5, números de tema ≥ 4.6 sobre su panel y feedback/cajas ≥ 7.
- Cómo se eligió: 3 propuestas (fidelidad a Veta, descanso visual, más color) evaluadas por dos jurados (concentración en sesiones largas / identidad Veta + color). Claro sale de «descanso» y Noche de «fidelidad», con injertos de las otras propuestas.

### Común a los tres
- Cuerpo 17 px, interlineado **1.65**, ancho máximo de lectura **68 caracteres**.
- Tipografías de Veta en los tres temas: Saira Stencil One, Saira Semi Condensed, Atkinson Hyperlegible, JetBrains Mono (SIL OFL, servidas **localmente**).
- El tema se guarda en `localStorage` junto con el progreso.

### Reglas anti-distracción
- Una sola columna de lectura; barra lateral fina que **desaparece** en sesiones.
- Sin animaciones salvo transiciones de 150 ms; sin confeti, rachas ni sonidos.
- Colores de feedback **solo** en la respuesta elegida y en la correcta.
- Íconos mínimos (o ninguno): texto claro en los botones.
- Bordes de 1 px y rectos (radio 2 px). La única sombra es la sombra dura de las hojas, como en Veta: no hay desenfoques ni gradientes.
- El color de tema marca **a qué tema pertenece** algo y nada más. El amarillo es para la acción principal y el verde y el rojo, solo para el feedback.

---

## 8. Contenido a cargar (estimado)

| Tema | Lecciones | Preguntas | Tarjetas | Notas |
|---|---|---|---|---|
| 01 TGS | 4 | 40 | 45 | Glosario largo → muchas tarjetas. |
| 02 Modelos de proceso | 3 | 25 | 10 | Preguntas `img` con las capturas. |
| 03 Ágiles | 3 | 30 | 15 | Solo principios **oficiales**. Diagramas XP y Scrum. |
| 04 Requerimientos | 7 | 60 | 35 | El tema más pesado. |
| 05 DFD | 3 | 25 | 12 | Símbolos y reglas → `img`, V/F. |
| 06 Orientación a objetos | 3 | 25 | 15 | Ejemplos de código chicos. |
| 07 Calidad y auditoría | 5 | 45 | 25 | QA/QC, ISO, CMMI, pruebas, auditoría. |
| **Total** | **28** | **≈ 250** | **≈ 155** | |

---

## 9. Fases de construcción

1. **Esqueleto + estilo:** navegación, paleta, tipografía, modo noche, guardado. Con el tema 01 cargado como prueba.
2. **Motor de preguntas:** los 8 tipos, explicación, "por qué no", mis errores, cajas de repaso.
3. **Contenido:** cargar los 7 temas (lecciones, preguntas, tarjetas) desde el resumen y los `texto/`.
4. **Examen rápido, pregunta al azar, % de completitud.**
5. **Resumen y glosario** (imprimible).
6. **Revisión:** que cada pregunta tenga fuente y explicación, pruebas en celular y en PC.
7. **Publicación** en Vercel.

---

## 10. Decisiones (resueltas)
1. **Nombre:** Cimiento (AyD I es la base de AyD II/Veta). Se cambia en `index.html` y en `document.title` de `app.js`.
2. **Repo:** propio (`cimiento-ayd1`).
3. **Desarrollo:** construido (46 preguntas con respuesta modelo y puntos clave).
4. **Huecos de material:** UML no entra (lo confirmó la cátedra). Los huecos que quedan están en `00_PLANIFICACION_VS_MATERIAL.md`.
5. **Modo noche:** tema **Plano** (Veta) por defecto, con Claro y Noche como alternativas.
