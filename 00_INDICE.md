# Análisis y Diseño de Sistemas I — Índice del material

Material organizado por tema. Cada carpeta tiene un `README.md` con: fuentes, mapa de conceptos, observaciones e ideas de práctica.

## Estructura
```
00_INDICE.md
01_Teoria_General_de_Sistemas/        originales/ (2 PDF)  texto/
02_Modelos_de_Proceso_de_Software/    capturas/ (8 PNG)
03_Metodologias_Agiles/               originales/ (pptx + PDF)  texto/  imagenes/ (XP, Scrum)
04_Ingenieria_de_Requerimientos/      originales/ (pptx + 4 PDF)  texto/  web/ (EcuRed)
05_Analisis_Estructurado_DFD/         originales/ (página IBM guardada)  texto/  web/ (apunte)
06_Orientacion_a_Objetos/             web/ (Invid + IBM POO)
07_Gestion_de_Calidad_y_Auditoria/    originales/ (docx)  texto/  web/ (CMMI + auditoría)
08_Principios_y_Patrones_de_Diseno/   originales/ (2 PDF: EHU + UCM)  texto/ (2 PDF + transcripción del video MitoCode)
```
- `originales/` → archivos fuente renombrados (no se modificó su contenido).
- `texto/` → texto extraído (UTF-8) de cada original, listo para procesar.
- `web/` → apuntes en markdown extraídos de los links (para no tener que volver a consultarlos).

## Resumen por tema
| # | Tema | Fuentes | Volumen | Estado del material |
|---|---|---|---|---|
| 01 | Teoría General de Sistemas | 2 papers (Arnold-Osorio 1998, Flórez-Thomas 1993) | Alto (~95 KB de texto) | ✅ Completo. Glosario largo, ideal para flashcards. |
| 02 | Modelos de proceso (paradigmas) | 8 capturas de 2 webs + parte de la tesis LEL | Bajo | ⚠️ Solo capturas; transcriptas en el README. Falta un texto académico. |
| 03 | Metodologías ágiles | Clase (pptx) + apunte (PDF) + 2 diagramas | Medio | ⚠️ El PDF trae unos "12 principios" que **no** son los oficiales. |
| 04 | Ingeniería de requerimientos | Clase + apunte cátedra + Sommerville cap. 5 + tesis LEL + IEEE 830 + EcuRed | **Muy alto** | ✅ Completo, con duplicados (clase ⊂ apunte ≈ EcuRed). |
| 05 | Análisis estructurado / DFD | Web IBM (guardada) | Bajo | ⚠️ Una sola fuente divulgativa. |
| 06 | Orientación a objetos | Webs Invid + IBM Docs | Medio-bajo | ⚠️ Sin UML ni definición explícita de abstracción. |
| 07 | Gestión de calidad y auditoría | Resumen cátedra (docx) + webs CMMI y auditoría | Medio-alto | ✅ El docx es completo; las webs complementan. |
| 08 | Principios y patrones de diseño (Unidad 5) | Diapositivas EHU (82) + diapositivas Pavón, UCM 2004 (107) + video MitoCode (introducción) | Alto | ⚠️ Patrones muy bien cubiertos (Singleton, Proxy, Factory, Abstract Factory, Builder, Adapter, Bridge, Composite, Decorator, Facade, Observer, Strategy, Template, Iterator). **Memento, Prototipo y antipatrón: solo definiciones. Testeabilidad y cohesión: sin material.** Escalabilidad, flexibilidad, portabilidad, descomposición y acoplamiento solo como consecuencias. Sin UML (no entra). |

