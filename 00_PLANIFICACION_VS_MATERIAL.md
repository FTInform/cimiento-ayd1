# Planificación 2026 vs. material vs. página

Fuente: `00_Planificacion/Planificacion_2026_AyD-I.docx` (texto en `00_Planificacion/texto/`). Profesora: Luciana Terreni. Según la profe, **entra todo salvo UML**, así que la Unidad 4 queda afuera.

Referencias: ✅ cubierto · 🟡 parcial · ❌ falta material · ⛔ no entra

## Unidad 1 · Paradigmas de desarrollo de sistemas (abril)

| Contenido del programa | Material | Página |
|---|---|---|
| Teoría general de sistemas: elementos, límites, contexto, homeostasis | ✅ Arnold y Osorio, Flórez y Thomas | ✅ Tema 1 |
| Definición de sistema, **sistema de información** y **software**: diferencias | 🟡 se menciona, sin una definición que compare los tres | 🟡 |
| **Proyectos de organización formal e informal** | ❌ | ❌ |
| Paradigmas: cascada, espiral, prototipo | ✅ capturas + tesis LEL | ✅ Tema 2 |
| Metodologías ágiles: Scrum, programación extrema (XP) | ✅ apunte + clase | ✅ Tema 3 |
| **Crystal** | ❌ | ❌ |
| Diseño **estructurado, orientado a objetos y orientado a eventos**: características y aplicaciones | 🟡 hay OO (IBM, Invid) y algo de estructurado; **orientado a eventos, nada** | 🟡 Tema 6 (solo OO) |

## Unidad 2 · Ingeniería de requerimientos (abril-mayo)

| Contenido del programa | Material | Página |
|---|---|---|
| Concepto, tipos, funcionales y no funcionales | ✅ Sommerville, apunte, clase | ✅ Tema 4 |
| Documento de requerimientos | ✅ plantilla IEEE 830 | ✅ |
| **Casos de uso** | 🟡 aparecen como técnica (tesis LEL, EcuRed). Como el diagrama es UML, conviene confirmar si se pide el caso de uso **escrito** (texto). | 🟡 |
| Proceso: elicitación, especificación, validación | ✅ | ✅ |
| Determinación y registro de requerimientos en un **caso de estudio** | es práctica | ➕ se suma un caso integrador |

## Unidad 3 · Diseño estructurado (mayo-junio)

| Contenido del programa | Material | Página |
|---|---|---|
| Eventos, procesos, flujos | 🟡 procesos y flujos sí; eventos poco | 🟡 |
| Diagramas de flujo de datos, diagrama de contexto, desagregación por niveles | ✅ IBM + resumen (los niveles, básicos) | ✅ Tema 5 |
| **Especificación de procesos** | ❌ | ❌ |
| **Diagrama de estructura y especificación de módulos** | ❌ | ❌ |
| **Diccionario de datos** | ❌ | ❌ (solo una caja «fuera del material») |
| Diseño estructurado sobre un **caso de estudio** | es práctica | ➕ se suma un caso integrador |

## Unidad 4 · Diseño orientado a objetos (agosto-octubre)

⛔ **UML no entra** (lo confirmó la profe): casos de uso como diagrama, clases, objetos, estados, secuencia, colaboración, componentes y despliegue.

## Unidad 5 · Principios y patrones de diseño (octubre)

Material del campus en `08_Principios_y_Patrones_de_Diseno/`: PDF de la EHU (*Patrones de diseño*), PDF de Pavón (UCM, *Patrones de diseño orientado a objetos*) y el video de introducción de MitoCode. En la página es el **Tema 8**.

| Contenido del programa | Material | Página |
|---|---|---|
| Patrones creacionales, estructurales y de comportamiento | ✅ EHU + Pavón + video | ✅ Tema 8 |
| **Singleton** | ✅ EHU y Pavón, con código | ✅ |
| **Proxy** | ✅ Pavón (tipos, participantes, consecuencias) | ✅ |
| **Prototipo** | 🟡 solo menciones (Pavón, tabla de la EHU, `clone()`) | 🟡 lo que no está, marcado *fuera del material* |
| **Memento** | 🟡 una línea en Pavón y el nombre en la tabla de la EHU | 🟡 desarrollado como *fuera del material* (definición del GoF) |
| **Antipatrón** | 🟡 una frase en el video | 🟡 *fuera del material* |
| Testeabilidad, cohesión | ❌ | 🟡 *fuera del material* (definiciones estándar) |
| Acoplamiento, escalabilidad, flexibilidad, portabilidad, descomposición, reúso | 🟡 aparecen como consecuencias de los patrones, sin definir | 🟡 lo que no está, *fuera del material* |

## Lo que está en el material pero no en el programa

- **Gestión de calidad y auditoría** (Tema 7): hay un resumen de cátedra, pero el programa no la nombra. Puede ser un tema de la integración de noviembre o anticipo de *Auditoría de sistemas*, que es correlativa. Conviene preguntar si entra.

## Bibliografía del programa

- Pressman, R. (1997). *Ingeniería de Software*. Prentice Hall.
- Kendall, K. y Kendall, J. (2005). *Análisis y diseño de sistemas*. Pearson.
- Booch, Rumbaugh, Jacobson (2000). *UML: el lenguaje unificado de modelado*. Es de UML, así que queda afuera.

## Material para buscar (por prioridad)

| Hueco | Dónde buscar |
|---|---|
| U5 · Memento, Prototipo, antipatrón y atributos de diseño (cohesión, testeabilidad…) más desarrollados | Pressman (diseño: modularidad, independencia funcional); preguntar a la profe qué profundidad pide, porque el campus casi no los trata |
| U3 · diccionario de datos, especificación de procesos (español estructurado, tablas y árboles de decisión), diagrama de estructura | Kendall y Kendall (caps. de DFD y diccionario de datos); Pressman (diseño estructurado) |
| U1 · Crystal | Fuentes sobre Crystal Clear (Cockburn); apuntes del aula virtual |
| U1 · diseño orientado a eventos; estructurado vs. OO vs. eventos | Kendall y Kendall; apuntes |
| U1 · sistema vs. sistema de información vs. software; organización formal e informal | Kendall y Kendall (cap. 1-2); apuntes de TGS |

Si tenés acceso al **aula virtual (Sedes On Line)** o a los PDF de Pressman o Kendall, es la mejor fuente porque es lo que usa la cátedra.
