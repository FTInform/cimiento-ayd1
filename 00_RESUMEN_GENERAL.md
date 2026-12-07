# Análisis y Diseño de Sistemas I — Resumen general

> Todo sale del material de la cátedra y de los links que se procesaron (ver `00_INDICE.md`). Lo que viene de otra fuente o es una aclaración propia está marcado con **[fuera del material]**.
>
> Formato de cada tema: **En pocas palabras** → **Ideas clave** → **Para memorizar** → **Ojo** (errores típicos).

---

## Mapa de la materia

```
TGS (qué es un sistema)
  └─► Modelos de proceso (cómo se organiza el desarrollo)
        ├─► Metodologías ágiles (la respuesta flexible a la cascada)
        └─► Ingeniería de requerimientos (qué tiene que hacer el sistema)
              ├─► Análisis estructurado / DFD (cómo fluyen los datos)
              └─► Orientación a objetos (con qué piezas se construye)
                    ├─► Principios y patrones de diseño (cómo se arman esas piezas para que aguanten el cambio)
                    └─► Gestión de calidad y auditoría (cómo se asegura que esté bien)
```

---

## 1. Teoría General de Sistemas (TGS)

### En pocas palabras
La **TGS (Teoría General de Sistemas)** es una forma de estudiar la realidad mirando el **todo** y las **relaciones** entre sus partes, en lugar de estudiar cada parte aislada. Un **sistema** es un conjunto de elementos que **interactúan de forma organizada** y forman una **unidad** con un fin. La TGS propone estudiar la realidad **como totalidades** y no desarmándola en partes aisladas: lo importante son las **relaciones** entre las partes. La frase que la resume: **"el todo es más que la suma de las partes"** (Aristóteles).

### Ideas clave
**Origen**
- La propone el biólogo **Ludwig von Bertalanffy** (1901-1972). Quería integrar ciencias naturales y sociales.
- **1954:** se funda la *Society for General Systems Research*.
- Surge contra el enfoque **analítico-reduccionista** (estudiar el objeto aislado). Su principio clave es la **totalidad orgánica**.
- De ella derivan la **cibernética** (Wiener), la **teoría de la información** (Shannon y Weaver) y la **dinámica de sistemas** (Forrester).

**Objetivos originales de la TGS**
1. Desarrollar una **terminología general** para describir sistemas.
2. Desarrollar **leyes** aplicables a todos los sistemas.
3. **Formalizar matemáticamente** esas leyes.

**Dos formas de mirar un sistema** (complementarias)
- **Todo / partes:** importa la interdependencia de los elementos y su orden.
- **Sistema / ambiente:** importan las **entradas y salidas** y la frontera.

**Clasificaciones de sistemas**
| Criterio | Tipos |
|---|---|
| Entitividad | **Reales** (existen sin el observador), **ideales** (lógica, matemática), **modelos** (abstracciones de la realidad) |
| Origen | **Naturales** / **artificiales** |
| Relación con el ambiente | **Abiertos** (intercambian energía, materia, información) / **cerrados** (no intercambian) |
| Materialidad | **Físicos** (tangibles) / **abstractos** (ideas) |
| Comportamiento | **Deterministas** (predecibles) / **probabilísticos** |
| Complejidad | **Simples** → **complejos** |
| Gobierno | **Gobernados** (dirigidos desde afuera) / **autogobernados** (se corrigen solos → cibernética) |

**Conceptos fundamentales**
- **Interacción:** las relaciones son de ida y vuelta; si cambia un elemento, cambia el sistema.
- **Globalidad:** el sistema tiene cualidades que no tienen las partes (**sinergia**).
  - **Emergencias:** propiedades nuevas que aparecen al formar el sistema → "el todo es **más** que la suma".
  - **Constreñimientos:** propiedades que las partes **pierden** al integrarse → "el todo es **menos** que la suma".
- **Organización:** la disposición de las relaciones; **transforma, produce, reúne y mantiene**.
- **Complejidad:** cantidad de elementos, interacciones y estados posibles. **No es lo mismo que complicación.**

**Glosario esencial**
| Concepto | Definición corta |
|---|---|
| **Ambiente** | Sucesos y condiciones que influyen sobre el sistema. |
| **Frontera** | Línea que separa al sistema de su entorno; muchas veces la define el observador. |
| **Elemento** | Parte o componente del sistema (objeto o proceso). |
| **Atributo** | Característica de las partes del sistema. |
| **Estructura** | Interrelaciones más o menos estables entre las partes en un momento dado. |
| **Subsistema** | Conjunto de elementos con función especializada dentro de un sistema mayor; tiene las mismas propiedades que un sistema. |
| **Input / Output** | Recursos que entran (energía, materia, información) / corrientes de salida. |
| **Función** | Output dirigido a mantener al sistema mayor. |
| **Servicio** | Output que sirve de input a otro sistema. |
| **Retroinput** | Salida que vuelve al mismo sistema. |
| **Retroalimentación** | El sistema recoge información sobre los efectos de sus acciones y la usa para decidir. **Negativa** = control, estabiliza. **Positiva** = amplifica las desviaciones, cambio/crecimiento. |
| **Homeostasis** | Compensaciones internas para mantener la estructura ante cambios del ambiente. |
| **Entropía** | Tendencia a la desorganización y a igualarse con el ambiente. Los sistemas cerrados están condenados a ella. |
| **Negentropía** | Energía/información que el sistema importa para mantener su organización. |
| **Equifinalidad** | Llegar al mismo estado final desde condiciones iniciales distintas. (Inverso: **multifinalidad**.) |
| **Morfogénesis** | Procesos que **cambian** la forma del sistema para seguir viable (retroalimentación positiva). |
| **Morfostasis** | Procesos que **mantienen** la forma del sistema (retroalimentación negativa). |
| **Sinergia** | El todo no se explica por las partes aisladas. |
| **Conglomerado** | Conjunto **sin sinergia**: la suma de las partes es igual al todo. |
| **Emergencia** | Cualidades del sistema que no están en las partes aisladas. |
| **Cibernética** | Estudio del control y la comunicación (retroalimentación) en máquinas y seres vivos. Del griego *kibernetes*, timonel. |
| **Sistema trivial** | Muy predecible: mismo input → mismo output; no aprende. |
| **Modelo** | Construcción de un observador para representar relaciones; su esencia es **simplificar**. El más conocido: **input-output**. |
| **Teleología** | Explicación por causas finales (el sistema persigue un fin). |
| **Variedad / variabilidad** | Cantidad de elementos / máximo de relaciones posibles. |
| **Viabilidad** | Capacidad de sobrevivir y adaptarse a un medio que cambia. |

