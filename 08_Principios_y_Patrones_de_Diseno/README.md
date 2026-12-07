# 08 · Principios y patrones de diseño (Unidad 5)

> Programa 2026 (octubre): «Patrones de diseño: creacionales, estructurales y de comportamiento. Concepto de anti patrón. Memento. Proxy. Prototipo. Singleton. Testeabilidad. Escalabilidad. Descomposición. Acoplamiento y cohesión. Flexibilidad. Portabilidad. Reúso.»
>
> **Entra todo salvo UML.** Los patrones entran, pero sus diagramas de clases son UML: para estudiar se explican con palabras, código o esquemas simples (flechas «usa», «contiene», «implementa»), no con notación UML.

## Fuentes
| Archivo | Qué es | Qué aporta |
|---|---|---|
| `originales/EHU_Patrones_de_Diseno.pdf` | «Reutilización del software · Patrones de diseño», Universidad del País Vasco (EHU), 82 diapositivas. Link del campus: http://siul02.si.ehu.es/~alfredo/iso/06Patrones.pdf (bajado de una copia de archive.org; el sitio original ya no responde). | **La más didáctica.** Para cada patrón: utilidad/intención → ventajas → **el problema** → **la solución** → **código Java**. Patrones fundamentales (**Delegation, Interface, Marker Interface**) + los marcados con ✓ en la tabla GoF: **Singleton, Factory Method, Adapter, Composite, Facade, Observer, Strategy, Iterator**. |
| `texto/EHU_Patrones_de_Diseno.txt` | Texto extraído del PDF. | Pierde los diagramas (cajas y flechas) y las capturas de pantalla de las diapositivas 59, 67 y 74. |
| `originales/UCM_Pavon_Patrones_de_creacion.pdf` | Juan Pavón Mestras, «Patrones de diseño orientado a objetos», Programación Orientada a Objetos, Facultad de Informática, Universidad Complutense de Madrid, 2004. 107 diapositivas (2 por página, 54 páginas). Link del campus: https://www.fdi.ucm.es/profesor/jpavon/poo/2.14pdoo.pdf (bajado de una copia de archive.org; el sitio original ya no responde). | **La más completa y teórica** (formato GoF: propósito, otras denominaciones, motivación, aplicación, esquema/participantes, consecuencias, implementación, patrones relacionados). Teoría general (patrón, armazones, MVC, clasificaciones, cómo elegir y usar un patrón) + **creación** (Método Factoría, Factoría Abstracta, Builder, Singleton) + **estructurales** (Adaptador, Bridge, **Proxy**, Composite, Decorador, Fachada) + **comportamiento** (Método Template, Estrategia, y una línea para cada uno de los otros, incluido **Memento**). |
| `texto/UCM_Pavon_Patrones_de_creacion.txt` | Texto extraído del PDF. | Pierde los diagramas (copiados del libro GoF, en UML). Pese al pie «Patrones de creación» de todas las diapositivas, cubre las tres categorías. |
| `texto/video_MitoCode_patrones_1_introduccion.txt` | Transcripción automática del video «Curso de Patrones de diseño - 1 Introducción», canal MitoCode, YouTube, 26/05/2018, 12:18 min. https://www.youtube.com/watch?v=cwfuydUHZ7o | Introducción general: qué es un patrón, **GoF**, las 3 categorías, **patrón de diseño vs. patrón de arquitectura** (POSA, MVC), temario del curso (singleton, factoría, fábrica abstracta, prototipo, MVC, fachada, decorador, proxy, command, observer, strategy, inyección de dependencias) y la **única mención a los antipatrones**. No desarrolla ningún patrón. |

## Mapa de conceptos

### 1. Qué es un patrón
1. **Problema de partida** (EHU 2 y Pavón 2-3, citando al GoF): diseñar software OO es difícil y diseñarlo **reutilizable** lo es más; Pavón agrega: «un software capaz de evolucionar tiene que ser reutilizable». Los expertos no resuelven desde cero: **reutilizan soluciones que funcionaron**.
2. **Diseñar para el cambio** (Pavón 3 y 8): el software cambia; para anticiparse a los cambios en los requisitos hay que diseñar pensando en **qué aspectos pueden cambiar**. **Los patrones están orientados al cambio.**
3. **Analogía del ajedrez** (Pavón 4-5): para ser maestro primero se aprenden las **reglas** (en software: algoritmos, estructuras de datos, lenguajes), después los **principios** (programación estructurada, modular, OO, genérica) y por último se **estudian los diseños de otros maestros**, que contienen patrones. «Hay cientos.»
4. **Definición de Alexander** (arquitecto/urbanista, 1977; EHU 3 y Pavón 6): cada patrón describe un problema que ocurre una y otra vez y el núcleo de su solución, de modo que se pueda usar un millón de veces.
5. **Definición de Gamma** (EHU 4): descripción de **clases y objetos que se comunican**, adaptada para resolver un **problema de diseño general en un contexto particular**.
6. **Un patrón es** (Pavón 6): solución a un problema **en un contexto**; **recurrente**; **enseña** (cómo adaptarlo a la variante del problema); **tiene nombre**.
7. **MitoCode:** solución **estandarizada** que agrupa código y componentes para que sean **reutilizables y mantenibles**; todo patrón tiene **ventajas en unas situaciones y desventajas en otras**.
8. **Para qué sirven** (EHU 5; Pavón 7-8):
   - Capturan la **experiencia** y la hacen accesible a los no expertos.
   - Sus nombres forman un **vocabulario común** («lenguajes de patrones»).
   - Un sistema documentado con sus patrones **se entiende más rápido**.
   - Pueden ser la base de un **manual de ingeniería de software**.
   - Facilitan **reestructurar** un sistema (haya sido pensado con patrones o no).
   - Ayudan a obtener software **de calidad: reutilización y extensibilidad** (EHU).
9. **Elementos / descripción de un patrón**
   - EHU 6 (3 elementos): **nombre**, **problema** (cuándo aplicarlo), **solución** (elementos, relaciones, responsabilidades y colaboraciones).
   - Pavón 15 (5 elementos): **nombre e intención** · **problema y contexto** · **solución** (estructura + ejemplo de código) · **consecuencias** positivas y negativas (tiempo, memoria, lenguaje, **flexibilidad, extensibilidad, portabilidad**) · **patrones relacionados**.
10. **Bibliografía base:** Gamma, Helm, Johnson y Vlissides, *Design Patterns*, Addison-Wesley, 1995 = **GoF, Gang of Four** («la banda de los cuatro»; en castellano: *Patrones de diseño*, Pearson, 2002). Otros: Cooper (*Java Companion*), Metsker (*Java Workbook*), Eckel (*Thinking in Patterns*), hillside.net.

