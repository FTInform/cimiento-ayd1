# 05 · Análisis estructurado: Diagramas de Flujo de Datos (DFD)

## Fuentes
| Archivo | Qué es | Qué aporta |
|---|---|---|
| `originales/IBM_DFD_pagina-guardada/IBM_Que-es-un-DFD.html` | Página web guardada (link de IBM). La carpeta `¿Qué es un diagrama..._files` conserva su nombre original porque el HTML la referencia. | Imágenes de los **símbolos** (Yourdon/Coad vs. Gane/Sarson) y ejemplos de DFD **lógico** y **físico**. |
| `texto/IBM_DFD_articulo.txt` | Texto del artículo, limpio (sin menús ni publicidad). | |
| `web/IBM_DFD.md` | **Apunte estructurado** del artículo. | Definición, historia, importancia, 4 componentes, notaciones, tipos, niveles, 7 reglas, preguntas. |
| Link: https://www.ibm.com/es-es/think/topics/data-flow-diagram | | |

## Mapa de conceptos
- **DFD:** representación visual del flujo de datos en un sistema/proceso.
- **Historia:** Constantine y Yourdon (1970s, *Structured Design*); DeMarco, Gane y Sarson estandarizan notación; desde UML (1990s) son complementarios.
- **4 componentes:** entidad externa · proceso · almacén de datos · flujo de datos.
- **2 notaciones:** Yourdon/Coad (proceso = círculo, almacén = líneas paralelas) · Gane/Sarson (proceso = rectángulo redondeado, almacén = rectángulo abierto).
- **2 tipos:** lógico (qué) · físico (cómo, implementación).
- **Niveles:** 0 = **diagrama de contexto** (un solo proceso) → 1 → 2 → 3 (raro).
- **7 reglas** de construcción (etiquetas, entrada/salida obligatorias, no conectar almacén ↔ entidad, no cruzar flujos).

## Relación con otros temas
- IEEE 830 (tema 04) menciona que en 1983 las funciones se expresaban como **jerarquía funcional en paralelo con los DFD** del análisis estructurado.
- La tesis LEL (tema 04) compara **eventos** del análisis estructurado (McMenamin y Palmer) con casos de uso.

## Observaciones
- **Material escaso:** una sola fuente (web de IBM, divulgativa). Si en la cursada se pide **diccionario de datos**, **especificación de procesos** o **balanceo entre niveles**, no está cubierto acá.

## Ideas para practicar
- Identificar el símbolo → componente (con las imágenes de la página guardada).
- V/F sobre las reglas ("una entidad externa puede escribir directo en un almacén" → F).
- Ejercicio: armar el diagrama de contexto de un caso (biblioteca, kiosco, turnos médicos).