**Principios**
- **Estructurales:** límite · categorías de elementos · almacenamiento · red de comunicación.
- **Funcionales:** flujos · compuertas (centros de decisión) · discontinuidades (umbrales) · feedback.
- **Umbrales:** manifestación (aparece un fenómeno) · extinción (deja de funcionar) · divergencia (cambia la velocidad, no el sentido) · inversión (cambia el sentido) · saturación (capacidad máxima).
- **Nivel de resolución:** cuánto detalle se toma al definir el sistema; lo que no interesa queda como **caja negra** (ej.: un auto dentro del sistema de transporte de una ciudad).

### Para memorizar
- **Bertalanffy** = padre de la TGS.
- Abierto ↔ intercambia con el ambiente ↔ negentropía. Cerrado ↔ no intercambia ↔ entropía.
- Retro **negativa** = morfo**stasis** = mantener. Retro **positiva** = morfo**génesis** = cambiar.
- Emergencia (+) vs. constreñimiento (−).

### Ojo
- "Retroalimentación negativa" **no** es algo malo: es la que estabiliza.
- Complejo ≠ complicado.
- La entropía aparece con dos vocabularios para la misma idea: **entropía / negentropía**, o **entropía positiva** (el desorden le gana al sistema; típico de los cerrados) / **entropía negativa o negantropía** (el sistema contrarresta el desorden; típico de los seres vivos).

---

## 2. Modelos de proceso (paradigmas de desarrollo)

### En pocas palabras
Un **modelo de proceso** (o paradigma de desarrollo) es una forma de **organizar las etapas** del desarrollo de software (análisis, diseño, codificación, pruebas, mantenimiento): en qué orden se hacen y si se repiten. No hay uno correcto para todo: cada modelo maneja distinto **el riesgo y el cambio**.

### Ideas clave
| Modelo | Cómo funciona | Cuándo conviene | Debilidad |
|---|---|---|---|
| **Cascada** (lineal secuencial) | Etapas en orden: requerimientos → diseño → codificación → pruebas → mantenimiento. Permite volver a la etapa anterior. **Royce, 1970.** | Requisitos claros y estables. | Poco flexible; obliga a iterar para llegar a una solución satisfactoria. |
| **Prototipos** | Se definen objetivos generales, se arma un **prototipo rápido** y se refina con el cliente. Ciclo: comunicación → plan rápido → diseño rápido → construcción del prototipo → entrega y retroalimentación. | El **cliente no sabe bien qué quiere**, o hay dudas técnicas (algoritmo, SO, interfaz). | El cliente puede no querer involucrarse. |
| **Espiral** (**Boehm, 1988**) | Ciclos que se repiten; cada uno: **determinar objetivos → análisis de riesgo → desarrollar y probar → planificación**. Radio = costo acumulado; ángulo = progreso. | Proyectos con **riesgo alto** o requisitos que cambian. | Más complejo de gestionar **[fuera del material]**. |
| **Transformación formal** | Especificación **matemática** del sistema que se transforma paso a paso en programa. | Sistemas que necesitan precisión formal. | — |
| **Orientado a la reutilización** | Se definen roles que identifican y gestionan **componentes reutilizables** (repositorio, catálogo). | Hay componentes existentes aprovechables. | — |
| **Prototipado evolutivo** (tesis LEL) | El prototipo crece por refinamientos sucesivos **hasta ser el sistema final**. | Igual que prototipos. | — |

### Para memorizar
- Cascada = **Royce 1970**. Espiral = **Boehm 1988**.
- Los **4 cuadrantes** del espiral: objetivos → riesgo → desarrollo y prueba → planificación.
- Espiral = **el riesgo** manda. Prototipos = **el cliente no sabe**.

### Ojo
- La cascada "pura" casi no existe: en la práctica se vuelve a etapas anteriores.
- No hay un modelo correcto para todo: se elige según el proyecto.

---

## 3. Metodologías ágiles

### En pocas palabras
Las **metodologías ágiles** son formas de desarrollar software en **ciclos cortos**: se entrega seguido **software que funciona**, el cliente opina en cada entrega y las decisiones se toman **sobre la marcha**. Su base es el **Manifiesto ágil** (4 valores y 12 principios). Las más conocidas son **XP** y **Scrum**.