### 2. Clasificaciones
**Por nivel** (Pavón 9-10)
| Nivel | Qué es | Ejemplos de la fuente |
|---|---|---|
| **Arquitecturales** | Paradigma para estructurar todo el sistema: subsistemas predefinidos y reglas para relacionarlos. | Jerarquía de capas, tuberías y filtros, cliente/servidor, maestro-esclavo, control centralizado y distribuido |
| **De diseño** | Esquema para estructurar subsistemas y componentes. | Proxies, factorías, adaptadores, composición, broker |
| **Elementales (idioms)** | Específicos de un lenguaje; cómo implementar partes de un patrón. | Modularidad, interfaces mínimas, encapsulación, objetos, acciones y eventos, concurrencia |

**Patrón de diseño vs. patrón de arquitectura** (MitoCode): términos que se confunden. **POSA** (*Pattern-Oriented Software Architecture*, 5 volúmenes) es la referencia de arquitectura; **MVC** es un patrón de **arquitectura**, aunque el curso lo trata igual porque «siempre lo piden».

**Patrones vs. armazones (frameworks)** (Pavón 11-13)
- Patrón: **más abstracto** (independiente del lenguaje), **más chico** (un armazón incorpora varios patrones) y **menos especializado** (un armazón es de un dominio: finanzas, telecomunicaciones, ventanas, bases de datos…).
- Armazón = **aplicación medio acabada**; se completa por herencia e instanciando componentes. **Invierte el control**: el armazón decide qué métodos se llaman ante cada evento (vos escribís el código al que él llama).
- **Biblioteca de clases** → la aplicación invoca a la biblioteca → reutilización **de código**. **Armazón** → el armazón invoca a la aplicación → reutilización **de diseño y código**.

**MVC — Modelo-Vista-Controlador** (Pavón 14, como «ejemplo de patrón de diseño»): Smalltalk (Krasner y Pope, 1988), Swing. Distribuye responsabilidades: **Modelo** = la aplicación/datos; **Vista** = lo que se muestra en pantalla; **Controlador** = objetos de control y eventos. EHU lo conecta con **Observer** (la vista observa al modelo).

**Por propósito** (las 3 categorías; EHU 8, Pavón 16, MitoCode)
| Categoría | EHU | Pavón / MitoCode |
|---|---|---|
| **De creación** (creacionales) | El proceso de creación de objetos | Inicialización y configuración de clases y objetos |
| **Estructurales** | La composición de clases y/u objetos | Desacoplar interfaz e implementación; ¿cómo se componen clases y objetos? |
| **De comportamiento** | Cómo interactúan y se reparten responsabilidades | Interacciones dinámicas; ¿cómo interactúan y se distribuyen responsabilidades? |

**Tabla GoF: propósito × ámbito** (EHU 9; repetida en 23, 35 y 57). La EHU muestra la tabla sin explicar el eje; lo explica Pavón: ámbito **de clase** = usa **herencia** (creacionales, Pavón 23; estructurales, Pavón 55), una relación que «se define en tiempo de compilación» (Pavón 62); **de objeto** = **delega** en otro objeto / **composición de objetos en tiempo de ejecución** (Pavón 23 y 55). Ojo: la lista de Pavón 23 tiene los creacionales invertidos (ver Observaciones). ✓ = patrón que la EHU desarrolla.
| | Creación | Estructural | Comportamiento |
|---|---|---|---|
| **Clase** | ✓ Factory Method | ✓ Adapter (de clase) | Interpreter, Template Method |
| **Objeto** | Abstract Factory, Builder, Prototype, ✓ Singleton | ✓ Adapter (de objeto), Bridge, ✓ Composite, Decorator, ✓ Facade, Flyweight, Proxy | Chain of Responsibility, Command, ✓ Iterator, Mediator, Memento, ✓ Observer, State, ✓ Strategy, Visitor |

Son **23 patrones GoF**: 5 de creación, 7 estructurales, 11 de comportamiento (conteo propio sobre la tabla; las fuentes no dan el número).

**Cómo elegir un patrón** (Pavón 17): ver cómo los patrones resuelven problemas de diseño · buscar la **intención** de cada uno · estudiar cómo se interrelacionan · estudiar patrones de propósito similar · examinar la **causa de un rediseño** · considerar **qué debería ser variable**.

**Cómo usar un patrón — 7 pasos** (Pavón 18): 1) leerlo para tener una visión general → 2) estudiar estructura, participantes y colaboraciones → 3) ver un ejemplo codificado → 4) elegir nombres significativos para los participantes → 5) definir las clases → 6) nombrar las operaciones según la aplicación → 7) implementar las operaciones.

### 3. Patrones fundamentales (solo EHU 10-22; no están en la tabla GoF)
**DELEGATION**
- **Utilidad:** extender y reutilizar la funcionalidad de una clase **sin usar herencia**.
- **Ventajas:** reemplaza la herencia múltiple · permite **ocultar** métodos que se heredarían · compartir código que no se puede heredar.
- **Problema:** C quiere `a1()` de A y `b1()` de B, pero el lenguaje **no tiene herencia múltiple** y C **no quiere todos** los métodos de B (`b2()`).
- **Solución:** C hereda de A y **usa** un objeto B (relación «usa», no herencia); agrega a mano los métodos que quiere y los reenvía: `class C extends A { B objB = new B(); void b1() { objB.b1(); } }`.

**INTERFACE**
- **Utilidad:** definir un comportamiento **independiente de dónde se use**. **Ventajas:** **desacople entre comportamiento y clase**; clases «Utilities».
- **Problema:** `Utilities.imprimirEstructura(????? o)` recorre `o` con `irAlPrimero()`, `tieneElems()`, `obtenerSiguiente()`: ¿de qué tipo es `o`?
- **Solución:** el parámetro es de un **tipo interfaz** (`Recorrible`) y toda clase que quiera usarlo la **implementa** (`class MiClase<T> implements Recorrible<T>` con un `Vector` y una posición).
- **Ejemplo:** biblioteca JGL: `Counting.countIf(queue, new MayorEdad())`, donde `MayorEdad implements UnaryPredicate`.

**MARKER INTERFACE**
- **Utilidad:** indicar **atributos semánticos** de una clase (una interfaz vacía que «marca»).
- **Ventajas:** se puede preguntar si un objeto es de cierto tipo sin asumir su clase concreta (útil en clases de utilidades).
- **Solución:** `if (o instanceof Marker) {...} else {...}`.
- **Ejemplo:** en Java, `Serializable` y `Cloneable`.

### 4. Patrones de creación
**Generalidades** (Pavón 20-23)
- En Java se crea con `new ClaseObjetos()`; una clase **Factoría** puede decidir **qué clase concreta** instanciar para un tipo dado.
- Hacen al sistema **independiente de cómo se crean, componen y representan** sus objetos; sistemas que dependen más de la **composición de objetos que de la herencia de clases**.
- Temas recurrentes: **encapsulan** qué clases concretas se usan y **ocultan** cómo se crean y se juntan (el resto del sistema ve solo interfaces) → independencia de **qué** se crea, **quién**, **cómo** y **cuándo**.
- Pavón agrega **Object Pool**: como Singleton, pero asegura un **conjunto determinado** de ejemplares.

