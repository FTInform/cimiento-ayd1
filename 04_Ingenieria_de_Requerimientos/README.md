# 04 · Ingeniería de requerimientos (IR)

Es el tema con **más material** (5 archivos + 1 link).

## Fuentes
| Archivo | Qué es | Qué aporta |
|---|---|---|
| `originales/IR_Clase.pptx` | Diapositivas de clase (6 diap.). | Definición IEEE de requisito, tipos, definición de IR, 4 actividades, 3 herramientas. **Es un resumen del apunte de cátedra.** |
| `originales/IR_Apunte-catedra.pdf` | Apunte de cátedra (≈ texto de EcuRed). | Definición IEEE, **requisitos de usuario vs. sistema**, **funcionales vs. no funcionales** (rendimiento, seguridad, calidad), importancia (6 beneficios), 4 actividades, herramientas. |
| `originales/IR_Sommerville-cap5_Requerimientos-del-software.pdf` | Diapositivas del cap. 5 de Sommerville (6.ª ed.). | Niveles (usuario / sistema / especificación de diseño) y sus **lectores**, **funcionales / no funcionales / del dominio**, **clasificación de no funcionales** (producto, organizacionales, externos), **métricas**, pautas de redacción, notaciones alternativas, **PDL**, interfaces, estructura del documento. |
| `originales/IR_Tesis-LEL_cap2_Proceso-y-tecnicas.pdf` | Cap. 2 de una tesis ("Herramienta para implementar LEL y Escenarios"). | Definiciones de IR según **IEEE, Zave, Boehm, Loucopoulos, Leite**; proceso de **Pressman (5 tareas)**; método **CORE (7 etapas)**; proceso de **Loucopoulos** (elicitación → especificación → validación); áreas de problemas; ciclos de vida; **técnicas de elicitación** (entrevistas, brainstorming, casos de uso, JAD) con ventajas/desventajas. |
| `originales/IR_IEEE830_Plantilla-ERS.pdf` | Plantilla del estándar **IEEE 830-1998** en castellano. | Estructura de la **ERS** (secciones 1-4) y **características de un buen requisito** (correcto, no ambiguo, completo, consistente, clasificado, verificable, modificable, trazable). |
| `web/EcuRed_Ingenieria-de-requisitos.md` | Apunte del link EcuRed. | Igual al apunte de cátedra **+ tabla de técnicas por actividad**. |
| `texto/*.txt` | Texto extraído de todos los anteriores. | |

## Mapa de conceptos (subtemas)
1. **Requisito — definición IEEE** (3 acepciones: condición para resolver un problema · condición para cumplir un contrato/estándar · su representación documentada).
2. **Definiciones de IR** por autor (IEEE, Zave, Boehm, Loucopoulos, Leite) y la de la cátedra.
3. **Tipos de requisitos**
   - Usuario vs. sistema (y especificación de diseño) + quién lee cada uno.
   - Funcionales vs. no funcionales vs. **del dominio**.
   - No funcionales: **producto** (eficiencia: desempeño/espacio, fiabilidad, portabilidad, usabilidad) · **organizacionales** (entrega, implementación, estándares) · **externos** (interoperabilidad, éticos, legislativos: privacidad, seguridad).
   - Métricas: rapidez (transacciones/s, tiempo de respuesta), tamaño (KB), fiabilidad (MTBF, disponibilidad), robustez, portabilidad.
   - Meta vs. requisito **verificable** (ejemplo de los controladores con 2 h de capacitación).
4. **Importancia de la IR** (6 beneficios).
5. **Proceso / actividades**
   - Cátedra: **extracción → análisis → especificación → validación**.
   - Pressman: reconocimiento del problema → evaluación y síntesis → modelización → especificación → revisión.
   - Loucopoulos: elicitación → especificación → validación.
   - **CORE** (7 etapas): definición del problema → estructuración de puntos de vista → colección tabular → estructuración de datos → modelado individual → modelado combinado → análisis de restricciones.
6. **Problemas** al especificar (5 factores: mala comunicación, técnicas inadecuadas, poco tiempo, no evaluar alternativas, cambios).
7. **Técnicas de elicitación**
   - **Entrevistas:** preparación (estudiar dominio, elegir personas top-down, objetivo, planificar) → realización (apertura, desarrollo ≤ 2 h con **20 % entrevistador / 80 % entrevistado**, terminación) → análisis. Preguntas abiertas/cerradas.
   - **Brainstorming:** 4-10 participantes; fases preparación → generación (sin críticas, muchas ideas, combinar) → consolidación (revisar, descartar, priorizar) → documentación.
   - **Casos de uso:** Jacobson / UML; actor; sistema como caja negra; diferencia con **eventos** (McMenamin y Palmer).
   - **JAD** (IBM, 1977): reuniones grupales de 2-4 días; 4 principios.
   - Grabaciones, observación, prototipos, cuestionarios, etc. (tabla de EcuRed).
   - Cuadro de ventajas/desventajas por técnica.
8. **Redacción y notación:** pautas (formato estándar, lenguaje consistente, resaltar, evitar jerga), lenguaje natural estructurado, PDL, notaciones gráficas, especificaciones matemáticas; info de una forma estándar (función, entradas, salidas, precondición/postcondición, efectos colaterales).
9. **Documento de requerimientos / ERS (IEEE 830)**
   - 1 Introducción (propósito, ámbito, definiciones, referencias, visión general) · 2 Descripción general (perspectiva, funciones, características de usuarios, restricciones, suposiciones y dependencias, requisitos futuros) · 3 Requisitos específicos (interfaces externas, funciones, rendimiento, restricciones de diseño, atributos, otros) · 4 Apéndices.
   - Características de una buena ERS: **correcta, no ambigua, completa, consistente, clasificada, verificable, modificable, trazable**.
   - Formas de organizar las funciones: por tipo de usuario, objetos, objetivos, estímulos, jerarquía funcional.
   - Usuarios del documento: clientes, administradores, ingenieros de sistema, de pruebas, de mantenimiento.

## Observaciones
- **Duplicados:** `IR_Clase.pptx` ⊂ `IR_Apunte-catedra.pdf` ≈ EcuRed. Para la página alcanza con uno; el pptx sirve como "lo que dio el profe en clase".
- **Terminología:** se usa "requisito" y "requerimiento" como sinónimos; "extracción" = "elicitación" = "captura".
- La tesis LEL repite la parte de **ciclos de vida** (cascada, espiral, prototipado evolutivo) → se referencia también desde el tema 02.
- El PDF de Sommerville son diapositivas a dos columnas: el texto extraído sale intercalado; para estudiar conviene el PDF.
- El texto del IEEE 830 tenía tildes rotas (LaTeX) y se corrigió automáticamente; puede quedar algún error menor.

## Ideas para practicar
- Clasificar requisitos: ¿funcional o no funcional? ¿producto, organizacional o externo?
- Detectar requisitos ambiguos / no verificables y reescribirlos.
- Ordenar las secciones de la ERS IEEE 830.
- Ordenar las fases de la entrevista y del brainstorming.
- Asociar técnica → actividad de la IR.
- Asociar autor → definición de IR.