### Ideas clave
**Manifiesto ágil — 4 valores** (se valora lo de la izquierda **más que** lo de la derecha)
| Más | Que |
|---|---|
| Individuos e interacciones | procesos y herramientas |
| Software que funciona | documentación exhaustiva |
| Colaboración con el cliente | negociación del contrato |
| Responder al cambio | seguir un plan |

**12 principios (versión oficial, la de la clase)**
1. Satisfacer al cliente con **entregas tempranas y continuas** de software valioso.
2. Aceptar **requerimientos cambiantes**, aun tarde.
3. Entregar software que funcione **con frecuencia** (de 2 semanas a 2 meses).
4. Negocio y desarrolladores trabajan **juntos a diario**.
5. Individuos **motivados**, con apoyo y confianza.
6. La conversación **cara a cara** es lo más eficaz.
7. La **medida del avance es el software que funciona**.
8. Ritmo **sostenible** e indefinido.
9. **Excelencia técnica** y buen diseño.
10. **Simplicidad**.
11. Equipos **autoorganizados**.
12. El equipo **reflexiona** y se ajusta a intervalos regulares.

**Ciclo ágil** (5 pasos que se repiten): análisis de los requisitos → planificación de las actividades → reunión del equipo → producción (sprints) → análisis, documentación y lanzamiento. No es obligatorio: es la guía habitual.

**Características del proceso ágil:** flexibilidad, adaptación a los cambios, fluidez, colaboración, respeto mutuo, enfoque común, resolución de problemas, competencias.

**XP (Programación extrema)** — 4 actividades
- **Planeación:** historias de usuario, criterios de aceptación, plan de iteración.
- **Diseño:** diseño simple, **tarjetas CRC**, prototipos ("soluciones en punta").
- **Codificación:** **programación por parejas**, refactorización.
- **Prueba:** **pruebas unitarias**, **integración continua**, pruebas de aceptación.
- Resultado: un **incremento** de software y la velocidad del proyecto.

**Scrum**
- **Backlog del producto:** lo que quiere el cliente, priorizado.
- **Backlog del sprint:** lo que se hace en este sprint.
- **Sprint:** ~30 días. **Reunión diaria (daily) de 15 min** con 3 preguntas: ¿qué hice?, ¿qué obstáculos tengo?, ¿qué voy a hacer?
- Al final del sprint se **demuestra** la funcionalidad nueva.

**Otras metodologías:** **Kanban** (tablero con tarjetas por etapa) · **Lean** (eliminar lo que no aporta valor) · **Agile Inception** (visión compartida) · **Design Sprint** (prototipo para obtener feedback).

**Roles:** **Product Owner** (el producto) · **Scrum Master** (que se cumpla el esquema y los sprints) · **Agile Coach** (capacitación y organización del equipo) · **Project Manager** (gestión del proyecto).

**Ventajas:** adaptación, innovación, competitividad, rapidez, calidad. **Desventajas:** hay que aplicarlas de forma cíclica, analizar el mercado constantemente, el cambio constante trae riesgo.

### Para memorizar
- 4 valores: **individuos · software que funciona · cliente · cambio**.
- Programación por parejas e integración continua → **XP**. Daily y sprint → **Scrum**. Tablero → **Kanban**.

### Ojo
- El manifiesto **no** dice que la documentación o los planes no sirvan: dice que se valoran **menos** que lo otro.
- Lo ágil pone la entrega por encima del análisis y el diseño, pero no los elimina.
- ⚠️ El apunte PDF trae unos "12 principios" (cliente como objetivo, flexibilidad, prototipos, soporte, coordinación…) que **no son los oficiales**. Usá los de arriba.

---

## 4. Ingeniería de requerimientos (IR)

### En pocas palabras
Un **requisito** es una condición o capacidad que el sistema tiene que tener: algo que hace o una restricción que respeta. La **ingeniería de requisitos (IR)** es el proceso de **descubrir, documentar y mantener** los requisitos de un sistema de forma **sistemática y repetible**. Su resultado es la **ERS**, el documento que sirve de **acuerdo** entre el cliente y los desarrolladores.

### Ideas clave
**Requisito (IEEE)**
1. Condición o capacidad que necesita un **usuario** para resolver un problema o lograr un objetivo.
2. Condición o capacidad que debe tener un **sistema** para cumplir un contrato, estándar u otro documento formal.
3. La **representación documentada** de 1 o 2.

**Otras definiciones de IR:** el material trae otras (Zave, Boehm, Loucopoulos, Leite). Subrayan matices: objetivos y restricciones del sistema, una especificación completa y no ambigua, un trabajo iterativo y cooperativo, el intercambio de puntos de vista. Para el examen, usá la de la cátedra (arriba).

**Tipos de requisitos**
- **De usuario:** en **lenguaje natural** y diagramas simples, para gente sin conocimientos técnicos.
- **De sistema:** versión **detallada y precisa**; funciona como **contrato** entre comprador y desarrollador.
- **Especificación de diseño:** descripción abstracta del diseño, base para implementar.
- **Funcionales:** **qué servicios** brinda el sistema y cómo reacciona. Deben ser **completos** (todo lo pedido está) y **consistentes** (sin contradicciones).
- **No funcionales:** **restricciones** y propiedades (rendimiento, fiabilidad, seguridad, tiempo de respuesta). **Suelen ser más críticos**: si falla uno, el sistema puede quedar inútil.
  - **Del producto:** eficiencia (desempeño, espacio), fiabilidad, portabilidad, usabilidad.
  - **Organizacionales:** entrega, implementación, estándares.
  - **Externos:** interoperabilidad, éticos, legislativos (privacidad, seguridad).
