/* Tema 6 · Orientación a objetos
   Fuentes: Invid (¿Qué es el diseño orientado a objetos?), IBM Docs (POO en Python/Jython),
   y menciones en la tesis LEL (cap. 2), la IEEE 830 y el artículo de IBM sobre DFD. */
TEMA({
  id: 'oo', n: 6, t: 'Orientación a objetos',
  c: 'Objetos, clases, self, encapsulación, herencia, polimorfismo, abstracción',
  pp: 'La <b>orientación a objetos (OO)</b> es una forma de pensar un sistema como un conjunto de <b>objetos</b> que interactúan, igual que las cosas del mundo real. Cada objeto tiene datos (atributos) y comportamiento (métodos), y se crea a partir de una <b>clase</b>, que es su plantilla.',
  lecciones: [

    /* ───────────── Lección 1 ───────────── */
    { id: 'oo1',
      t: 'Qué es la orientación a objetos',
      min: 7,
      pp: 'La <b>orientación a objetos</b> es una forma de pensar un sistema como un conjunto de <b>objetos</b> que interactúan. Un <b>objeto</b> es una cosa del problema —un auto, un usuario, una cuenta— que tiene sus propios datos y sabe hacer cosas.',
      obj: ['Decir qué es la OO y qué es un objeto, con un ejemplo.', 'Distinguir propiedad, comportamiento y relación.', 'Ordenar los pasos del diseño orientado a objetos y explicar por qué el prototipo va antes.'],
      html: `${def('<p><b>La orientación a objetos (OO) es</b> una forma de pensar un sistema como un conjunto de <b>objetos que interactúan</b>, parecidos a las cosas del mundo real.</p><p><b>Un objeto es</b> una cosa del problema que junta dos partes: sus <b>propiedades</b> (los datos que lo describen) y su <b>comportamiento</b> (las tareas o funciones que puede hacer).</p>')}
${tabla(['Objeto', 'Propiedades (datos)', 'Comportamiento (lo que hace)'], [
  ['Auto', 'color, marca, modelo', 'acelerar, frenar'],
  ['Socio de un club', 'número, nombre, cuota al día', 'pagar la cuota, reservar una cancha'],
  ['Cuenta bancaria', 'número, titular, saldo', 'depositar, extraer']
])}
<p>El <b>diseño orientado a objetos (DOO)</b> es armar el sistema con esta idea. Es uno de los paradigmas (formas de trabajar) más populares y duraderos.</p>
<h3>Por qué se usa</h3>
${tabla(['Ventaja', 'Por qué'], [
  ['Código <b>limpio y comprensible</b>', 'Imita el mundo real: las piezas del programa se parecen a las cosas del problema, y se reconocen.'],
  ['<b>Menos errores</b> y <b>reutilización de código</b>', 'El programa contiene un <b>modelo del problema</b>.'],
  ['<b>Prototipado rápido</b>', 'Los objetos se pueden simular antes de programarlos completos (lo vemos abajo).']
])}
<h3>En qué se diferencia del análisis estructurado</h3>
${tabla(['', 'Análisis estructurado (DFD)', 'Orientación a objetos'], [
  ['Por dónde arranca', 'Por las <b>funciones</b> del sistema y los <b>datos que fluyen</b> entre procesos', 'Por los <b>objetos</b> del problema'],
  ['Qué identifica primero', 'Procesos, almacenes y flujos de datos', 'Objetos con sus datos y su comportamiento, y las relaciones entre ellos']
])}
${pensa('Pensá en el consultorio de la unidad de DFD. Si lo encarás con orientación a objetos, ¿por dónde empezás y qué cambia?', 'Empezás por los objetos: <b>Paciente</b> (nombre, DNI; pedir un turno), <b>Médico</b> (especialidad; ver su agenda) y <b>Turno</b> (fecha, hora). Con el DFD empezabas por los procesos («Asignar turno») y los datos que fluían entre ellos. Con OO empezás por las cosas del problema y sus relaciones (un paciente pide un turno).')}
<h3>Relaciones entre objetos</h3>
${def('<p><b>Una relación es</b> un vínculo entre <b>dos objetos distintos</b>. Las relaciones se vuelven evidentes cuando modelás los objetos.</p>')}
${ej('<p>Un blog (tipo WordPress) tiene tres objetos: <b>usuario</b> (foto de perfil, nombre de usuario, contraseña), <b>publicación</b> (título, cuerpo, imágenes) y <b>página</b>. Sus relaciones:</p><ul><li>un usuario <b>crea</b> una publicación;</li><li>un usuario <b>crea</b> una página;</li><li>una página <b>enlaza</b> a una publicación (y una publicación puede enlazar a una página).</li></ul>')}
${tabla(['', 'Propiedad', 'Relación'], [
  ['Qué es', 'Un dato que describe a <b>un</b> objeto', 'Un vínculo entre <b>dos</b> objetos'],
  ['Ejemplo', 'La publicación tiene un título', 'Un usuario crea una publicación']
])}
${pensa('¿Por qué «un usuario crea una publicación» es una relación y no una propiedad del usuario?', 'Porque vincula dos objetos distintos, cada uno con sus propios datos y comportamiento. Una propiedad es un dato que describe a un solo objeto, como su nombre de usuario.')}
<h3>Cómo se diseña: primero un prototipo</h3>
${def('<p><b>Un prototipo es</b> una versión de prueba del sistema: los objetos se <b>simulan</b> con datos falsos, incluida la interfaz (lo que ve el usuario), para ver cómo va a quedar el producto antes de programarlo completo.</p>')}
<p>El proceso sugerido tiene cuatro pasos:</p>
<ol><li><b>Identificar</b> los objetos, sus interfaces y sus relaciones.</li><li><b>Codificar un prototipo</b> con esos objetos.</li><li><b>Validar</b> el prototipo.</li><li><b>Codificar los objetos completos</b>, con toda la lógica de negocio.</li></ol>
${ej('En una red social, el prototipo tiene usuarios y publicaciones falsos. En un sistema de contabilidad interna, se simulan una transacción, un usuario y una cuenta.')}
${ojo('La <b>lógica de negocio</b> son las reglas reales del sistema: cómo se calcula, qué se permite. Va <b>al final</b>: primero se prueba la idea con el prototipo y se valida. No se valida «después de programar todo».')}
${pensa('¿Qué se gana validando el prototipo antes de programar la lógica de negocio completa? ¿Qué pasaría al revés?', 'Con objetos simulados se comprueba que los objetos elegidos y la interfaz sirven, antes de programar todo. Al revés, un error en el modelo aparecería recién con el sistema terminado, y habría que rehacer la lógica ya escrita.')}
${extra(`<p><b>De dónde sale cada ventaja:</b> el artículo de Invid destaca el código limpio y comprensible y el prototipado rápido. La documentación de IBM dice que la programación orientada a objetos crea un modelo del problema dentro del programa, y que eso da menos errores y reutilización de código.</p>
<p><b>Objetos «bajo el capó»:</b> juegos, sitios web, servicios y redes sociales usan objetos por dentro. Facebook, por ejemplo, puede verse como una gran red de objetos y relaciones, que se recorre con GraphQL.</p>
<p><b>Casos de uso:</b> los propuso <b>Jacobson</b>, uno de los tres precursores del análisis y diseño orientado a objetos (los otros dos son Rumbaugh y Booch). Después se incorporaron a UML, el lenguaje de diagramas que crearon los tres y que no entra en la materia. Como vienen de un precursor de la OO, se los suele presentar como una técnica OO. Pero la tesis LEL aclara que <b>poco tienen que ver</b> con ver el sistema como objetos que interactúan: parten de los <b>servicios o funciones</b> que el sistema ofrece a su entorno, que es lo que propone el análisis estructurado.</p>
<p><b>La ERS «por objetos» (tema 4):</b> la <b>IEEE 830</b> permite organizar los requisitos por objetos (entidades del mundo real con atributos y funciones, agrupables en clases). Pero aclara que eso <b>no implica</b> que el diseño siga el paradigma OO.</p>
<p><b>DFD y OO:</b> desde los años 90, los sistemas orientados a objetos se describen en detalle con otros diagramas, y los DFD quedaron como <b>complemento</b> de alto nivel.</p>`)}`,
      mem: ['OO = pensar el sistema como objetos que interactúan (imita el mundo real).', 'Objeto = propiedades (datos) + comportamiento (lo que hace).', 'Propiedad = describe a un objeto · Relación = une dos objetos.', 'Proceso: identificar → prototipo → validar → objetos completos con lógica de negocio.', 'Estructurado arranca por funciones y flujos de datos · OO arranca por objetos.'],
      src: 'Invid: ¿Qué es el diseño orientado a objetos?; IBM Docs: POO; tesis LEL, cap. 2; IEEE 830; IBM: ¿Qué es un DFD?',
      chk: [
        { id: 'oo1-c1', t: 's', q: '¿Cómo se piensa un sistema en el diseño orientado a objetos?',
          o: ['Como un conjunto de objetos que interactúan entre sí', 'Como una serie de procesos que transforman flujos de datos', 'Como una jerarquía de funciones con sus subfunciones'],
          w: 'El DOO piensa el sistema como objetos que interactúan, imitando el mundo real.',
          n: [null, 'Esa es la mirada de los DFD (análisis estructurado), no la de OO.', 'Partir de las funciones del sistema es lo que propone el análisis estructurado, no el DOO.'],
          src: 'Invid: ¿Qué es el DOO?' },
        { id: 'oo1-c2', t: 's', q: 'En el ejemplo del blog, ¿qué relación hay entre una página y una publicación?',
          o: ['La página enlaza a la publicación', 'La página crea a la publicación', 'La publicación es un atributo de la página'],
          w: 'En el blog, una página enlaza a una publicación (y al revés). El que crea publicaciones y páginas es el usuario.',
          n: [null, 'Crear es la relación del usuario con la publicación, no la de la página.', 'La publicación es otro objeto, no un dato que describa a la página: entre las dos hay una relación (enlazar).'],
          src: 'Invid: ¿Qué es el DOO?' },
        { id: 'oo1-c3', t: 'vf', q: 'En el proceso del diseño orientado a objetos, la lógica de negocio completa se codifica antes de armar el prototipo.',
          o: ['Falso: primero se hace y se valida el prototipo; la lógica completa va al final', 'Verdadero: el prototipo solo se puede armar con la lógica de negocio terminada', 'Verdadero: la lógica de negocio es el primer paso, antes de identificar objetos'],
          w: 'El orden es identificar objetos y relaciones, codificar un prototipo, validarlo y recién después codificar los objetos completos con la lógica de negocio.',
          n: [null, 'El prototipo simula los objetos justamente para no tener que programar todo antes.', 'El primer paso es identificar objetos, interfaces y relaciones.'],
          src: 'Invid: ¿Qué es el DOO?' }
      ] },

    /* ───────────── Lección 2 ───────────── */
    { id: 'oo2',
      t: 'Clases, instancias y atributos (en Python)',
      min: 7,
      pp: 'Una <b>clase</b> es la plantilla para crear objetos, y una <b>instancia</b> es cada objeto concreto creado con ella. Todo objeto tiene <b>identidad</b> (es único), <b>estado</b> (sus datos, en atributos) y <b>comportamiento</b> (lo que hace, en métodos).',
      obj: ['Diferenciar clase de instancia y crear una instancia en Python.', 'Reconocer identidad, estado y comportamiento en un objeto.', 'Elegir entre atributo de clase y de instancia, y usar self.'],
      html: `${def('<p><b>Una clase es</b> una <b>plantilla</b> para crear objetos: dice qué datos y qué comportamiento van a tener.</p><p><b>Una instancia es</b> un objeto concreto creado a partir de esa plantilla.</p>')}
${ej('La ficha de inscripción de un club, en blanco, es como la <b>clase</b> <code>Socio</code>: dice que todo socio tiene número y nombre. Cada ficha completada (socio 12, Ana) es una <b>instancia</b>. Con una sola clase creás todas las instancias que quieras.')}
<p>En Python, una instancia se crea «llamando» a la clase como si fuera una función:</p>
<pre><code>class Socio:
    pass          # bloque vacío: la clase todavía no define nada

ana = Socio()     # ana es una instancia de Socio
beto = Socio()    # beto es otra instancia</code></pre>
<h3>Las tres características de todo objeto</h3>
${tabla(['Característica', 'Qué es', 'En la socia Ana', 'En Python'], [
  ['<b>Identidad</b>', 'Lo que lo hace <b>único</b>: es este objeto y no otro.', 'Ana es Ana: no se confunde con ninguna otra socia.', 'Se compara con <code>is</code> / <code>is not</code>.'],
  ['<b>Estado</b>', 'Los <b>datos</b> que guarda.', 'Número 12, nombre «Ana», cuota al día.', 'Se guarda en <b>atributos</b>.'],
  ['<b>Comportamiento</b>', 'Lo que <b>hace</b> con esos datos.', 'Pagar la cuota, reservar una cancha.', 'Se programa en <b>métodos</b>.']
])}
${pensa('Dos autos del mismo color, marca y modelo, ¿son el mismo objeto? ¿Qué característica lo decide?', 'No. Tienen el mismo <b>estado</b>, pero cada uno tiene su propia <b>identidad</b>: es este auto y no otro. En Python eso se comprueba con <code>is</code>, no comparando los atributos.')}
<h3>Atributos de clase y de instancia</h3>
${def('<p><b>Un atributo de instancia es</b> un dato <b>propio de cada objeto</b>. Se escribe con <code>self.</code> adelante.</p><p><b>Un atributo de clase es</b> un dato que <b>comparten todas las instancias</b>. Se define con una asignación directa dentro de la clase.</p>')}
<pre><code>class Socio:
    club = "Club Sur"                 # atributo de clase: el mismo para todos
    def registrar(self, numero):
        self.numero = numero          # atributo de instancia: propio de cada socio</code></pre>
${tabla(['', 'Atributo de clase', 'Atributo de instancia'], [
  ['De quién es', 'De todas las instancias (compartido)', 'De cada objeto (el suyo)'],
  ['Dentro de la clase', '<code>Socio.club</code>', '<code>self.numero</code>'],
  ['Fuera de la clase', '<code>Socio.club</code> o <code>ana.club</code>', '<code>ana.numero</code>'],
  ['Ejemplo', 'El nombre del club', 'El número de socio']
])}
${pensa('En una clase <code>Alumno</code>, ¿qué dato pondrías como atributo de clase y cuál como atributo de instancia?', 'De instancia, lo que cambia de alumno en alumno: legajo, nombre. De clase, algo que comparten todos, por ejemplo el nombre de la institución. Si el legajo fuera atributo de clase, todos los alumnos tendrían el mismo.')}
<h3>Métodos y self</h3>
${def('<p><b>Un método es</b> una función definida dentro de la clase: es el comportamiento del objeto.</p><p><b><code>self</code> es</b> la instancia sobre la que se ejecuta el método. Siempre es el <b>primer parámetro</b>.</p>')}
<p>En Python hay que escribir <code>self.</code> cada vez que usás un atributo de la instancia. No hay un <code>this</code> automático como en Java.</p>
${ojo('Dentro de un método, <code>self.x</code> es un atributo <b>de la instancia</b> y <code>Clase.x</code> es un atributo <b>de la clase</b>. Confundirlos es el error típico.')}
${pensa('¿Qué pasaría si en <code>registrar</code> escribieras <code>numero = numero</code> en lugar de <code>self.numero = numero</code>?', 'El valor quedaría en una variable local del método y se perdería al terminar: no pasaría a formar parte del estado del objeto. Lo que lo guarda en la instancia es <code>self.</code>.')}
${extra(`<p><b>La forma general de una clase en Python:</b></p>
<pre><code>class nombre(superclases):
    asignaciones   # atributos de clase
    funciones      # métodos</code></pre>
<ul><li>La lista de <b>superclases</b> es <b>opcional</b> (se ve en la lección siguiente).</li><li>El nombre de la clase tiene que ser <b>único en su ámbito</b>: no puede haber otra clase con el mismo nombre en esa parte del programa.</li><li>A diferencia de Java, un archivo puede tener <b>varias clases públicas</b>. Un <b>módulo</b> de Python equivale más o menos a un <b>paquete</b> de Java.</li></ul>
<p><b>El ejemplo de la documentación de IBM</b> (el Python que usa SPSS Modeler):</p>
<pre><code>class MyClass:
    attr1 = 10                    # atributo de clase
    def method1(self):
        print(MyClass.attr1)      # se usa con el nombre de la clase
    def method3(self, text):
        self.text = text          # atributo de instancia
    method4 = method3             # alias: otro nombre para la misma función

x = MyClass()                     # x es una instancia de MyClass</code></pre>
<p><b>Atributos agregados después:</b> Python permite agregarle un atributo a una instancia ya creada, por ejemplo <code>x.color = 1</code>. Ese atributo queda <b>solo en esa instancia</b>: las otras instancias de la clase no lo tienen.</p>
<p><b>Otros nombres:</b> a los atributos también se los llama <b>variables de instancia</b> o <b>campos</b>.</p>
<p><b>Detalle de versión:</b> los ejemplos de IBM están en Python 2, donde se escribe <code>print x</code>. En Python 3 se escribe <code>print(x)</code>, como en el ejemplo de arriba.</p>`)}`,
      mem: ['Clase = plantilla · Instancia = objeto concreto (ana = Socio()).', 'Objeto = identidad (is) + estado (atributos) + comportamiento (métodos).', 'Atributo de clase = compartido (Clase.x) · de instancia = propio (self.x).', 'self = la instancia; primer parámetro de todo método.'],
      src: 'IBM Docs: Programación orientada a objetos (Python)',
      chk: [
        { id: 'oo2-c1', t: 's', q: '¿Qué es una instancia?',
          o: ['Un objeto concreto creado a partir de una clase', 'La plantilla que define atributos y métodos', 'Un atributo compartido por todos los objetos'],
          w: 'La clase es la plantilla; la instancia es el objeto concreto que se crea con ella.',
          n: [null, 'Esa es la definición de clase.', 'Eso es un atributo de clase.'],
          src: 'IBM Docs: POO' },
        { id: 'oo2-c2', t: 'comp', q: 'El estado de un objeto se guarda en sus ___.',
          o: ['atributos', 'métodos', 'superclases'],
          w: 'El estado se guarda en atributos (también llamados variables de instancia o campos); los métodos son el comportamiento.',
          n: [null, 'Los métodos manipulan el estado, pero no lo guardan: son el comportamiento.', 'Las superclases son las clases de las que se hereda.'],
          src: 'IBM Docs: POO' },
        { id: 'oo2-c3', t: 's', q: 'Desde fuera de la clase, ¿cómo podés leer el atributo de clase <code>attr1</code> de <code>MyClass</code> si <code>x</code> es una instancia?',
          o: ['Con <code>MyClass.attr1</code> o con <code>x.attr1</code>', 'Solo con <code>self.attr1</code>', 'Solo desde un método de la clase'],
          w: 'Un atributo de clase se lee desde afuera con el nombre de la clase o a través de una instancia.',
          n: [null, '<code>self</code> solo existe dentro de los métodos.', 'Los atributos de clase no están ocultos: se pueden leer desde afuera.'],
          src: 'IBM Docs: POO' }
      ] },

    /* ───────────── Lección 3 ───────────── */
    { id: 'oo3',
      t: 'Los pilares: encapsulación, herencia, polimorfismo y abstracción',
      min: 8,
      pp: 'Los <b>pilares</b> de la orientación a objetos son cuatro ideas: <b>encapsulación</b> (ocultar los datos y tocarlos solo con métodos), <b>herencia</b> (crear una clase a partir de otra), <b>polimorfismo</b> (usar la subclase donde se espera la superclase) y <b>abstracción</b> (quedarse con lo esencial del problema).',
      obj: ['Definir cada pilar en una frase y dar un ejemplo.', 'Distinguir herencia simple de múltiple y decir qué recibe una subclase.', 'Reconocer qué pilar aparece en una situación concreta.'],
      html: `<p>Los <b>pilares</b> son las cuatro ideas que sostienen la orientación a objetos. Las tres primeras salen del material; la cuarta, la abstracción, la agrega el resumen de cátedra.</p>
<h3>Encapsulación</h3>
${def('<p><b>Encapsular es</b> ocultar los datos de un objeto para que solo se puedan leer o cambiar <b>a través de sus métodos</b>.</p>')}
${ej('Tu saldo en la app del banco: no lo podés escribir a mano. Solo cambia cuando depositás o extraés, y esos métodos controlan que el cambio sea válido (por ejemplo, que no saques más de lo que hay).')}
<p>En Python, un nombre que empieza con <b>dos guiones bajos</b> (<code>__</code>) queda <b>oculto</b> (privado):</p>
<pre><code>class Cuenta:
    def abrir(self):
        self.__saldo = 0                        # __saldo queda oculto
    def depositar(self, monto):
        if monto > 0:                           # el método controla el cambio
            self.__saldo = self.__saldo + monto
    def verSaldo(self):
        return self.__saldo</code></pre>
${pensa('¿Qué se gana con que el saldo solo se pueda cambiar con los métodos de <code>Cuenta</code>?', 'Todo cambio pasa por un lugar controlado: el método puede impedir, por ejemplo, un depósito negativo o una extracción mayor al saldo. Si cualquier parte del programa pudiera escribir el saldo, nada garantizaría que quede un valor válido.')}
<h3>Herencia</h3>
${def('<p><b>Heredar es</b> crear una clase nueva (la <b>subclase</b>) a partir de otra que ya existe (la <b>superclase</b>). La subclase recibe lo que tiene la superclase y agrega lo suyo.</p>')}
${ej('Ya tenés la clase <code>Empleado</code>, con nombre y sueldo. Necesitás <code>Gerente</code>: un empleado con algo más, el área a cargo. En vez de copiar todo, <code>Gerente</code> hereda de <code>Empleado</code> y solo agrega el área.')}
<p>En Python, las superclases van entre paréntesis después del nombre de la clase:</p>
<pre><code>class Empleado: pass                         # sin herencia
class Socio: pass                            # sin herencia
class Gerente(Empleado): pass                # herencia simple: una superclase
class EmpleadoSocio(Empleado, Socio): pass   # herencia múltiple: varias</code></pre>
${tabla(['', 'Herencia simple', 'Herencia múltiple'], [
  ['Superclases', 'Una sola', 'Varias'],
  ['Ejemplo', '<code>class Gerente(Empleado)</code>', '<code>class EmpleadoSocio(Empleado, Socio)</code>']
])}
<p>La herencia trae dos beneficios: <b>reutilización</b> (lo que ya está escrito se aprovecha) y <b>facilidad de extensión</b> (solo agregás lo nuevo).</p>
${ojo('La subclase recibe solo lo <b>no oculto</b> de la superclase. Lo que empieza con <code>__</code> no le queda disponible. Si lo necesita, lo usa a través de los métodos que sí hereda: una subclase de <code>Cuenta</code> no ve <code>__saldo</code>, pero puede llamar a <code>verSaldo()</code>.')}
${pensa('Copiaste el código de <code>Empleado</code> dentro de <code>Gerente</code> en lugar de heredar. Después encontrás un error en el cálculo del sueldo. ¿Qué problema tenés?', 'Tenés que corregirlo <b>dos veces</b>, una en cada clase, y si te olvidás de una el error sigue ahí. Con herencia lo corregís una sola vez en la superclase y <code>Gerente</code> lo recibe. Eso es la <b>reutilización</b>.')}
<h3>Polimorfismo</h3>
${def('<p><b>Polimorfismo es</b> poder usar un objeto de la <b>subclase</b> donde se espera uno de la <b>superclase</b>. Además, la subclase puede <b>redefinir</b> (reescribir a su manera) un método que heredó.</p>')}
${ej(`<p>Una función liquida sueldos y espera un <code>Empleado</code>. Si le pasás un <code>Gerente</code>, funciona igual, y cada uno calcula su sueldo a su manera:</p>
<pre><code>class Empleado:
    def sueldo(self):
        return 100

class Gerente(Empleado):
    def sueldo(self):          # redefine el método heredado
        return 150

def liquidar(e):               # espera un Empleado
    return e.sueldo()

liquidar(Empleado())           # devuelve 100
liquidar(Gerente())            # también funciona: devuelve 150</code></pre>`)}
<p>La misma orden, <code>sueldo()</code>, da una respuesta distinta según el objeto que la recibe. Por eso el polimorfismo se apoya en la herencia: sin superclase y subclase no hay nada que redefinir.</p>
${pensa('¿Por qué <code>liquidar()</code> no necesita saber si recibe un Empleado o un Gerente?', 'Porque solo le pide <code>sueldo()</code>, y los dos lo tienen: cada uno responde a su manera. Eso es el polimorfismo: la subclase se usa donde se espera la superclase y puede redefinir lo heredado.')}
<h3>Abstracción</h3>
${def('<p><b>Abstraer es</b> quedarse con lo <b>esencial</b> del problema para modelarlo y dejar afuera lo que no importa.</p>')}
${ej('En un sistema de inscripciones, de cada alumno importan el legajo, el nombre y las materias aprobadas. La altura o el color de ojos existen, pero no sirven para inscribirse: no se modelan.')}
${fuera('<p>La abstracción la nombra el resumen de cátedra como cuarto pilar, pero las fuentes no la definen. Lo más cercano es la idea de que la programación orientada a objetos crea <b>«un modelo del problema»</b> dentro del programa.</p>')}
${clave(tabla(['Pilar', 'En una frase', 'Ejemplo'], [
  ['<b>Encapsulación</b>', 'Ocultar los datos y cambiarlos solo con métodos (<code>__nombre</code>).', 'El saldo solo cambia con <code>depositar()</code>.'],
  ['<b>Herencia</b>', 'Crear una subclase a partir de una superclase (simple) o de varias (múltiple).', '<code>Gerente</code> hereda de <code>Empleado</code>.'],
  ['<b>Polimorfismo</b>', 'Usar la subclase donde se espera la superclase; redefinir métodos.', '<code>liquidar(Gerente())</code> devuelve 150.'],
  ['<b>Abstracción</b>', 'Quedarse con lo esencial del problema.', 'Del alumno se modela el legajo, no la altura.']
]), 'Los cuatro pilares')}
${parcial('Si te dan una situación y te piden el pilar: <b>dato oculto que solo se toca con métodos</b> → encapsulación; <b>clase creada a partir de otra</b> → herencia; <b>subclase que redefine un método o se usa en lugar de la superclase</b> → polimorfismo; <b>datos que se dejan afuera porque no importan</b> → abstracción.')}
${extra(`<p><b>Los tres mecanismos de Python</b> para la programación orientada a objetos son: la <b>creación de objetos basada en clases</b> (lección anterior), la <b>herencia con polimorfismo</b> y la <b>encapsulación con ocultación de datos</b>. De ahí salen los tres primeros pilares.</p>
<p><b>Qué hace Python con <code>__</code>:</b> le agrega por dentro el nombre de la clase al nombre oculto (eso se llama <em>name mangling</em>). Por eso, desde afuera o desde una subclase, ese nombre no se encuentra. Se puede ocultar un atributo de clase, uno de instancia o un método:</p>
<pre><code>class MyClass:
    __attr = 10                        # atributo de clase privado
    def __privateMethod(self, text):
        self.__text = text             # atributo de instancia privado</code></pre>
<p><b>En Python todos los métodos de instancia son polimórficos:</b> cualquier subclase puede redefinirlos.</p>
<p><b>El ejemplo de herencia de la documentación de IBM:</b></p>
<pre><code>class Class1: pass                   # sin herencia
class Class3(Class1): pass           # herencia simple
class Class4(Class3, Class2): pass   # herencia múltiple</code></pre>
<p><b>UML:</b> los diagramas UML (de clases, de secuencia) no entran en la materia.</p>`)}`,
      mem: ['Encapsulación = ocultar datos (__) + tocarlos solo con métodos.', 'Herencia = subclase desde superclase · simple (una) / múltiple (varias) · reutilizar y extender.', 'La subclase recibe solo lo no oculto.', 'Polimorfismo = subclase donde se espera la superclase + redefinir métodos.', 'Abstracción = quedarse con lo esencial (la nombra el resumen; las fuentes no la definen).'],
      src: 'IBM Docs: Programación orientada a objetos (Python); Resumen de cátedra',
      chk: [
        { id: 'oo3-c1', t: 's', q: '¿Qué es la herencia múltiple?',
          o: ['Una subclase que hereda de varias superclases', 'Una superclase que tiene varias subclases', 'Una subclase que redefine varios métodos'],
          w: 'Herencia múltiple es heredar de más de una superclase, como <code>class Class4(Class3, Class2)</code>.',
          n: [null, 'Que una superclase tenga muchas subclases no es herencia múltiple: cada subclase puede tener herencia simple.', 'Redefinir métodos tiene que ver con el polimorfismo, no con la cantidad de superclases.'],
          src: 'IBM Docs: POO' },
        { id: 'oo3-c2', t: 'vf', q: 'Una instancia de una subclase puede usarse donde se espera una instancia de su superclase.',
          o: ['Verdadero: eso es justamente el polimorfismo', 'Falso: solo se puede usar donde se espera la subclase', 'Falso: eso solo vale si la subclase no redefine métodos'],
          w: 'Así se define el polimorfismo: la instancia de la subclase sirve donde se espera la superclase.',
          n: [null, 'Contradice la definición de polimorfismo del material.', 'Redefinir métodos es parte del polimorfismo, no un impedimento.'],
          src: 'IBM Docs: POO' },
        { id: 'oo3-c3', t: 's', q: '¿Qué hace Python con un atributo cuyo nombre empieza con <code>__</code>?',
          o: ['Lo vuelve privado y le agrega el nombre de la clase', 'Lo convierte en un atributo compartido por la clase', 'Lo hereda a todas las subclases sin cambios'],
          w: 'El prefijo doble guion bajo oculta el atributo; Python le agrega el nombre de la clase (name mangling).',
          n: [null, 'Lo que lo hace atributo de clase es definirlo con una asignación en la clase, no el prefijo.', 'Lo oculto justamente no queda disponible en la subclase.'],
          src: 'IBM Docs: POO' }
      ] }
  ],

  preguntas: [
    /* ── oo1: paradigma y DOO ── */
    { id: 'oo-01', l: 'oo1', t: 's', dif: 2,
      q: 'Se dice que el diseño orientado a objetos «imita el mundo real». ¿Por qué eso hace que el software resulte más comprensible?',
      o: ['Porque las piezas del programa se corresponden con las cosas del problema', 'Porque el programa sigue los flujos de datos que hay entre los procesos', 'Porque oculta los datos y quien lee el programa solo ve los métodos','Porque los objetos ya vienen definidos y no hace falta relevar requisitos'],
      w: 'El DOO piensa el sistema como objetos parecidos a los del mundo real (un auto, un usuario, una publicación). Como cada pieza del programa se reconoce en el problema, el software queda limpio y comprensible.',
      n: [null, 'Seguir los flujos de datos entre procesos es la mirada de los DFD (análisis estructurado), no la del DOO.', 'Ocultar datos es la encapsulación, y oculta los datos al resto del programa, no a quien lo lee; no es el motivo de que el software sea comprensible.', 'Los objetos hay que identificarlos a partir del problema; el DOO no reemplaza el relevamiento.'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-02', l: 'oo1', t: 's', dif: 2,
      q: 'Estás modelando el objeto <b>Ascensor</b> de un edificio. ¿Cuál de estos elementos es parte de su <b>comportamiento</b> y no de sus propiedades?',
      o: ['Abrir las puertas', 'Piso en el que está', 'Capacidad máxima', 'Marca del equipo'],
      w: 'El comportamiento son las tareas o funciones que el objeto puede hacer (abrir las puertas, subir, bajar). Los datos que lo describen son propiedades, como en el auto: color, marca y modelo son propiedades; acelerar y frenar, comportamiento.',
      n: [null, 'Es un dato que describe el estado actual del ascensor: una propiedad.', 'Es un dato fijo que lo describe: una propiedad.', 'Es un dato que lo describe, igual que la marca de un auto: una propiedad.'],
      src: 'Elaboración propia sobre Invid: ¿Qué es el DOO?' },
    { id: 'oo-03', l: 'oo1', t: 'caso', dif: 2,
      q: 'Un equipo modela un blog al estilo WordPress con los objetos usuario, publicación y página. ¿Cuál de estas frases describe una <b>relación</b> entre objetos?',
      o: ['Un usuario crea una publicación', 'La publicación tiene un título', 'El usuario tiene una contraseña', 'La página es una clase del sistema'],
      w: 'Las relaciones vinculan objetos entre sí: un usuario crea una publicación o una página; una página enlaza a una publicación.',
      n: [null, 'El título es una propiedad de la publicación, no una relación con otro objeto.', 'La contraseña es una propiedad del usuario.', 'Decir que algo es una clase no vincula dos objetos entre sí.'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-04', l: 'oo1', t: 'caso', dif: 3,
      q: 'Una empresa quiere un sistema de contabilidad interna y antes de programarlo completo necesita ver cómo va a quedar. Siguiendo el proceso del diseño orientado a objetos, ¿qué conviene hacer?',
      o: ['Simular objetos como transacción, usuario y cuenta en un prototipo', 'Programar toda la lógica de negocio y recién ahí mostrarla', 'Escribir la lógica contable sin identificar todavía los objetos', 'Esperar a terminar el sistema para validar con los usuarios'],
      w: 'El DOO facilita el prototipado rápido: identificados los objetos, se simulan (incluida la interfaz). El material usa este mismo ejemplo de contabilidad.',
      n: [null, 'La lógica de negocio completa es el último paso del proceso, después de validar el prototipo.', 'El primer paso es identificar objetos, interfaces y relaciones.', 'La validación se hace sobre el prototipo, antes de codificar todo.'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-05', l: 'oo1', t: 'ord', dif: 1,
      q: 'Ordená los pasos para aplicar el diseño orientado a objetos, del primero al último.',
      o: ['Identificar objetos, interfaces y relaciones', 'Codificar un prototipo con esos objetos', 'Validar el prototipo', 'Codificar los objetos completos con la lógica de negocio'],
      w: 'Primero se identifican los objetos y sus relaciones, se arma un prototipo, se valida y recién al final se programa la lógica de negocio completa.',
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-06', l: 'oo1', t: 'vf', dif: 2,
      q: 'En el DOO se puede prototipar rápido porque, una vez identificados los objetos, se los puede simular.',
      o: ['Verdadero: se simulan los objetos (incluso la interfaz) para ver cómo quedará', 'Falso: el prototipo recién se arma cuando la lógica de negocio está completa', 'Falso: en el DOO el prototipo simula la interfaz, nunca los objetos'],
      w: 'Identificados los objetos, se pueden simular, incluida la interfaz, por ejemplo con usuarios y publicaciones falsos.',
      n: [null, 'La lógica completa se codifica después de validar el prototipo.', 'Lo que se simula son justamente los objetos, y además la interfaz.'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-07', l: 'oo1', t: 'vf', dif: 2,
      q: 'Si una ERS organiza los requisitos funcionales «por objetos», el sistema se va a diseñar con orientación a objetos.',
      o: ['Falso: la IEEE 830 aclara que esa organización no implica diseñar en OO', 'Verdadero: organizar por objetos obliga a diseñar con clases y herencia', 'Verdadero: la IEEE 830 solo admite organizar los requisitos por objetos'],
      w: 'La IEEE 830 describe la organización por objetos (entidades con atributos y funciones, agrupables en clases), pero aclara que no implica que el diseño siga el paradigma OO.',
      n: [null, 'Es justo lo que la norma aclara que no ocurre.', 'La norma propone varias organizaciones: por tipo de usuario, objetos, objetivos, estímulos, jerarquía funcional…'],
      src: 'IEEE 830' },
    { id: 'oo-08', l: 'oo1', t: 's', dif: 2,
      q: 'Los casos de uso se suelen presentar como una técnica de análisis orientado a objetos. ¿Por qué se puede decir que, en realidad, están más cerca del análisis estructurado?',
      o: ['Porque parten de los servicios o funciones que el sistema ofrece a su entorno', 'Porque describen el sistema como un conjunto de objetos que interactúan', 'Porque se dibujan con los mismos símbolos que un diagrama de flujo de datos', 'Porque fueron propuestos por los mismos autores del análisis estructurado'],
      w: 'La tesis dice que los casos de uso poco tienen que ver con ver el sistema como objetos que interactúan: empiezan por los servicios que ofrece, como propone el análisis estructurado.',
      n: [null, 'Esa es la premisa del análisis OO «clásico», con la que los casos de uso poco tienen que ver.', 'El material no relaciona la notación de casos de uso con la de los DFD.', 'Los casos de uso los propuso Jacobson, uno de los precursores del análisis OO.'],
      src: 'Resumen de cátedra, sección 6 (cita la tesis LEL, cap. 2)' },
    { id: 'oo-09', l: 'oo1', t: 'm', dif: 1,
      q: 'Marcá todas las ventajas de la orientación a objetos que menciona el material.',
      o: ['Menos errores', 'Reutilización de código', 'Prototipado rápido', 'Código limpio y comprensible', 'Programas que se ejecutan más rápido', 'Se puede saltear la validación'],
      c: [0, 1, 2, 3],
      w: 'El material menciona cuatro: menos errores, reutilización de código, código limpio y comprensible, y prototipado rápido.',
      n: [null, null, null, null, 'El material no habla de velocidad de ejecución: «rápido» se refiere al prototipado, no al programa.', 'Validar el prototipo es uno de los pasos del proceso del DOO.'],
      src: 'Invid: ¿Qué es el DOO?; IBM Docs: POO' },
    { id: 'oo-29', l: 'oo1', t: 'caso', dif: 3,
      q: 'En una veterinaria relevás esto: «el dueño pide un turno para su mascota; de cada mascota se registran nombre, especie y fecha de nacimiento». ¿Qué conjunto de objetos conviene identificar?',
      o: ['Dueño, Mascota y Turno', 'Nombre, Especie y Fecha de nacimiento', 'Pedir, Registrar y Atender', 'Dueño, Nombre y Pedir turno'],
      w: 'Los objetos son las cosas del problema que tienen sus propios datos y comportamiento: el dueño, la mascota y el turno. Nombre, especie y fecha de nacimiento son propiedades de la mascota; pedir un turno vincula al dueño con el turno.',
      n: [null, 'Son propiedades que describen a la mascota, no objetos.', 'Son acciones (comportamiento o relaciones), no objetos.', 'Mezcla un objeto con una propiedad (nombre) y con una acción (pedir turno).'],
      src: 'Elaboración propia sobre Invid: ¿Qué es el DOO?' },
    { id: 'oo-30', l: 'oo1', t: 'caso', dif: 3,
      q: 'Dos analistas encaran el mismo sistema de ventas. Ana arranca listando procesos como «registrar venta» y «emitir factura» y los datos que circulan entre ellos. Beto arranca listando Cliente, Producto y Factura, con sus datos y lo que hace cada uno. ¿Qué enfoque sigue cada uno?',
      o: ['Ana, el análisis estructurado; Beto, la orientación a objetos', 'Ana, la orientación a objetos; Beto, el análisis estructurado', 'Los dos siguen la orientación a objetos, con distinto detalle', 'Los dos siguen el análisis estructurado, porque parten de datos'],
      w: 'Partir de las funciones del sistema y de los datos que fluyen entre procesos es la mirada estructurada (la de los DFD). Partir de los objetos, cada uno con sus datos y su comportamiento, es la orientación a objetos.',
      n: [null, 'Está invertido: los procesos y los flujos de datos son la mirada estructurada.', 'Ana no identifica objetos: parte de procesos y de flujos de datos.', 'Beto no parte de flujos de datos sino de objetos que juntan datos y comportamiento.'],
      src: 'Invid: ¿Qué es el DOO?; tesis LEL, cap. 2; Resumen de cátedra' },
    { id: 'oo-31', l: 'oo1', t: 'vf', dif: 2,
      q: 'Propiedad y relación son lo mismo: las dos son datos que describen a un objeto.',
      o: ['Falso: la propiedad describe a un objeto; la relación vincula dos objetos', 'Verdadero: «tiene contraseña» y «crea publicaciones» son datos del usuario', 'Verdadero: las relaciones solo existen entre propiedades de un mismo objeto'],
      w: 'Las propiedades (el título de una publicación, la contraseña de un usuario) describen a un objeto; las relaciones aparecen entre objetos al modelar (un usuario crea una publicación; una página enlaza a una publicación).',
      n: [null, 'La contraseña sí es una propiedad, pero «crea publicaciones» vincula al usuario con otro objeto: es una relación.', 'Las relaciones vinculan objetos distintos (usuario y publicación), no propiedades de uno solo.'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-32', l: 'oo1', t: 's', dif: 2,
      q: '¿En qué se diferencia el prototipo de los objetos completos en el proceso del diseño orientado a objetos?',
      o: ['El prototipo simula los objetos; los completos incluyen toda la lógica de negocio', 'El prototipo incluye la lógica de negocio; los completos agregan la interfaz', 'El prototipo identifica los objetos; los completos definen sus relaciones', 'El prototipo usa datos reales; los completos se prueban con datos falsos'],
      w: 'Identificados los objetos, se codifica un prototipo que los simula (incluida la interfaz, con datos falsos), se valida, y recién al final se codifican los objetos completos con toda la lógica de negocio.',
      n: [null, 'Es al revés: la lógica de negocio completa va al final, y el prototipo ya simula la interfaz.', 'Objetos y relaciones se identifican en el primer paso, antes de armar el prototipo.', 'Está invertido: el prototipo es el que simula los objetos con datos falsos (por ejemplo, usuarios y publicaciones falsos en una red social).'],
      src: 'Invid: ¿Qué es el DOO?' },

    /* ── oo2: objetos y clases en Python ── */
    { id: 'oo-11', l: 'oo2', t: 's', dif: 1,
      q: '¿Cuáles son las tres características que tiene todo objeto?',
      o: ['Identidad, estado y comportamiento', 'Encapsulación, herencia y polimorfismo', 'Clase, instancia y método', 'Propiedades, relaciones e interfaz'],
      w: 'Todo objeto tiene identidad (se distingue de los demás), estado (atributos) y comportamiento (métodos).',
      n: [null, 'Esos son los pilares o mecanismos de la POO, no características de cada objeto.', 'Son conceptos de la POO, pero no las tres características de un objeto.', 'Mezcla ideas del diseño orientado a objetos, pero no son las tres características de todo objeto.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-12', l: 'oo2', t: 'par', dif: 1,
      q: 'Uní cada concepto con su definición.',
      o: [['Clase', 'Plantilla para crear objetos'], ['Instancia', 'Ejemplar concreto creado desde una clase'], ['Método', 'Función definida dentro de la clase'], ['Atributo de clase', 'Dato compartido por todas las instancias'], ['Atributo de instancia', 'Dato propio de cada objeto']],
      w: 'La clase es la plantilla, la instancia el objeto concreto, el método una función de la clase, y los atributos pueden ser compartidos (de clase) o propios (de instancia).',
      src: 'IBM Docs: POO' },
    { id: 'oo-13', l: 'oo2', t: 'comp', dif: 2,
      q: 'Para que <code>text</code> quede guardado como atributo de cada instancia, el método se completa así: <code>def method3(self, text): ___ = text</code>',
      o: ['<code>self.text</code>', '<code>MyClass.text</code>', '<code>text</code>'],
      w: 'Los atributos de instancia se crean y se usan con <code>self.</code>, porque <code>self</code> es la instancia.',
      n: [null, 'Con el nombre de la clase se trabaja con un atributo de clase, compartido por todas las instancias.', 'Sin <code>self.</code> es solo una variable local del método: no queda guardada en el objeto.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-14', l: 'oo2', t: 'vf', dif: 2,
      q: 'Dentro de un método, un atributo de instancia se usa escribiendo <code>NombreDeClase.atributo</code>.',
      o: ['Falso: dentro de la clase se usa <code>self.atributo</code>', 'Verdadero: dentro de la clase siempre se usa el nombre de la clase', 'Verdadero: <code>self</code> solo sirve para los atributos de clase'],
      w: 'El atributo de instancia se usa con <code>self.text</code> adentro de la clase y con <code>x.text</code> afuera. <code>MyClass.attr</code> es para atributos de clase.',
      n: [null, 'El nombre de la clase se usa para los atributos de clase, no para los de instancia.', 'Es al revés: <code>self</code> es la instancia y sirve para sus atributos.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-15', l: 'oo2', t: 'caso', dif: 3,
      q: 'Un banco modela sus cuentas en Python. Todas las cuentas usan la misma tasa de interés y cada una tiene su propio saldo. ¿Cómo conviene definir esos datos?',
      o: ['La tasa como atributo de clase y el saldo como atributo de instancia', 'La tasa como atributo de instancia y el saldo como atributo de clase', 'La tasa y el saldo como atributos de clase compartidos', 'La tasa y el saldo como métodos de la clase Cuenta'],
      w: 'Lo que comparten todas las instancias va como atributo de clase; lo que es propio de cada objeto, como atributo de instancia.',
      n: [null, 'Está invertido: el saldo cambia de cuenta a cuenta y la tasa es común.', 'Si el saldo fuera atributo de clase, todas las cuentas tendrían el mismo saldo.', 'Son datos (estado), no comportamiento: van en atributos.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-16', l: 'oo2', t: 's', dif: 1,
      q: '¿Qué es <code>self</code> en un método de Python?',
      o: ['La instancia sobre la que se ejecuta el método', 'La clase de la que se creó el objeto', 'Una palabra opcional, como el this de Java', 'El prefijo que vuelve privado a un atributo'],
      w: '<code>self</code> es la instancia y es el primer parámetro de todo método. En Python hay que escribirlo siempre.',
      n: [null, 'Para la clase se usa su nombre (<code>MyClass.attr</code>); <code>self</code> es el objeto.', 'En Python siempre hay que escribir <code>self.</code>: no hay this implícito.', 'El prefijo para ocultar es <code>__</code>.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-17', l: 'oo2', t: 's', dif: 1,
      q: 'Dada <code>class MyClass: pass</code>, ¿qué instrucción crea una instancia?',
      o: ['<code>x = MyClass()</code>', '<code>x = new MyClass()</code>', '<code>class x(MyClass): pass</code>', '<code>x = MyClass.pass</code>'],
      w: 'En Python se crea la instancia «llamando» a la clase como si fuera una función.',
      n: [null, 'Python no usa <code>new</code>: la instancia se crea «llamando» a la clase como si fuera una función.', 'Eso define una subclase de MyClass, no crea un objeto.', '<code>pass</code> es un bloque vacío, no algo que se pueda acceder.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-18', l: 'oo2', t: 'vf', dif: 2,
      q: 'Si dos objetos tienen exactamente los mismos valores en sus atributos, son el mismo objeto.',
      o: ['Falso: cada objeto tiene identidad propia, que se compara con is', 'Verdadero: la identidad de un objeto es el valor de sus atributos', 'Verdadero: dos instancias de una clase son siempre el mismo objeto'],
      w: 'Identidad y estado son características distintas: el estado son los atributos; la identidad es lo que distingue a un objeto de los demás (operadores is / is not).',
      n: [null, 'Eso confunde identidad con estado.', 'Cada vez que se llama a la clase se crea un objeto distinto.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-19', l: 'oo2', t: 'caso', dif: 2,
      q: 'Con una clase vacía creás <code>x = MyClass()</code> e <code>y = MyClass()</code>, y después escribís <code>x.color = 1</code>. ¿Qué pasa?',
      o: ['<code>x</code> tiene el atributo color y <code>y</code> no lo tiene', '<code>x</code> e <code>y</code> tienen color porque comparten la clase', 'Da error: los atributos solo se definen dentro de la clase', 'color pasa a ser un atributo de clase de MyClass'],
      w: 'En Python se le pueden agregar atributos a una instancia ya creada, y quedan solo en esa instancia.',
      n: [null, 'Lo que se comparte son los atributos de clase; este se agregó solo a <code>x</code>.', 'Python sí permite agregar atributos a una instancia existente.', 'Los atributos de clase se definen con asignaciones dentro de la clase; este se agregó solo a <code>x</code>.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-20', l: 'oo2', t: 'm', dif: 2,
      q: 'Marcá todas las afirmaciones correctas sobre la relación entre una clase y sus instancias.',
      o: ['Con una misma clase se pueden crear muchas instancias distintas', 'Dos instancias de la misma clase tienen identidades distintas', 'Un atributo de clase lo comparten todas las instancias', 'Una clase solo se puede usar para crear una única instancia', 'Dos instancias de la misma clase comparten sus atributos de instancia', 'Para declarar una clase hay que indicar al menos una superclase'],
      c: [0, 1, 2],
      w: 'La clase es una plantilla: cada vez que se la «llama» se crea una instancia nueva, con identidad propia. Lo que comparten todas es el atributo de clase; los atributos de instancia son propios de cada una.',
      n: [null, null, null, 'Es una plantilla: sirve para crear tantas instancias como haga falta.', 'Los atributos de instancia (<code>self.x</code>) son propios de cada objeto; lo compartido son los de clase.', 'La lista de superclases es opcional: <code>class MyClass: pass</code> no tiene ninguna.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-33', l: 'oo2', t: 'caso', dif: 3,
      q: 'Una agencia de alquiler tiene dos objetos <code>Auto</code> con exactamente los mismos valores en todos sus atributos (marca, modelo, color). El sistema tiene que saber cuál de los dos se alquiló. ¿Qué característica del objeto lo permite?',
      o: ['La identidad: cada objeto es distinto aunque su estado coincida', 'El estado: los valores que guarda cada auto en sus atributos', 'El comportamiento: los métodos que tiene cada auto, como frenar', 'La clase: cada auto se creó a partir de una clase diferente'],
      w: 'Todo objeto tiene identidad propia, que lo distingue de los demás aunque sus atributos sean iguales; en Python se compara con <code>is</code> / <code>is not</code>.',
      n: [null, 'El estado es justamente lo que coincide: no alcanza para distinguirlos.', 'Los dos tienen el mismo comportamiento, porque son de la misma clase.', 'Los dos son instancias de la misma clase <code>Auto</code>; la clase no los distingue.'],
      src: 'Elaboración propia sobre IBM Docs: POO' },
    { id: 'oo-34', l: 'oo2', t: 'caso', dif: 3,
      q: 'La clase <code>Contador</code> tiene el atributo <code>total = 0</code> definido en la clase y el método <code>def sumar(self): Contador.total = Contador.total + 1</code>. Se crean <code>a = Contador()</code> y <code>b = Contador()</code> y se ejecutan <code>a.sumar()</code> y <code>b.sumar()</code>. ¿Cuánto vale <code>Contador.total</code>?',
      o: ['2, porque total es de la clase y lo comparten a y b', '1, porque cada instancia tiene su propio total', '0, porque un método no puede cambiar un atributo de clase'],
      w: '<code>total</code> se define con una asignación dentro de la clase: es un atributo de clase, compartido por todas las instancias. Cada llamada a <code>sumar()</code> lo incrementa a través de <code>Contador.total</code>, así que después de dos llamadas vale 2.',
      n: [null, 'Eso pasaría con un atributo de instancia (<code>self.total</code>); acá se usa el nombre de la clase.', 'Un método sí puede modificar el atributo de clase usando el nombre de la clase.'],
      src: 'Elaboración propia sobre IBM Docs: POO' },
    { id: 'oo-35', l: 'oo2', t: 'm', dif: 2,
      q: 'En la clase <code>Alumno</code> de un sistema de inscripciones, marcá todos los elementos que corresponden al <b>estado</b> (atributos) y no al comportamiento (métodos).',
      o: ['Legajo', 'Nombre', 'Carrera que cursa', 'Inscribirse a una materia', 'Calcular su promedio', 'Rendir un examen'],
      c: [0, 1, 2],
      w: 'El estado son los datos que guarda el objeto (atributos): legajo, nombre, carrera. Lo que el objeto hace con esos datos es su comportamiento y se programa en métodos.',
      n: [null, null, null, 'Es una acción del alumno: iría como método.', 'Es una acción que usa los datos del alumno: método.', 'Es una acción: método.'],
      src: 'Elaboración propia sobre IBM Docs: POO' },
    { id: 'oo-41', l: 'oo2', t: 'm', dif: 1,
      q: 'Marcá todas las afirmaciones correctas sobre cómo se define una clase en Python.',
      o: ['La lista de superclases es opcional', 'El nombre de la clase debe ser único en su ámbito', 'Un archivo puede tener varias clases públicas', 'Las asignaciones dentro de la clase crean atributos de clase', 'Cada archivo admite una sola clase pública', 'Un módulo de Python equivale a una clase de Java'],
      c: [0, 1, 2, 3],
      w: 'Las superclases son opcionales; el nombre es único en su ámbito; a diferencia de Java, un archivo puede tener varias clases públicas; y en el cuerpo de la clase las asignaciones son atributos de clase y las funciones, métodos.',
      n: [null, null, null, null, 'Esa es la regla de Java; en Python no es así.', 'Un módulo de Python se compara con un paquete de Java, no con una clase.'],
      src: 'IBM Docs: POO' },

    /* ── oo3: pilares ── */
    { id: 'oo-21', l: 'oo3', t: 's', dif: 1,
      q: '¿Qué es la encapsulación?',
      o: ['Ocultar los datos y permitir modificarlos solo con los métodos', 'Crear una clase nueva a partir de otra que ya existe', 'Usar un objeto de la subclase donde se espera la superclase', 'Agrupar varias clases públicas dentro de un mismo módulo'],
      w: 'Encapsular es ocultar los datos del objeto para que solo se lean o modifiquen a través de los métodos de la clase.',
      n: [null, 'Eso es la herencia.', 'Eso es el polimorfismo.', 'Eso es una característica de los módulos de Python, no un pilar.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-22', l: 'oo3', t: 'comp', dif: 1,
      q: 'En Python, un atributo queda oculto (privado) si su nombre empieza con ___.',
      o: ['<code>__</code> (dos guiones bajos)', '<code>self.</code> (la instancia)', 'la palabra <code>private</code>'],
      w: 'El prefijo doble guion bajo vuelve privado al atributo o método, y Python le agrega el nombre de la clase (name mangling).',
      n: [null, '<code>self.</code> indica que el atributo es de la instancia, no que esté oculto.', 'Python no usa una palabra reservada para esto: lo privado se marca con el prefijo <code>__</code>.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-23', l: 'oo3', t: 'par', dif: 2,
      q: 'Uní cada definición de clase con el tipo de herencia que muestra.',
      o: [['<code>class Class1: pass</code>', 'Sin herencia'], ['<code>class Class3(Class1): pass</code>', 'Herencia simple'], ['<code>class Class4(Class3, Class2): pass</code>', 'Herencia múltiple']],
      w: 'Sin superclases entre paréntesis no hay herencia; con una es herencia simple; con varias, múltiple.',
      src: 'IBM Docs: POO' },
    { id: 'oo-24', l: 'oo3', t: 'caso', dif: 2,
      q: 'En un sistema de sueldos, <code>Gerente</code> es subclase de <code>Empleado</code> y redefine el método <code>sueldo()</code>. Una función que espera un <code>Empleado</code> recibe un <code>Gerente</code> y funciona. ¿Qué concepto se ve?',
      o: ['Polimorfismo', 'Encapsulación', 'Herencia múltiple', 'Identidad'],
      w: 'Usar la subclase donde se espera la superclase, y que la subclase redefina un método, es el polimorfismo.',
      n: [null, 'No hay datos ocultos ni acceso restringido por métodos.', 'Gerente tiene una sola superclase: es herencia simple.', 'La identidad distingue un objeto de otro; no explica la redefinición del método.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-25', l: 'oo3', t: 'vf', dif: 2,
      q: 'Una subclase tiene disponibles todos los atributos y métodos de su superclase, incluidos los ocultos.',
      o: ['Falso: solo tiene disponibles los no ocultos', 'Verdadero: la herencia copia todo, oculto o no', 'Falso: una subclase no recibe ningún método'],
      w: 'La subclase tiene disponibles solo los atributos y métodos no ocultos de la superclase.',
      n: [null, 'Lo oculto con <code>__</code> no queda disponible.', 'Recibe los métodos y atributos no ocultos; para eso sirve la herencia.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-26', l: 'oo3', t: 'caso', dif: 3,
      q: 'En la clase <code>Cuenta</code>, el saldo no tiene que poder cambiarse desde afuera, sino solo mediante <code>depositar()</code> y <code>extraer()</code>. ¿Qué conviene aplicar?',
      o: ['Encapsulación: saldo oculto con <code>__</code> y acceso por métodos', 'Herencia: una subclase CuentaSegura que guarde el saldo', 'Polimorfismo: redefinir el saldo en cada subclase', 'Atributo de clase: un saldo compartido por las cuentas'],
      w: 'Ocultar el dato y exponerlo solo a través de métodos es la definición de encapsulación; en Python se hace con el prefijo <code>__</code>.',
      n: [null, 'Crear una subclase no impide que el saldo se modifique desde afuera.', 'Redefinir métodos no oculta el dato.', 'Además de no ocultarlo, haría que todas las cuentas compartan el mismo saldo.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-27', l: 'oo3', t: 's', dif: 2,
      q: '¿Por qué la herencia facilita reutilizar y extender el software?',
      o: ['Porque la subclase aprovecha lo que ya define la superclase y solo agrega lo nuevo', 'Porque la subclase oculta los datos de la superclase y los expone por sus métodos', 'Porque cada objeto de la subclase tiene una identidad y un estado propios', 'Porque permite simular los objetos antes de codificar toda la lógica'],
      w: 'La herencia da reutilización (la subclase tiene disponible lo no oculto de la superclase, no hay que reescribirlo) y facilidad de extensión (se agrega solo lo nuevo).',
      n: [null, 'Ocultar datos y exponerlos por métodos es la encapsulación, no la herencia.', 'Identidad y estado los tiene todo objeto, herede o no: no explican la reutilización.', 'Simular objetos es el prototipado rápido del DOO en general, no un efecto de la herencia.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-28', l: 'oo3', t: 'm', dif: 1,
      q: 'Marcá todos los mecanismos con los que Python soporta la programación orientada a objetos.',
      o: ['Creación de objetos basada en clases', 'Herencia con polimorfismo', 'Encapsulación con ocultación de datos', 'Herencia solo simple (una superclase)', 'Atributos privados con la palabra private'],
      c: [0, 1, 2],
      w: 'Son tres mecanismos: creación de objetos basada en clases, herencia con polimorfismo y encapsulación con ocultación de datos.',
      n: [null, null, null, 'Python admite herencia simple y también múltiple (varias superclases).', 'En Python lo privado se marca con el prefijo <code>__</code>, no con una palabra reservada.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-36', l: 'oo3', t: 'caso', dif: 3,
      q: 'Una universidad ya tiene la clase <code>Persona</code> con nombre y DNI. Necesita <code>Alumno</code> (que además tiene legajo) y <code>Docente</code> (que además tiene cargo). ¿Qué conviene hacer?',
      o: ['Crear Alumno y Docente como subclases de Persona y agregar solo lo propio', 'Crear dos clases independientes que copien nombre y DNI cada una', 'Crear Persona como subclase de Alumno y de Docente con herencia múltiple', 'Agregar legajo y cargo como atributos de clase dentro de Persona'],
      w: 'Es el caso típico de herencia: la subclase tiene disponible lo que define la superclase (nombre, DNI) y solo agrega lo nuevo. Los dos beneficios: reutilización y facilidad de extensión.',
      n: [null, 'Repite el mismo código en dos lugares: se pierde la reutilización que da la herencia.', 'Está invertido: lo general (Persona) es la superclase y lo específico (Alumno, Docente), la subclase.', 'Serían datos compartidos por todas las personas, y cada alumno tiene su propio legajo.'],
      src: 'Elaboración propia sobre IBM Docs: POO' },
    { id: 'oo-37', l: 'oo3', t: 'par', dif: 3,
      q: 'Uní cada situación de un sistema de transporte con el concepto que muestra.',
      o: [['El kilometraje de un vehículo solo cambia con el método <code>registrarViaje()</code>', 'Encapsulación'], ['<code>Camion</code> se crea a partir de <code>Vehiculo</code> y agrega la carga máxima', 'Herencia'], ['Una función que espera un <code>Vehiculo</code> funciona con un <code>Camion</code> que redefine <code>avanzar()</code>', 'Polimorfismo'], ['Dos camiones con exactamente los mismos datos siguen siendo objetos distintos', 'Identidad']],
      w: 'Dato oculto que solo se toca con métodos → encapsulación; clase creada a partir de otra → herencia; subclase usada donde se espera la superclase y que redefine un método → polimorfismo; objeto distinto de otro aunque su estado coincida → identidad.',
      src: 'Elaboración propia sobre IBM Docs: POO' },
    { id: 'oo-38', l: 'oo3', t: 'caso', dif: 3,
      q: 'La clase <code>Cuenta</code> guarda el saldo en <code>self.__saldo</code> y tiene el método <code>verSaldo()</code>. <code>CajaAhorro</code> es subclase de <code>Cuenta</code>, y uno de sus métodos necesita el saldo. ¿Cómo lo obtiene?',
      o: ['Llamando a <code>verSaldo()</code>, porque el saldo está oculto y no le queda disponible', 'Leyendo <code>self.__saldo</code>, porque la subclase recibe todo lo de la superclase', 'Redefiniendo <code>verSaldo()</code>, porque solo así puede leer <code>self.__saldo</code>', 'No puede obtenerlo, porque una subclase no recibe ningún método de la superclase'],
      w: 'La subclase tiene disponibles los atributos y métodos no ocultos de la superclase. <code>__saldo</code> está oculto, así que <code>CajaAhorro</code> no lo ve directamente; <code>verSaldo()</code> no está oculto, así que lo hereda y puede usarlo.',
      n: [null, 'Lo oculto con <code>__</code> no queda disponible en la subclase (Python le agrega el nombre de la clase).', 'Redefinir el método no cambia nada: el atributo sigue oculto para la subclase.', 'Recibe los métodos no ocultos, y <code>verSaldo()</code> es uno de ellos.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-39', l: 'oo3', t: 'vf', dif: 2,
      q: 'Tal como lo define el material, el polimorfismo se apoya en la herencia.',
      o: ['Verdadero: se trata de usar la subclase donde se espera la superclase', 'Falso: el polimorfismo es ocultar datos y exponerlos solo por métodos', 'Falso: el polimorfismo consiste en tener varias superclases a la vez'],
      w: 'Python soporta la «herencia con polimorfismo»: una instancia de la subclase puede usarse donde se espera la superclase, y la subclase puede redefinir los métodos que heredó. Sin superclase y subclase, esa definición no tiene sentido.',
      n: [null, 'Eso es la encapsulación.', 'Eso es la herencia múltiple, no el polimorfismo.'],
      src: 'IBM Docs: POO' },
    { id: 'oo-40', l: 'oo3', t: 'caso', dif: 3, fuera: true,
      q: 'Al modelar <code>Alumno</code> para un sistema de inscripciones se registran legajo, nombre y materias aprobadas, pero no la altura ni el color de ojos. ¿Qué idea se está aplicando?',
      o: ['Abstracción: quedarse con lo esencial del problema para modelarlo', 'Encapsulación: ocultar la altura para que no se cambie desde afuera', 'Herencia: la altura queda guardada en una superclase más general', 'Polimorfismo: cada sistema redefine qué datos tiene un alumno'],
      w: 'Elegir solo los datos que importan para el problema y dejar afuera el resto es abstracción. El resumen de cátedra la nombra como cuarto pilar, aunque las fuentes no la definen: lo más cercano es la idea de IBM de crear «un modelo del problema».',
      n: [null, 'Encapsular es ocultar un dato que el objeto tiene; acá la altura directamente no se modela.', 'No aparece ninguna superclase: el dato simplemente queda afuera del modelo.', 'No hay subclases ni métodos redefinidos: no es polimorfismo.'],
      src: 'Resumen de cátedra (la definición no sale de las fuentes)' }
  ],

  tarjetas: [
    ['Diseño orientado a objetos (DOO)', 'Paradigma que piensa el sistema como un conjunto de objetos que interactúan, imitando el mundo real. Da software limpio y comprensible.', 'oo1'],
    ['Objeto', 'Cosa del problema (un auto, un socio, una cuenta) que junta sus propiedades (los datos que lo describen) y su comportamiento (lo que sabe hacer). Ej.: un auto con color y marca, que acelera y frena.', 'oo1', 'Objeto (según Invid)'],
    ['Relaciones entre objetos', 'Vínculos que aparecen al modelar. En un blog: un usuario crea una publicación o una página; una página enlaza a una publicación.', 'oo1'],
    ['Prototipado rápido en DOO', 'Identificados los objetos, se simulan (incluida la interfaz) para ver cómo quedará el producto. Ej.: red social con usuarios y publicaciones falsos.', 'oo1'],
    ['Pasos del diseño orientado a objetos', '1) Identificar objetos, interfaces y relaciones. 2) Codificar un prototipo. 3) Validarlo. 4) Codificar los objetos completos con la lógica de negocio.', 'oo1', 'Proceso del DOO (Invid)'],
    ['OO vs. análisis estructurado', 'El estructurado parte de las funciones del sistema y de los datos que fluyen entre procesos (DFD). La OO parte de los objetos, que juntan datos y comportamiento, y de sus relaciones.', 'oo1'],
    ['¿Los casos de uso son una técnica OO?', 'No del todo. Se presentan así porque los propuso Jacobson, precursor de la OO, pero parten de los servicios o funciones que el sistema ofrece a su entorno, como el análisis estructurado.', 'oo1', 'Casos de uso (tesis LEL)'],
    ['ERS organizada «por objetos» (IEEE 830)', 'Requisitos agrupados por entidades del mundo real con sus atributos y funciones. No implica que el diseño siga el paradigma OO.', 'oo1'],
    ['Tres características de un objeto', 'Identidad (se distingue de los demás; is / is not), estado (atributos) y comportamiento (métodos).', 'oo2'],
    ['Clase vs. instancia', 'Clase: plantilla para crear objetos. Instancia: objeto concreto creado a partir de la clase, por ejemplo x = MyClass().', 'oo2'],
    ['Atributo de clase vs. de instancia', 'De clase: se define con una asignación en la clase y lo comparten todas las instancias (MyClass.attr). De instancia: propio de cada objeto (self.attr).', 'oo2'],
    ['Método', 'Función definida dentro de una clase: es el comportamiento del objeto. Su primer parámetro es siempre self.', 'oo2'],
    ['self', 'La instancia sobre la que se ejecuta el método. Es el primer parámetro de todo método; en Python se escribe siempre (no hay this implícito).', 'oo2'],
    ['pass', 'Instrucción que marca un bloque vacío, por ejemplo una clase que todavía no define nada: class MyClass: pass.', 'oo2'],
    ['Encapsulación', 'Ocultar los datos del objeto y permitir leerlos o modificarlos solo a través de sus métodos. En Python, con el prefijo __.', 'oo3'],
    ['Prefijo __ en Python', 'Vuelve privado un atributo o método. Python le agrega el nombre de la clase (name mangling). No queda disponible en las subclases.', 'oo3'],
    ['Herencia', 'Crear una clase nueva (subclase) a partir de otra que ya existe (superclase): la subclase recibe lo que tiene la superclase y agrega lo suyo. Ej.: Gerente hereda de Empleado.', 'oo3'],
    ['Herencia simple vs. múltiple', 'Simple: la subclase hereda de una superclase. Múltiple: de varias, por ejemplo class Class4(Class3, Class2).', 'oo3'],
    ['Polimorfismo', 'Usar una instancia de la subclase donde se espera la superclase. Las subclases pueden redefinir los métodos heredados.', 'oo3'],
    ['Beneficios de la herencia', 'Reutilización (se aprovecha lo que ya existe) y facilidad de extensión (se agrega solo lo nuevo).', 'oo3'],
    ['Abstracción', 'Quedarse con lo esencial del problema para modelarlo y dejar afuera lo que no importa. La nombra el resumen de cátedra como cuarto pilar; las fuentes no la definen.', 'oo3']
  ],

  desarrollo: [
    { id: 'oo-d1', l: 'oo1',
      q: 'Compará el punto de partida del análisis estructurado con el del diseño orientado a objetos. ¿Por qué se puede decir que los casos de uso, aunque se presenten como técnica OO, están más cerca del enfoque estructurado?',
      a: '<p>El análisis estructurado arranca por lo que el sistema <b>hace</b>: sus funciones y los datos que fluyen entre procesos, que es lo que representa un DFD. El diseño orientado a objetos, en cambio, piensa el sistema como un <b>conjunto de objetos que interactúan</b>, imitando el mundo real: primero identifica las cosas del problema (un usuario, una publicación, una cuenta), cada una con sus propiedades y su comportamiento, y después las relaciones entre ellas (un usuario crea una publicación).</p><p>Los casos de uso los propuso Jacobson, uno de los precursores del análisis OO, y por eso se los considera una técnica orientada a objetos. Pero la tesis LEL señala que poco tienen que ver con ver el sistema como objetos que interactúan: parten de los <b>servicios o funciones</b> que el sistema ofrece a su entorno, que es justamente lo que propone el análisis estructurado.</p>',
      k: ['Estructurado: parte de las funciones y de los flujos de datos entre procesos (DFD)', 'OO: parte de objetos que interactúan, cada uno con propiedades y comportamiento', 'La OO identifica también las relaciones entre objetos', 'Los casos de uso parten de los servicios que el sistema ofrece a su entorno', 'Por eso están más cerca del enfoque estructurado (tesis LEL)'],
      src: 'Invid: ¿Qué es el DOO?; tesis LEL, cap. 2' },
    { id: 'oo-d2', l: 'oo1',
      q: 'Explicá qué significa que el diseño orientado a objetos «imita el mundo real» y por qué eso facilita el prototipado rápido. Ilustralo recorriendo los pasos del proceso con un ejemplo.',
      a: '<p>Que el DOO imite el mundo real significa que las piezas del programa son <b>objetos</b> que se corresponden con cosas del problema: un auto con su color, marca y modelo, que acelera y frena; un usuario que crea publicaciones. Como cada pieza se reconoce en la realidad, el software queda <b>limpio y comprensible</b>.</p><p>Eso facilita el prototipado: una vez identificados los objetos, se pueden <b>simular</b>, incluida la interfaz, para ver cómo va a quedar el producto antes de programarlo completo. Por ejemplo, en un sistema de contabilidad interna se identifican la transacción, el usuario y la cuenta con sus relaciones; se codifica un prototipo con datos falsos; se lo valida, y recién después se codifican los objetos completos con toda la lógica de negocio. Si el modelo tenía un error, aparece en el prototipo y no con el sistema terminado.</p>',
      k: ['Los objetos del programa se corresponden con cosas del problema', 'Resultado: software limpio y comprensible', 'Identificados los objetos, se pueden simular (incluida la interfaz)', 'Orden: identificar → prototipo → validar → objetos completos', 'La lógica de negocio completa va al final'],
      src: 'Invid: ¿Qué es el DOO?' },
    { id: 'oo-d3', l: 'oo2',
      q: 'Explicá con un ejemplo propio las tres características de todo objeto. Después justificá, en ese mismo ejemplo, qué dato pondrías como atributo de clase y cuál como atributo de instancia.',
      a: '<p>Todo objeto tiene <b>identidad</b>, <b>estado</b> y <b>comportamiento</b>. Tomemos una clase <code>Socio</code> de un club. La <b>identidad</b> es lo que hace que cada socio sea ese y no otro, aunque dos socios tuvieran los mismos datos; en Python se compara con <code>is</code>. El <b>estado</b> son los datos que guarda, en atributos: número de socio, nombre, si tiene la cuota al día. El <b>comportamiento</b> es lo que hace con ese estado, programado en métodos: pagar la cuota, reservar una cancha.</p><p>El número de socio y el nombre van como <b>atributos de instancia</b> (<code>self.numero</code>), porque son propios de cada objeto. El valor de la cuota mensual, si es igual para todos, va como <b>atributo de clase</b>, porque lo comparten todas las instancias. Si el número de socio fuera atributo de clase, todos los socios tendrían el mismo.</p>',
      k: ['Identidad: distingue al objeto de los demás (is / is not)', 'Estado: los datos, guardados en atributos', 'Comportamiento: lo que hace, programado en métodos', 'Atributo de instancia: propio de cada objeto (self.x)', 'Atributo de clase: compartido por todas las instancias', 'El ejemplo propio es coherente con cada concepto'],
      src: 'IBM Docs: POO' },
    { id: 'oo-d4', l: 'oo3',
      q: 'Explicá encapsulación, herencia y polimorfismo y cómo se combinan: ¿qué pasa con lo encapsulado cuando se hereda? ¿Por qué el polimorfismo necesita la herencia?',
      a: '<p>La <b>encapsulación</b> oculta los datos del objeto y permite leerlos o modificarlos solo a través de sus métodos; en Python se marca con el prefijo <code>__</code>. La <b>herencia</b> crea una subclase a partir de una superclase (simple) o de varias (múltiple), y trae reutilización y facilidad de extensión. El <b>polimorfismo</b> permite usar una instancia de la subclase donde se espera la superclase, y que la subclase redefina los métodos heredados.</p><p>Se combinan así: la subclase recibe solo lo <b>no oculto</b> de la superclase, de modo que lo encapsulado sigue protegido y la subclase lo usa a través de los métodos heredados. Y el polimorfismo se apoya en la herencia porque su propia definición la presupone: hablar de «usar la subclase donde se espera la superclase» o de «redefinir un método heredado» no tiene sentido si no hay una superclase de la que se herede. Por ejemplo, un <code>Gerente</code> que hereda de <code>Empleado</code> y redefine <code>sueldo()</code> puede pasarse a una función que espera un <code>Empleado</code>, y cada uno responde a su manera.</p>',
      k: ['Encapsulación: ocultar datos y dar acceso solo por métodos (prefijo __)', 'Herencia: subclase desde una o varias superclases; reutilización y extensión', 'Polimorfismo: la subclase se usa donde se espera la superclase y puede redefinir métodos', 'Lo oculto no queda disponible en la subclase', 'El polimorfismo presupone una relación superclase / subclase'],
      src: 'IBM Docs: POO; Resumen de cátedra' },
    { id: 'oo-d5', l: 'oo1',
      q: 'Una biblioteca presta libros a sus socios, y de cada préstamo se registran la fecha de retiro y la de devolución. Identificá los objetos, sus propiedades, su comportamiento y las relaciones entre ellos, y justificá por qué cada cosa va donde la pusiste.',
      a: '<p>Los objetos son las cosas del problema que tienen datos y comportamiento propios: <b>Socio</b>, <b>Libro</b> y <b>Préstamo</b>. El socio tiene como propiedades número, nombre y teléfono, y como comportamiento pedir un libro o devolverlo. El libro tiene título, autor y si está disponible; puede prestarse o volver a quedar disponible. El préstamo tiene fecha de retiro y fecha de devolución, y puede, por ejemplo, informar si está vencido.</p><p>Las relaciones vinculan objetos: un socio <b>pide</b> un préstamo y un préstamo <b>incluye</b> un libro. No son propiedades: la fecha de retiro describe al préstamo, pero «el socio pide un préstamo» une dos objetos distintos. Préstamo conviene como objeto aparte porque tiene datos propios (las fechas) que no son ni del socio ni del libro.</p>',
      k: ['Identifica Socio, Libro y Préstamo como objetos', 'Separa propiedades (datos) de comportamiento (acciones)', 'Distingue relaciones (pide, incluye) de propiedades', 'Justifica Préstamo como objeto porque tiene datos propios', 'Cada decisión está justificada, no solo listada'],
      src: 'Elaboración propia sobre Invid: ¿Qué es el DOO?' }
  ],

  casos: [
    { id: 'oo-k1', t: 'Bicicletas compartidas', l: 'oo3',
      esc: '<p>Un municipio quiere un sistema para su servicio de <b>bicicletas compartidas</b>. Los <b>usuarios</b> se registran con DNI y nombre, y tienen un saldo de crédito. Hay <b>estaciones</b>, cada una con una dirección y una cantidad de anclajes. Cada <b>bicicleta</b> tiene un número de serie y un estado (disponible, en uso o en reparación).</p><p>Hay bicicletas comunes y eléctricas. Las eléctricas tienen además un nivel de batería, y su tarifa por viaje se calcula de otra manera. La tarifa base es la misma para todas las bicicletas comunes.</p><p>Un usuario retira una bicicleta de una estación y la devuelve en otra; de cada viaje se registran la hora de salida y la de llegada. El saldo del usuario no se tiene que poder modificar a mano: solo baja al cerrar un viaje y sube al cargar crédito. El equipo quiere mostrarle al municipio, en dos semanas, una primera versión para que opine, aunque el cálculo de tarifas todavía no esté definido.</p>',
      src: 'Elaboración propia sobre Invid: ¿Qué es el DOO? e IBM Docs: POO',
      preguntas: [
        { id: 'oo-k1-1', l: 'oo1', t: 'caso', dif: 3,
          q: '¿Qué conjunto de objetos conviene identificar como clases principales del sistema?',
          o: ['Usuario, Estación, Bicicleta y Viaje', 'DNI, Saldo, Dirección y Nivel de batería', 'Retirar, Devolver, Cobrar y Cargar crédito', 'Municipio, Anclaje, Tarifa y Crédito'],
          w: 'Son las cosas del problema que tienen datos y comportamiento propios: los usuarios, las estaciones, las bicicletas y los viajes que se registran (con hora de salida y de llegada).',
          n: [null, 'Son propiedades de los objetos (del usuario, de la estación, de la bicicleta eléctrica), no objetos.', 'Son acciones: comportamiento de los objetos o relaciones entre ellos.', 'El municipio es quien encarga el sistema, no una pieza del modelo; los anclajes, la tarifa y el crédito son datos que describen a la estación, a la bicicleta y al usuario.'],
          src: 'Elaboración propia sobre Invid: ¿Qué es el DOO?' },
        { id: 'oo-k1-2', l: 'oo3', t: 'caso', dif: 3,
          q: '¿Cómo conviene modelar las bicicletas eléctricas?',
          o: ['Como subclase de Bicicleta que agrega la batería y redefine la tarifa', 'Como una clase aparte que copia el número de serie y el estado', 'Como superclase de Bicicleta, porque tiene más atributos que ella', 'Como un atributo de clase de Bicicleta que comparten todas las bicis'],
          w: 'La eléctrica es una bicicleta con algo más: hereda número de serie y estado, agrega el nivel de batería y redefine el cálculo de la tarifa. Es herencia simple, con reutilización y facilidad de extensión.',
          n: [null, 'Repite lo que ya está en Bicicleta: se pierde la reutilización que da la herencia.', 'Está invertido: lo más específico (la eléctrica) es la subclase, no la superclase.', 'Un atributo de clase lo comparten todas las bicicletas, y no todas son eléctricas ni tienen batería.'],
          src: 'IBM Docs: POO' },
        { id: 'oo-k1-3', l: 'oo3', t: 'caso', dif: 3,
          q: 'El escenario pide que el saldo del usuario no se pueda modificar a mano. ¿Qué conviene hacer?',
          o: ['Ocultar el saldo con <code>__</code> y cambiarlo solo con métodos como cargarCredito()', 'Crear una subclase UsuarioSeguro que guarde el saldo en lugar de Usuario', 'Definir el saldo como atributo de clase para que nadie lo pueda cambiar', 'Redefinir el saldo en cada subclase de Usuario para que no se modifique'],
          w: 'Es encapsulación: el dato queda oculto y solo cambia a través de los métodos de la clase (cargar crédito, cerrar un viaje), que es donde se controla que el cambio sea válido.',
          n: [null, 'Crear una subclase no oculta el dato ni impide que se lo modifique desde afuera.', 'Un atributo de clase se puede cambiar igual, y además sería el mismo saldo para todos los usuarios.', 'Redefinir tiene que ver con los métodos (polimorfismo), no con ocultar un dato.'],
          src: 'IBM Docs: POO' },
        { id: 'oo-k1-4', l: 'oo2', t: 'caso', dif: 3,
          q: 'La tarifa base es la misma para todas las bicicletas comunes y el número de serie es distinto en cada una. ¿Cómo se reflejan esos dos datos en la clase?',
          o: ['Tarifa base como atributo de clase; número de serie como atributo de instancia', 'Tarifa base como atributo de instancia; número de serie como atributo de clase', 'Los dos como atributos de clase, porque los define la misma clase Bicicleta', 'Los dos como métodos de la clase, porque se usan para calcular el cobro'],
          w: 'Lo que comparten todas las instancias va como atributo de clase (<code>Bicicleta.tarifaBase</code>); lo que es propio de cada objeto, como atributo de instancia (<code>self.numeroSerie</code>).',
          n: [null, 'Está invertido: el número de serie cambia de bici en bici y la tarifa es común.', 'Si el número de serie fuera atributo de clase, todas las bicicletas tendrían el mismo.', 'Son datos (estado), no comportamiento: van en atributos.'],
          src: 'IBM Docs: POO' },
        { id: 'oo-k1-5', l: 'oo3', t: 'caso', dif: 3,
          q: 'Al cerrar un viaje, el sistema le pide la tarifa a la bicicleta con <code>bici.tarifa(minutos)</code>, sin preguntar de qué tipo es. Según el escenario, ¿qué concepto permite que el cobro sea correcto para las dos clases de bicicleta?',
          o: ['Polimorfismo', 'Encapsulación', 'Herencia múltiple', 'Abstracción'],
          w: 'La eléctrica (subclase) se usa donde se espera una Bicicleta (superclase) y responde con su propia versión del método redefinido: eso es polimorfismo.',
          n: [null, 'No hay ningún dato oculto en juego: lo que varía es la respuesta del método.', 'La eléctrica hereda de una sola superclase: es herencia simple.', 'La abstracción es quedarse con lo esencial al modelar; no explica que el mismo llamado dé respuestas distintas.'],
          src: 'IBM Docs: POO' },
        { id: 'oo-k1-6', l: 'oo1', t: 'vf', dif: 3,
          q: 'En este modelo, «el usuario retira una bicicleta de una estación» se representa como una propiedad de la bicicleta.',
          o: ['Falso: es una relación entre objetos, que acá queda registrada en un Viaje', 'Verdadero: todo lo que le pasa a una bicicleta es una propiedad de ella', 'Verdadero: retirar es un dato que describe a la bicicleta, como su estado'],
          w: 'Retirar vincula a varios objetos (usuario, bicicleta, estación): es una relación, no un dato que describa a uno solo. Como además tiene datos propios (hora de salida y de llegada), conviene modelarlo como el objeto Viaje.',
          n: [null, 'Las propiedades son datos que describen al objeto (número de serie, estado); retirar vincula objetos.', 'El estado («en uso») sí es una propiedad, pero el hecho de retirar une al usuario, la bici y la estación.'],
          src: 'Elaboración propia sobre Invid: ¿Qué es el DOO?' },
        { id: 'oo-k1-7', l: 'oo1', t: 'caso', dif: 3,
          q: 'Para mostrarle algo al municipio en dos semanas, ¿qué conviene hacer según el proceso del diseño orientado a objetos?',
          o: ['Simular usuarios, estaciones y bicicletas con datos falsos y validar ese prototipo', 'Programar todo el cálculo de tarifas y saldos, y mostrarlo cuando esté completo', 'Mostrar la lista de procesos y flujos de datos del sistema, sin identificar objetos', 'Codificar los objetos completos y validar con el municipio cuando estén todos'],
          w: 'Identificados los objetos y sus relaciones, se codifica un prototipo que los simula (incluida la interfaz) con datos falsos, y se lo valida. La lógica de negocio completa (tarifas, saldos) va al final.',
          n: [null, 'La lógica de negocio completa es el último paso, después de validar el prototipo.', 'Ese sería un punto de partida estructurado; además, no le muestra al municipio cómo va a quedar el producto.', 'La validación se hace sobre el prototipo, antes de codificar los objetos completos.'],
          src: 'Invid: ¿Qué es el DOO?' }
      ] }
  ]
});
