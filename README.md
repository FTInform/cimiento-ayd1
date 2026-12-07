# Cimiento · Análisis y Diseño de Sistemas I

Página de estudio para **Análisis y Diseño de Sistemas I** (Tecnicatura Superior en Análisis y Desarrollo de Software, Instituto Sedes Sapientiae, 2026). Tiene lecciones cortas, práctica con explicación, casos de estudio, preguntas de desarrollo, repaso espaciado, examen rápido, tarjetas, resumen y glosario.

| Carpeta o archivo | Qué es |
|---|---|
| `pagina/` | **El sitio** (estático, sin build). Es lo que se publica. Ver `pagina/README.md`. |
| `00_RESUMEN_GENERAL.md` | Resumen de toda la materia (de acá sale la sección Resumen de la página). |
| `00_PLANIFICACION_VS_MATERIAL.md` | Qué pide el programa 2026 y qué material lo cubre. UML (Unidad 4) no entra. |
| `00_DUDAS_PARA_EL_DOCENTE.md` | Puntos donde las fuentes se contradicen o no alcanzan. |
| `00_PLAN_PAGINA.md`, `00_INDICE.md` | Plan de la página e índice del material. |
| `01_…` a `08_…` | Un README por tema con el mapa de sus fuentes. Los originales (PDF, docx, pptx) no se suben al repo. |
| `diseno/` | Muestras y capturas de los tres estilos visuales. |

## Publicar en Vercel

La configuración está en `vercel.json` (en la raíz): publica solo la carpeta `pagina/` (`outputDirectory`), sin build. En Vercel el proyecto se importa desde este repo **dejando Root Directory vacío** y Framework Preset en **Other**. Cada push a `main` vuelve a publicar.