- **Del dominio:** salen del **área de aplicación** (ej. biblioteca: estándar Z39.50; borrar documentos por derechos de autor).
- Un **no funcional debe ser verificable**: no "fácil de usar", sino "después de 2 h de capacitación, no más de 2 errores por día".

**Métricas de no funcionales:** rapidez (transacciones/s, tiempo de respuesta) · tamaño (KB) · fiabilidad (tiempo medio entre fallas, disponibilidad) · robustez (tiempo de reinicio) · portabilidad.

**Por qué importa la IR (6 beneficios):** gestión estructurada · mejores estimaciones · **menos costos y retrasos** (un error de requisitos detectado tarde es carísimo) · más calidad · mejor comunicación · evita el rechazo del usuario.

**Actividades (cátedra)**
1. **Extracción** (elicitación): descubrir los requisitos.
2. **Análisis:** estudiarlos, detectar problemas, buscar alternativas, discutirlos con el cliente.
3. **Especificación:** documentar lo acordado con el nivel de detalle adecuado ("pasar en limpio").
4. **Validación:** verificar que sean **consistentes y completos**; control **interno** (equipo) y **externo** (cliente).

**Otros procesos**
- **Pressman (5 tareas):** reconocimiento del problema → evaluación y síntesis → modelización → especificación → revisión.
- **Loucopoulos (3):** elicitación → especificación → validación.
- **CORE (7 etapas):** definición del problema → estructuración de puntos de vista → colección tabular → estructuración de datos → modelado individual → modelado combinado → análisis de restricciones.

**Por qué cuesta especificar:** poca comunicación · técnicas inadecuadas · poco tiempo de análisis · no evaluar alternativas · requisitos que cambian.

**Técnicas de elicitación**
- **Entrevistas** (la más usada): **preparación** (estudiar el dominio, elegir a quién entrevistar —de arriba hacia abajo—, objetivo, agenda) → **realización** (apertura, desarrollo de **máx. 2 h**, **20 % habla el entrevistador / 80 % el entrevistado**, cierre) → **análisis**. Preguntas **abiertas** (responde con sus palabras) o **cerradas** (elige entre opciones).
- **Brainstorming:** 4 a 10 personas con un jefe de sesión. Fases: **preparación → generación** (no se critica, se buscan muchas ideas, se combinan) **→ consolidación** (revisar, descartar, priorizar) **→ documentación**.
- **Casos de uso:** descripción de una secuencia de interacciones entre el sistema (visto como **caja negra**) y los **actores** (personas u otros sistemas). Los entiende el usuario y sirven de base para las pruebas. No confundir con un **evento**: algo atómico que pasa afuera del sistema (una entrada, un proceso, una salida). Un caso de uso puede agrupar varios eventos.
- **JAD** (IBM, 1977): reuniones grupales de 2-4 días con clientes y usuarios; dinámica de grupo, ayudas visuales, proceso organizado, documentos "lo que se ve es lo que se obtiene".
- Grabaciones de audio/video, observación, prototipos, cuestionarios, estudio de documentación.

**Cómo redactar requisitos:** formato estándar · lenguaje consistente · resaltar lo importante · evitar la jerga técnica. Alternativas al lenguaje natural: lenguaje estructurado, **PDL** (parecido a un lenguaje de programación), notaciones gráficas, especificaciones matemáticas.

La **ERS** (especificación de requisitos del software) es el **documento oficial** que dice qué se les pide a los desarrolladores. Incluye los requisitos del usuario y los del sistema.

**Secciones de la ERS (IEEE 830)**
1. **Introducción:** propósito, ámbito, definiciones, referencias, visión general.
2. **Descripción general:** perspectiva del producto, funciones, características de los usuarios, restricciones, suposiciones y dependencias, requisitos futuros.
3. **Requisitos específicos:** interfaces externas, funciones, rendimiento, restricciones de diseño, atributos del sistema, otros. Cada requisito lleva un **identificador único** (R1, 3.2.1…).
4. **Apéndices.**

**Características de una buena ERS:** **correcta · no ambigua · completa · consistente · clasificada · verificable · modificable · trazable** (hacia atrás: de dónde salió; hacia adelante: qué componente lo implementa).

### Para memorizar
- IR = **extracción → análisis → especificación → validación**.
- Entrevista: **20/80**, **máx. 2 h**, de **arriba hacia abajo**.
- No funcionales: **producto · organizacionales · externos**.
- ERS IEEE 830: **introducción · descripción general · requisitos específicos · apéndices**.
- Buena ERS: correcta, no ambigua, completa, consistente, clasificada, verificable, modificable, trazable.

### Ojo
- "Requisito" y "requerimiento" son sinónimos; "extracción" = "elicitación".
- Palabras como *a veces, bien, adecuado, rápido* hacen que un requisito **no sea verificable**.
- Para la cátedra, la **validación** es la **etapa final** (control interno del equipo y externo del cliente). Igual conviene validar también antes, durante la elicitación y la especificación, cuando corregir es más barato.

