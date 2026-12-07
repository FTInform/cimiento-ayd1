# Dudas para consultar con el docente

Al armar y verificar las preguntas de la página contra el material, aparecieron puntos donde **las fuentes no coinciden**, **el material es ambiguo** o **algo no está en el material**. En la página, esas preguntas citan su fuente o van marcadas como «fuera del material». Antes del parcial conviene preguntar qué versión toma la cátedra.

## 1. Teoría General de Sistemas

- Entropía: las dos fuentes la explican distinto. Arnold y Osorio hablan de entropía y negentropía. Flórez y Thomas hablan de entropía positiva y negativa ('negantropía') y suman la sintropía. Preguntale al docente qué versión toma en el parcial, o si alcanza con la idea común: tendencia a la desorganización, segundo principio de la termodinámica.
- Retroalimentación positiva: Arnold y Osorio la ligan al crecimiento, la diferenciación y la adaptación (morfogénesis). Flórez y Thomas dicen que sus efectos son 'finalmente desintegrantes' (ruptura). Si te piden valorarla, conviene preguntar cuál de las dos lecturas espera el docente.
- Variedad: el glosario de Arnold y Osorio la define como la cantidad de elementos (y la variabilidad como n!). Sin embargo, en la entrada 'complejidad' los mismos autores asocian variedad y variabilidad al número de estados posibles. Conviene confirmar qué definición se exige.
- Recursividad: el material (Arnold y Osorio) la define como reintroducir en el sistema los resultados de sus operaciones, casi como la retroalimentación. Otra bibliografía la usa para 'sistemas dentro de sistemas'. Conviene preguntar cuál vale en el parcial.
- Sistema cerrado en Flórez y Thomas: lo definen como un sistema sin intercambio de materia ni energía, pero el ejemplo que dan (el ciclo hidrológico) recibe energía del Sol. Ese ejemplo no se usa en la página.
- Fechas: el año 1945 para la propuesta de Bertalanffy sale solo de Flórez y Thomas. Ese texto atribuye el término 'ecosistema' (1935) a un tal 'Stanley', que parece un error de la fuente, así que la página no nombra al autor. Conviene confirmar si el docente pide fechas.
- Homeostasis: Arnold y Osorio hablan de 'mantener invariante la estructura'; Flórez y Thomas, de 'constancia del medio interno' y steady state. La tarjeta combina las dos; preguntá si alcanza con cualquiera de las dos definiciones.

## 2. Modelos de proceso

- El orden de los cuadrantes del espiral (objetivos → riesgo → desarrollar y probar → planificación) sale del resumen y coincide con el sentido de las agujas del reloj en los diagramas, pero los diagramas no tienen flechas. Conviene confirmar con el docente que ese es el orden que se pide.
- Cuándo conviene cada modelo (cascada con requisitos estables, espiral con riesgo alto, transformación formal con precisión formal, reutilización con componentes existentes) sale del resumen de cátedra, no de las capturas. Hay preguntas de caso que dependen de eso: mod-05, mod-13, mod-28, mod-29 y mod2-c3.
- Prototipado evolutivo: la tesis dice que el prototipo evoluciona hasta el sistema final, pero entre las etapas pone «Diseño e implementación del sistema final». No queda claro si el sistema final es el mismo prototipo o se rehace. Conviene preguntar si la cátedra distingue prototipos evolutivos y descartables.
- Las etapas de la cascada cambian según la fuente: el diagrama del sitio A, el del sitio B, el texto del sitio B y la tesis LEL las nombran distinto. Conviene preguntar qué lista pide el docente en el examen.
- Qué modelos entran depende de la fuente: el sitio A trae 3, el sitio B 5 y la tesis LEL 3, con prototipado evolutivo. Se tomó como base la lista del sitio B; conviene confirmar que transformación formal y reutilización entran en el examen.

## 3. Metodologías ágiles

- Los «12 principios» del apunte PDF no son los oficiales; los de la clase (diap. 5-7) sí. Conviene confirmar con la cátedra que en el examen se toma la versión de la clase.
- En el diagrama de XP (Pressman), prueba unitaria e integración continua quedan entre codificación y prueba. El README y el resumen las ponen en Prueba. Si en el examen preguntan en qué actividad van, conviene consultarlo con la cátedra.
- Los roles del apunte (Agile Coach, Scrum Master, Project Manager, Product Owner) no coinciden con los de la guía oficial de Scrum. Hay que confirmar qué definición pide la cátedra.
- Las características del proceso ágil (diap. 4) son un esquema que no salió en el texto extraído; se tomaron del README del tema. Conviene compararlas con la diapositiva original.
- La duración de 30 días del sprint sale del diagrama de Pressman. Si la cátedra usa otra referencia, puede pedir «hasta un mes».