**SINGLETON** (EHU 24-28 · Pavón 46-51 · MitoCode, en el temario)
- **Intención:** asegurar que una clase tiene **una sola instancia** y dar un **punto de acceso global** a ella.
- **Motivación / ventajas:** clases que gestionan **de manera centralizada un recurso**; ej. un **spooler de impresión** (aunque haya varias impresoras), **un sistema de archivos**, **un gestor de ventanas**. Una **variable global no garantiza** que se instancie una sola vez.
- **Aplicación** (Pavón): cuando solo puede haber un ejemplar accesible desde un punto conocido; cuando ese ejemplar podría **extenderse por herencia** y los clientes deberían usar la subclase sin cambiar su código.
- **Solución:** **constructor privado** + **atributo estático** con la instancia + **método estático** `getInstance()` que la devuelve.
- **Código EHU (creación anticipada):** `private static CSingleton laInstancia = new CSingleton(); private CSingleton() {} public static CSingleton getInstance() { return laInstancia; }`.
- **Código Pavón (creación perezosa):** `getEjemplar()` crea la instancia **solo la primera vez** (`if (ejemplar == null) ejemplar = new Singleton();`); constructor **protected**. Uso: `Singleton.getEjemplar().metodo()`.
- **Inconveniente** (EHU): una subclase `Cloneable` podría sacar copias con `clone()` → declarar la clase **`final`**.
- **Consecuencias** (Pavón): acceso **controlado** · **espacio de nombres reducido** (sin variables globales) · se pueden **refinar operaciones por herencia** · permite un **número variable** de ejemplares (→ Object Pool) · **más flexible que los métodos `static`** (que no admiten más de un ejemplar y en C++ no pueden ser virtuales).
- **Herencia:** ¿qué subclase devuelve `instance()`? Por variables de entorno, implementando `instance()` en las subclases o con un **registro de singletons**.
- **Ejemplo EHU:** `Facultad` (única, `final`, `Serializable`) con listas de profesores, estudiantes, asignaturas y matrículas.
- Otros patrones suelen ser singletons: la **factoría concreta** de una Factoría Abstracta y la **Fachada** (Pavón).