---

## 5. Análisis estructurado: Diagramas de Flujo de Datos (DFD)

### En pocas palabras
Un **DFD (diagrama de flujo de datos)** es un dibujo que muestra cómo se mueven los **datos** en un sistema: por dónde entran, qué procesos los transforman, dónde se guardan y por dónde salen. Mira los datos, no los procedimientos del programa.

### Ideas clave
- **Historia:** **Constantine y Yourdon** (1970s, *Structured Design*); **DeMarco, Gane y Sarson** estandarizan los símbolos. Desde **UML** (1990s) son un complemento de alto nivel.

**4 componentes**
| Componente | Qué es | Yourdon/Coad | Gane/Sarson |
|---|---|---|---|
| **Entidad externa** | Origen o destino de datos fuera del sistema (persona, organización, sistema). También: terminador, fuente, sumidero. | Rectángulo | Rectángulo |
| **Proceso** | Transforma datos. | **Círculo** | **Rectángulo redondeado** |
| **Almacén de datos** | Donde se guardan datos. | **Dos líneas paralelas** | **Rectángulo abierto** |
| **Flujo de datos** | El camino de los datos. | Flecha | Flecha |

**Tipos:** **lógico** (qué datos y cómo se mueven, sin tecnología) · **físico** (cómo se implementa: software, hardware, archivos).

**Niveles**
- **Nivel 0 = diagrama de contexto:** todo el sistema como **un solo proceso** con sus entidades externas.
- **Nivel 1:** ese proceso se descompone en subprocesos.
- **Nivel 2:** más detalle. **Nivel 3:** raro, solo sistemas muy complejos.

**Reglas**
1. Cada flujo lleva un **nombre** de los datos que transporta.
2. Cada proceso, una **frase verbal** (ej. "Validar pago").
3. Cada almacén, un **sustantivo** (ej. "Clientes").
4. Todo proceso y almacén tiene **al menos una entrada y una salida**.
5. **Un almacén no se conecta directo con una entidad externa.**
6. Una entidad externa manda datos a un **proceso**, nunca directo a un almacén.
7. Los flujos **no se cruzan**.

### Para memorizar
- 4 componentes: **entidad · proceso · almacén · flujo**.
- Nivel 0 = **contexto** = un solo proceso.
- Entre una entidad y un almacén **siempre hay un proceso**.

### Ojo
- Un DFD **no** es un diagrama de flujo (flowchart): no tiene decisiones ni orden de ejecución **[fuera del material]**.

---

## 6. Orientación a objetos

### En pocas palabras
La **orientación a objetos (OO)** es una forma de pensar un sistema como un conjunto de **objetos que interactúan**, parecidos a las cosas del mundo real. Cada objeto tiene **datos** (atributos) y **comportamiento** (métodos), y se crea a partir de una **clase**, que es su plantilla.

### Ideas clave
- **Objeto:** tiene **identidad** (es distinto de los demás), **estado** (atributos) y **comportamiento** (métodos). Ej.: un auto tiene color, marca, modelo (estado) y acelera, frena (comportamiento).
- **Clase:** **plantilla** para crear objetos. **Instancia:** un objeto concreto creado desde la clase.
- **Atributo de clase:** compartido por todas las instancias. **Atributo de instancia:** propio de cada objeto.
- **Método:** función definida en la clase; en Python recibe **`self`** (la instancia).
- **Relaciones entre objetos:** un usuario **crea** una publicación; una página **enlaza** una publicación.

**Pilares**
| Pilar | Qué es |
|---|---|
| **Encapsulación** | Ocultar los datos y permitir modificarlos **solo a través de métodos** (en Python: `__nombre`). |
| **Herencia** | Crear una clase (**subclase**) a partir de otra (**superclase**). **Simple** (una superclase) o **múltiple** (varias). Favorece la **reutilización** y la **extensión**. |
| **Polimorfismo** | Usar un objeto de la subclase donde se espera la superclase; las subclases pueden **redefinir** métodos. |
| **Abstracción** | Quedarse con lo esencial del problema para modelarlo **[fuera del material: no se define explícitamente en las fuentes]**. |

**Ventajas:** modela el mundo real · código limpio y comprensible · menos errores · reutilización · **prototipado rápido**.

**Proceso sugerido (Invid):** identificar objetos y relaciones → prototipo → validar → implementar con la lógica de negocio.

### Para memorizar
- Objeto = **identidad + estado + comportamiento**.
- Clase = plantilla; instancia = objeto concreto.
- Pilares: **encapsulación · herencia · polimorfismo** (+ abstracción).

### Ojo
- Casos de uso son de **UML** pero **no** son "orientados a objetos" en sí: describen funciones que el sistema ofrece (lo dice la tesis LEL).

---

## 7. Gestión de calidad y auditoría

### En pocas palabras
La **gestión de calidad** es el conjunto de actividades que buscan que el software cumpla sus requisitos, lo que espera el cliente y los estándares. Tiene tres partes: **planificar** la calidad, **asegurarla en el proceso** (QA, preventivo) y **controlarla en el producto** (QC, detectivo). Una **auditoría** es una evaluación sistemática, independiente y documentada que busca evidencia de que se cumple lo establecido.