## 4. Ingeniería de requerimientos

- Métricas de no funcionales (ir-20, tabla de ir3): el texto extraído de Sommerville tiene la tabla desordenada. Se usó la asignación habitual (fiabilidad: tiempo medio entre fallas; robustez: tiempo de reinicio; portabilidad: número de sistemas objetivo), que coincide con el resumen. Conviene confirmarla con el PDF.
- Cuadro de ventajas y desventajas de la tesis (ir-46, tabla de ir6): en el texto extraído está desalineado. La asignación por posición vertical es coherente (por ejemplo, «costoso involucrar al patrocinador» va con JAD), pero hay que confirmarla con el PDF.
- Clasificación de no funcionales: el apunte usa rendimiento, seguridad y calidad; Sommerville usa producto, organizacionales y externos. Además, el apunte pone plataformas, colores y fuentes y plazos de finalización entre los funcionales. Conviene preguntarle al docente qué criterio espera en el examen.
- «Seguridad» bajo «legislativos» en Sommerville: en el original en inglés es probablemente «safety» (seguridad física), no «security». La traducción del material dice «seguridad» a secas y conviene saber cómo lo interpreta el docente.
- Validación: para la cátedra es la etapa final; para Loucopoulos va en paralelo y también se aplica a modelos intermedios. Las preguntas aclaran a qué autor se refieren, pero si en el examen preguntan «¿cuándo se valida?» sin decir autor, conviene preguntar a cuál se refieren.
- Tabla de técnicas por actividad de EcuRed (ir-48): la nota advierte que algunas X pueden estar corridas. Solo se pregunta lo que la nota afirma explícitamente: casos de uso y ESRE figuran en las cuatro actividades.
- Requisitos organizacionales «de implementación» (ir-18, ir-16): el texto extraído no define el subtipo. Se asume el ejemplo clásico de Sommerville (lenguaje o herramienta impuestos por política de la organización).

## 5. Diagramas de flujo de datos

- Orden y secuencia: el resumen de cátedra dice que el DFD no muestra el orden, pero IBM dice que ayuda a documentar «la secuencia» de un flujo. Conviene preguntarle al docente qué postura espera.
- Por qué un almacén no se conecta directo con una entidad externa: el apunte lo pone como posible pregunta de examen, pero ninguna fuente da el motivo. Preguntá qué justificación espera la cátedra.
- Nivel 0 = diagrama de contexto: IBM los iguala, pero en bibliografía clásica el «diagrama 0» suele ser la primera descomposición. Confirmá con el docente cuál usa la cátedra.
- Sinónimos de entidad externa: IBM incluye «actor» y el resumen no. Puede confundirse con el actor de los casos de uso (UML).
- Símbolo del flujo: el artículo dice «líneas horizontales»; el apunte y el resumen, «flecha». Si lo toman en el examen, conviene preguntar cuál quieren.
- La notación se llama «Yourdon y Coad», pero Coad no aparece en la historia del material. Si preguntan por su papel, el material no alcanza.
- Diccionario de datos, especificación de procesos y balanceo entre niveles no están en el material (solo aparecen en un recuadro fuera() de dfd3). Preguntá si entran en el parcial.

## 6. Orientación a objetos

- Abstracción: el resumen de cátedra la pone como 4.º pilar, pero ninguna fuente la define. Preguntale al docente si entra en el examen y con qué definición. En la página tiene una caja Definición en oo3, con un recuadro «Fuera del material» que aclara que las fuentes no la definen, una tarjeta y una pregunta (oo-40, marcada `fuera`).
- UML: la cátedra confirmó que no entra (ver §8).
- Polimorfismo: IBM lo describe de dos maneras, como usar la subclase donde se espera la superclase y como que las subclases redefinan métodos. Consultá cuál definición espera el docente, porque un ejemplo de redefinición también podría contestarse con «herencia».
- Casos de uso: la tesis LEL los considera una técnica de análisis OO, pero dice que «poco tienen que ver» con ver el sistema como objetos (dan la razón al análisis estructurado). Conviene saber qué postura toma la cátedra.
- La organización «por objetos» se cita como IEEE 830, pero el texto del material es una plantilla de ERS basada en la norma, no la norma original.
- Name mangling: el material solo dice que Python «le agrega el nombre de la clase» a los nombres con __. No da el formato exacto (_Clase__attr) ni explica que en realidad no es privado del todo. Preguntá cuánto detalle piden.
- El código de IBM está en Python 2 (print x) y la página usa Python 3 (print(x)). Confirmá qué sintaxis aceptan en un examen escrito.

## 7. Gestión de calidad y auditoría

