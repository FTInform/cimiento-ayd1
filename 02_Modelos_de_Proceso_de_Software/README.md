# 02 · Modelos de proceso / Paradigmas de desarrollo de software

## Fuentes
Solo capturas de pantalla de **dos sitios web distintos** (sin URL guardada). Se transcribe el contenido abajo para no depender de las imágenes.

| Archivo | Fuente | Modelo |
|---|---|---|
| `capturas/A1_cascada.png` | Sitio A — "Paradigmas de desarrollo de Software" (3 modelos, con enfoque en riesgo) | Cascada (Fig. 4.1) |
| `capturas/A2_espiral.png` | Sitio A | Espiral (Fig. 4.2) |
| `capturas/A3_prototipos.png` | Sitio A | Prototipos (Fig. 4.3) |
| `capturas/B1_cascada.png` | Sitio B — "5 paradigmas para desarrollo de software" (fondo negro) | Cascada |
| `capturas/B2_construccion-de-prototipo.png` | Sitio B | Construcción de prototipo |
| `capturas/B3_espiral.png` | Sitio B | Espiral |
| `capturas/B4_transformacion-formal.png` | Sitio B | Transformación formal |
| `capturas/B5_orientado-a-reutilizacion.png` | Sitio B | Orientado a la reutilización |

**Complemento:** `../04_Ingenieria_de_Requerimientos/originales/IR_Tesis-LEL_cap2_Proceso-y-tecnicas.pdf` (pág. 14-15) describe **cascada** (Royce 1970), **espiral de Boehm** (1988) y **prototipado evolutivo** con sus etapas.

## Transcripción / contenido

### Cascada (lineal secuencial)
- Sitio A: desarrolla **secuencialmente** las etapas; es **poco flexible** y obliga a sucesivas iteraciones para llegar a una solución satisfactoria.
- Sitio B: modelo **clásico**, también llamado **lineal secuencial**: análisis de requerimientos → diseño → implementación → integración → pruebas. En la práctica las etapas no se ejecutan en secuencia estricta.
- Etapas del diagrama (A): Ingeniería y análisis del sistema → Análisis de requisitos → Diseño → Codificación → Pruebas → Mantenimiento (con flechas de retorno).
- Etapas del diagrama (B): Requerimientos del sistema → Requerimientos del software → Diseño preliminar y detallado → Codificación y depuración → Test y pruebas previas a la operación → Operación y mantenimiento.
- Tesis LEL: original de **Royce (1970)**; refinamientos de Boehm (1981), Sommerville (1985). Fases lineales que **permiten iterar al estado anterior**.

### Espiral
- Sitio A: a diferencia de cascada, **planifica cada ciclo en función de un objetivo** y del **análisis de riesgo** de las alternativas. Gran capacidad de responder a **cambios en los requisitos** en cualquier etapa; el riesgo tiene rol central en las decisiones → acota **costos y duración**.
- Sitio B: reconoce la necesidad de pasar **más de una vez** por análisis → diseño → implementación → pruebas para: eliminar riesgos, construir una versión parcial para obtener **retroalimentación del cliente**, y evitar integrar todo el código de una sola vez.
- **4 cuadrantes:** Determinar objetivos → Análisis del riesgo → Desarrollar y probar → Planificación.
- Tesis LEL: propuesto por **Boehm en 1988** para superar la cascada. Dimensión **radial = costo acumulado**; dimensión **angular = progreso**. Ciclos internos = análisis y prototipado; externos = modelo clásico.

### Prototipos
- Sitio A: define objetivos globales y luego **refina con el cliente** los requisitos específicos. Se crea un **prototipo rápido** y se itera según la retroalimentación. Muy útil cuando **el cliente no tiene claro lo que necesita**; reduce riesgo de cambios tardíos. **Riesgo:** que el cliente no quiera involucrarse.
- Sitio B: el cliente define objetivos generales pero no los detalles de entrada, proceso o salida; o el desarrollador duda de un algoritmo, del SO o de la interacción hombre-máquina.
- **Ciclo (B):** Comunicación → Plan rápido → Modelado/diseño rápido → Construcción del prototipo → Desarrollo, entrega y retroalimentación → (vuelve).
- Tesis LEL (prototipado **evolutivo**): versión temprana con funcionalidad reducida que crece por refinamientos sucesivos hasta el sistema final. Etapas: análisis de req. del sistema → análisis de req. del software → diseño/desarrollo/implementación del prototipo → prueba → refinamiento iterativo → refinamiento de especificaciones → diseño e implementación del sistema final → operación y mantenimiento.

### Transformación formal (solo B)
- Basado en una **especificación formal** del sistema con **notación matemática**, y una serie de **transformaciones** de esa especificación hasta obtener el programa.
- Diagrama: requerimientos del sistema → especificación formal → transformaciones 1..N (con registro formal de desarrollo) → test → sistema entregado.

### Orientado a la reutilización (solo B)
- Define los **roles** que participan en identificar qué elementos del software son **reutilizables**; cada rol define los elementos reutilizables según sus actividades.
- Diagrama: métodos para reuso de ventajas existentes ↔ repositorio/catálogo (base de datos de reuso) ↔ métodos para nuevo reuso.

## Observaciones
- **Hueco de material:** no hay texto académico propio de este tema (solo capturas de webs). Si la cátedra usa Pressman/Sommerville, conviene sumar el capítulo correspondiente.
- El sitio A muestra **3 modelos**, el B **5**: la lista "oficial" para estudiar sería la de B (cascada, prototipo, espiral, transformación formal, reutilización).
- Relación con otros temas: los **ágiles** (tema 03) aparecen como respuesta a la rigidez de cascada.

## Ideas para practicar
- Identificar el modelo a partir del diagrama (imagen → nombre).
- Ordenar las fases de cascada y los cuadrantes del espiral.
- Elegir el modelo adecuado para un escenario ("cliente no sabe lo que quiere" → prototipos; "alto riesgo" → espiral).