### Ideas clave
**Las 3 partes**
| | Planificación | Aseguramiento (**QA**) | Control (**QC**) |
|---|---|---|---|
| Qué | Definir requisitos, estándares, métricas, pruebas y riesgos | Verificar que los **procesos** sean adecuados y se cumplan | Verificar el **producto** para detectar defectos |
| Enfoque | Antes / al inicio | **Preventivo** | **Detectivo** |
| Pregunta | ¿Qué calidad queremos y cómo la logramos? | ¿Estamos usando bien los procesos? | ¿El producto cumple? |
| Actividades | Planes de calidad, normas, métricas | Revisiones, auditorías, capacitación, mejora continua | Pruebas, inspección, registro y corrección de defectos |

**Normas ISO**
| Norma | Para qué |
|---|---|
| **ISO 9000** | Fundamentos y vocabulario de los sistemas de gestión de calidad. |
| **ISO 9001** | **Requisitos para certificar** un sistema de gestión de calidad (cliente, requisitos legales, procesos, riesgos, medición, mejora continua). |
| **ISO/IEC 12207** | **Procesos del ciclo de vida** del software (adquisición, desarrollo, operación, mantenimiento, soporte). |
| **ISO/IEC 25010** | **Calidad del producto** de software: adecuación funcional, eficiencia, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad, portabilidad. |
| ISO/IEC 27001 | Seguridad de la información (web de auditoría). |

**CMMI** (*Capability Maturity Model Integration*)
- Modelo de **mejores prácticas** para evaluar y mejorar la **madurez de los procesos**. Lo creó el **SEI**; hoy lo opera el **CMMI Institute**.
- Un **modelo no es un proceso** (como una maqueta no es una casa): es un **mapa** de lo que falta.
- **Área de proceso:** bloque del modelo con objetivos y actividades; **no** equivale a un proceso.

| Nivel | Nombre | Característica |
|---|---|---|
| 1 | **Inicial** | Procesos impredecibles; depende de las personas. |
| 2 | **Gestionado** | Proyectos planificados y controlados. |
| 3 | **Definido** | Procesos estandarizados en toda la organización. |
| 4 | **Gestionado cuantitativamente** | Métricas y estadística. |
| 5 | **Optimizado** | Mejora continua. |

**Pruebas de software**
- Objetivo: **encontrar defectos**, no demostrar que no hay.
- **Por nivel:** **unitarias** (una función/clase; las hace el desarrollador) → **integración** (módulos juntos) → **sistema** (todo contra los requisitos) → **aceptación** (el cliente decide si lo acepta).
- **Por lo que evalúan:** **funcionales** (hace lo que debe; ej. iniciar sesión) / **no funcionales** (rendimiento, seguridad, usabilidad, disponibilidad, escalabilidad).
- **Otras:** **regresión** (un cambio no rompió lo que andaba) · **rendimiento** · **carga** (la cantidad prevista de usuarios o solicitudes) · **estrés** (más allá del límite, a propósito) · **seguridad** · **usabilidad**.
- **Caja negra:** sin ver el código; entrada → salida. **Caja blanca:** viendo el código (condiciones, bucles, caminos, cobertura).

**Auditoría**
- Evaluación **sistemática, independiente y documentada** para obtener **evidencia** de que se cumplen criterios, normas o procedimientos.
- Objetivos: detectar incumplimientos, verificar normas, encontrar mejoras, obtener evidencia objetiva.
- **Interna** (la propia organización) / **externa** (auditor independiente).
- **1.ª parte:** la organización se audita a sí misma. **2.ª parte:** un cliente audita a su proveedor. **3.ª parte:** un organismo independiente, para **certificar**.
- **Auditoría de software** (web): revisa calidad, seguridad y cumplimiento (licencias). 9 pasos: alcance → documentación → inventario → análisis de código → pruebas → cumplimiento normativo → informe de hallazgos → acciones correctivas → validación y cierre. Hallazgos: crítico, alto, medio, bajo.

**Certificación (ej. ISO 9001) — 8 etapas**
1. Preparación → 2. Implementación → 3. Auditoría interna → 4. Revisión y corrección → 5. **Auditoría de certificación** (etapa 1: documentación; etapa 2: implementación en la práctica) → 6. Decisión → 7. Auditorías de seguimiento → 8. Recertificación.

### Para memorizar
- **QA = proceso = prevenir. QC = producto = detectar.**
- ISO **9001** = certificar calidad · **12207** = ciclo de vida · **25010** = calidad del producto.
- CMMI: **Inicial → Gestionado → Definido → Cuantitativo → Optimizado**.
- Carga = cantidad prevista; estrés = más allá del límite; regresión = después de un cambio.
- 3.ª parte = certificación.

### Ojo
- Las auditorías son una actividad de **QA**, no de QC.
- Probar **no** garantiza que no haya errores.

---

## 8. Principios y patrones de diseño

### En pocas palabras
Un **patrón de diseño** es una **solución probada a un problema de diseño que se repite**, con un **nombre** que la identifica. Sirve para aprovechar la experiencia de otros, tener un **vocabulario común** y preparar el diseño **para el cambio**. El catálogo de referencia es el del **GoF** (*Gang of Four*: Gamma, Helm, Johnson y Vlissides, 1995), con **23 patrones** en tres familias: **de creación, estructurales y de comportamiento**. Los diagramas de clases (UML) no entran: cada patrón se explica con palabras y código.

