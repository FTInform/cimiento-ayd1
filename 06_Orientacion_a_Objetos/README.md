# 06 · Orientación a objetos (diseño y programación)

## Fuentes
Solo links (no hay archivos de la cátedra).

| Archivo | Link | Qué aporta |
|---|---|---|
| `web/Invid_Diseno-orientado-a-objetos.md` | https://invidgroup.com/que-es-el-diseno-orientado-a-objetos-y-como-puede-crear-un-gran-software/ | Idea de **DOO** como imitación del mundo real, objeto = propiedades + comportamiento, **relaciones** entre objetos, prototipado rápido, proceso en 4 pasos. Divulgativo. |
| `web/IBM_POO-Python.md` | https://www.ibm.com/docs/es/spss-modeler/saas?topic=language-object-oriented-programming (+ 6 subpáginas) | **Identidad / estado / comportamiento**, clase, instancia, atributos de clase vs. instancia, métodos y `self`, **encapsulación** (`__privado`), **herencia** simple y múltiple, **polimorfismo**. Con código Python. |

## Mapa de conceptos
- **Paradigma OO:** el sistema es un conjunto de objetos que interactúan; modela el mundo real.
- **Objeto:** identidad · estado (atributos) · comportamiento (métodos).
- **Clase:** plantilla para crear objetos. **Instancia:** objeto concreto.
- **Atributo de clase** (compartido) vs. **atributo de instancia** (propio).
- **Pilares:** encapsulación (ocultar datos) · herencia (simple / múltiple; superclase / subclase) · polimorfismo · (abstracción — implícita: "modelo del problema").
- **Relaciones entre objetos** (crea, enlaza…).
- Ventajas: menos errores, reutilización, extensión, prototipado rápido, código comprensible.

## Relación con otros temas
- Casos de uso y **UML** (tema 04, tesis LEL): Jacobson, Rumbaugh y Booch, precursores del análisis y diseño OO.
- IEEE 830: organizar requisitos "por objetos" no implica diseñar en OO.
- DFD vs. UML (tema 05).

## Observaciones
- **Hueco de material:** la **abstracción** no se define explícitamente en ninguna fuente, y no hay nada de **diagramas UML** (clases, secuencia). Si entra en el examen, conviene sumar una fuente.
- El código de IBM está en sintaxis de Python 2 (`print x`).

## Ideas para practicar
- Dado un enunciado, identificar clases, atributos y métodos.
- Completar código: ¿`self.x` o `Clase.x`?
- Asociar ejemplo → pilar (subclase redefine método → polimorfismo).
