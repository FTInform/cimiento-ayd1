# 07 · Gestión de calidad y auditorías

## Fuentes
| Archivo | Qué es | Qué aporta |
|---|---|---|
| `originales/Calidad_Resumen-catedra.docx` | Resumen de cátedra, Instituto de Profesorado "Sedes Sapientiae", Tecnicatura Superior en Análisis y Desarrollo de Software, AyD 1. | **Fuente principal y más completa del tema.** Gestión de calidad, planificación / QA / QC, normas ISO (9000, 9001, 12207, 25010), **CMMI (5 niveles)**, pruebas (por nivel y por objetivo, regresión, carga, estrés…), caja negra/blanca, auditoría (tipos: interna, externa, 1.ª/2.ª/3.ª parte), **proceso de certificación (8 etapas)**. |
| `texto/Calidad_Resumen-catedra.txt` | Texto extraído del docx. | |
| `web/Nextech_CMMI.md` | https://nextech.pe/que-es-cmmi-y-para-que-sirve/ | Qué es CMMI, origen (SEI → CMMI Institute), modelo ≠ proceso (maqueta), propósito, **área de proceso**. |
| `web/TestingIT_Auditoria-de-software.md` | https://www.testingit.com.mx/blog/auditoria-software | Auditoría de software: definición, objetivos, interna/externa, **9 pasos**, qué se revisa, normas (27001, 25010, IEEE 730), SAST/DAST. |

## Mapa de conceptos
1. **Gestión de calidad:** asegurar que el producto cumpla requisitos, expectativas y estándares. Se divide en **planificación**, **aseguramiento (QA)** y **control (QC)**.
2. **Planificación:** qué estándares y cómo alcanzarlos (requisitos de calidad, normas, métricas, pruebas, riesgos).
3. **QA — preventivo, sobre el proceso:** ¿usamos bien los procesos? (revisiones, auditorías, capacitación, mejora continua).
4. **QC — detectivo, sobre el producto:** ¿el producto cumple? (pruebas, inspección, registro y corrección de defectos).
5. **Normas ISO:** 9000 (fundamentos y vocabulario) · **9001** (requisitos para certificar un SGC) · **12207** (procesos del ciclo de vida del software) · **25010** (calidad de producto: adecuación funcional, eficiencia, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad, portabilidad).
6. **CMMI:** modelo de madurez de procesos; niveles **1 Inicial · 2 Gestionado · 3 Definido · 4 Gestionado cuantitativamente · 5 Optimizado**; área de proceso.
7. **Pruebas:** objetivo = encontrar defectos, no demostrar que no hay.
   - Por nivel: **unitarias → integración → sistema → aceptación**.
   - Por objetivo: **funcionales** / **no funcionales** (rendimiento, seguridad, usabilidad, disponibilidad, escalabilidad).
   - Otras: regresión, rendimiento, carga, estrés, seguridad, usabilidad.
   - **Caja negra** (entrada → salida, sin ver el código) vs. **caja blanca** (código, condiciones, bucles, caminos, cobertura).
8. **Auditoría:** evaluación **sistemática, independiente y documentada** para obtener evidencia de cumplimiento.
   - Interna / externa; **1.ª parte** (propia), **2.ª parte** (cliente → proveedor), **3.ª parte** (organismo independiente, certificación).
   - Auditoría de software (web): 9 pasos, SAST/DAST, severidad de hallazgos.
9. **Certificación (8 etapas):** preparación → implementación → auditoría interna → revisión y corrección → auditoría de certificación (etapa 1 documental, etapa 2 implementación) → decisión → auditorías de seguimiento → recertificación.

## Observaciones
- El docx salta de la sección **9 a la 11** (no hay sección 10). No falta contenido aparente, es un error de numeración.
- La web de CMMI **no trae los niveles**: se toman del docx.
- La web de auditoría es de una empresa de testing (sesgo comercial; cifras no verificadas). Para examen priorizar las definiciones del docx.
- Conexión con tema 04: ISO 25010 ↔ requisitos no funcionales / atributos de calidad de la ERS.

## Ideas para practicar
- QA vs. QC: clasificar actividades (revisar que se cumpla el code review → QA; ejecutar tests → QC).
- Ordenar los niveles CMMI / asociar nivel ↔ característica.
- Asociar norma ISO ↔ para qué sirve.
- Escenario → tipo de prueba (muchos usuarios simultáneos → carga; más allá del límite → estrés; después de un cambio → regresión).
- Tipo de auditoría según quién audita a quién.
- Ordenar las etapas de la certificación.