### Ideas clave
**Qué es y para qué sirve**
- La idea viene de la arquitectura de edificios (**Alexander**, 1977): un patrón describe un problema que ocurre una y otra vez y el núcleo de su solución, que se reutiliza sin aplicarla nunca exactamente igual.
- Un patrón: resuelve un problema **en un contexto**, es **recurrente**, **enseña** y **tiene nombre**.
- Sirven para: capturar experiencia · vocabulario común · entender un sistema más rápido · reestructurar · **reutilizar** · **diseñar para el cambio** (pensar qué puede cambiar).
- **Descripción de un patrón** (Pavón): nombre e intención · problema y contexto · solución (estructura + código) · **consecuencias** (+ y −) · patrones relacionados. La EHU da solo nombre, problema y solución.
- **Niveles:** **arquitecturales** (capas, cliente/servidor, tuberías y filtros) · **de diseño** · **idioms** (propios de un lenguaje). **MVC** es un patrón de arquitectura.
- **Armazón (framework)** = aplicación medio acabada de un dominio; **invierte el control** (él llama a tu código). Biblioteca → reúso **de código**; armazón → reúso **de diseño y código**. Un armazón contiene varios patrones.
- **Patrones fundamentales** (no están en el catálogo del GoF): **Delegation** (reutilizar sin heredar: la clase *usa* otra y le reenvía), **Interface** (parámetros de tipo interfaz → desacople), **Marker Interface** (interfaz vacía que marca, ej. `Serializable`, `Cloneable`).

**Las 3 categorías (por propósito)**
| Categoría | De qué trata | Patrones (GoF) |
|---|---|---|
| **De creación** | Cómo se **crean** e inicializan los objetos; ocultan qué clase concreta se instancia | Factory Method, Abstract Factory, Builder, **Prototype**, **Singleton** |
| **Estructurales** | Cómo se **componen** clases y objetos; desacoplar interfaz e implementación | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, **Proxy** |
| **De comportamiento** | Cómo **interactúan** y se **reparten responsabilidades** | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, **Memento**, Observer, State, Strategy, Template Method, Visitor |

**Por ámbito:** **de clase** (usa herencia y se fija al compilar: Factory Method, Adapter de clase, Template Method, Interpreter) / **de objeto** (usa composición y se puede cambiar en ejecución: todos los demás). Total: 5 de creación + 7 estructurales + 11 de comportamiento = 23.

**Los patrones del programa**
| Patrón | Intención | Solución en una línea | Ejemplo de la fuente |
|---|---|---|---|
| **Singleton** | Una **sola instancia** con **acceso global**. | Constructor **privado** + atributo **estático** con la instancia + método **estático** `getInstance()`. | Spooler de impresión, sistema de archivos, `Facultad` (EHU). |
| **Prototipo** (Prototype) | Crear objetos **clonando** un prototipo. | Se guarda un objeto modelo y los nuevos son copias de él. | Una factoría que guarda un prototipo de cada producto (Pavón). *Sin sección propia.* |
| **Proxy** | **Sustituto** de otro objeto para **controlar el acceso**; misma interfaz. | El proxy guarda una referencia al real y le pasa las peticiones cuando corresponde. | Imagen de un documento que se carga recién cuando hay que dibujarla. |
| **Memento** | **Capturar el estado** de un objeto y **restaurarlo** después. | — (solo la definición en el material). | — |

**Tipos de Proxy:** **remoto** (objeto en otro proceso: stubs RPC/CORBA) · **virtual** (posterga crear algo caro: imágenes) · **de protección** (derechos de acceso) · **referencia inteligente** (contar referencias, cargar persistentes, sincronizar).

**El resto de los patrones desarrollados**
| Patrón | Intención | Ventaja central | Inconveniente |
|---|---|---|---|
| **Factory Method** | Las **subclases** deciden qué clase crear (EHU: una clase `CFactory.create(tipo)`). | El cliente no hace `new`; agregar tipos sin tocar el cliente. | Una subclase por producto. |
| **Abstract Factory** | Crear **familias** de objetos relacionados (Look & Feel Motif/Windows). | Cambiar toda la familia de una vez; consistencia. | Cuesta agregar **tipos** de producto nuevos. |
| **Builder** | Construir un objeto complejo **paso a paso** (director + builder: RTF → ASCII/TeX). | Distintas representaciones con el mismo proceso. | — |
| **Adapter** | **Convertir una interfaz** en la que el cliente espera. | Reutilizar clases existentes incompatibles. | De clase: no adapta subclases. |
| **Bridge** | Separar **abstracción** de **implementación** (ventanas × plataformas). | Evolucionan por separado; menos clases. | — |
| **Composite** | Árbol **todo-parte**; simples y compuestos se tratan igual (AWT: `Container` es un `Component`). | Cliente simple; agregar componentes fácil. | Difícil restringir tipos de hijos. |
| **Decorator** | Agregar responsabilidades **en ejecución** (bordes, scroll). | Más flexible que la herencia. | Muchos objetos chicos, difícil depurar. |
| **Facade** | **Una clase** de entrada a un subsistema (compilador). | **Menos acoplamiento**, capas, portabilidad. | No impide usar las clases internas. |
| **Observer** | **1 a n**: si cambia el sujeto, los observadores se actualizan (MVC, temperatura, colores). | Agregar vistas o cambiar el sujeto sin tocar lo demás. | — |
| **Strategy** | Algoritmos **intercambiables** en clases (métodos de resolución, corte de líneas). | Elimina condicionales; cambiar en ejecución. | El cliente debe conocer las estrategias. |
| **Template Method** | **Esqueleto** del algoritmo en la superclase; pasos en subclases. | Reutilización; puntos de extensión (frameworks). | — |
| **Iterator** | Recorrer una colección **sin conocer su estructura** (`Enumeration`). | Independencia de la colección. | — |