## Links procesados
| Link | Tema | Archivo |
|---|---|---|
| https://www.ecured.cu/Ingenier%C3%ADa_de_requisitos | 04 | `04_.../web/EcuRed_Ingenieria-de-requisitos.md` |
| https://www.ibm.com/es-es/think/topics/data-flow-diagram | 05 | `05_.../web/IBM_DFD.md` (+ página guardada) |
| https://invidgroup.com/que-es-el-diseno-orientado-a-objetos-y-como-puede-crear-un-gran-software/ | 06 | `06_.../web/Invid_Diseno-orientado-a-objetos.md` |
| https://www.ibm.com/docs/es/spss-modeler/saas?topic=language-object-oriented-programming | 06 | `06_.../web/IBM_POO-Python.md` |
| https://nextech.pe/que-es-cmmi-y-para-que-sirve/ | 07 | `07_.../web/Nextech_CMMI.md` |
| https://www.testingit.com.mx/blog/auditoria-software | 07 | `07_.../web/TestingIT_Auditoria-de-software.md` |
| https://www.youtube.com/watch?v=cwfuydUHZ7o | 08 | `08_.../texto/video_MitoCode_patrones_1_introduccion.txt` (transcripción automática de YouTube; tiene errores de reconocimiento, ver el README) |
| http://siul02.si.ehu.es/~alfredo/iso/06Patrones.pdf | 08 | `08_.../originales/EHU_Patrones_de_Diseno.pdf` (+ `texto/`). **Bajado de una copia de archive.org**: el sitio original ya no responde. |
| https://www.fdi.ucm.es/profesor/jpavon/poo/2.14pdoo.pdf | 08 | `08_.../originales/UCM_Pavon_Patrones_de_creacion.pdf` (+ `texto/`). **Bajado de una copia de archive.org**: el sitio original ya no responde. |

## Renombres (nombre original → nuevo)
| Original | Nuevo |
|---|---|
| `10100306.pdf` | `01_.../originales/TGS_Arnold-Osorio_1998_Conceptos-basicos.pdf` |
| `Dialnet-LaTeoriaGeneralDeSistemas-6581658.pdf` | `01_.../originales/TGS_Florez-Thomas_1993_Dialnet.pdf` |
| `Captura de pantalla 2026-12-07 082351.png` | `02_.../capturas/A1_cascada.png` |
| `Captura de pantalla 2026-12-07 082417.png` | `02_.../capturas/A2_espiral.png` |
| `Captura de pantalla 2026-12-07 082435.png` | `02_.../capturas/A3_prototipos.png` |
| `Captura de pantalla 2026-12-07 082510.png` | `02_.../capturas/B1_cascada.png` |
| `Captura de pantalla 2026-12-07 082523.png` | `02_.../capturas/B2_construccion-de-prototipo.png` |
| `Captura de pantalla 2026-12-07 082539.png` | `02_.../capturas/B3_espiral.png` |
| `Captura de pantalla 2026-12-07 082555.png` | `02_.../capturas/B4_transformacion-formal.png` |
| `Captura de pantalla 2026-12-07 082609.png` | `02_.../capturas/B5_orientado-a-reutilizacion.png` |
| `Metodologias Agiles.pptx` | `03_.../originales/Agiles_Clase_Terreni.pptx` |
| `Metodologías ágiles.pdf` | `03_.../originales/Agiles_Apunte.pdf` |
| `Ingenieria de requisitos.pptx` | `04_.../originales/IR_Clase.pptx` |
| `Ingeniería de requerimientos.pdf` | `04_.../originales/IR_Apunte-catedra.pdf` |
| `2_-_Ingeniería_de_requerimientos.pdf` | `04_.../originales/IR_Tesis-LEL_cap2_Proceso-y-tecnicas.pdf` |
| `Requerimientos_del_software.pdf` | `04_.../originales/IR_Sommerville-cap5_Requerimientos-del-software.pdf` |
| `ieee830.pdf` | `04_.../originales/IR_IEEE830_Plantilla-ERS.pdf` |
| `¿Qué es un diagrama de flujo de datos (DFD)_.html` (+ carpeta `_files`) | `05_.../originales/IBM_DFD_pagina-guardada/IBM_Que-es-un-DFD.html` (la carpeta `_files` mantiene su nombre) |
| `Resumen AyD1 - Gestion de Calidad.docx` | `07_.../originales/Calidad_Resumen-catedra.docx` |
| `06Patrones.pdf` (link EHU) | `08_.../originales/EHU_Patrones_de_Diseno.pdf` |
| `2.14pdoo.pdf` (link UCM) | `08_.../originales/UCM_Pavon_Patrones_de_creacion.pdf` |