- Auditoría interna/externa vs. de 1.ª/2.ª/3.ª parte: la cátedra define casi igual la interna y la de primera parte. Además, una auditoría de segunda parte (cliente que audita a su proveedor) podría llamarse «externa» desde el lado del proveedor. Conviene preguntar al docente si las dos clasificaciones se pueden cruzar o si las quiere separadas.
- Rendimiento vs. carga: la cátedra define el rendimiento como el comportamiento «bajo determinadas cargas», así que se superpone con la prueba de carga. Preguntar qué criterio usa el docente para distinguirlas.
- Auditoría como QA (cátedra) vs. auditoría de software de Testing IT, que en el paso 5 incluye pruebas, y las pruebas son QC. Preguntar si para el examen alcanza con «auditar es QA».
- Auditoría externa: Testing IT incluye al proveedor de licencias (Microsoft, Oracle, Adobe) y la cátedra habla de un auditor independiente. Para el examen conviene la definición de cátedra.
- El resumen de cátedra salta de la sección 9 a la 11. Confirmar con el docente que no falta una sección 10.
- Escalabilidad figura como prueba no funcional, pero no está en la lista de características de la ISO/IEC 25010 del material.
- Lo que se dice de CMMI según el SEI («indica la capacidad de administrar riesgos») viene de Nextech y no deja claro si lo indica el modelo o el nivel de madurez.


## 8. Dudas nuevas (revisión de diciembre: preguntas de aplicación, casos y desarrollo)

**Alcance**
- La cátedra confirmó que **UML no entra**. Se sacaron de la página las preguntas y tarjetas que evaluaban UML (dfd-06, oo-10 y dos tarjetas).
- **Unidad 5**: el material del campus (EHU, Pavón, MitoCode) cubre los patrones. Lo que no desarrolla (Memento, Prototipo, antipatrón, cohesión, testeabilidad) está en la §9.
- **Gestión de calidad y auditoría** no figura en la planificación 2026. ¿Entra?
- ¿Los **casos de uso** de la Unidad 2 se piden como texto (actor, flujo, escenarios) o solo como técnica de elicitación?

**TGS**
- Sistema trivial vs. cibernético: con un dispositivo que responde igual y no aprende (termostato, riego automático), las dos definiciones de Arnold y Osorio aplican. Ninguna pregunta pide elegir entre ellas.
- Negentropía: Arnold y Osorio hablan de energía importada y el resumen de cátedra dice «energía/información».

**Modelos de proceso**
- Las etapas de la cascada cambian según la fuente: sitio A, sitio B, tesis LEL y resumen. La página usa la del resumen de cátedra. ¿Cuál se toma en el examen?

**Ágiles**
- Que el Product Owner prioriza el backlog no lo dice el apunte (que solo dice que «se encarga del correcto desarrollo de un producto»), pero la página lo usa.

**Requerimientos**
- El apunte pone entre los funcionales las plataformas, los colores y las integraciones por API. Con Sommerville serían no funcionales. Las preguntas aclaran cuándo usan el criterio de Sommerville.
- Seguridad: Sommerville la ubica entre los legislativos, el apunte le da una categoría propia y en el IEEE 830 aparece en 2.4 y en 3.5.
- Validación: ¿es la etapa final (cátedra) o va en paralelo con las otras (Loucopoulos)?

**DFD**
- Fuente vs. sumidero («origina» / «recibe»): ninguna fuente lo define, solo los nombra.
- ¿Desde qué nivel aparecen los almacenes? IBM los menciona en el nivel 2; la página los dibuja desde el nivel 1.

**Calidad**
- No queda claro si «auditoría interna» y «de primera parte» son lo mismo.

## 9. Patrones de diseño (Unidad 5, material del campus)

- **Profundidad de lo que el campus no desarrolla**: Memento, Prototipo, antipatrón, testeabilidad, cohesión y los demás atributos de diseño aparecen como mucho nombrados. En la página van con definiciones estándar (GoF, Pressman), marcadas *fuera del material*. ¿Qué nivel pide la cátedra?
- **Singleton**: la EHU usa constructor privado, clase `final` y creación anticipada; Pavón usa constructor `protected`, creación perezosa y permite heredar. ¿Cuál se toma como referencia?
- **Factory Method**: la EHU lo muestra como una clase fábrica con `create(tipo)`; Pavón da la versión del GoF, con subclases que redefinen el método. La página explica las dos.
- **Pavón, diap. 23**: el ámbito clase/objeto aparece invertido respecto de la tabla del GoF (que reproduce la EHU). La página sigue la tabla del GoF.
- **MVC**: Pavón lo presenta entre los patrones de diseño; el video lo trata como patrón de arquitectura. La página lo trata como de arquitectura.