**Principios de diseño que aparecen en el material**
- **Reúso:** el objetivo de fondo (la EHU se titula «Reutilización del software»).
- **Diseñar para el cambio** y **flexibilidad / extensibilidad:** agregar algo nuevo tocando lo mínimo (Factory, Observer, Strategy, Composite).
- **Composición antes que herencia:** muchos patrones reemplazan herencia por objetos que delegan (Delegation, Decorator, Strategy, Bridge).
- **Bajo acoplamiento:** Fachada «disminuye el acoplamiento»; Bridge e Interface **desacoplan**.
- **Portabilidad:** Fachada la mejora; Bridge y Abstract Factory resuelven varias plataformas.
- **Escalabilidad:** Factory Method y Composite la «facilitan» (sin definirla).
- **Descomposición:** subsistemas y capas (Fachada), todo-parte (Composite), modularidad.
- **Cohesión** (que cada módulo tenga una sola responsabilidad bien enfocada) y **testeabilidad** (qué tan fácil es probar el software) **[fuera del material: no aparecen en las fuentes]**.

**Antipatrón:** una **mala práctica** muy común, lo contrario de un patrón (de una solución estandarizada). Ejemplo de diseño malo en la EHU: un `Frame` con `addButton`, `addCheckBox`, `addTextField`… que hay que modificar para cada componente nuevo. Ejemplos con nombre (*God Object*, *Spaghetti code*) **[fuera del material]**.

### Para memorizar
- **GoF** = Gamma, Helm, Johnson, Vlissides (1995) · **23** patrones · **creación / estructurales / comportamiento**.
- Creación: **F**actory Method · **A**bstract Factory · **B**uilder · **P**rototype · **S**ingleton.
- **Singleton** = constructor privado + `static getInstance()`.
- **Proxy** = **misma interfaz**, **controla el acceso** · 4 tipos: remoto, virtual, protección, referencia inteligente.
- **Memento** = guarda el estado y lo restaura. **Prototype** = clona.
- Adapter **cambia** la interfaz · Proxy **mantiene** la interfaz y controla · Decorator **mantiene** la interfaz y **agrega** · Facade **simplifica** un subsistema.
- Template Method = **herencia**, varía **una parte** · Strategy = **delegación**, varía **todo** el algoritmo.
- Biblioteca = reúso de código · Armazón = reúso de diseño y código (inversión de control).

### Ojo
- **Factory Method** no es igual en las dos fuentes: la EHU muestra una clase fábrica con `create(tipo)`; Pavón (GoF) dice que **las subclases** deciden qué crear. Definí con Pavón.
- Pavón (diapositiva 23) pone Factory Method como «de objeto» y Abstract Factory/Builder como «de clase»: **está al revés**. Según el GoF, Factory Method es el único creacional **de clase**.
- Singleton: la EHU lo hace `final` (que nadie lo herede); Pavón lo deja heredable (`protected`). Las dos son variantes válidas.
- El **patrón Prototype** (clonar objetos) **no** es el **modelo de prototipos** del tema 2 (forma de organizar el desarrollo).
- Proxy y Decorator se parecen en la estructura: la diferencia es el **propósito** (controlar vs. agregar).
- **MVC** es un patrón de **arquitectura**, no uno de los 23 del GoF; se apoya en **Observer**.
- Memento, Prototype y antipatrón tienen **muy poco** material: solo definiciones.

---

## Conexiones que suelen preguntarse
| Si te preguntan… | Conectá con… |
|---|---|
| Caja negra | TGS (nivel de resolución) · casos de uso (sistema como caja negra) · pruebas de caja negra |
| Entradas y salidas | TGS (input/output) · DFD (flujos, entidades externas) |
| Iterar / cambio | Espiral, prototipos · principios ágiles · validación continua de requisitos |
| Atributos de calidad | Requisitos no funcionales · sección 3.5 de la ERS · ISO 25010 |
| Verificable | Buena ERS · requisito no funcional medible · pruebas |
| UML | **No entra en la materia.** Aparece solo como contexto: los casos de uso hoy forman parte de UML y, desde los 90, los DFD quedaron como complemento de alto nivel. Los patrones se explican con palabras o código. |
| Herencia vs. composición | OO (herencia, polimorfismo) · patrones Delegation, Decorator, Strategy, Bridge («composición antes que herencia») · Template Method (herencia) vs. Strategy (delegación) |
| Reutilización / reúso | Modelo orientado a la reutilización (componentes) · herencia en OO · patrones (reúso de diseño) y armazones (diseño y código) |
| Mantenibilidad / portabilidad | ISO 25010 · requisitos no funcionales del producto (portabilidad) · patrones: Fachada (menos acoplamiento, portabilidad), Bridge y Abstract Factory (varias plataformas) |
| Cambio | Requisitos que cambian · principios ágiles · «diseñar para el cambio»: los patrones están orientados al cambio |
| Prototipo | Modelo de **prototipos** (proceso, tema 2) ≠ patrón **Prototype** (clonar objetos, tema 8) |
| Refactorización | XP (codificación) · Template Method como técnica de refactorización (Pavón) |