## Análisis general

### Conexiones entre temas
- **TGS → todo lo demás:** conceptos de sistema, entrada/salida, frontera, subsistema y caja negra reaparecen en DFD (entidades externas, niveles) y en casos de uso (sistema como caja negra).
- **Modelos de proceso ↔ Ágiles:** los ágiles reaccionan a la rigidez de cascada; espiral y prototipos son iterativos como los ágiles.
- **Requerimientos ↔ DFD ↔ OO:** IEEE 830 menciona DFD y organización "por objetos"; la tesis LEL contrasta eventos (análisis estructurado) con casos de uso (UML/OO).
- **Requerimientos ↔ Calidad:** requisitos no funcionales y atributos de la ERS ↔ ISO 25010; "verificable" ↔ pruebas; validación de requisitos ↔ QA.
- **OO ↔ Patrones:** los patrones se apoyan en herencia, polimorfismo e interfaces; casi todos prefieren composición a herencia.
- **Patrones ↔ Calidad / Modelos de proceso:** flexibilidad, portabilidad y mantenibilidad ↔ ISO 25010; reúso de diseños ↔ modelo orientado a la reutilización.

### Duplicados y superposiciones
- `IR_Clase.pptx` ⊂ `IR_Apunte-catedra.pdf` ≈ EcuRed (mismo texto).
- Cascada / espiral / prototipos aparecen en las capturas **y** en la tesis LEL.
- CMMI aparece en el docx (niveles) **y** en Nextech (concepto).
- Auditoría aparece en el docx (tipos, certificación) **y** en Testing IT (auditoría de software, 9 pasos).
- Patrones: Singleton, Factory Method, Adapter, Composite y Facade están en **las dos** diapositivas (EHU y Pavón); Observer, Strategy e Iterator se desarrollan en la EHU; Proxy, Bridge, Decorator, Abstract Factory, Builder y Template Method solo en Pavón.

### Inconsistencias a tener en cuenta
- **Ágiles:** los "12 principios" del PDF no coinciden con los del Manifiesto (la clase sí tiene los oficiales).
- **Calidad:** el docx salta de la sección 9 a la 11.
- **TGS:** entropía/negentropía se explican distinto en cada paper.
- "Requisito" = "requerimiento"; "extracción" = "elicitación".
- **Patrones:** el "Factory Method" de la EHU es una clase fábrica con `create(tipo)`, el de Pavón es el del GoF (deciden las subclases); Pavón (diap. 23) invierte el ámbito clase/objeto de los creacionales; Singleton `final` (EHU) vs. heredable (Pavón); MVC como patrón de diseño (Pavón) o de arquitectura (video).

### Huecos (temas que podrían faltar)
- Modelos de proceso: sin texto académico propio.
- DFD: sin diccionario de datos ni balanceo de niveles.
- OO: sin UML (diagrama de clases/secuencia) ni abstracción definida.
- Casos de uso: se mencionan, pero sin diagrama ni plantilla.
- Patrones (Unidad 5): **testeabilidad** y **cohesión** sin material; **Memento**, **Prototipo** y **antipatrón** solo con una definición; escalabilidad, descomposición, flexibilidad y portabilidad aparecen como consecuencias, sin definirse.

## La página
Ya está construida en `pagina/` (ver `pagina/README.md`). Cada tema es un archivo `pagina/datos/NN-tema.js` con el formato de `pagina/DATOS.md`. Plan y decisiones: `00_PLAN_PAGINA.md`; qué falta del programa: `00_PLANIFICACION_VS_MATERIAL.md`; ruta de estudio y rangos (propuesta): `00_PLAN_ROADMAP_RANGOS.md`.