**FACTORY METHOD — Método Factoría / Virtual Constructor**
- **EHU (29-34), versión «clase fábrica»:**
  - **Utilidad:** separar la clase que **crea** los objetos de la jerarquía de objetos a instanciar. **Ventajas:** creación **centralizada**, **facilita la escalabilidad**, el usuario **se abstrae** de qué instancia se crea.
  - **Problema:** varios programas repiten `if (tipo==1) create A' else create A''`. ¿Qué pasa si se agrega A'''? Hay que tocar todos.
  - **Primera solución:** un método estático `A.create(tipo)` en la superclase → obliga a **recompilar todas las subclases** y puede que no tengamos el código de A.
  - **Solución final:** `A` es una **interfaz** (A1, A2 la implementan) y una clase aparte **`CFactory`** tiene `A create(String tipo)` (`if "TIPO 1" → new A1()`, `"TIPO 2" → new A2()`). La `Aplicación` pide `fact.create("TIPO 2")` y nunca hace `new`. Para sumar A3: crear la clase y tocar **solo CFactory**.
- **Pavón (24-29), versión GoF:**
  - **Propósito:** que una clase **difiera la instanciación a sus subclases** (ellas deciden qué clase crear).
  - **Motivación:** un **armazón** maneja clases abstractas pero no conoce las concretas de cada aplicación; el método factoría saca ese conocimiento fuera del armazón.
  - **Ejemplo:** `Aplicacion.nuevoDocumento()` hace `doc = crearDocumento(); documentos.anadirDocumento(doc); doc.abrir();` y la subclase `MiProcesadorTextos` redefine `crearDocumento()` → `return new DocumentoTextual()`.
  - **Aplicación:** la clase no puede anticipar qué objetos crear · quiere que sus subclases lo especifiquen · delega en una subclase auxiliar y se quiere localizar ese conocimiento.
  - **Participantes:** **Product** (interfaz de lo creado), **ConcreteProduct**, **Creator** (declara el método factoría; puede tener una implementación por defecto), **ConcreteCreator** (lo redefine).
  - **Consecuencias:** elimina enlazar clases específicas en el código · **más flexible** que crear directamente (puede tener comportamiento por defecto, ej. al crear un archivo mostrar un diálogo para abrir uno existente) · **conecta jerarquías paralelas** (manipuladores de figuras).
  - **Implementación:** método abstracto o con implementación por defecto · **parametrizado** `create(ProductId)` para varios tipos (≈ la versión EHU).
  - **Desventaja** (discusión, Pavón 52): requiere **una subclase nueva por cada tipo de producto**.

**ABSTRACT FACTORY — Factoría Abstracta / Kit** (Pavón 30-37 · MitoCode «fábrica abstracta»)
- **Propósito:** una interfaz para crear **familias de objetos relacionados** sin especificar sus clases concretas.
- **Motivación:** soportar varios **sistemas de ventanas / apariencias (Look & Feel)**: Java, Motif, Windows.
- **Esquema (en palabras):** `WidgetFactory` declara `CreateScrollBar()` y `CreateWindow()`; `MotifWidgetFactory` y `PMWidgetFactory` los implementan y devuelven `MotifWindow`/`MotifScrollBar` o `PMWindow`/`PMScrollBar`. El cliente solo conoce `WidgetFactory`, `Window` y `ScrollBar`.
- **Participantes:** FactoríaAbstracta, FactoríaConcreta1/2, ProductoAbstractoA/B, productos concretos (A1, A2, B1, B2), Cliente.
- **Aplicación:** sistema independiente de cómo se crean sus productos · configurable con **una de varias familias** · **obligar a usar juntos** objetos de una familia · ofrecer una biblioteca mostrando solo interfaces.
- **Consecuencias:** ✔ oculta las clases de implementación · ✔ **cambiar toda la familia de una vez** cambiando la factoría concreta · ✔ **consistencia** entre productos · ✘ **cuesta agregar nuevos tipos de producto** (hay que extender la interfaz de la factoría).
- **Implementación:** factorías como **singletons** · crear productos con un **método factoría** por producto o con **prototipos** (la factoría guarda un prototipo de cada producto y clona) · factorías extensibles con un parámetro de tipo (obliga al cliente a hacer *casting*).
- **Ejemplo real — Swing:** `LookAndFeel` = factoría abstracta; `UIManager` elige la concreta; `ComponentUI` = producto abstracto; `BasicListUI`, `MetalListUI` = productos concretos (`UIManager.setLookAndFeel(...)`).

**BUILDER — Constructor** (Pavón 38-45)
- **Propósito:** construir un **objeto complejo** indicando solo su tipo y contenido, ocultando los detalles de construcción.
- **Motivación:** un lector de RTF (`RTFReader`, el **director**) recorre el texto y, por cada token (carácter, cambio de fuente, párrafo), llama al **conversor** (`TextConverter`, el **builder**). Hay un conversor por formato: `ASCIIConverter` → texto ASCII, `TeXConverter` → TeX, `TextWidgetConverter` → widget de texto. Se separa **interpretar** el formato de **cómo se representa**.
- **Aplicación:** el algoritmo de creación debe ser independiente de las partes y de cómo se juntan · el proceso debe permitir **representaciones diferentes**.
- **Participantes:** **Director** (construye usando la interfaz del Builder), **Builder** (interfaz para crear partes), **ConcreteBuilder** (construye y junta las partes), **Producto**.
- **Colaboración:** el cliente crea el ConcreteBuilder → crea el Director pasándoselo → `Construct()` → el director llama `BuildPartA/B/C()` → el cliente pide `GetResult()` al builder.
- **Consecuencias:** variar la **representación interna** (basta otro builder) · separa código de **construcción** del de **representación** · **más control** (paso a paso; el director recupera el producto solo cuando está terminado).
- **Relacionados:** con **Factoría Abstracta** también se arman objetos complejos, pero Builder enfatiza el **paso a paso** y la Factoría las **familias** · el producto suele ser un **Composite** · puede usar **Método Factoría** · **Visitor** permite darlo «todo de golpe».

**PROTOTYPE — Prototipo** (sin sección propia)
- Pavón 23: «factoría para **clonar** nuevos ejemplares **copiando de un prototipo**». Pavón 36: una factoría concreta puede guardar un prototipo de cada producto y crear los nuevos **clonándolos**. Pavón 52: «construye un producto copia de otro prototipo».
- EHU: en la tabla GoF (creación, objeto), sin desarrollar; relacionados: `Cloneable` (Marker Interface) y `clone()` (inconveniente del Singleton).
- MitoCode: figura en el temario («el prototipo»).

**Discusión de los creacionales** (Pavón 52): dos formas de parametrizar un sistema según las clases que crea:
1. **Herencia:** subclase del creador → **Método Factoría** (una subclase por producto).
2. **Composición:** un objeto sabe qué clases crear → **Factoría Abstracta** (varias clases), **Builder** (paso a paso), **Prototipo** (copia). Más flexibles pero **más complejos**.

### 5. Patrones estructurales
**Generalidades** (Pavón 54-55): lo central son las **relaciones de uso** entre objetos, determinadas por sus **interfaces**; se busca que **un cambio en los requisitos no cambie esas relaciones**. **De clase** (herencia: herencia múltiple, Class Adapter) / **de objeto** (composición en ejecución: Object Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy).

**ADAPTER — Adaptador / Wrapper (envoltorio)** (EHU 36-43 · Pavón 56-61)
- **Intención:** **convertir la interfaz** de una clase en la que esperan los clientes; que clases con interfaces **incompatibles** trabajen juntas.
- **Cuándo** (EHU + Pavón): usar una clase **existente** (ej. de una biblioteca) cuya interfaz no es la que se necesita · **envolver código no OO** con forma de clase · crear una clase reutilizable que coopere con clases imprevistas · agregar funcionalidad que la clase reutilizada no tiene.
- **Problema** (EHU): `A.ejec(C c)` espera la interfaz C (`m1()`, `m2()`), pero tenemos un B (`b1()`, `b2()`) que no la implementa.
- **Solución** (EHU): `AdapterB implements C`, guarda un B y traduce: `m1()` llama a `b1()`, `m2()` a `b2()`. Uso: `a.ejec(new AdapterB(b))`.
- **Código EHU «Ejemplo I»** (de *Thinking in Patterns*): `WhatIUse.op(WhatIWant)` llama `f()`; `WhatIHave` tiene `g()` y `h()`; `Adapter implements WhatIWant` y su `f()` llama a `g()` y `h()`.
- **Ejemplos:** JGL `IntArray` adapta un `int[]` a la interfaz `Sequence` para usar `Sorting.sort(intArray)` (EHU) · editor gráfico (`Gráfico` con `Dibujar()`/`Mover()`) que reutiliza `Label` de otro toolkit (`Draw()`/`Move()`) (EHU) · `TextShape` adapta `TextView` a `Shape` para el `DrawingEditor` (Pavón).
- **Dos variantes** (Pavón): **de clase** (hereda de la adaptada e implementa la interfaz objetivo) / **de objeto** (contiene un objeto adaptado y le delega). Participantes: **Target**, **Client**, **Adaptee**, **Adapter**.
- **Consecuencias** (Pavón): de **clase** → no sirve para adaptar una clase **y sus subclases**; puede redefinir métodos; un solo objeto. De **objeto** → un adaptador para la clase y **todas sus subclases**; agrega funcionalidad a todos a la vez; cuesta más redefinir comportamiento. La adaptación va desde **renombrar métodos** hasta **agregar operaciones**.

**BRIDGE — Puente / Handle-Body** (Pavón 62-67)
- **Propósito:** **desacoplar una abstracción de su implementación** para que **evolucionen independientemente**.
- **Motivación:** con herencia la implementación se fija en compilación; si hay muchas abstracciones (`Window`, `IconWindow`, `TransientWindow`) y varias plataformas (X Window, Presentation Manager), las clases se multiplican. Solución: `Window` guarda una referencia a `WindowImp` y le delega (`DrawRect()` llama 4 veces a `imp->DevDrawLine()`); `XWindowImp` y `PMWindowImp` implementan por plataforma.
- **Aplicación:** evitar el vínculo permanente (cambiar la implementación **en ejecución**) · extender abstracciones e implementaciones por separado (y **reducir la proliferación de clases**) · que cambiar la implementación **no obligue a recompilar** a los clientes · **compartir** una implementación entre objetos.
- **Participantes:** **Abstraction**, **RefinedAbstraction**, **Implementor**, **ConcreteImplementor**.
- **Consecuencias:** se desacoplan interfaz e implementación (menos dependencias de compilación, arquitectura en niveles) · **mejor extensibilidad** · oculta detalles a los clientes.
- **Implementación:** la **Factoría Abstracta** (que puede ser Singleton) crea y configura el Bridge.
- **Bridge vs. Adapter:** los dos reenvían a un objeto de otra interfaz, pero **Adapter** arregla incompatibilidades **de algo que ya existe**; **Bridge** se planifica **al empezar el diseño**.

**PROXY — Apoderado / Surrogate / Virtual proxy** (Pavón 68-74 · MitoCode, temario)
- **Propósito:** un **sustituto** de otro objeto **para controlar el acceso** a él; ofrece **la misma interfaz**.
- **Motivación:** **postergar el costo de crear** un objeto hasta que haga falta. Ejemplo: un documento con imágenes pesadas; el editor guarda un `ImageProxy` (solo el nombre de archivo y el tamaño). Cuando hay que dibujar: `Draw()` → si la imagen no está cargada, `image = LoadImage(fileName)`; después `image->Draw()`. `GetExtent()` → si no está cargada devuelve el tamaño guardado, sin cargarla. `Image` e `ImageProxy` comparten la interfaz `Graphic` (`Draw`, `GetExtent`, `Store`, `Load`).
- **Tipos:**
  - **Remoto:** representa un objeto en otro espacio de memoria/proceso (stubs de RPC y CORBA).
  - **Virtual:** posterga crear objetos caros (imágenes en documentos).
  - **De protección:** controla el acceso (derechos de acceso distintos).
  - **Referencia inteligente:** acción extra al acceder: **contar referencias** para liberar el objeto, **cargar un objeto persistente** la primera vez, **sincronizar** con un cerrojo.
- **Participantes:** **Subject** (interfaz común), **RealSubject** (el objeto real), **Proxy** (guarda una referencia al real, controla el acceso y puede crearlo/destruirlo).
- **Consecuencias:** introduce un **nivel de indirección** (el remoto oculta dónde está el objeto; el virtual mejora la eficiencia; protección y referencias inteligentes hacen tareas internas) · permite **copy-on-write** (copiar un objeto costoso solo si se modifica).
- **Implementación:** no necesita conocer la clase concreta del real (usa la interfaz) · en C++ se sobrecarga `->`.
- **Relacionados:** caso particular de **Bridge** (una sola implementación; controla acceso en vez de cambiar implementación) · **Adapter** da **otra** interfaz, Proxy la **misma** · **Decorator** se implementa parecido pero **agrega responsabilidades**; Proxy **solo controla el acceso**.

**COMPOSITE — Compuesto / Composición** (EHU 44-51 · Pavón 75-80)
- **Intención:** componer objetos en **jerarquías todo-parte** (árbol) y que el cliente trate **igual** a los objetos **simples y compuestos**.
- **Problema** (EHU, «la escalabilidad»): un documento tiene páginas → columnas → líneas de texto → caracteres; páginas y columnas pueden tener marcos; marcos, columnas; columnas, marcos y líneas, imágenes. Modelar cada relación por separado explota.
- **Solución:** una clase común `ElementoDeDocumento`; hojas: `Carácter`, `Imagen`; compuesto: `ElemDeDocCompuesto` (Documento, Página, Columna, Marco, LíneaDeTexto), que **contiene 0..n `ElementoDeDocumento`**. En Pavón: `Graphic` → hojas `Line`, `Rectangle`, `Text` y compuesto `Picture`, cuyo `Draw()` hace «para cada hijo g: `g.Draw()`» y `Add(g)` lo agrega a la lista.
- **Participantes:** **Componente** (interfaz común), **Simple/Hoja** (sin hijos), **Compuesto** (guarda hijos; `Add`, `Remove`, recorrer; reenvía la operación a cada hijo), **Cliente** (usa solo la interfaz Componente).
- **Ventajas:** tratamiento uniforme y **composición recursiva** · **cliente más simple** · **agregar componentes nuevos sin afectar a los clientes**.
- **Inconvenientes:** **difícil restringir los tipos de hijos** (hay que comprobarlo en ejecución; «diseño demasiado general») · las operaciones de hijos en los objetos simples: **seguridad vs. flexibilidad**.
- **Ejemplo real:** **AWT/Swing**: `Component` y `Container` («todo contenedor es un componente»): una ventana con cajas de texto, botones y un panel que a su vez contiene casillas. **Diseño «francamente malo»** (EHU 50): `Frame` con `addButton`, `addCheckBox`, `addTextField`… → para cada componente nuevo hay que cambiar `Frame` (**nada extensible**).
- **Implementación** (Pavón): referencia al padre, compartir componentes, orden de los hijos, *caching*, quién elimina, qué estructura de datos; los **Iteradores** recorren composites; el **Visitor** concentra operaciones.

**DECORATOR — Decorador / Wrapper** (Pavón 81-86 · MitoCode, temario)
- **Propósito:** agregar **responsabilidades a un objeto dinámicamente**; alternativa a crear subclases.
- **Motivación:** a **una** ventana (no a toda la clase) se le agregan bordes o scroll. Cadena: `BorderDecorator` → `ScrollDecorator` → `TextView`; cada decorador tiene la misma interfaz (`VisualComponent.Draw()`), llama al componente que envuelve y agrega lo suyo (`DrawBorder()`).
- **Aplicación:** responsabilidades a objetos individuales, de forma transparente · responsabilidades que se pueden **quitar** · cuando la herencia produce una **explosión de clases** o no se tiene la clase.
- **Participantes:** **Componente** (interfaz), **ComponenteConcreto**, **Decorador** (referencia al componente + misma interfaz), **DecoradorConcreto** (agrega la responsabilidad).
- **Consecuencias:** ✔ **más flexible que la herencia** (se agregan y quitan en ejecución; evita la explosión de clases; misma propiedad dos veces, ej. **doble borde**) · ✔ clases simples combinadas, «solo se incorpora lo que se usa» · ✘ **muchos objetos chicos**: difícil de entender y depurar.
- **Relacionados:** vs. **Strategy** (el decorador actúa antes/después; para cambiar lo de adentro, Strategy) · vs. **Adapter** (cambia responsabilidades, no la interfaz) · **Composite degenerado** de un solo hijo.

**FACADE — Fachada / Façade** (EHU 52-56 · Pavón 87-92 · MitoCode, temario)
- **Intención:** **simplificar el acceso a un subsistema** con **una única clase** que usan todos los clientes.
- **Problema** (EHU): cada cliente debe saber qué clase da cada servicio (`b1()` es de B, `c1()` de C, `d1()` de D…), y hay **muchos clientes**: muchas dependencias cruzadas.
- **Solución:** `class Facade { B objB = new B(); C objC = new C(); … void b1() { objB.b1(); } … }`; los clientes **solo usan la fachada**.
- **Ejemplo:** **subsistema de compilación**: `Compilador.Compilar()` como fachada de analizador léxico, sintáctico, tabla de símbolos, tokens, árbol sintáctico, generador de código (EHU y Pavón), junto a editor, linkador y depurador (EHU).
- **Aplicación** (Pavón): dar una **interfaz sencilla** a un subsistema complejo (los que necesiten detalle pueden ir directo a las clases) · cuando hay muchas dependencias clientes-implementación: la fachada **desacopla** y mejora la **independencia de subsistemas y la portabilidad** · **estructurar en capas** (una fachada como punto de entrada de cada nivel).
- **Participantes:** **Fachada** (sabe a quién delegar cada petición) y **clases del subsistema** (no conocen la fachada).
- **Consecuencias:** **oculta** los componentes · **disminuye el acoplamiento** subsistema-clientes (cambiar el subsistema sin afectar clientes; capas; menos dependencias de compilación) · **no impide** usar las clases internas (se elige entre facilidad y generalidad).
- **Implementación:** fachada abstracta con subclases por implementación · con **Factoría Abstracta** · paquetes de Java para clases públicas/privadas · normalmente **Singleton**.

**FLYWEIGHT** — solo nombrado (tabla GoF y lista de Pavón).

**Discusión de los estructurales** (Pavón 93-94): se parecen en estructura; **la diferencia es el propósito**. Adapter vs. Bridge (ya existe vs. desde el inicio) · Composite vs. Decorator (ambos composición recursiva; Composite = tratar muchos como uno; Decorator = agregar responsabilidades; se combinan) · Proxy (estructura como Decorator; especialización de Bridge).

### 6. Patrones de comportamiento
**Generalidades** (Pavón 96-98): algoritmos, **asignación de responsabilidades** y comunicación entre objetos.
- **Por herencia:** Template Method (algoritmo abstracto), Interpreter (gramática como jerarquía de clases).
- **Por composición:** Mediator (desacopla varios objetos), Chain of Responsibility, Observer (MVC).
- **Encapsulando:** Strategy (un algoritmo), Command (una petición), State (el estado), Visitor (un comportamiento), Iterator (el recorrido).

**Definiciones de una línea** (Pavón 97-98)
| Patrón | Qué hace |
|---|---|
| Chain of Responsibility | Petición delegada al proveedor de servicio responsable |
| Command | Encapsula una **petición como un objeto** |
| Interpreter | Intérprete de un lenguaje para una gramática sencilla |
| Iterator | Acceso secuencial a los elementos de una agregación |
| Mediator | Coordina las interacciones entre sus asociados |
| **Memento** | **Captura el estado de un objeto y lo restaura después** |
| Observer | Notifica automáticamente los cambios de estado a todos los dependientes |
| State | El comportamiento depende del estado (parece cambiar de clase) |
| Strategy | Abstracción para seleccionar uno o varios algoritmos |
| Template Method | Algoritmo con pasos que da una clase derivada |
| Visitor | Operaciones aplicadas a una estructura de objetos heterogénea |

**OBSERVER — Observador / publicador-suscriptor** (EHU 58-74 · Pavón, una línea · MitoCode, temario)
- **Intención:** dependencia **1 a n**: cuando el objeto observado (**sujeto**) cambia, los **n observadores** son **notificados y se actualizan solos**.
- **Motivación:** en una GUI, separar **vistas** de **datos** para tener **varias vistas sincronizadas** de los mismos datos (ej. EHU 59: el sujeto guarda a=50 %, b=30 %, c=20 % y tres observadores lo muestran como planilla, gráfico de barras y gráfico de torta; «editor-subscriptor»).
- **Solución:** el **Observable** (modelo) guarda la lista de observadores (`addObserver`, `removeObserver`, `setChanged`, `notifyObservers`); su `set(...)` llama a `notifyObservers()`. Cada **Observer** (vista) implementa `update()`, que consulta al sujeto con `get()`.
- **Secuencia:** el observador se registra (`addObserver`) → cambia un valor del sujeto → `setChanged()` + `notifyObservers()` → se llama `update()` de cada uno → cada uno pide los datos nuevos.
- **En Java (`java.util`):** clase `Observable` (`addObserver`, `deleteObserver`, `deleteObservers`, `countObservers`, `setChanged`, `hasChanged`, `notifyObservers`) e interfaz `Observer` (`update`).
- **Ejemplo 1 — temperatura:** `Observado extends Observable` con `setF()`/`setC()` (guarda °F, convierte a °C) que avisan; `Observador implements Observer` se registra en su constructor e imprime «La temperatura ha cambiado» en `update()`. `o.setF(45.5)` dispara los dos observadores.
- **Ejemplo 2 — colores:** `Subject` con una lista desplegable ROJO/VERDE/AZUL; varias ventanas `ObserverQuePinta` cambian su color de fondo.
- **Adaptabilidad:** (A) **agregar un observador** que escriba 1/2/3 por color → solo una clase nueva; (B) **cambiar el sujeto** (casillas en vez de lista) → solo el sujeto, que sigue notificando. Los otros no se tocan.
- Relación con **MVC**: el modelo es el sujeto y las vistas son observadores (EHU 60 y 63; Pavón 96).

**STRATEGY — Estrategia / Policy** (EHU 75-79 · Pavón 102-106 · MitoCode, temario)
- **Intención:** encapsular una **familia de algoritmos** en clases **intercambiables**; el algoritmo se elige según el objeto.
- **Ventajas:** **cambiar el algoritmo en ejecución** · **eliminar condicionales** (`if cond1 operac1() else if cond2 …`: agregar una forma nueva obligaría a cambiar el Cliente).
- **Solución:** el **Cliente/Contexto** tiene una referencia `Strategy s` y siempre llama `s.operac()`; cada `StrConcrX` implementa un algoritmo. Se elige al crear: `new Cliente(new StrConcr1())`.
- **Ejemplos:** `SistemaLineal.Resolver()` delega en `MétodoResolución1/2/3` (EHU) · `Composition` delega en `Compositor` el algoritmo de corte de líneas (por líneas, párrafos o cantidad fija de caracteres) (Pavón).
- **Aplicación** (Pavón): muchas clases que solo difieren en un comportamiento · variantes de un algoritmo · ocultar estructuras de datos del algoritmo · reemplazar condicionales.
- **Participantes:** **Context**, **Strategy** (interfaz común), **ConcreteStrategy A/B/C**. El contexto le pasa los datos a la estrategia o le da una referencia a sí mismo.
- **Consecuencias:** ✔ familias de algoritmos (factor común) · ✔ elimina condicionales · ✔ varias implementaciones del mismo comportamiento · ✘ **el cliente tiene que conocer las estrategias** para elegir.

**TEMPLATE METHOD — Método plantilla** (Pavón 99-101)
- **Propósito:** definir el **esqueleto de un algoritmo** dejando **detalles a las subclases**.
- **Aplicación:** escribir **una vez** las partes fijas · **refactorizar** (identificar diferencias → separarlas en operaciones nuevas → reemplazar con un método plantilla que las llama) · definir **puntos de extensión** (frameworks).
- **Participantes:** **AbstractClass** (`TemplateMethod()` llama a `PrimitiveOperation1()`, `PrimitiveOperation2()`…) y **ConcreteClass** (implementa los pasos).
- **Consecuencias:** **reutilización de código** · **invierte el control** (el framework llama a tus métodos, «principio de Hollywood» **[fuera del material: el nombre]**) · puede llamar a operaciones concretas, primitivas, métodos factoría y **hooks** (por defecto no hacen nada; las subclases los extienden).
- **Template vs. Strategy** (Pavón 106): Template usa **herencia** para variar **parte** del algoritmo; Strategy usa **delegación** para variar **todo**. Los métodos plantilla suelen llamar a métodos factoría.

**ITERATOR — Iterador** (EHU 80-82)
- **Intención:** recorrer **secuencialmente** una colección **sin revelar su representación interna**.
- **Ventaja:** quien recorre depende solo de la interfaz, no de la colección concreta.
- **Participantes:** **Iterador** (`hasNextItem()`, `getNextItem()`), **IteradorConcreto** (guarda la posición), **Agregado** (`CrearIterador()`), **AgregadoConcreto** (`return new IteradorConcreto(this)`).
- **Ejemplo Java:** `Enumeration` sobre `Vector.elements()` y `Hashtable.keys()` con `hasMoreElements()` / `nextElement()`.

### 7. Lo que trae el video (MitoCode)
- Contexto: código «sin pies ni cabeza», miedo a tocar algo y romper todo, dificultad para agregar funcionalidad → aparecen cuando el software **evoluciona** y lo tocan **varias personas** sin estándar.
- **GoF** («Gang of Four») y sus **3 categorías**: creacionales (**inicialización y configuración** de objetos), estructurales (**separan interfaz de implementación**, cómo agrupar clases y objetos en estructuras mayores), de comportamiento (**comunicación** entre objetos).
- **Diseño vs. arquitectura:** POSA (5 volúmenes); MVC es de arquitectura.
- **Temario:** singleton, factoría, fábrica abstracta, **prototipo**, MVC, fachada, decorador, **proxy**, command, observer, strategy, DAO (muy probable: la transcripción dice «el famoso dado»), **inyección de dependencias**, combinaciones (MVC + fachada), **antipatrones**, proyecto web JSF.
- **Antipatrones:** «malas prácticas», escenarios típicos clasificados como **lo contrario a una solución estandarizada** (lo contrario de un patrón). Única mención en todo el material.
- Para el curso: UML básico, Java (JDK 8), Eclipse + Maven; «la teoría es universal», sirve en cualquier lenguaje.

## Programa vs. material
| Ítem del programa | Estado | Dónde está |
|---|---|---|
| Patrones de diseño (concepto) | ✅ Cubierto | EHU 1-9 · Pavón 2-18 · video |
| Creacionales | ✅ Cubierto | Pavón 20-52 (Método Factoría, Factoría Abstracta, Builder, Singleton) · EHU 24-34 (Singleton, Factory Method) |
| Estructurales | ✅ Cubierto | Pavón 54-94 (Adaptador, Bridge, Proxy, Composite, Decorador, Fachada) · EHU 36-56 (Adapter, Composite, Facade) |
| De comportamiento | ✅ Cubierto | EHU 58-82 (Observer, Strategy, Iterator) · Pavón 96-106 (Template Method, Estrategia + 1 línea de los demás) |
| Concepto de anti patrón | ⚠️ Parcial | Solo el video (~8:39): «malas prácticas… lo contrario a una solución estandarizada». EHU 50 muestra un «diseño francamente malo» (sin llamarlo antipatrón). Sin ejemplos con nombre. |
| Memento | ⚠️ Parcial (solo definición) | Pavón 97: «captura el estado de un objeto y lo restaura posteriormente»; EHU en la tabla GoF. Sin problema, solución ni ejemplo. |
| Proxy | ✅ Cubierto | Pavón 68-74 (completo, con los 4 tipos); EHU solo en la tabla; video en el temario. |
| Prototipo | ⚠️ Parcial | Pavón 23, 36, 52 (clonar a partir de un prototipo); EHU tabla + `Cloneable`; video en el temario. Sin sección propia. |
| Singleton | ✅ Cubierto | EHU 24-28 · Pavón 46-51 · video (temario). |
| Testeabilidad | ❌ Sin material | No aparece en ninguna fuente. |
| Escalabilidad | ⚠️ Parcial | Como ventaja, sin definir: Factory Method «facilita la escalabilidad» (EHU 29); Composite «el problema: la escalabilidad» (EHU 45); «solución extensible» (EHU 49). |
| Descomposición | ⚠️ Parcial | Sin la palabra. Indirecto: subsistemas y **capas** (Fachada), jerarquías todo-parte (Composite), «programación modular» y «modularidad» (Pavón 5 y 10), patrones arquitecturales. |
| Acoplamiento y cohesión | ⚠️ Parcial (acoplamiento) / ❌ (cohesión) | Acoplamiento: Fachada «disminuye el acoplamiento» (Pavón 91; «desacopla» en 89, «reducción del acoplamiento» en 92); Bridge «desacopla abstracción e implementación»; Interface «desacople entre comportamiento y clase»; Mediator «para desacoplarlos»; estructurales «desacoplar interfaz e implementación». **Cohesión: cero menciones.** |
| Flexibilidad | ⚠️ Parcial | Como consecuencia, sin definir: «hacen el diseño flexible y reusable» (EHU 2); consecuencias (Pavón 15); Método Factoría, Decorador, Singleton «más flexible que…»; Composite «seguridad frente a flexibilidad». |
| Portabilidad | ⚠️ Parcial | Pavón 15 (consecuencia) y 89 (Fachada «mejora la independencia de subsistemas y la portabilidad»); Bridge y Factoría Abstracta resuelven varias **plataformas** (X/PM, Motif/Windows) sin usar la palabra. |
| Reúso | ✅ Cubierto | Título de la EHU («Reutilización del software»); Pavón 2, 6, 8, 11-13 (patrones vs. armazones vs. bibliotecas), 101 (Template); Delegation y Adapter (reutilizar clases existentes); video («reutilizables y mantenibles»). |

## Observaciones
**Inconsistencias entre fuentes**
- **Factory Method no es lo mismo en las dos:** la EHU llama «Factory Method» a una **clase fábrica con `create(tipo)` e `if`** (lo que suele llamarse *simple factory* **[fuera del material]**); Pavón da la versión GoF (**las subclases deciden** qué crear redefiniendo el método). La versión EHU coincide con el «método factoría parametrizado» de Pavón 29. Para examen: definición GoF (Pavón) y ejemplo EHU como variante parametrizada.
- **Pavón 23 invierte el ámbito de los creacionales:** pone Factoría Abstracta y Builder como «de clase (herencia)» y Método Factoría, Prototype y Singleton como «de objeto (delega)». La tabla GoF de la EHU y **la propia discusión de Pavón 52** dicen lo contrario: **Método Factoría es el único de clase** (usa subclases) y los demás son de objeto (composición). Quedarse con la tabla GoF.
- **Singleton: ¿se hereda o no?** La EHU lo declara **`final`** para que nadie herede (y con constructor `private`); Pavón usa constructor **`protected`** y presenta como ventaja **heredarlo** para configurar el ejemplar (registro de singletons). La EHU crea la instancia al cargar la clase (anticipada); Pavón la primera vez que se pide (perezosa).
- **Cita de Alexander mal traducida en la EHU:** «sin tener que hacer dos veces lo mismo»; Pavón (más fiel al original): «sin siquiera hacerlo de la misma manera dos veces».
- **Elementos de un patrón:** la EHU (diap. 6) lista 3 (nombre, problema, solución) y omite las **consecuencias**; Pavón (diap. 15) lista 5. El GoF define 4: nombre, problema, solución, consecuencias **[fuera del material]**. La EHU además dice «Nombre: describe el problema de diseño».
- **MVC:** Pavón lo presenta como «ejemplo de **patrón de diseño**»; el video aclara que es un **patrón de arquitectura** (POSA).
- **Clasificación de los estructurales:** EHU = «composición de clases y objetos»; Pavón y el video = «desacoplar/separar interfaz e implementación». Son complementarias.
- El pie de todas las diapositivas de Pavón dice «Patrones de creación» aunque cubre las tres categorías (el nombre del archivo lo heredó).

**Errores dentro de las fuentes** (útiles para no copiarlos)
- EHU 16: `while (o.tieneElems() );` (el `;` deja el bucle vacío). EHU 18: `boolean tieneElems() {v.lenght < pos;}` (falta `return`, `lenght` mal escrito, comparación al revés: sería `return pos < v.size();`).
- EHU 27: el «inconveniente» del Singleton (una subclase `Cloneable`) no compila tal cual en Java, porque con constructor `private` no se puede heredar **[fuera del material]**; la idea a retener es la del `final`.
- Observer en la EHU: el código mezcla la interfaz de Java (`update(Observable, Object)`, EHU 65) con una propia (`update()` y después `notificar()`, EHU 68-73) y tiene una llave de más; el diagrama de interacción de EHU 61 dice `notityObservers`; la salida de EHU 66 muestra un `Observador2` que nunca se define. La EHU nombra `removeObserver` (60) y `deleteObserver` (62).
- Erratas: «Desing Patterns», «Chain of Responsability» (ambas fuentes), «Bulider», «ventanes», «familias de objetos relaciones» (relacionados) en Pavón.
- El patrón Singleton perezoso de Pavón no es seguro con hilos **[fuera del material]**.

**Nombres en inglés y en castellano**
| Inglés (GoF) | Castellano en las fuentes | Otros nombres |
|---|---|---|
| Factory Method | Método Factoría · «patrón factoría» (video) | Virtual Constructor |
| Abstract Factory | Factoría Abstracta · «fábrica abstracta» (video) | Kit |
| Builder | Builder (Pavón no lo traduce) | Constructor **[fuera del material]** |
| Prototype | Prototipo | — |
| Singleton | Singleton (sin traducir) | Instancia única **[fuera del material]** |
| Adapter | Adaptador | Wrapper (envolvente); de clase / de objeto |
| Bridge | Bridge | Handle/Body; Puente **[fuera del material]** |
| Composite | Composite · «composición» (Pavón 10) | Compuesto **[fuera del material]** |
| Decorator | Decorador | Wrapper |
| Facade | Fachada | Façade |
| Proxy | Proxy · «próximo» (error de la transcripción) | Surrogate, Virtual proxy; Apoderado **[fuera del material]** |
| Observer | Observador | Publicador-suscriptor («editor-subscriptor», EHU) |
| Strategy | Estrategia | Policy |
| Template Method | Método Template | Método plantilla **[fuera del material]** |
| Iterator | Iterador | — |
| Command | Comando · «mandamiento» (transcripción) | — |
| Memento | Memento | — |

**Transcripción del video (errores de reconocimiento)**
- «bacán o forme», «geo efe», «jefe de la eufor», «dan gang of four», «te darán un foro», «le dan un foro» = **Gang of Four (GoF)**.
- «procreacional» / «creación al» / «creación alex» = **creacionales**; «próximo» = **proxy**; «mandamiento» = **command**; «emvs» / «curva el mvc» = **MVC**; «un ml» = **UML**; «may ven», «maiden», «maybelle» = **Maven**; «el famoso dado» = probablemente **DAO**; «posa» = **POSA**; «jsf» = JavaServer Faces; «intradía» = IntelliJ IDEA; «j de cada ocho» = JDK 8; «mito con 21» = cuenta de GitHub del canal; «kolters» = sin identificar.
- «me tocó y sus amigos» es un chiste sobre la foto del GoF, no contenido.
- «el patrón del mal» (~10:16) es un chiste (bugs, variables sin usar, requisitos que cambian), no un patrón.

**Conexiones con otros temas**
- **06 OO:** herencia vs. composición es el eje de casi todos los patrones (Delegation, Decorator, Strategy, Bridge, sistemas «más dependientes de la composición de objetos que de la herencia de clases», Pavón 21); polimorfismo e interfaces son la base de Factory, Strategy, Observer.
- **07 Calidad:** flexibilidad, extensibilidad, portabilidad y mantenibilidad ↔ ISO 25010 (mantenibilidad, portabilidad).
- **04 Requerimientos:** «diseñar para el cambio» ↔ requisitos que cambian; portabilidad como requisito no funcional del producto.
- **02 Modelos de proceso:** modelo orientado a la reutilización ↔ reúso de diseños (patrones) y de diseño + código (armazones). **Ojo:** el *modelo de prototipos* (tema 02) **no** es el *patrón Prototype*.
- **03 Ágiles:** XP pide refactorización y diseño simple ↔ Template Method como técnica de refactorización (Pavón 99).

## Ideas para practicar
- Escenario → patrón (cargar una imagen pesada recién cuando se ve → Proxy virtual; un solo spooler de impresión → Singleton; usar una clase de otra biblioteca con otra interfaz → Adapter; cambiar toda la apariencia de la GUI → Abstract Factory; agregar borde/scroll a una ventana → Decorator; varias vistas de los mismos datos → Observer; evitar `if` para elegir algoritmo → Strategy; guardar el estado de un objeto para restaurarlo después → Memento; «deshacer» como caso típico de Memento **[fuera del material]**).
- Patrón → categoría (creación / estructural / comportamiento) y ámbito (clase / objeto).
- Pares confundibles: Adapter vs. Bridge · Adapter vs. Proxy · Proxy vs. Decorator · Composite vs. Decorator · Template Method vs. Strategy · Factory Method vs. Abstract Factory vs. Builder.
- Los 4 tipos de proxy con su ejemplo.
- Ventajas vs. inconvenientes (V/F): Composite, Decorator, Abstract Factory, Strategy, Singleton.
- Leer un fragmento de código y reconocer el patrón (Singleton con constructor privado, `CFactory.create(tipo)`, `Facade` que reenvía, `Adapter implements WhatIWant`).
- Nombre en inglés ↔ castellano ↔ otros nombres.
