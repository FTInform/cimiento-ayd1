/* Tema 8 · Patrones de diseño (Unidad 5)
   Fuentes (todo lo que la cátedra subió al campus):
   - EHU: «Reutilización del software · Patrones de diseño», Universidad del País Vasco.
   - Pavón (UCM): Juan Pavón Mestras, «Patrones de diseño orientado a objetos», Facultad de Informática UCM, 2004.
   - Video MitoCode: «Curso de Patrones de diseño - 1 Introducción» (2018).
   Memento, el concepto de antipatrón y los atributos de diseño casi no tienen material:
   lo que se agrega va dentro de fuera() y con fuera: true. Los SVG son propios. UML no entra. */
(function () {

  /* Flecha para los esquemas (cada SVG define la suya para no compartir ids) */
  function flecha(id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  }
  function caja(x, y, w, h, texto, acento) {
    return '<rect class="s-relleno ' + (acento ? 's-acento' : 's-linea') + '" fill="none" stroke="currentColor" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>' +
      '<text class="s-texto" fill="currentColor" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle">' + texto + '</text>';
  }
  function linea(x1, y1, x2, y2, mk, punteada) {
    return '<line class="s-linea" stroke="currentColor" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
      (mk ? ' marker-end="url(#' + mk + ')"' : '') + (punteada ? ' stroke-dasharray="5 4"' : '') + '/>';
  }
  function texto(x, y, t, ancla) {
    return '<text class="s-texto" fill="currentColor" x="' + x + '" y="' + y + '" text-anchor="' + (ancla || 'middle') + '">' + t + '</text>';
  }

  /* Proxy virtual: cliente → proxy → objeto real, con la misma interfaz */
  var svgProxy =
    '<svg viewBox="0 0 430 160" role="img" aria-label="Esquema de un proxy: el editor le habla al proxy, que tiene la misma interfaz que la imagen real y la carga recién cuando hace falta">' +
    flecha('mkPatA') +
    caja(200, 6, 190, 30, 'Interfaz Grafico', false) +
    caja(8, 70, 84, 36, 'Editor', false) +
    caja(160, 70, 110, 36, 'ImageProxy', true) +
    caja(330, 70, 92, 36, 'Image', false) +
    linea(92, 88, 158, 88, 'mkPatA') +
    texto(125, 80, 'dibujar()') +
    linea(270, 88, 328, 88, 'mkPatA') +
    texto(299, 80, 'delega') +
    linea(215, 70, 255, 37, 'mkPatA', true) +
    linea(376, 70, 345, 37, 'mkPatA', true) +
    texto(222, 52, 'implementa', 'end') +
    texto(215, 128, 'guarda nombre y tamaño') +
    texto(376, 128, 'pesada: se carga') +
    texto(376, 146, 'recién al dibujar') +
    '</svg>';

  /* Fachada: sin fachada (todos con todos) y con fachada */
  var svgFachada =
    '<svg viewBox="0 0 470 200" role="img" aria-label="A la izquierda, tres clientes conectados cada uno con tres clases de un subsistema; a la derecha, los tres clientes conectados solo con una fachada, que se conecta con las clases del subsistema">' +
    flecha('mkPatB') +
    texto(105, 16, 'Sin fachada') +
    texto(355, 16, 'Con fachada') +
    caja(10, 34, 54, 28, 'Cli 1') + caja(10, 94, 54, 28, 'Cli 2') + caja(10, 154, 54, 28, 'Cli 3') +
    caja(150, 34, 54, 28, 'B') + caja(150, 94, 54, 28, 'C') + caja(150, 154, 54, 28, 'D') +
    linea(64, 48, 148, 48, 'mkPatB') + linea(64, 48, 148, 106, 'mkPatB') + linea(64, 48, 148, 164, 'mkPatB') +
    linea(64, 108, 148, 52, 'mkPatB') + linea(64, 108, 148, 108, 'mkPatB') + linea(64, 108, 148, 166, 'mkPatB') +
    linea(64, 168, 148, 56, 'mkPatB') + linea(64, 168, 148, 112, 'mkPatB') + linea(64, 168, 148, 168, 'mkPatB') +
    linea(232, 10, 232, 190, null, true) +
    caja(246, 34, 54, 28, 'Cli 1') + caja(246, 94, 54, 28, 'Cli 2') + caja(246, 154, 54, 28, 'Cli 3') +
    caja(322, 82, 70, 52, 'Fachada', true) +
    caja(410, 34, 50, 28, 'B') + caja(410, 94, 50, 28, 'C') + caja(410, 154, 50, 28, 'D') +
    linea(300, 48, 320, 96, 'mkPatB') + linea(300, 108, 320, 108, 'mkPatB') + linea(300, 168, 320, 122, 'mkPatB') +
    linea(392, 96, 408, 50, 'mkPatB') + linea(392, 108, 408, 108, 'mkPatB') + linea(392, 122, 408, 166, 'mkPatB') +
    '</svg>';

  /* Observer: un sujeto y tres observadores */
  var svgObserver =
    '<svg viewBox="0 0 430 170" role="img" aria-label="Un sujeto con tres datos y tres observadores, planilla, barras y torta, a los que el sujeto les avisa cuando cambia">' +
    flecha('mkPatC') +
    caja(10, 58, 140, 54, '', true) +
    texto(80, 80, 'Sujeto') +
    texto(80, 100, 'a=50 b=30 c=20') +
    caja(290, 8, 130, 34, 'Planilla') +
    caja(290, 68, 130, 34, 'Barras') +
    caja(290, 128, 130, 34, 'Torta') +
    linea(150, 74, 288, 26, 'mkPatC') +
    linea(150, 85, 288, 85, 'mkPatC') +
    linea(150, 96, 288, 144, 'mkPatC') +
    texto(218, 78, 'update()') +
    '</svg>';

  TEMA({
    id: 'pat', n: 8, t: 'Patrones de diseño',
    c: 'Creación, estructurales y comportamiento; Singleton, Prototype, Proxy, Memento; antipatrones; acoplamiento y cohesión',
    pp: 'Un patrón de diseño es una solución probada a un problema de diseño que se repite, con un nombre que la identifica. El catálogo del GoF los agrupa en patrones de creación, estructurales y de comportamiento; todos apuntan a un diseño reutilizable y preparado para el cambio.',

    lecciones: [

      /* ───────────── Lección 1 ───────────── */
      { id: 'pat1',
        t: 'Qué es un patrón de diseño',
        min: 7,
        pp: 'Un patrón es una solución probada a un problema de diseño que se repite, descripta para poder reutilizarla y con un nombre que la identifica. Sirve para aprovechar la experiencia de otros y para diseñar pensando en lo que va a cambiar.',
        obj: ['Explicar qué es un patrón de diseño a partir de las definiciones de Alexander y de Gamma.', 'Reconocer los cuatro rasgos de un patrón que da Pavón y para qué sirven los patrones.', 'Comparar los elementos de un patrón según la EHU y según Pavón, y justificar por qué importan las consecuencias.', 'Relacionar la idea de «diseñar para el cambio» con el uso de patrones.'],
        html: `<p>Las dos fuentes escritas arrancan con la misma frase, tomada del libro del GoF: diseñar software orientado a objetos es difícil, y diseñarlo para que sea <b>reutilizable</b> es todavía más difícil. Pavón agrega: un software capaz de evolucionar tiene que ser reutilizable, al menos para sus versiones futuras.</p>
<p>¿Cómo lo resuelven los expertos? La EHU responde que no arrancan cada problema desde cero: <b>reutilizan soluciones que funcionaron</b> en el pasado. Si se miran muchos sistemas orientados a objetos aparecen <b>patrones</b>: grupos de clases y objetos que se comunican siempre de la misma manera, que resuelven problemas de diseño concretos y hacen el diseño <b>flexible y reusable</b>.</p>
<h3>La analogía del ajedrez</h3>
<p>Pavón lo compara con aprender ajedrez. Primero se aprenden las <b>reglas</b> (las piezas, los movimientos), después los <b>principios</b> (el valor de cada pieza, dominar el centro), y para llegar a maestro hay que <b>estudiar las partidas de otros maestros</b>, que contienen patrones. En software, las reglas son los algoritmos, las estructuras de datos y los lenguajes; los principios, la programación estructurada, modular y orientada a objetos; y los patrones se aprenden estudiando los diseños de otros maestros. «Hay cientos.»</p>
${pensa('Según la analogía del ajedrez, ¿por qué saber programar orientado a objetos (tema 6) no alcanza para diseñar bien?', 'Porque conocer clases, herencia y polimorfismo es conocer las reglas y los principios. Para diseñar bien hace falta además la experiencia de cómo se resolvieron problemas parecidos, y eso es lo que capturan los patrones.')}
<h3>Definiciones</h3>
${tabla(['Autor', 'Qué es un patrón'], [
  ['<b>Christopher Alexander</b> (arquitecto y urbanista, 1977)', 'Describe un problema que ocurre una y otra vez en nuestro entorno y el núcleo de su solución, de modo que esa solución se pueda usar un millón de veces.'],
  ['<b>Gamma</b> (GoF)', 'Una descripción de clases y objetos que se comunican entre sí, adaptada para resolver un problema de diseño general en un contexto particular.'],
  ['<b>MitoCode</b> (video)', 'Una solución estandarizada que agrupa código y componentes para que sean reutilizables y mantenibles a lo largo del tiempo.']
])}
${ojo('Alexander no era informático: la idea de patrón viene de la arquitectura y el urbanismo. Las fuentes traducen distinto el final de su cita: la EHU dice «sin tener que hacer dos veces lo mismo» y Pavón, más fiel al original, «sin siquiera hacerlo de la misma manera dos veces». La idea de fondo es que la solución se reutiliza, pero cada aplicación es un poco distinta.')}
<p>Pavón resume qué es un patrón en cuatro rasgos:</p>
<ul><li>es una <b>solución a un problema en un contexto</b> particular;</li><li>es <b>recurrente</b>: por eso sirve para otras situaciones;</li><li><b>enseña</b>: permite entender cómo adaptarlo a la variante del problema que tenés;</li><li>tiene un <b>nombre</b> para referirse a él.</li></ul>
${clave('Un patrón no es código para copiar y pegar: es una solución probada a un problema que se repite, que se adapta a cada caso y que tiene nombre. Por eso los patrones permiten reutilizar <b>diseños</b> (Pavón: «diseños y arquitecturas software que han tenido éxito»), no solo código.')}
${pensa('¿Por qué importa que la solución sea «recurrente»? ¿Sería un patrón una solución ingeniosa que se usó una sola vez?', 'No. Lo que vuelve útil a un patrón es que el problema aparece una y otra vez y la solución ya funcionó en muchos casos. Algo usado una sola vez puede ser una buena idea, pero todavía no es experiencia probada que se pueda enseñar.')}
<h3>Para qué sirven</h3>
<ul>
<li>Capturan la <b>experiencia</b> y la hacen accesible a quienes no son expertos.</li>
<li>Sus nombres forman un <b>vocabulario común</b>: decir «acá va un Singleton» comunica un diseño entero en una palabra.</li>
<li>Un sistema documentado con los patrones que usa <b>se entiende más rápido</b>.</li>
<li>Pueden ser la base de un <b>manual de ingeniería de software</b>.</li>
<li>Facilitan <b>reestructurar</b> un sistema, haya sido pensado con patrones o no.</li>
<li>Ayudan a obtener software <b>de calidad</b>: reutilizable y extensible (EHU).</li>
</ul>
<p>El video agrega una advertencia: todo patrón tiene <b>ventajas en algunas situaciones y desventajas en otras</b>. No es una receta que siempre mejora el diseño.</p>
<h3>Diseñar para el cambio</h3>
<p>Pavón insiste: <b>el software cambia</b>. Para anticiparse a los cambios en los requisitos hay que diseñar pensando en <b>qué aspectos pueden cambiar</b>, y los patrones de diseño están <b>orientados al cambio</b>. El video lo muestra desde el lado del problema: el código «sin pies ni cabeza», el miedo a mover algo y que todo falle, aparecen cuando el software <b>evoluciona</b>, llegan requisitos nuevos y lo tocan varias personas sin un estándar común.</p>
<h3>Cómo se describe un patrón</h3>
${tabla(['EHU (3 elementos)', 'Pavón (5 elementos)'], [
  ['Nombre', 'Nombre e intención'],
  ['Problema: cuándo aplicarlo', 'Problema y contexto: cuándo aplicarlo'],
  ['Solución: elementos, relaciones, responsabilidades y colaboraciones', 'Solución: estructura y un ejemplo de código'],
  ['—', 'Consecuencias positivas y negativas: tiempo, memoria, lenguaje, flexibilidad, extensibilidad, portabilidad'],
  ['—', 'Patrones relacionados']
])}
${pensa('La EHU no incluye las consecuencias entre los elementos. ¿Qué se pierde si un patrón se describe sin ellas?', 'Se pierde saber cuándo NO conviene: qué cuesta en memoria o en tiempo, qué flexibilidad da y qué complica. Sin consecuencias no se pueden comparar dos patrones posibles para el mismo problema.')}
${fuera('En el libro del GoF, los elementos esenciales de un patrón son cuatro: nombre, problema, solución y consecuencias. Las fuentes de la materia dan tres (EHU) y cinco (Pavón).')}
<p>La referencia base es el libro <em>Design Patterns</em> (Addison-Wesley, 1995) de Gamma, Helm, Johnson y Vlissides, conocidos como <b>GoF</b> (<em>Gang of Four</em>, «la banda de los cuatro»). Tiene traducción al castellano (Pearson, 2002).</p>`,
        mem: ['Alexander (1977): problema que se repite + núcleo de su solución, usable un millón de veces.', 'Gamma: clases y objetos que se comunican para resolver un problema general en un contexto particular.', 'Pavón: un patrón resuelve en un contexto, es recurrente, enseña y tiene nombre.', 'Elementos: la EHU da 3 (nombre, problema, solución); Pavón, 5 (+ consecuencias y patrones relacionados).', 'Los patrones están orientados al cambio. GoF = Gamma, Helm, Johnson, Vlissides (1995).'],
        src: 'EHU, diap. 2-7; Pavón (UCM), diap. 2-8 y 15; video MitoCode (introducción)',
        chk: [
          { id: 'pat1-c1', t: 's', q: '¿Qué es un patrón de diseño según Gamma?',
            o: ['Clases y objetos que se comunican para resolver un problema general en un contexto', 'Un fragmento de código listo para copiar en cualquier sistema orientado a objetos', 'Una aplicación medio acabada de un dominio, que se completa con herencia'],
            w: 'Gamma lo define como una descripción de clases y objetos que se comunican entre sí, adaptada para resolver un problema de diseño general en un contexto particular.',
            n: [null, 'Un patrón se adapta a cada caso (Pavón dice que «enseña» cómo hacerlo): no es código para copiar.', 'Eso es un armazón (framework), según Pavón.'],
            src: 'EHU, diap. 4' },
          { id: 'pat1-c2', t: 'vf', q: 'Un patrón es una solución ingeniosa que alguien inventó para un problema que aparece una sola vez.',
            o: ['Falso: un patrón es recurrente, sale de soluciones que ya funcionaron muchas veces', 'Verdadero: cada patrón resuelve un problema único que no vuelve a aparecer', 'Verdadero: basta con que la solución sea ingeniosa y tenga un nombre'],
            w: 'Alexander habla de un problema que ocurre una y otra vez, y Pavón dice que un patrón es recurrente: por eso la solución sirve para otras situaciones.',
            n: [null, 'Contradice a Alexander: el problema ocurre «una y otra vez».', 'Tener nombre es uno de los rasgos de Pavón, pero también tiene que ser recurrente: sin repetición no hay experiencia probada.'],
            src: 'EHU, diap. 2-3; Pavón (UCM), diap. 6' },
          { id: 'pat1-c3', t: 's', q: '¿Qué elemento de la descripción de un patrón incluye Pavón y no incluye la EHU?',
            o: ['Las consecuencias positivas y negativas', 'El nombre del patrón', 'El problema, o cuándo aplicarlo', 'La solución con sus elementos'],
            w: 'La EHU da tres elementos (nombre, problema, solución). Pavón da cinco: suma las consecuencias y los patrones relacionados.',
            n: [null, 'El nombre está en las dos fuentes.', 'El problema está en las dos fuentes.', 'La solución está en las dos fuentes.'],
            src: 'EHU, diap. 6; Pavón (UCM), diap. 15' }
        ] },

      /* ───────────── Lección 2 ───────────── */
      { id: 'pat2',
        t: 'Cómo se clasifican los patrones',
        min: 8,
        pp: 'Por propósito, los patrones del GoF son de creación, estructurales o de comportamiento; por ámbito, de clase o de objeto. Por nivel hay patrones de arquitectura (como MVC), de diseño e idioms. Un armazón no es un patrón: es una aplicación medio acabada.',
        obj: ['Clasificar un patrón como de creación, estructural o de comportamiento a partir de lo que resuelve.', 'Distinguir patrones arquitecturales, de diseño e idioms, y ubicar a MVC.', 'Diferenciar un patrón de un armazón (framework) y de una biblioteca según el tipo de reúso.', 'Aplicar los criterios de Pavón para elegir y usar un patrón.'],
        html: `<h3>Por propósito: las tres categorías</h3>
${tabla(['Categoría', 'De qué trata (EHU)', 'De qué trata (Pavón y video)', 'Pregunta guía'], [
  ['<b>De creación</b> (creacionales)', 'El proceso de creación de objetos', 'La inicialización y configuración de clases y objetos', '¿Quién crea qué objeto, y cómo?'],
  ['<b>Estructurales</b>', 'La composición de clases y objetos', 'Desacoplar (separar) interfaz e implementación', '¿Cómo se arman y se combinan las piezas?'],
  ['<b>De comportamiento</b>', 'Cómo interactúan y se reparten responsabilidades', 'Las interacciones dinámicas y la comunicación entre objetos', '¿Quién hace qué y cómo se avisan?']
])}
${parcial('Para clasificar un patrón, preguntate qué problema resuelve: si es <b>crear</b> objetos (cuántos, de qué clase, cómo) → creación; si es <b>armar o conectar</b> piezas (envolver, agrupar, simplificar el acceso) → estructural; si es <b>repartir tareas o comunicar</b> objetos (avisar cambios, cambiar un algoritmo, recorrer) → comportamiento.')}
${pensa('Un patrón resuelve «cómo hacer que varios objetos se enteren cuando otro cambia». ¿A qué categoría pertenece y por qué?', 'De comportamiento: no trata de crear objetos ni de cómo se arman, sino de cómo se comunican y se reparten responsabilidades. Es el caso de Observer.')}
<h3>Por ámbito: de clase o de objeto</h3>
<p>La tabla del GoF que muestra la EHU cruza el propósito con un segundo eje, el <b>ámbito</b>. Pavón lo explica al presentar los estructurales: los <b>de clase</b> usan <b>herencia</b> y los <b>de objeto</b> usan <b>composición de objetos en tiempo de ejecución</b>.</p>
${tabla(['Ámbito', 'Creación', 'Estructurales', 'Comportamiento'], [
  ['<b>Clase</b>', 'Factory Method', 'Adapter (de clase)', 'Interpreter, Template Method'],
  ['<b>Objeto</b>', 'Abstract Factory, Builder, Prototype, Singleton', 'Adapter (de objeto), Bridge, Composite, Decorator, Facade, Flyweight, Proxy', 'Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Visitor']
])}
<p>Si se cuentan los de la tabla (las fuentes no dan el número), son 23 patrones: 5 de creación, 7 estructurales y 11 de comportamiento (Adapter aparece en las dos filas porque tiene una variante de clase y otra de objeto). La EHU desarrolla 8: Factory Method, Singleton, Adapter, Composite, Facade, Observer, Strategy e Iterator.</p>
${ojo('En la diapositiva 23, Pavón pone Factory Method como creacional «de objeto» y Abstract Factory y Builder como «de clase». Está invertido: la tabla del GoF y la propia discusión de Pavón (diap. 52) dicen que Factory Method es el único creacional de clase, porque decide con subclases. Quedate con la tabla del GoF.')}
${pensa('¿Por qué tiene sentido que Factory Method sea «de clase» y Abstract Factory «de objeto»?', 'Porque en Factory Method la clase concreta que se crea la decide una subclase (herencia, que se fija al compilar). En Abstract Factory la decide el objeto fábrica que se le pasa al cliente (composición, que se puede cambiar en ejecución).')}
<h3>Por nivel: arquitectura, diseño, idioms</h3>
${tabla(['Nivel', 'Qué es', 'Ejemplos (Pavón)'], [
  ['Arquitecturales', 'Un paradigma para estructurar todo el sistema: subsistemas predefinidos y reglas para relacionarlos', 'Jerarquía de capas, tuberías y filtros, cliente/servidor, maestro-esclavo'],
  ['De diseño', 'Un esquema para estructurar subsistemas y componentes', 'Proxies, factorías, adaptadores, composición, broker'],
  ['Elementales (idioms)', 'Propios de un lenguaje: cómo implementar partes de un patrón', 'Modularidad, interfaces mínimas, encapsulación, concurrencia']
])}
<p>El video insiste en no confundir <b>patrón de diseño</b> con <b>patrón de arquitectura</b>. Para arquitectura, la referencia es POSA (<em>Pattern-Oriented Software Architecture</em>, cinco volúmenes). El ejemplo típico es <b>MVC (Modelo-Vista-Controlador)</b>, que reparte responsabilidades: el <b>modelo</b> es la aplicación y sus datos, la <b>vista</b> es lo que se muestra en pantalla y el <b>controlador</b> maneja los eventos. Se usó en Smalltalk (Krasner y Pope, 1988) y en los componentes Swing de Java.</p>
${ojo('Pavón presenta MVC como «ejemplo de patrón de diseño»; el video aclara que es un patrón <b>de arquitectura</b>, y no es uno de los 23 del GoF. Si te lo preguntan, decí que es de arquitectura y que se apoya en Observer (lo ves en la lección 8).')}
<h3>Patrones, armazones y bibliotecas</h3>
<p>Un <b>armazón</b> (framework) es una <b>aplicación medio acabada</b> de un dominio (finanzas, ventanas, bases de datos): se completa heredando de sus clases e instanciando sus componentes. Según Pavón, un patrón se diferencia de un armazón en que es:</p>
<ul><li><b>más abstracto</b>: no depende del lenguaje, mientras que el armazón ya está programado y se ejecuta;</li><li><b>más chico</b>: un armazón incorpora varios patrones;</li><li><b>menos especializado</b>: el armazón siempre es de un dominio.</li></ul>
${tabla(['', 'Quién llama a quién', 'Qué se reutiliza'], [
  ['Biblioteca de clases', 'Tu aplicación llama a la biblioteca', 'Código'],
  ['Armazón', 'El armazón llama a tu código: invierte el control', 'Diseño y código'],
  ['Patrón', '— (es una descripción, no código)', 'Diseños y arquitecturas que funcionaron']
])}
${pensa('¿Por qué se dice que un armazón «invierte el control»?', 'Porque el cuerpo principal del programa y la decisión de qué método se llama ante cada evento están en el armazón. Vos escribís el código al que él llama, al revés de una biblioteca, a la que llamás vos.')}
<h3>Cómo elegir y cómo usar un patrón</h3>
<p>Para <b>elegir</b> (Pavón): ver cómo los patrones resuelven problemas de diseño, buscar la <b>intención</b> de cada uno, estudiar cómo se relacionan entre sí y cuáles tienen un propósito parecido, examinar <b>qué causó un rediseño</b> y considerar <b>qué debería poder variar</b> en el diseño.</p>
<p>Para <b>usarlo</b>, siete pasos: 1) leerlo una vez para tener una visión general; 2) estudiar su estructura, participantes y colaboraciones; 3) ver un ejemplo codificado; 4) elegir nombres de participantes que tengan sentido en tu aplicación; 5) definir las clases; 6) nombrar las operaciones según la aplicación; 7) implementarlas.</p>`,
        mem: ['Propósito: creación (crear), estructurales (componer), comportamiento (interactuar y repartir tareas).', 'Ámbito: de clase = herencia; de objeto = composición en ejecución. Factory Method es el único creacional de clase.', '23 patrones GoF: 5 de creación, 7 estructurales, 11 de comportamiento.', 'MVC es de arquitectura (POSA), no uno de los 23.', 'Biblioteca: reúso de código. Armazón: de diseño y código, e invierte el control.'],
        src: 'EHU, diap. 8-9; Pavón (UCM), diap. 9-18, 23, 52 y 55; video MitoCode',
        chk: [
          { id: 'pat2-c1', t: 's', q: '¿De qué tratan los patrones de creación?',
            o: ['De cómo se crean e inicializan los objetos', 'De cómo se componen clases y objetos', 'De cómo se comunican y reparten tareas'],
            w: 'La EHU dice que conciernen al proceso de creación de objetos; Pavón y el video, que tratan de la inicialización y configuración de clases y objetos.',
            n: [null, 'Eso es lo que tratan los estructurales.', 'Eso es lo que tratan los de comportamiento.'],
            src: 'EHU, diap. 8; Pavón (UCM), diap. 16' },
          { id: 'pat2-c2', t: 's', q: '¿Qué es MVC según el video de MitoCode?',
            o: ['Un patrón de arquitectura', 'Un patrón de creación del GoF', 'Un idiom propio de Java', 'Un armazón para Swing'],
            w: 'El video aclara que MVC es un patrón de arquitectura (de la línea de POSA), aunque el curso lo trate porque «siempre lo piden».',
            n: [null, 'No es uno de los 23 del GoF, y no trata de crear objetos.', 'Los idioms son propios de un lenguaje; MVC se usó en Smalltalk y en Java.', 'Swing usa MVC, pero MVC no es un armazón: es un patrón.'],
            src: 'Video MitoCode; Pavón (UCM), diap. 14' },
          { id: 'pat2-c3', t: 'vf', q: 'Un armazón invierte el control: es el armazón el que llama al código que escribe el programador.',
            o: ['Verdadero: el armazón decide qué métodos se invocan ante cada evento', 'Falso: la aplicación siempre llama al armazón, como a una biblioteca', 'Falso: invertir el control es propio de los patrones, no de los armazones'],
            w: 'Pavón: el armazón determina qué métodos se invocan en respuesta a eventos; se reutiliza el cuerpo principal y se escribe el código al que llama.',
            n: [null, 'Eso describe a una biblioteca de clases, no a un armazón.', 'Pavón le atribuye la inversión del control a los armazones (y a Template Method, que los soporta).'],
            src: 'Pavón (UCM), diap. 12-13' }
        ] },

      /* ───────────── Lección 3 ───────────── */
      { id: 'pat3',
        t: 'Herencia, composición y patrones fundamentales',
        min: 7,
        pp: 'Muchos patrones prefieren la composición (un objeto que usa a otro y le delega) a la herencia. La EHU suma tres patrones fundamentales que no están en el catálogo del GoF: Delegation, Interface y Marker Interface.',
        obj: ['Explicar la diferencia entre reutilizar con herencia y reutilizar con composición y delegación.', 'Aplicar Delegation cuando no se puede o no conviene heredar.', 'Justificar por qué declarar un parámetro de un tipo interfaz desacopla el comportamiento de la clase.', 'Reconocer una interfaz marcadora y para qué sirve.'],
        html: `<p>En el tema 6 viste que la <b>herencia</b> permite reutilizar: la subclase recibe lo que la superclase deja visible y agrega lo suyo. Los patrones muestran otra forma de reutilizar: la <b>composición</b>, en la que un objeto <b>contiene o usa</b> a otro y le <b>delega</b> parte del trabajo.</p>
<p>Pavón lo plantea en los patrones de creación: se busca que los sistemas dependan <b>más de la composición de objetos que de la herencia de clases</b>, es decir, que el comportamiento salga de combinar unos pocos comportamientos básicos y no de definir por herencia todos los comportamientos posibles.</p>
${tabla(['', 'Herencia («es un»)', 'Composición y delegación («usa»)'], [
  ['Cómo reutiliza', 'La subclase recibe métodos y atributos de la superclase', 'El objeto guarda una referencia a otro y le pasa las peticiones'],
  ['Cuándo se fija', 'Al compilar: la relación no cambia', 'En ejecución: se puede cambiar el objeto al que se delega'],
  ['Qué se expone', 'Todo lo visible de la superclase', 'Solo lo que el objeto decide ofrecer'],
  ['Patrones que la usan', 'Factory Method, Template Method, Adapter de clase', 'Delegation, Strategy, Decorator, Bridge, Adapter de objeto']
])}
${pensa('Si con la herencia la subclase recibe todo lo visible de la superclase, ¿qué problema puede traer heredar solo para aprovechar un método?', 'Que la subclase queda con métodos que no quiere y que cualquiera puede llamar, y queda atada para siempre a esa superclase. Con delegación se ofrece solo lo necesario.')}
<h3>DELEGATION (delegación)</h3>
<p><b>Utilidad:</b> extender y reutilizar la funcionalidad de una clase <b>sin usar herencia</b>. Conviene en lugar de la herencia múltiple, cuando una clase quiere <b>ocultar</b> métodos que heredaría y para compartir código que no se puede heredar.</p>
<p><b>Problema:</b> la clase C necesita <code>a1()</code> de A y <code>b1()</code> de B. Pero el lenguaje (Java) no permite herencia múltiple, y además C no quiere todos los métodos de B: no quiere <code>b2()</code>.</p>
<p><b>Solución:</b> C hereda de A y <b>usa</b> un objeto de B. El método <code>b1()</code> se agrega a mano en C y lo único que hace es reenviar la llamada:</p>
<pre><code>class C extends A {
    B objB = new B();          // C usa un B
    void b1() { objB.b1(); }   // delega en B; b2() no se ofrece
}</code></pre>
${ej('Un <code>Turnero</code> de una clínica ya hereda de <code>Pantalla</code> y necesita mandar recordatorios por SMS, algo que ya resuelve la clase <code>ServicioSms</code>. En lugar de heredar también de <code>ServicioSms</code> (Java no lo permite), el turnero guarda un <code>ServicioSms</code> y su método <code>recordar()</code> le delega el envío.')}
<h3>INTERFACE</h3>
<p><b>Utilidad:</b> definir un comportamiento <b>independiente de dónde se vaya a usar</b>. <b>Ventaja:</b> <b>desacopla</b> el comportamiento de la clase concreta que lo implementa; permite escribir clases de utilidades genéricas.</p>
<p><b>Problema:</b> una clase de utilidades tiene <code>imprimirEstructura(o)</code>, que recorre <code>o</code> llamando a <code>irAlPrimero()</code>, <code>tieneElems()</code> y <code>obtenerSiguiente()</code>. ¿De qué tipo se declara <code>o</code>, si puede ser cualquier estructura?</p>
<p><b>Solución:</b> declarar el parámetro de un <b>tipo interfaz</b>, <code>Recorrible</code>, que tiene esos tres métodos. Toda clase que quiera usar <code>imprimirEstructura</code> implementa <code>Recorrible</code>.</p>
<pre><code>interface Recorrible {
    void irAlPrimero();
    boolean tieneElems();
    Object obtenerSiguiente();
}
void imprimirEstructura(Recorrible o) {
    o.irAlPrimero();
    while (o.tieneElems())
        imprimir(o.obtenerSiguiente());
}</code></pre>
${ojo('El código de la EHU tiene errores de tipeo: <code>while (o.tieneElems());</code>, con un punto y coma que deja el bucle vacío, y <code>tieneElems() {v.lenght &lt; pos;}</code>, sin <code>return</code> y con la comparación al revés. Arriba está corregido. Lo que importa es la idea: el método depende de la interfaz, no de una clase concreta.')}
${pensa('¿Qué gana <code>imprimirEstructura</code> al recibir un <code>Recorrible</code> en lugar de, por ejemplo, una <code>ListaDeAlumnos</code>?', 'Sirve para cualquier clase que implemente la interfaz, incluso para clases que todavía no existen. Si mañana aparece una ListaDeTurnos, basta con que implemente Recorrible: imprimirEstructura no se toca.')}
<p>Otro ejemplo de la EHU, con la biblioteca JGL: <code>Counting.countIf(cola, new MayorEdad())</code> cuenta los elementos que cumplen una condición. <code>MayorEdad</code> implementa la interfaz <code>UnaryPredicate</code>, así que <code>countIf</code> funciona con cualquier condición que respete esa interfaz.</p>
<h3>MARKER INTERFACE (interfaz marcadora)</h3>
<p><b>Utilidad:</b> indicar <b>atributos semánticos</b> de una clase con una interfaz <b>vacía</b>, sin métodos, que solo la «marca». <b>Ventaja:</b> una clase de utilidades puede preguntar si un objeto tiene esa marca sin saber de qué clase concreta es: <code>if (o instanceof Marker) {…} else {…}</code>.</p>
${ej('En Java, una clase es «serializable» o «clonable» con solo implementar las interfaces <code>Serializable</code> o <code>Cloneable</code>. <code>Cloneable</code> reaparece en la lección siguiente, en Singleton y en Prototype.')}
${clave('Los tres patrones fundamentales apuntan a lo mismo: <b>depender de lo mínimo necesario</b>. Delegation ofrece solo los métodos que hacen falta; Interface hace depender de un tipo abstracto y no de una clase; Marker Interface permite decidir por una marca y no por la clase concreta.')}`,
        mem: ['Composición/delegación: un objeto usa a otro y le reenvía la petición; se puede cambiar en ejecución.', 'Delegation: reutilizar sin heredar (en vez de herencia múltiple, para ocultar métodos heredados).', 'Interface: parámetro de tipo interfaz → desacople entre comportamiento y clase.', 'Marker Interface: interfaz vacía que marca (Serializable, Cloneable); se consulta con instanceof.'],
        src: 'EHU, diap. 10-22; Pavón (UCM), diap. 21; tema 6 (herencia)',
        chk: [
          { id: 'pat3-c1', t: 's', q: '¿Para qué sirve el patrón Delegation?',
            o: ['Para reutilizar la funcionalidad de una clase sin heredar de ella', 'Para que una clase tenga una sola instancia en todo el sistema', 'Para marcar una clase con un atributo semántico, sin métodos'],
            w: 'La EHU lo define así: extender y reutilizar la funcionalidad de una clase sin usar la herencia, con la relación «usa».',
            n: [null, 'Eso es Singleton.', 'Eso es Marker Interface.'],
            src: 'EHU, diap. 11' },
          { id: 'pat3-c2', t: 's', q: 'En Java, ¿qué tienen en común <code>Serializable</code> y <code>Cloneable</code>?',
            o: ['Son interfaces marcadoras: no declaran métodos y solo marcan la clase', 'Son clases abstractas de las que hay que heredar para guardar datos', 'Son patrones de creación del GoF que reemplazan al operador new'],
            w: 'La EHU las da como ejemplo de Marker Interface: basta con implementarlas para que la clase quede marcada como serializable o clonable.',
            n: [null, 'Son interfaces, no clases; se implementan, no se heredan.', 'No son patrones del GoF: son interfaces de Java.'],
            src: 'EHU, diap. 22' },
          { id: 'pat3-c3', t: 'vf', q: 'Con Delegation, la clase C ofrece automáticamente todos los métodos de la clase B que usa.',
            o: ['Falso: C agrega a mano solo los métodos que quiere y los reenvía a B', 'Verdadero: usar un objeto de B equivale a heredar todo lo de B', 'Verdadero: por eso Delegation reemplaza a la herencia múltiple'],
            w: 'En la solución de la EHU, C agrega a mano <code>b1()</code>, que llama a <code>objB.b1()</code>; <code>b2()</code> no queda disponible. Así se ocultan los métodos que no se quieren.',
            n: [null, 'Justamente la diferencia con heredar es que no se recibe todo.', 'Reemplaza a la herencia múltiple, pero porque elige qué reenviar, no porque lo ofrezca todo.'],
            src: 'EHU, diap. 12-14' }
        ] },

      /* ───────────── Lección 4 ───────────── */
      { id: 'pat4',
        t: 'Creacionales I: Singleton y Prototype',
        min: 8,
        pp: 'Los patrones de creación ocultan qué clase concreta se instancia y cómo. Singleton garantiza una sola instancia con un punto de acceso global; Prototype crea objetos nuevos copiando (clonando) uno que sirve de modelo.',
        obj: ['Explicar qué tienen en común los patrones de creación (qué, quién, cómo y cuándo se crea).', 'Implementar un Singleton y explicar por qué el constructor es privado y el método de acceso, estático.', 'Comparar las versiones de Singleton de la EHU y de Pavón (anticipada o perezosa, final o heredable).', 'Reconocer cuándo crear objetos copiando un prototipo, y distinguir el patrón Prototype del modelo de prototipos.'],
        html: `<h3>Qué tienen en común los patrones de creación</h3>
<p>En Java un objeto se crea con <code>new</code>: <code>unObjeto = new ClaseObjetos();</code>. El problema es que quien escribe <code>new</code> queda atado a esa clase concreta. Pavón muestra la alternativa: una clase <b>factoría</b> que decide qué clase concreta usar para crear un objeto de cierto tipo.</p>
<p>Los patrones de creación hacen al sistema <b>independiente de cómo se crean, componen y representan</b> sus objetos. Hay dos temas que se repiten: <b>encapsulan</b> qué clases concretas se usan y <b>ocultan</b> cómo se crean y se juntan; el resto del sistema solo ve interfaces. Así se gana independencia de <b>qué</b> se crea, <b>quién</b> lo crea, <b>cómo</b> y <b>cuándo</b>.</p>
<h3>SINGLETON</h3>
<p><b>Intención:</b> asegurar que una clase tenga <b>una sola instancia</b> y dar un <b>punto de acceso global</b> a ella.</p>
<p><b>Cuándo:</b> cuando una clase tiene que <b>gestionar de forma centralizada un recurso</b>. Los ejemplos de las fuentes: el spooler de impresión (aunque haya varias impresoras), el sistema de archivos, el gestor de ventanas. ¿Por qué no alcanza con una variable global? Porque da acceso, pero <b>no garantiza</b> que nadie cree otra instancia.</p>
<p><b>Solución</b>, en tres piezas:</p>
<ol><li>El <b>constructor es privado</b>: nadie de afuera puede hacer <code>new</code>.</li><li>Un <b>atributo estático</b> guarda la única instancia.</li><li>Un <b>método estático</b> (<code>getInstance()</code>) la devuelve.</li></ol>
<pre><code>public final class CSingleton {
    private static CSingleton laInstancia = new CSingleton();
    private CSingleton() {}                  // nadie puede hacer new
    public static CSingleton getInstance() {
        return laInstancia;
    }
}</code></pre>
${pensa('Si el constructor es privado, ¿cómo consigue un cliente el objeto? ¿Y por qué <code>getInstance()</code> tiene que ser estático?', 'Lo pide con CSingleton.getInstance(). Tiene que ser estático porque se llama sobre la clase, sin tener todavía ningún objeto: si fuera un método de instancia, haría falta un objeto para pedir el objeto.')}
${ej('El ejemplo de la EHU es <code>Facultad</code>: una sola facultad, con constructor privado, que guarda las listas de profesores, estudiantes, asignaturas y matrículas, y se obtiene con <code>Facultad.getInstance()</code>. En un sistema de turnos, la <b>agenda central</b> de la clínica o la <b>conexión a la base de datos</b> son candidatos típicos: todas las pantallas tienen que trabajar sobre la misma.')}
<h3>Dos versiones: la EHU y Pavón</h3>
${tabla(['', 'EHU', 'Pavón'], [
  ['Cuándo se crea la instancia', 'Al cargar la clase (anticipada): <code>= new CSingleton()</code>', 'La primera vez que se pide (perezosa): <code>if (ejemplar == null) ejemplar = new Singleton();</code>'],
  ['Constructor', '<code>private</code>', '<code>protected</code>'],
  ['¿Se puede heredar?', 'No: la clase se declara <code>final</code>', 'Sí: heredar permite configurar el ejemplar (variables de entorno, registro de singletons)'],
  ['Uso', '<code>CSingleton.getInstance()</code>', '<code>Singleton.getEjemplar().metodo()</code>']
])}
<p>La EHU muestra un inconveniente: una subclase que implemente <code>Cloneable</code> podría sacar <b>copias</b> con <code>clone()</code> y romper la unicidad. Su solución es declarar la clase <code>final</code>, para que nadie la herede.</p>
${fuera('El código de ese inconveniente no compila tal cual en Java: con el constructor <code>private</code>, ninguna clase de afuera puede heredar de <code>CSingleton</code>, y <code>clone()</code> devuelve un <code>Object</code>. El <code>final</code> deja explícita la prohibición. La idea que importa es la de la EHU: que nadie pueda sacar otra instancia, ni con <code>new</code> ni copiándola.')}
${ojo('Las dos versiones son válidas, pero no las mezcles: en la de la EHU nadie hereda (<code>final</code>, constructor <code>private</code>); en la de Pavón la herencia es una ventaja (constructor <code>protected</code>). Pavón suma además <b>Object Pool</b>: la misma idea, pero con un <b>conjunto determinado</b> de ejemplares en lugar de uno.')}
<p><b>Consecuencias</b> (Pavón): acceso <b>controlado</b> al ejemplar; <b>espacio de nombres reducido</b>, porque evita las variables globales; se pueden <b>refinar</b> operaciones por herencia; permite un <b>número variable</b> de ejemplares (Object Pool); y es <b>más flexible que usar solo operaciones estáticas</b>, que no dejan pensar en más de un ejemplar. Otros patrones suelen implementarse como singletons: la fábrica concreta de Abstract Factory y la Fachada.</p>
${fuera('<p>Dos advertencias habituales en la bibliografía, que las fuentes no tratan: la versión perezosa de Pavón <b>no es segura con varios hilos</b> (dos hilos podrían crear dos instancias a la vez), y un Singleton funciona como un estado global que <b>dificulta las pruebas</b>, porque cuesta reemplazarlo por un objeto de prueba.</p>')}
<h3>PROTOTYPE (prototipo)</h3>
<p>El material no le dedica una sección propia, pero Pavón lo define en tres lugares:</p>
<ul><li>es una <b>factoría para clonar nuevos ejemplares copiando de un prototipo</b> (diap. 23);</li><li>una fábrica concreta puede inicializarse con <b>un objeto prototipo de cada producto</b> y crear los nuevos <b>haciendo clones</b> de él (diap. 36);</li><li>«construye un producto copia de otro prototipo»: como Abstract Factory y Builder, crea <b>por composición</b>, y es <b>más flexible que Factory Method pero más complejo</b> de implementar (diap. 52).</li></ul>
<p>En Java, clonar se apoya en lo visto en la lección anterior: la clase implementa la interfaz marcadora <code>Cloneable</code> y se copia con <code>clone()</code>. La idea: en lugar de crear con <code>new</code> y configurar todo de nuevo, se guarda un objeto ya armado (el <b>prototipo</b>) y cada objeto nuevo es una <b>copia</b> de él, a la que después se le cambia lo que haga falta.</p>
${ej('Un comercio arma promociones que comparten casi todo (vigencia, sucursales, medios de pago) y cambian en pocos datos. Se guarda una <code>Promocion</code> modelo ya configurada y cada promoción nueva se obtiene clonándola y cambiando solo el porcentaje. Ejemplo propio.')}
${fuera('<p>Según el GoF, Prototype conviene cuando las clases a crear se conocen recién en ejecución, cuando crear un objeto desde cero es costoso o cuando los objetos tienen pocas combinaciones de estado distintas: es más cómodo clonar un modelo que armarlo cada vez. El GoF también advierte que hay que decidir si la copia es <b>superficial</b> (comparte los objetos internos con el original) o <b>profunda</b> (copia también lo de adentro).</p>')}
${ojo('El <b>patrón Prototype</b> (clonar objetos) no tiene nada que ver con el <b>modelo de prototipos</b> del tema 2 (una forma de organizar el desarrollo mostrándole al cliente una versión preliminar). Comparten la palabra, no la idea.')}
${pensa('¿En qué se diferencian Prototype y Singleton respecto de la cantidad de objetos?', 'Son casi opuestos. Singleton impide que haya más de una instancia; Prototype sirve para producir muchas instancias nuevas, cada una copia de un modelo.')}`,
        mem: ['Creación: independencia de qué, quién, cómo y cuándo se crea.', 'Singleton: constructor privado + atributo static con la instancia + método static getInstance().', 'EHU: creación anticipada y clase final. Pavón: perezosa, constructor protected, heredable.', 'Una variable global no garantiza una sola instancia.', 'Prototype: crear clonando un prototipo (Cloneable, clone()); no es el modelo de prototipos del tema 2.'],
        src: 'EHU, diap. 22 y 24-28; Pavón (UCM), diap. 20-23, 36 y 46-52; video MitoCode (temario)',
        chk: [
          { id: 'pat4-c1', t: 's', q: '¿Cuál es la intención de Singleton?',
            o: ['Asegurar una sola instancia de una clase y un punto de acceso global', 'Crear objetos nuevos copiando uno que sirve de modelo', 'Crear familias de objetos relacionados sin nombrar sus clases'],
            w: 'Las dos fuentes lo definen igual: asegurar que una clase tiene una sola instancia y proporcionar un punto de acceso global a ella.',
            n: [null, 'Eso es Prototype.', 'Eso es Abstract Factory.'],
            src: 'EHU, diap. 24; Pavón (UCM), diap. 46' },
          { id: 'pat4-c2', t: 'comp', q: 'En el Singleton de la EHU, el constructor se declara ___ para que nadie de afuera pueda crear otra instancia con new.',
            o: ['privado', 'estático', 'público', 'abstracto'],
            w: 'La EHU lo destaca en mayúsculas: el constructor de la clase debe ser privado. La instancia se obtiene con el método estático getInstance(). (Pavón lo declara protected, para que el Singleton se pueda heredar.)',
            n: [null, 'Lo estático son el atributo que guarda la instancia y el método que la devuelve, no el constructor.', 'Si fuera público, cualquiera podría hacer new y habría varias instancias.', 'Una clase abstracta no se puede instanciar: no habría ni siquiera una instancia.'],
            src: 'EHU, diap. 25-26' },
          { id: 'pat4-c3', t: 'vf', q: 'El patrón Prototype es lo mismo que el modelo de prototipos del tema 2.',
            o: ['Falso: el patrón clona objetos; el modelo organiza el desarrollo', 'Verdadero: los dos le muestran al cliente una versión preliminar', 'Verdadero: los dos crean objetos nuevos copiando un modelo'],
            w: 'Prototype es un patrón de creación: los objetos nuevos se obtienen clonando un prototipo. El modelo de prototipos es un modelo de proceso: se arma una versión rápida para que el cliente opine.',
            n: [null, 'Eso describe solo al modelo de proceso, no al patrón.', 'Eso describe solo al patrón; el modelo de proceso no trata de objetos.'],
            src: 'Pavón (UCM), diap. 23; tema 2 (modelos de proceso)' }
        ] },

      /* ───────────── Lección 5 ───────────── */
      { id: 'pat5',
        t: 'Creacionales II: Factory Method, Abstract Factory y Builder',
        min: 9,
        pp: 'Factory Method saca el new del cliente: una fábrica (o una subclase) decide qué clase concreta crear. Abstract Factory crea familias enteras de objetos que tienen que ir juntos. Builder arma un objeto complejo paso a paso.',
        obj: ['Explicar el problema que resuelve Factory Method y sus dos versiones en las fuentes.', 'Distinguir cuándo conviene Abstract Factory (familias) y cuándo Builder (paso a paso).', 'Elegir entre los patrones de creación según si se parametriza por herencia o por composición.'],
        html: `<h3>FACTORY METHOD (método factoría)</h3>
<p><b>Problema</b> (EHU): dos programas crean objetos de las subclases A' y A'' con el mismo <code>if</code>: «si el tipo es 1, crear A'; si no, crear A''». ¿Qué pasa si aparece A'''? Hay que tocar <b>todos</b> los programas que tienen ese <code>if</code>.</p>
<p>Una primera idea es un método estático <code>A.create(tipo)</code> en la superclase. La EHU la descarta: obliga a <b>recompilar</b> las clases que heredan de A, y puede que ni siquiera tengamos el código de A.</p>
<p><b>Solución final</b> (EHU): <b>separar la clase que crea</b> de la jerarquía de objetos a crear. A pasa a ser una interfaz (A1 y A2 la implementan) y una clase aparte, la fábrica, concentra el <code>if</code>:</p>
<pre><code>class CFactory {
    A create(String tipo) {
        if ("TIPO 1".equals(tipo)) return new A1();
        else if ("TIPO 2".equals(tipo)) return new A2();
        return null;
    }
}
// en la aplicación no hay ningún new A1() ni new A2():
A miA = new CFactory().create("TIPO 2");</code></pre>
<p>Para agregar A3 alcanza con crear la clase y tocar <b>solo CFactory</b>. Ventajas: creación <b>centralizada</b>, <b>facilita la escalabilidad</b> del sistema y el usuario <b>se abstrae</b> de qué clase concreta se instancia.</p>
${pensa('Con CFactory, para agregar un tipo nuevo igual hay que modificar un <code>if</code>. ¿Qué se ganó entonces?', 'Que el cambio queda en un solo lugar. Antes el if estaba repetido en cada programa que creaba objetos; ahora todos le piden a la fábrica, y solo ella conoce las clases concretas.')}
<p><b>La versión de Pavón (la del GoF):</b> el propósito es que una clase <b>difiera la instanciación a sus subclases</b>: son ellas las que deciden qué clase crear. La motivación es un <b>armazón</b>, que maneja clases abstractas pero no conoce las clases concretas de cada aplicación. Ejemplo: <code>Aplicacion.nuevoDocumento()</code> hace <code>doc = crearDocumento(); doc.abrir();</code>, y la subclase <code>MiProcesadorTextos</code> redefine <code>crearDocumento()</code> para devolver <code>new DocumentoTextual()</code>.</p>
${tabla(['Participante', 'Qué hace'], [
  ['Product', 'Interfaz de los objetos que se crean (Documento)'],
  ['ConcreteProduct', 'Clase concreta que la implementa (DocumentoTextual)'],
  ['Creator', 'Declara el método factoría; puede tener una implementación por defecto (Aplicacion)'],
  ['ConcreteCreator', 'Redefine el método factoría para crear el producto concreto (MiProcesadorTextos)']
])}
${ojo('Las fuentes no muestran lo mismo bajo el nombre «Factory Method». La EHU muestra una <b>clase fábrica con <code>create(tipo)</code> y un if</b>; Pavón da la versión del GoF, en la que <b>las subclases redefinen</b> el método. La de la EHU coincide con lo que Pavón llama «método factoría <b>parametrizado</b>» (<code>create(ProductId)</code>). Para definirlo, usá la de Pavón; el ejemplo de la EHU es esa variante parametrizada.')}
<p><b>Consecuencias</b> (Pavón): el código no queda <b>atado a clases concretas</b> de la aplicación; es <b>más flexible</b> que crear directamente (el método puede dar un comportamiento por defecto, como mostrar un diálogo para abrir un archivo existente); conecta jerarquías de clases paralelas. En contra: <b>hace falta una subclase nueva por cada tipo de producto</b>.</p>
<h3>ABSTRACT FACTORY (factoría abstracta, kit)</h3>
<p><b>Propósito:</b> dar una interfaz para crear <b>familias de objetos relacionados</b> sin especificar sus clases concretas.</p>
<p><b>Motivación:</b> una interfaz gráfica con varias apariencias (<em>Look &amp; Feel</em> de Java, Motif o Windows). Una fábrica de componentes declara «crear ventana» y «crear barra de desplazamiento»; cada apariencia tiene su fábrica concreta, que crea la ventana y la barra <b>de su familia</b>. El cliente solo conoce la fábrica abstracta y los productos abstractos (ventana, barra).</p>
<p><b>Cuándo:</b> el sistema tiene que ser independiente de cómo se crean sus productos; tiene que poder configurarse con <b>una de varias familias</b>; hay que <b>obligar a usar juntos</b> los objetos de una familia; o se quiere ofrecer una biblioteca mostrando solo interfaces.</p>
<p><b>Consecuencias:</b> oculta las clases concretas; permite <b>cambiar toda la familia de una vez</b> cambiando la fábrica concreta; da <b>consistencia</b> entre productos. En contra: <b>cuesta agregar un tipo de producto nuevo</b>, porque hay que extender la interfaz de la fábrica. Las fábricas concretas suelen ser <b>singletons</b> y pueden crear sus productos con un método factoría por producto o clonando <b>prototipos</b>.</p>
${ej('Swing usa este patrón: <code>LookAndFeel</code> es la fábrica abstracta, <code>UIManager</code> elige la concreta (<code>UIManager.setLookAndFeel(…)</code>) y <code>ComponentUI</code> es el producto abstracto. En un sistema de facturación que trabaja con dos proveedores de factura electrónica, cada proveedor sería una familia: su conexión, su formato de comprobante y su validador tienen que ir juntos (ejemplo propio).')}
${pensa('Si a la fábrica de apariencias hay que agregarle un producto nuevo (un menú), ¿qué se toca? ¿Y si hay que agregar una apariencia nueva?', 'Un producto nuevo obliga a cambiar la interfaz de la fábrica y todas las fábricas concretas: es la desventaja del patrón. Una apariencia nueva es barata: una fábrica concreta más, con sus productos, sin tocar al cliente.')}
<h3>BUILDER</h3>
<p><b>Propósito:</b> que un cliente construya un <b>objeto complejo</b> indicando solo su tipo y contenido, sin ver los detalles de cómo se arma.</p>
<p><b>Motivación:</b> un lector de RTF (el <b>director</b>) recorre un documento y, cada vez que reconoce un elemento (un carácter, un cambio de fuente, un párrafo), le pide al <b>conversor</b> (el <b>builder</b>) que lo convierta. Hay un conversor por formato: a texto ASCII, a TeX, a un componente de texto en pantalla. Así se separa <b>interpretar</b> el formato de <b>cómo se representa</b> el resultado.</p>
${tabla(['Participante', 'Qué hace'], [
  ['Director', 'Dirige la construcción paso a paso usando la interfaz del builder (el lector de RTF)'],
  ['Builder', 'Interfaz con una operación por parte (convertir carácter, fuente, párrafo)'],
  ['ConcreteBuilder', 'Construye y junta las partes de un producto concreto (el conversor a ASCII)'],
  ['Producto', 'El objeto complejo que se arma (el texto ASCII)']
])}
<p>Cómo colaboran: el cliente crea el builder concreto y se lo pasa al director; el director llama a las operaciones de construcción parte por parte; al final, el cliente le pide el resultado <b>al builder</b>. Consecuencias: se puede <b>variar la representación</b> con otro builder; se separa el código de <b>construcción</b> del de <b>representación</b>; y hay <b>más control</b>, porque se arma paso a paso y el producto se recupera recién cuando está terminado.</p>
${pensa('Un sistema arma el resumen mensual de un socio en PDF, en HTML o en texto plano, siempre con los mismos pasos (encabezado, movimientos, saldo). ¿Por qué encaja Builder?', 'Porque el proceso (el director) es el mismo y lo que cambia es la representación: un builder por formato, cada uno con su forma de armar encabezado, movimientos y saldo. Agregar un formato es sumar un builder sin tocar el director.')}
<h3>Cómo elegir entre los creacionales</h3>
${tabla(['Patrón', 'Qué resuelve', 'Cómo parametriza (Pavón, diap. 52)'], [
  ['Factory Method', 'Qué clase concreta crear', 'Herencia: una subclase por producto'],
  ['Abstract Factory', 'Familias de objetos que van juntos', 'Composición: un objeto fábrica'],
  ['Builder', 'Un objeto complejo, paso a paso', 'Composición: director + builder'],
  ['Prototype', 'Objetos nuevos copiando un modelo', 'Composición: clonar un prototipo'],
  ['Singleton', 'Una sola instancia con acceso global', '—']
])}
<p>Los que trabajan por composición son <b>más flexibles</b> que Factory Method, pero <b>más complejos</b> de implementar. Builder y Abstract Factory se parecen (los dos pueden armar objetos complejos), pero Builder pone el acento en el <b>paso a paso</b> y Abstract Factory en las <b>familias</b>. El producto de un Builder suele ser un Composite (lección 7).</p>`,
        mem: ['Factory Method (Pavón/GoF): las subclases deciden qué clase crear. Versión EHU: CFactory.create(tipo).', 'Factory Method: el cliente no hace new; un tipo nuevo toca solo la fábrica. Contra: una subclase por producto.', 'Abstract Factory: familias (Look & Feel). Pro: cambiar la familia entera. Contra: cuesta agregar productos.', 'Builder: director + builder; objeto complejo paso a paso (RTF → ASCII, TeX).', 'Por herencia: Factory Method. Por composición: Abstract Factory, Builder, Prototype.'],
        src: 'EHU, diap. 29-34; Pavón (UCM), diap. 24-45 y 52; video MitoCode (temario)',
        chk: [
          { id: 'pat5-c1', t: 's', q: 'Según Pavón (versión del GoF), en Factory Method, ¿quién decide qué clase concreta se crea?',
            o: ['Las subclases, que redefinen el método factoría', 'El cliente, que escribe el new en su propio código', 'Un director, que llama a cada parte paso a paso'],
            w: 'El propósito es que una clase difiera la instanciación a sus subclases: son ellas las que deciden qué clase instanciar.',
            n: [null, 'Justamente el patrón saca el new del código del cliente.', 'El director es un participante de Builder.'],
            src: 'Pavón (UCM), diap. 24-27' },
          { id: 'pat5-c2', t: 's', q: '¿Cuál es la principal desventaja de Abstract Factory, según Pavón?',
            o: ['Cuesta agregar un tipo de producto nuevo', 'No deja cambiar la familia entera de golpe', 'Mezcla productos de familias distintas', 'Obliga al cliente a conocer las clases concretas'],
            w: 'Si se agrega un tipo de producto hay que extender la interfaz de la fábrica abstracta y todas sus implementaciones.',
            n: [null, 'Es al revés: cambiar la familia entera es su ventaja.', 'Es al revés: da consistencia, porque obliga a usar juntos los productos de una familia.', 'Es al revés: oculta las clases concretas; el cliente usa interfaces.'],
            src: 'Pavón (UCM), diap. 35' },
          { id: 'pat5-c3', t: 's', q: 'En Builder, ¿qué hace el director?',
            o: ['Dirige la construcción llamando a cada paso del builder', 'Guarda un prototipo de cada producto para clonarlo', 'Asegura que exista un solo builder en el sistema', 'Convierte la interfaz del producto en otra distinta'],
            w: 'El director construye el objeto usando la interfaz del builder, parte por parte; el builder concreto arma y junta las partes.',
            n: [null, 'Eso es Prototype.', 'Eso es Singleton.', 'Eso es Adapter.'],
            src: 'Pavón (UCM), diap. 39-43' }
        ] },

      /* ───────────── Lección 6 ───────────── */
      { id: 'pat6',
        t: 'Estructurales I: Adapter, Facade y Proxy',
        min: 9,
        pp: 'Adapter convierte una interfaz en la que el cliente espera. Facade da una sola puerta de entrada a un subsistema complicado. Proxy es un sustituto con la misma interfaz que controla el acceso al objeto real.',
        obj: ['Explicar qué tienen en común los patrones estructurales.', 'Aplicar Adapter para reutilizar una clase con una interfaz incompatible, y distinguir la variante de clase de la de objeto.', 'Explicar cómo Facade disminuye el acoplamiento entre un subsistema y sus clientes.', 'Reconocer los cuatro tipos de Proxy y diferenciar Proxy de Adapter.'],
        html: `<p>En los estructurales, dice Pavón, lo central son las <b>relaciones de uso</b> entre objetos, que quedan determinadas por las <b>interfaces</b> que ofrecen. Se busca que un <b>cambio en los requisitos no obligue a cambiar esas relaciones</b>. Los de <b>clase</b> combinan por herencia (el Adapter de clase); los de <b>objeto</b> combinan objetos en ejecución (todos los demás).</p>
<h3>ADAPTER (adaptador, wrapper)</h3>
<p><b>Intención:</b> <b>convertir la interfaz</b> de una clase en otra que esperan los clientes, para que clases con interfaces incompatibles trabajen juntas.</p>
<p><b>Cuándo:</b> querés usar una clase <b>que ya existe</b> (por ejemplo, de una biblioteca) y su interfaz no es la que necesitás; querés envolver código no orientado a objetos con forma de clase; querés una clase reutilizable que coopere con clases imprevistas; o necesitás agregar algo que la clase reutilizada no tiene.</p>
<p><b>Problema</b> (EHU): <code>A.ejec(C c)</code> espera un objeto con la interfaz C (<code>m1()</code>, <code>m2()</code>), pero lo que tenemos es un objeto B, con <code>b1()</code> y <code>b2()</code>, que no la implementa. <b>Solución:</b> una clase adaptadora que implementa C, guarda un B y traduce cada llamada:</p>
<pre><code>class AdapterB implements C {
    private B b;
    AdapterB(B b) { this.b = b; }
    public void m1() { b.b1(); }   // traduce m1 a b1
    public void m2() { b.b2(); }   // traduce m2 a b2
}
a.ejec(new AdapterB(objetoB));</code></pre>
${ej('Un sistema de turnos espera un <code>Notificador</code> con <code>enviar(destino, texto)</code>. La empresa compra una librería de mensajería cuya clase tiene <code>sendMessage(phone, body, priority)</code>. Un <code>AdaptadorMensajeria</code> implementa <code>Notificador</code> y, en su <code>enviar()</code>, llama a <code>sendMessage()</code> con prioridad normal: ni el sistema ni la librería cambian (ejemplo propio). La EHU da un caso real: la biblioteca JGL trae <code>IntArray</code>, que adapta un <code>int[]</code> de Java para poder ordenarlo con <code>Sorting.sort()</code>.')}
<p><b>Dos variantes</b> (Pavón): el adaptador <b>de clase</b> hereda de la clase adaptada e implementa la interfaz esperada; el adaptador <b>de objeto</b> contiene un objeto adaptado y le delega, como el código de arriba. El de objeto sirve para la clase adaptada <b>y todas sus subclases</b> con un solo adaptador; el de clase no, pero puede redefinir métodos de la adaptada. La adaptación va desde <b>renombrar</b> métodos hasta <b>agregar operaciones</b> nuevas.</p>
${pensa('¿Por qué Adapter es una forma de reúso?', 'Porque permite aprovechar una clase que ya existe y funciona, aunque su interfaz no encaje, sin modificarla ni reescribirla: solo se agrega una clase chica que traduce.')}
<h3>FACADE (fachada)</h3>
<p><b>Intención:</b> <b>simplificar el acceso</b> a un conjunto de clases (un subsistema) con <b>una única clase</b> que usan todos los clientes.</p>
<p><b>Problema</b> (EHU): cada cliente tiene que saber qué clase le da cada servicio: <code>b1()</code> es de B, <code>c1()</code> de C, <code>d1()</code> de D. Y hay muchos clientes, así que aparecen dependencias cruzadas por todos lados. <b>Solución:</b></p>
<pre><code>public class Facade {
    B objB = new B();  C objC = new C();  D objD = new D();
    void b1() { objB.b1(); }
    void c1() { objC.c1(); }
    void d1() { objD.d1(); }
}</code></pre>
${figsvg(svgFachada, 'Sin fachada, cada cliente depende de varias clases del subsistema; con fachada, de una sola. Esquema propio sobre el ejemplo de la EHU.')}
<p>El ejemplo de las dos fuentes es un <b>compilador</b>: la clase <code>Compilador</code> ofrece <code>Compilar()</code> y por detrás usa el analizador léxico, el sintáctico, la tabla de símbolos y el generador de código.</p>
<p><b>Consecuencias</b> (Pavón): oculta los componentes del subsistema; <b>disminuye el acoplamiento</b> entre el subsistema y sus clientes («un menor acoplamiento facilita el cambio de los componentes del subsistema sin afectar a sus clientes»); permite <b>estructurar en capas</b>, con una fachada como punto de entrada de cada nivel; mejora la independencia de los subsistemas y la <b>portabilidad</b>. Ojo: <b>no impide</b> que quien lo necesite use las clases internas. Como suele hacer falta una sola, la fachada normalmente es un <b>Singleton</b>.</p>
${pensa('Un cliente usa la fachada de un subsistema de facturación. Si se reemplaza la clase que calcula impuestos por otra, ¿qué hay que cambiar en el cliente?', 'Nada: el cliente solo conoce la fachada. El cambio se absorbe dentro de la fachada, y esa es justamente la ventaja de disminuir el acoplamiento.')}
<h3>PROXY (sustituto, surrogate)</h3>
<p><b>Propósito:</b> dar un <b>sustituto</b> de otro objeto para <b>controlar el acceso</b> a él. El proxy ofrece <b>la misma interfaz</b> que el objeto real y le pasa las peticiones cuando corresponde.</p>
<p><b>Motivación</b> (Pavón): a veces conviene <b>postergar el costo de crear</b> un objeto hasta que haga falta. Un documento tiene imágenes pesadas: al abrirlo, el editor no carga cada imagen, sino un proxy que solo guarda el nombre del archivo y el tamaño. Cuando hay que dibujarla, el proxy la carga (si todavía no lo hizo) y le pasa el pedido. Adaptado a Java:</p>
<pre><code>class ImageProxy implements Grafico {         // misma interfaz que Image
    private Image imagen;                      // al principio, null
    private String archivo;
    private Tamanio tamanio;
    public void dibujar() {
        if (imagen == null) imagen = cargarImagen(archivo);   // recién ahora
        imagen.dibujar();
    }
    public Tamanio getTamanio() {
        return (imagen == null) ? tamanio : imagen.getTamanio();  // sin cargarla
    }
}</code></pre>
${figsvg(svgProxy, 'El editor le habla al proxy como si fuera la imagen real: los dos implementan la misma interfaz. Esquema propio sobre el ejemplo de Pavón.')}
${pensa('En el ejemplo de la imagen, ¿por qué <code>getTamanio()</code> no carga la imagen?', 'Porque el proxy ya guarda el tamaño, y con eso alcanza, por ejemplo, para armar el diseño de la página. Cargar el archivo solo para saber cuánto mide arruinaría la ventaja del proxy virtual: postergar el costo hasta que de verdad haya que dibujar.')}
${tabla(['Tipo de proxy', 'Para qué', 'Ejemplo'], [
  ['<b>Remoto</b>', 'Representa un objeto que está en otro espacio de memoria o proceso', 'Stubs de RPC y CORBA'],
  ['<b>Virtual</b>', 'Posterga crear objetos caros hasta que se necesitan', 'Imágenes en un documento'],
  ['<b>De protección</b>', 'Controla el acceso al objeto original según derechos distintos', 'Solo ciertos usuarios pueden modificar'],
  ['<b>Referencia inteligente</b>', 'Hace algo extra al acceder', 'Contar referencias para liberar el objeto, cargar un objeto persistente la primera vez, sincronizar con un cerrojo']
])}
<p><b>Participantes:</b> <b>Sujeto</b> (la interfaz común), <b>SujetoReal</b> (el objeto de verdad) y <b>Proxy</b> (guarda una referencia al real, controla el acceso y puede encargarse de crearlo y destruirlo). <b>Consecuencias:</b> introduce un <b>nivel de indirección</b>, con usos distintos según el tipo (ocultar dónde está el objeto, crearlo bajo demanda, hacer tareas internas), y permite implementar <b>copy-on-write</b>: copiar un objeto costoso solo si se modifica.</p>
${clave('Adapter, Facade y Proxy', tabla(['', 'Interfaz que ve el cliente', 'Para qué'], [
  ['Adapter', '<b>Otra</b>: la que el cliente espera', 'Hacer encajar una clase incompatible'],
  ['Facade', '<b>Una nueva y más simple</b>', 'Simplificar el acceso a un subsistema entero'],
  ['Proxy', '<b>La misma</b> del objeto real (o un subconjunto)', 'Controlar el acceso al objeto']
]))}
${ojo('Proxy y Decorator se programan parecido (los dos envuelven a un objeto con su misma interfaz), pero el propósito cambia: el proxy <b>solo controla el acceso</b>; el decorador <b>agrega responsabilidades</b>. Pavón también dice que Proxy es un caso particular de Bridge: tiene una sola implementación.')}`,
        mem: ['Adapter: convierte una interfaz en la que espera el cliente; de clase (herencia) o de objeto (composición).', 'Facade: una clase de entrada a un subsistema; disminuye el acoplamiento; suele ser Singleton.', 'Proxy: sustituto con la misma interfaz que controla el acceso.', 'Tipos de proxy: remoto, virtual, de protección, referencia inteligente.', 'Adapter cambia la interfaz; Proxy la mantiene; Facade la simplifica.'],
        src: 'EHU, diap. 36-43 y 52-56; Pavón (UCM), diap. 54-61, 68-74 y 87-92',
        chk: [
          { id: 'pat6-c1', t: 's', q: '¿Qué hace un Adapter?',
            o: ['Convierte la interfaz de una clase en la que el cliente espera', 'Controla el acceso a un objeto manteniendo su misma interfaz', 'Ofrece una única clase de entrada a todo un subsistema'],
            w: 'Las dos fuentes lo definen así: convertir la interfaz de una clase en otra interfaz que esperan los clientes, para que clases incompatibles trabajen juntas.',
            n: [null, 'Eso es Proxy.', 'Eso es Facade.'],
            src: 'EHU, diap. 36; Pavón (UCM), diap. 56' },
          { id: 'pat6-c2', t: 'm', q: 'Marcá todos los tipos de proxy que describe Pavón.',
            o: ['Remoto', 'Virtual', 'De protección', 'Referencia inteligente', 'De familia', 'Paso a paso'],
            c: [0, 1, 2, 3],
            w: 'Pavón da cuatro: remoto (objeto en otro proceso), virtual (posterga crear algo caro), de protección (derechos de acceso) y referencias inteligentes (acciones extra al acceder).',
            n: [null, null, null, null, 'Las familias de objetos son de Abstract Factory.', 'Construir paso a paso es lo propio de Builder.'],
            src: 'Pavón (UCM), diap. 70' },
          { id: 'pat6-c3', t: 'vf', q: 'Una fachada impide que los clientes usen directamente las clases del subsistema.',
            o: ['Falso: simplifica el acceso, pero quien lo necesite puede usar las clases internas', 'Verdadero: las clases del subsistema quedan privadas y solo la fachada las ve', 'Verdadero: si no lo impidiera, no disminuiría el acoplamiento'],
            w: 'Pavón lo marca como consecuencia: la fachada no evita que las aplicaciones usen las clases del subsistema si lo necesitan; se puede elegir entre facilidad de uso y generalidad.',
            n: [null, 'Pavón dice explícitamente que no lo impide.', 'Disminuye el acoplamiento de los clientes que la usan; no hace falta prohibir el acceso directo.'],
            src: 'Pavón (UCM), diap. 89 y 91' }
        ] },

      /* ───────────── Lección 7 ───────────── */
      { id: 'pat7',
        t: 'Estructurales II: Composite, Decorator y Bridge',
        min: 8,
        pp: 'Composite arma árboles todo-parte donde una pieza simple y un grupo se usan igual. Decorator agrega responsabilidades a un objeto en ejecución, envolviéndolo. Bridge separa una abstracción de su implementación para que cambien por separado.',
        obj: ['Explicar Composite con un árbol todo-parte y por qué el cliente queda más simple.', 'Aplicar Decorator como alternativa a la herencia cuando las combinaciones se multiplican.', 'Distinguir Bridge de Adapter, y Composite de Decorator, por su propósito.'],
        html: `<h3>COMPOSITE</h3>
<p><b>Intención:</b> componer objetos en <b>jerarquías todo-parte</b> (con forma de árbol) y que los clientes traten <b>igual</b> a los objetos simples y a los compuestos.</p>
<p><b>Problema</b> (la EHU lo titula «la escalabilidad»): un documento tiene páginas; las páginas, columnas; las columnas, líneas de texto; las líneas, caracteres. Además las páginas y columnas pueden tener marcos, los marcos columnas, y casi todo puede tener imágenes. Modelar cada relación por separado se vuelve inmanejable.</p>
<p><b>Solución:</b> una clase común, <code>ElementoDeDocumento</code>. Las <b>hojas</b> (Carácter, Imagen) no tienen hijos; el <b>compuesto</b> (Documento, Página, Columna, Marco, Línea) guarda una lista de elementos, que pueden ser hojas u otros compuestos.</p>
${tabla(['Participante', 'Qué hace'], [
  ['Componente', 'Interfaz común de simples y compuestos (por ejemplo, <code>dibujar()</code>)'],
  ['Hoja (simple)', 'Objeto sin hijos: hace la operación él mismo'],
  ['Compuesto', 'Guarda sus hijos (agregar, quitar, recorrer) y, para cada hijo, llama a la misma operación'],
  ['Cliente', 'Usa todo a través de la interfaz Componente']
])}
<pre><code>class Grupo implements Grafico {             // el compuesto
    private List&lt;Grafico&gt; hijos = new ArrayList&lt;&gt;();
    void agregar(Grafico g) { hijos.add(g); }
    public void dibujar() {
        for (Grafico g : hijos) g.dibujar();   // la misma operación, a cada hijo
    }
}</code></pre>
${ej('Las fuentes usan AWT y Swing de Java: todo <code>Container</code> es un <code>Component</code>, así que una ventana puede contener botones y también un panel que contiene casillas. Ejemplos cercanos: el <b>menú de un sistema</b>, donde un ítem puede ser una opción (hoja) o un submenú con más ítems (compuesto); o el <b>organigrama</b> de una empresa, donde el costo salarial de un área suma el de sus empleados y el de sus subáreas.')}
${pensa('En el organigrama, ¿por qué el cliente que pide el costo de la Gerencia Comercial no necesita saber si adentro hay empleados sueltos o subáreas?', 'Porque todos responden a la misma operación: el empleado devuelve su sueldo y el área suma lo que le devuelven sus hijos, sean empleados o áreas. Eso es tratar igual a simples y compuestos.')}
<p><b>Ventajas:</b> tratamiento uniforme y composición recursiva; <b>cliente más simple</b>; se pueden <b>agregar componentes nuevos sin afectar a los clientes</b>. <b>Inconvenientes:</b> es difícil <b>restringir qué tipos de hijos</b> acepta un compuesto (hay que comprobarlo en ejecución: el diseño puede quedar «demasiado general»), y las operaciones de manejo de hijos en los objetos simples plantean un dilema de <b>seguridad frente a flexibilidad</b>.</p>
${ojo('La EHU muestra el «diseño francamente malo» que evita Composite: una clase <code>Frame</code> con <code>addButton()</code>, <code>addCheckBox()</code>, <code>addTextField()</code>… Para cada componente nuevo hay que cambiar <code>Frame</code> y agregarle un método: nada extensible. Con Composite alcanza con un único <code>add()</code> que recibe cualquier componente.')}
<h3>DECORATOR (decorador, wrapper)</h3>
<p><b>Propósito:</b> agregar <b>responsabilidades a un objeto dinámicamente</b> (en ejecución), como alternativa a crear subclases.</p>
<p><b>Motivación</b> (Pavón): a <b>una</b> ventana, no a toda la clase, se le quiere agregar un borde o barras de desplazamiento. Se la <b>envuelve</b> con decoradores: uno de borde que envuelve a uno de desplazamiento, que envuelve a la vista de texto. Cada decorador tiene la <b>misma interfaz</b> que lo que envuelve, le pasa el pedido y agrega lo suyo antes o después.</p>
<pre><code>class ConBorde implements ComponenteVisual {
    private ComponenteVisual interior;
    ConBorde(ComponenteVisual c) { interior = c; }
    public void dibujar() { interior.dibujar(); dibujarBorde(); }
}
ComponenteVisual v = new ConBorde(new ConScroll(new VistaTexto()));</code></pre>
<p><b>Cuándo:</b> para agregar responsabilidades a objetos individuales de forma transparente; para responsabilidades que se pueden <b>quitar</b>; cuando la herencia provocaría una <b>explosión de clases</b> o no se tiene la definición de la clase.</p>
<p><b>Consecuencias:</b> es <b>más flexible que la herencia</b> (se agrega y se quita en ejecución, evita la explosión de clases y hasta permite agregar algo dos veces, como un doble borde); se arman objetos potentes combinando piezas simples, y «solo se incorpora lo que se usa». En contra: el sistema se llena de <b>objetos chicos</b>, difíciles de entender y de depurar.</p>
${pensa('Una cafetería vende café al que se le puede agregar leche, crema, chocolate y caramelo, en cualquier combinación. ¿Qué pasa si se resuelve con subclases y qué cambia con Decorator?', 'Con subclases harían falta CafeConLeche, CafeConLecheYCrema, CafeConCremaYChocolate… una por combinación: explosión de clases. Con Decorator hay un decorador por agregado, y cada pedido se arma envolviendo el café con los que pidió (incluso dos veces el mismo); cada uno suma su precio.')}
<h3>BRIDGE (handle/body)</h3>
<p><b>Propósito:</b> <b>desacoplar una abstracción de su implementación</b> para que las dos puedan <b>evolucionar por separado</b>.</p>
<p><b>Motivación:</b> con herencia, la implementación se fija al compilar. Si hay varias abstracciones (ventana, ventana de ícono, ventana transitoria) y varias plataformas, combinar todo por herencia multiplica las clases. Bridge separa dos jerarquías: la ventana guarda una referencia a un objeto de <b>implementación</b> (uno por plataforma) y le delega el trabajo de bajo nivel; por ejemplo, dibujar un rectángulo se resuelve con cuatro llamadas a «dibujar línea» de la implementación.</p>
<p><b>Cuándo:</b> para poder cambiar la implementación en ejecución; cuando abstracciones e implementaciones se van a extender por separado (y para <b>reducir la proliferación de clases</b>); para que cambiar la implementación no obligue a recompilar a los clientes; para compartir una implementación entre varios objetos. Pavón agrega que una <b>Abstract Factory</b> puede crear y configurar la implementación adecuada.</p>
${ej('Un sistema de avisos tiene tipos de aviso (recordatorio de turno, alerta de deuda, promoción) y canales de envío (correo, SMS, WhatsApp). Con herencia harían falta 3 × 3 = 9 clases; con Bridge, cada aviso guarda un <code>Canal</code> y le delega el envío: 3 + 3 clases, y un canal nuevo no toca los avisos. Ejemplo propio.')}
<h3>Se parecen, pero el propósito es otro</h3>
<p>Pavón cierra los estructurales con una advertencia: muchos se parecen en el esquema; <b>la diferencia está en el propósito</b>.</p>
${tabla(['Par', 'En qué se parecen', 'En qué se diferencian'], [
  ['Adapter / Bridge', 'Los dos reenvían pedidos a un objeto con otra interfaz', 'Adapter arregla incompatibilidades de clases <b>que ya existen</b>; Bridge se planifica <b>al empezar el diseño</b>'],
  ['Composite / Decorator', 'Los dos usan composición recursiva', 'Composite trata a muchos como uno; Decorator agrega responsabilidades. Son complementarios y se usan juntos'],
  ['Proxy / Decorator', 'Misma estructura: envuelven un objeto con su misma interfaz', 'Proxy controla el acceso; Decorator agrega responsabilidades'],
  ['Decorator / Adapter', 'Los dos envuelven un objeto', 'Decorator cambia responsabilidades, no la interfaz; Adapter cambia la interfaz']
])}
${fuera('Flyweight, el séptimo estructural del GoF, solo aparece nombrado en las fuentes. En el GoF sirve para compartir muchos objetos chicos iguales y ahorrar memoria (por ejemplo, un objeto por letra del alfabeto en lugar de uno por cada carácter de un documento).')}`,
        mem: ['Composite: árbol todo-parte; hoja y compuesto con la misma interfaz; el compuesto reenvía a cada hijo.', 'Composite: cliente simple, agregar componentes fácil; contra: difícil restringir los hijos.', 'Decorator: agrega responsabilidades en ejecución envolviendo; evita la explosión de clases; contra: muchos objetos chicos.', 'Bridge: abstracción e implementación separadas, evolucionan por separado.', 'Adapter: para lo que ya existe. Bridge: desde el inicio del diseño.'],
        src: 'EHU, diap. 44-51; Pavón (UCM), diap. 62-67, 75-86 y 93-94',
        chk: [
          { id: 'pat7-c1', t: 's', q: '¿Cuál es la intención de Composite?',
            o: ['Tratar igual a objetos simples y compuestos en un árbol todo-parte', 'Agregar responsabilidades a un objeto en tiempo de ejecución', 'Separar una abstracción de su implementación para que cambien aparte'],
            w: 'La EHU lo define como componer objetos en jerarquías todo-parte y permitir a los clientes tratar objetos simples y compuestos de manera uniforme.',
            n: [null, 'Eso es Decorator.', 'Eso es Bridge.'],
            src: 'EHU, diap. 44; Pavón (UCM), diap. 75-77' },
          { id: 'pat7-c2', t: 'vf', q: 'Decorator es más flexible que la herencia porque las responsabilidades se agregan y se quitan en ejecución.',
            o: ['Verdadero: además evita la explosión de clases por combinación', 'Falso: Decorator usa herencia y fija todo al compilar', 'Falso: un decorador no puede quitarse una vez agregado'],
            w: 'Pavón lo da como la primera consecuencia: más flexibilidad que la herencia estática, porque las responsabilidades se añaden y quitan dinámicamente, y se evita la explosión de clases.',
            n: [null, 'El decorador envuelve objetos en ejecución; la herencia es justo lo que reemplaza.', 'Pavón dice que sirve para responsabilidades que pueden ser suprimidas.'],
            src: 'Pavón (UCM), diap. 83 y 85' },
          { id: 'pat7-c3', t: 's', q: 'Según Pavón, ¿qué distingue a Bridge de Adapter?',
            o: ['Bridge se planifica al empezar; Adapter se aplica a clases que ya existen', 'Bridge cambia la interfaz del objeto; Adapter mantiene la misma interfaz', 'Bridge crea familias de objetos; Adapter arma objetos paso a paso'],
            w: 'Los dos reenvían a un objeto de otra interfaz, pero el Adapter resuelve incompatibilidades de clases ya desarrolladas, y el Bridge el diseñador lo prevé al principio del ciclo de vida.',
            n: [null, 'El que cambia la interfaz es Adapter; Bridge da a los clientes una interfaz estable.', 'Familias es Abstract Factory; paso a paso es Builder.'],
            src: 'Pavón (UCM), diap. 67 y 93' }
        ] },

      /* ───────────── Lección 8 ───────────── */
      { id: 'pat8',
        t: 'Comportamiento I: Observer, Iterator y Memento',
        min: 8,
        pp: 'Los patrones de comportamiento reparten responsabilidades y organizan la comunicación entre objetos. Observer avisa a muchos objetos cuando uno cambia; Iterator recorre una colección sin mostrar cómo está hecha; Memento guarda el estado de un objeto para restaurarlo después.',
        obj: ['Explicar de qué tratan los patrones de comportamiento y reconocer los del GoF por su definición.', 'Aplicar Observer a una situación con varias vistas de los mismos datos y explicar su relación con MVC.', 'Explicar qué ventaja le da Iterator al cliente que recorre una colección.', 'Describir Memento a partir de su definición y reconocer cuándo conviene.'],
        html: `<p>Según Pavón, los patrones de comportamiento tratan de los <b>algoritmos</b>, de la <b>asignación de responsabilidades</b> entre objetos y de cómo se <b>comunican</b>. Reparten el comportamiento de tres maneras:</p>
${tabla(['Cómo', 'Patrones'], [
  ['Por herencia', 'Template Method, Interpreter'],
  ['Por composición', 'Mediator, Chain of Responsibility, Observer'],
  ['Encapsulando algo en un objeto', 'Strategy (un algoritmo), Command (una petición), State (el estado), Visitor (un comportamiento), Iterator (el recorrido)']
])}
<h3>OBSERVER (observador)</h3>
<p><b>Intención:</b> definir una dependencia <b>uno a muchos</b>: cuando el objeto observado (el <b>sujeto</b>) cambia de estado, los <b>observadores</b> son <b>notificados y se actualizan automáticamente</b>.</p>
<p><b>Motivación:</b> en una interfaz gráfica, separar los objetos de <b>datos</b> de los de <b>presentación</b> (las vistas), para tener <b>varias vistas sincronizadas</b> de los mismos datos. El ejemplo de la EHU: un sujeto guarda a = 50 %, b = 30 %, c = 20 %, y tres observadores lo muestran como planilla, como gráfico de barras y como gráfico de torta. Si cambia un valor, las tres vistas se actualizan solas. La EHU también lo llama «editor-suscriptor».</p>
${figsvg(svgObserver, 'Un sujeto y tres observadores: cuando cambian los datos, el sujeto avisa y cada vista pide los valores nuevos. Esquema propio sobre el ejemplo de la EHU.')}
<p><b>Cómo funciona:</b></p>
<ol><li>Cada observador se <b>registra</b> en el sujeto (<code>addObserver</code>).</li><li>Cambia un dato del sujeto (por ejemplo, con un <code>set</code>).</li><li>El sujeto se marca como modificado (<code>setChanged</code>) y <b>notifica</b> a todos (<code>notifyObservers</code>).</li><li>Se llama al <code>update()</code> de cada observador, que <b>le pide al sujeto los valores nuevos</b> (<code>get</code>) y se actualiza.</li></ol>
<pre><code>public class Observado extends java.util.Observable {
    private double temperaturaF = 32.0;
    public double getF() { return temperaturaF; }
    public void setF(double t) {
        temperaturaF = t;
        setChanged();           // marca el cambio
        notifyObservers();      // avisa a todos los registrados
    }
}
public class Observador implements java.util.Observer {
    private Observado modelo;
    public Observador(Observado m) { modelo = m; m.addObserver(this); }
    public void update(java.util.Observable o, Object arg) {
        System.out.println("La temperatura cambió: " + modelo.getF());
    }
}</code></pre>
<p>La EHU muestra además por qué el diseño se adapta bien. Para <b>sumar un observador</b> nuevo (uno que escriba 1, 2 o 3 según el color elegido, en lugar de pintar) alcanza con <b>una clase nueva</b>. Y si se <b>cambia el sujeto</b> (casillas en lugar de una lista desplegable), solo se toca el sujeto, que sigue notificando igual. Los demás no se enteran.</p>
${pensa('¿Por qué el sujeto no necesita conocer la clase concreta de cada observador?', 'Porque solo los guarda como Observer y les llama update(). Cada observador decide qué hacer con el aviso. Por eso se pueden agregar vistas nuevas sin tocar el sujeto.')}
<p><b>Relación con MVC:</b> el <b>modelo</b> es el sujeto y las <b>vistas</b> son observadores. Pavón lo anota así: «Observador (MVC)».</p>
${ej('En el sistema de turnos de una clínica, la <b>agenda del día</b> es el sujeto. La pantalla de la sala de espera, la del consultorio y el tablero de la recepción son observadores: cuando se cancela o se agrega un turno, las tres se actualizan sin que la agenda sepa cómo se ve cada una.')}
${ojo('El código de Observer de la EHU tiene varios errores: mezcla el <code>update(Observable, Object)</code> de Java con un <code>update()</code> y un <code>notificar()</code> propios, escribe <code>notityObservers</code>, muestra la salida de un <code>Observador2</code> que nunca define y nombra <code>removeObserver</code> en una diapositiva y <code>deleteObserver</code> en otra (el de Java es <code>deleteObserver</code>). Quedate con la idea: registrarse, notificar, actualizarse.')}
<h3>ITERATOR (iterador)</h3>
<p><b>Intención:</b> recorrer <b>secuencialmente</b> los elementos de una colección <b>sin revelar su representación interna</b>. <b>Ventaja:</b> quien recorre depende solo de la interfaz del iterador, no de la clase que implementa la colección.</p>
${tabla(['Participante', 'Qué hace'], [
  ['Iterador', 'Interfaz para recorrer: ¿hay siguiente?, dame el siguiente'],
  ['IteradorConcreto', 'La implementa y guarda la posición actual del recorrido'],
  ['Agregado', 'Interfaz de la colección, con una operación para crear su iterador'],
  ['AgregadoConcreto', 'La colección real: devuelve el iterador concreto que sabe recorrerla']
])}
<pre><code>Enumeration lista = alumnos.elements();   // alumnos es un Vector
while (lista.hasMoreElements())
    System.out.println(lista.nextElement());</code></pre>
<p>El mismo <code>while</code> sirve para las claves de una <code>Hashtable</code> (<code>tabla.keys()</code>): el cliente no sabe ni le importa cómo está guardado cada uno. Pavón agrega que los iteradores sirven para recorrer composites.</p>
${pensa('Si mañana la lista de pacientes pasa de un Vector a una tabla hash, ¿qué cambia en el código que la recorre con un iterador?', 'Nada, o casi nada: sigue preguntando si hay siguiente y pidiendo el siguiente. Cambian la colección y el iterador concreto que ella devuelve, no el cliente.')}
<h3>MEMENTO</h3>
<p>El material solo da su definición (Pavón): Memento <b>captura el estado de un objeto y lo restaura posteriormente</b>. La EHU lo ubica en la tabla del GoF como patrón de comportamiento de ámbito de objeto. No hay problema, solución ni ejemplo en las fuentes.</p>
${fuera('<p>Así lo desarrolla el GoF. <b>Intención:</b> sin violar el encapsulamiento, capturar y sacar afuera el estado interno de un objeto para poder devolverlo a ese estado más adelante. <b>Participantes:</b></p><ul><li><b>Originador</b>: el objeto cuyo estado se guarda. Crea el memento con una foto de su estado y sabe restaurarse a partir de él.</li><li><b>Memento</b>: guarda esa foto. Solo el originador puede leer su contenido.</li><li><b>Cuidador</b> (<em>caretaker</em>): guarda los mementos y los devuelve cuando hace falta, pero no los abre ni los modifica.</li></ul><p><b>Uso típico:</b> deshacer (<em>undo</em>) y puntos de restauración. <b>Consecuencias:</b> mantiene el encapsulamiento (nadie más que el originador ve el estado) y simplifica al originador; en contra, guardar muchos estados puede <b>costar mucha memoria</b>.</p><p><b>Ejemplo propio:</b> en una farmacia, antes de aplicar un descuento manual a una venta en curso, la <code>Venta</code> (originador) entrega un memento con sus ítems y totales, y la pantalla (cuidador) lo guarda. Si el supervisor rechaza el descuento, la venta se restaura desde el memento.</p>')}
<h3>Los demás, en una línea</h3>
${tabla(['Patrón', 'Qué hace (Pavón)'], [
  ['Chain of Responsibility', 'Delega una petición hasta el proveedor de servicio responsable'],
  ['Command', 'Encapsula una petición como un objeto'],
  ['Interpreter', 'Intérprete de un lenguaje para una gramática sencilla'],
  ['Mediator', 'Coordina las interacciones entre sus asociados, para desacoplarlos'],
  ['State', 'El comportamiento depende del estado: el objeto parece cambiar de clase'],
  ['Visitor', 'Operaciones aplicadas a los elementos de una estructura de objetos heterogénea']
])}`,
        mem: ['Comportamiento: algoritmos, responsabilidades y comunicación entre objetos.', 'Observer: 1 a n; registrarse → notificar → update() → get(). Modelo = sujeto, vistas = observadores (MVC).', 'Iterator: recorrer sin revelar la representación (hasMoreElements / nextElement).', 'Memento (Pavón): captura el estado de un objeto y lo restaura después.'],
        src: 'EHU, diap. 58-74 y 80-82; Pavón (UCM), diap. 96-98; Memento ampliado con el GoF (fuera del material)',
        chk: [
          { id: 'pat8-c1', t: 's', q: '¿Cuál es la intención de Observer?',
            o: ['Que varios objetos se actualicen solos cuando cambia el que observan', 'Recorrer una colección sin revelar cómo está guardada por dentro', 'Capturar el estado de un objeto para restaurarlo más adelante'],
            w: 'La EHU lo define como una dependencia 1:n: cuando el objeto observado cambia su estado, los n observadores son notificados y se actualizan automáticamente.',
            n: [null, 'Eso es Iterator.', 'Eso es Memento.'],
            src: 'EHU, diap. 58' },
          { id: 'pat8-c2', t: 'ord', q: 'Ordená lo que pasa en Observer, desde que un observador se suma hasta que se actualiza.',
            o: ['El observador se registra en el sujeto', 'Cambia un dato del sujeto', 'El sujeto notifica a todos los registrados', 'Se llama al update() de cada observador', 'Cada observador le pide al sujeto los valores nuevos'],
            w: 'Es la secuencia del diagrama de interacción de la EHU: addObserver, set, setChanged y notifyObservers, update() en cada observador, y get() para leer los valores nuevos.',
            src: 'EHU, diap. 60-61' },
          { id: 'pat8-c3', t: 's', q: 'Según el material de la materia, ¿qué hace Memento?',
            o: ['Captura el estado de un objeto y lo restaura después', 'Encapsula una petición como un objeto', 'Coordina las interacciones entre objetos asociados', 'Hace que el objeto parezca cambiar de clase'],
            w: 'Pavón lo define en una línea: «captura el estado de un objeto y lo restaura posteriormente».',
            n: [null, 'Eso es Command.', 'Eso es Mediator.', 'Eso es State.'],
            src: 'Pavón (UCM), diap. 97' }
        ] },

      /* ───────────── Lección 9 ───────────── */
      { id: 'pat9',
        t: 'Comportamiento II: Strategy y Template Method',
        min: 7,
        pp: 'Strategy pone cada variante de un algoritmo en su propia clase y el objeto elige cuál usar, incluso en ejecución. Template Method fija el esqueleto del algoritmo en la superclase y deja que las subclases completen los pasos.',
        obj: ['Aplicar Strategy para reemplazar condicionales que eligen un algoritmo.', 'Explicar Template Method y su relación con los armazones (inversión del control).', 'Comparar Strategy y Template Method: delegación o herencia, todo el algoritmo o una parte.'],
        html: `<h3>STRATEGY (estrategia, policy)</h3>
<p><b>Intención:</b> definir una <b>familia de algoritmos</b>, encapsular cada uno en una clase y hacerlos <b>intercambiables</b>. El algoritmo se elige según el objeto.</p>
<p><b>El problema que evita</b> (EHU): un cliente que elige el algoritmo con condicionales.</p>
<pre><code>if (cond1) operac1();
else if (cond2) operac2();
else ...                    // una forma nueva obliga a tocar el Cliente</code></pre>
<p><b>Solución:</b> una interfaz <code>Strategy</code> con la operación, una clase por algoritmo, y un cliente (el <b>contexto</b>) que guarda una estrategia y siempre la llama igual:</p>
<pre><code>class Cliente {
    Strategy s;
    Cliente(Strategy str) { s = str; }   // se elige al crear (o se cambia después)
    void hacer() { s.operac(); }         // siempre igual, sin if
}
Cliente c = new Cliente(new StrConcr1());</code></pre>
${tabla(['Participante', 'Qué hace'], [
  ['Contexto', 'Guarda una referencia a una estrategia y le delega el algoritmo; le pasa los datos necesarios o una referencia a sí mismo'],
  ['Strategy', 'Interfaz común a todos los algoritmos'],
  ['Estrategias concretas', 'Cada una implementa una variante del algoritmo']
])}
<p>Ejemplos de las fuentes: un <code>SistemaLineal</code> que delega <code>Resolver()</code> en el método de resolución elegido (EHU), y un procesador de textos donde la composición del texto delega en un «compositor» el corte de líneas: por líneas, por párrafos o cada N caracteres (Pavón).</p>
${ej('Un comercio calcula el envío de distinta forma según el tipo: retiro en sucursal (gratis), moto en el día (tarifa fija por zona) o correo (según el peso). El <code>Pedido</code> guarda un <code>CalculoEnvio</code> y llama <code>costo(pedido)</code>; cada forma es una estrategia. Si el cliente cambia de idea antes de confirmar, se le cambia la estrategia al pedido en ejecución. Ejemplo propio.')}
<p><b>Cuándo</b> (Pavón): hay muchas clases que solo difieren en un comportamiento; se necesitan variantes de un algoritmo; se quiere ocultar las estructuras de datos que usa el algoritmo; o hay muchos condicionales para elegir el comportamiento. <b>Consecuencias:</b> organiza familias de algoritmos (se saca factor común), <b>elimina condicionales</b>, permite varias implementaciones del mismo comportamiento y <b>cambiar el algoritmo en ejecución</b>. En contra: <b>el cliente tiene que conocer las estrategias</b> para elegir la adecuada.</p>
${pensa('Con Strategy, ¿qué hay que tocar para agregar una forma de envío nueva («drone»)? ¿Y con la versión llena de if?', 'Con Strategy, solo se agrega una clase EnvioDrone; el Pedido no cambia. Con los if, hay que abrir y modificar el método que calcula, con el riesgo de romper las formas que ya andaban.')}
<h3>TEMPLATE METHOD (método template)</h3>
<p><b>Propósito:</b> definir el <b>esqueleto de un algoritmo</b> en una superclase y dejar los <b>detalles a las subclases</b>.</p>
<p>La clase abstracta tiene el <b>método template</b>, que fija el orden de los pasos y llama a operaciones <b>primitivas</b>; las subclases concretas implementan esas primitivas.</p>
<pre><code>abstract class Liquidacion {
    public final double liquidar() {        // el método template: orden fijo
        double bruto = calcularBruto();     // paso que varía
        double desc  = calcularDescuentos(bruto);
        return redondear(bruto - desc);     // paso fijo, escrito una vez
    }
    protected abstract double calcularBruto();
    protected abstract double calcularDescuentos(double bruto);
    private double redondear(double x) { return Math.round(x * 100) / 100.0; }
}
class LiquidacionMensual extends Liquidacion { ... }   // completa los pasos
class LiquidacionPorHora extends Liquidacion { ... }</code></pre>
<p><b>Cuándo</b> (Pavón): para escribir <b>una sola vez</b> las partes fijas de un algoritmo; para <b>refactorizar</b> (identificar las diferencias en el código existente, separarlas en operaciones nuevas y reemplazar el código repetido por un método template que las llama); y para definir los <b>puntos de extensión</b> de un framework.</p>
<p><b>Consecuencias:</b> ayuda a la <b>reutilización de código</b>; <b>invierte el control</b>, porque es el framework el que llama a los métodos que implementás (como los armazones de la lección 2); el método template puede llamar a operaciones concretas, primitivas, <b>métodos factoría</b> y operaciones <b>hook</b>, que por defecto no hacen nada y las subclases pueden extender.</p>
${pensa('En el ejemplo de la liquidación, ¿quién llama a <code>calcularBruto()</code>: la subclase o la superclase? ¿Qué tiene que ver eso con los armazones?', 'La superclase: liquidar() la llama en el momento que corresponde, y la subclase solo la implementa. Es la misma inversión del control de un armazón: no llamás vos, te llaman.')}
<h3>Strategy frente a Template Method</h3>
${tabla(['', 'Template Method', 'Strategy'], [
  ['Mecanismo', '<b>Herencia</b>: la subclase completa pasos', '<b>Delegación</b>: el contexto usa un objeto estrategia'],
  ['Qué varía', '<b>Una parte</b> del algoritmo', '<b>Todo</b> el algoritmo'],
  ['Cuándo se decide', 'Al elegir la subclase (al compilar)', 'Al darle la estrategia al contexto; se puede cambiar en ejecución'],
  ['Ámbito en el GoF', 'De clase', 'De objeto']
])}
<p>Pavón agrega que los métodos template suelen llamar a métodos factoría: los dos patrones se combinan.</p>
${ojo('Decorator también se confunde con Strategy. Pavón los distingue así: el decorador actúa <b>antes o después</b> de llamar al objeto que envuelve; para cambiar <b>lo que se hace en el medio</b> (el algoritmo mismo), se usa Strategy.')}
${parcial('Si te piden elegir entre los dos: ¿el algoritmo tiene un <b>orden fijo</b> y solo cambian algunos pasos? → Template Method. ¿Cambia el algoritmo <b>entero</b>, o hay que poder <b>cambiarlo mientras el programa corre</b>? → Strategy.')}`,
        mem: ['Strategy: familia de algoritmos intercambiables; contexto + interfaz Strategy + estrategias concretas.', 'Strategy elimina condicionales y permite cambiar en ejecución; contra: el cliente debe conocer las estrategias.', 'Template Method: esqueleto en la superclase, pasos en las subclases; invierte el control.', 'Template = herencia, varía una parte. Strategy = delegación, varía todo.'],
        src: 'EHU, diap. 75-79; Pavón (UCM), diap. 86 y 99-106',
        chk: [
          { id: 'pat9-c1', t: 's', q: '¿Qué ventaja de Strategy destacan las dos fuentes?',
            o: ['Elimina los condicionales que eligen el algoritmo', 'Garantiza que exista una sola estrategia en el sistema', 'Evita que el cliente tenga que conocer las estrategias'],
            w: 'La EHU y Pavón coinciden: Strategy elimina las sentencias condicionales para seleccionar el algoritmo. La EHU agrega que permite cambiarlo dinámicamente.',
            n: [null, 'Eso es Singleton; Strategy justamente tiene varias estrategias intercambiables.', 'Es al revés: Pavón marca como inconveniente que el cliente tiene que conocerlas para elegir.'],
            src: 'EHU, diap. 75; Pavón (UCM), diap. 105' },
          { id: 'pat9-c2', t: 'comp', q: 'Template Method usa ___ para variar una parte del algoritmo; Strategy usa delegación para variarlo entero.',
            o: ['herencia', 'composición', 'clonación', 'notificación'],
            w: 'Pavón lo resume así: el método template utiliza herencia para variar parte de un algoritmo; la estrategia, delegación para variar todo el algoritmo.',
            n: [null, 'La composición (delegación) es lo que usa Strategy.', 'Clonar es lo propio de Prototype.', 'Notificar es lo propio de Observer.'],
            src: 'Pavón (UCM), diap. 106' },
          { id: 'pat9-c3', t: 'vf', q: 'En Template Method, las subclases deciden el orden de los pasos del algoritmo.',
            o: ['Falso: el orden lo fija el método template; las subclases completan los pasos', 'Verdadero: cada subclase reescribe el algoritmo completo a su manera', 'Verdadero: la superclase solo declara los pasos y nunca los llama'],
            w: 'El método template define el esqueleto del algoritmo; la clase abstracta declara las operaciones primitivas y las subclases concretas las implementan.',
            n: [null, 'Si cada subclase reescribiera todo, no habría partes fijas escritas una sola vez.', 'Es la superclase la que llama a los pasos: por eso se habla de inversión del control.'],
            src: 'Pavón (UCM), diap. 99-101' }
        ] },

      /* ───────────── Lección 10 ───────────── */
      { id: 'pat10',
        t: 'Antipatrones y atributos de un buen diseño',
        min: 9,
        pp: 'Un antipatrón es una mala práctica típica, lo contrario de un patrón. Los patrones apuntan a un diseño reutilizable, flexible, escalable, portable, bien descompuesto, con bajo acoplamiento, alta cohesión y fácil de probar. Varias de estas ideas el material solo las nombra: acá se completan con definiciones estándar, marcadas como fuera del material.',
        obj: ['Explicar qué es un antipatrón y reconocer un mal diseño.', 'Definir acoplamiento y cohesión y explicar con un ejemplo por qué se busca bajo acoplamiento y alta cohesión.', 'Relacionar cada atributo de diseño (reúso, flexibilidad, escalabilidad, portabilidad, descomposición, testeabilidad) con patrones concretos.', 'Separar lo que dice el material de las definiciones generales al responder sobre estos atributos.'],
        html: `<h3>Antipatrones</h3>
<p>El único lugar del material que habla de antipatrones es el video de MitoCode: son <b>malas prácticas</b>, escenarios muy comunes que se clasifican como <b>lo contrario a una solución estandarizada</b>, es decir, lo contrario de un patrón. Un patrón dice «este problema se resuelve bien así»; un antipatrón, «esto se hace seguido y sale mal».</p>
<p>La EHU no usa la palabra, pero muestra un caso que encaja con esa idea: el <code>Frame</code> con <code>addButton()</code>, <code>addCheckBox()</code>, <code>addTextField()</code>… («un diseño francamente malo»), donde cada componente nuevo obliga a modificar la clase. Composite es la solución bien hecha del mismo problema.</p>
${fuera('<p>En la bibliografía se catalogan antipatrones con nombre. Algunos clásicos:</p><ul><li><b>Objeto Dios</b> (<em>God Object</em> o <em>Blob</em>): una clase que sabe y hace de todo, y concentra responsabilidades que deberían estar repartidas.</li><li><b>Código espagueti</b>: lógica enredada, sin estructura clara, donde seguir un flujo obliga a saltar por todo el programa.</li><li><b>Copiar y pegar</b>: el mismo código repetido en varios lugares; cada corrección hay que hacerla en todos.</li><li><b>Martillo de oro</b> (<em>Golden Hammer</em>): usar siempre la misma solución conocida (incluso un patrón) para cualquier problema.</li></ul><p>El último sirve de advertencia: forzar un patrón donde no hace falta también es un mal diseño. El video lo dice a su manera: todo patrón tiene ventajas en unas situaciones y desventajas en otras.</p>')}
${ojo('El «patrón del mal» que menciona el video (bugs, variables sin usar, requisitos que cambian) es un <b>chiste</b>, no un patrón ni un antipatrón con nombre.')}
${pensa('¿Por qué un método de cobro con un if por cada obra social (el problema que resuelve Strategy, lección 9) se puede considerar un mal diseño y no solo «código largo»?', 'Porque cada obra social nueva obliga a abrir y modificar el mismo método, con riesgo de romper las que ya andaban. Es lo contrario de diseñar para el cambio; Strategy es la versión bien hecha.')}
<h3>Acoplamiento y cohesión</h3>
<p>El material usa la palabra <b>acoplamiento</b> en un solo lugar, la Fachada: «disminuye el acoplamiento entre un subsistema y sus clientes», y explica por qué importa: «un menor acoplamiento facilita el cambio de los componentes del subsistema sin afectar a sus clientes». También habla de <b>desacoplar</b>: Bridge desacopla abstracción e implementación, Interface desacopla comportamiento y clase, Mediator coordina objetos «para desacoplarlos», y los estructurales tratan de desacoplar interfaz e implementación. <b>Cohesión</b> no aparece en ninguna fuente.</p>
${fuera('<p><b>Definiciones estándar</b> (Pressman, independencia funcional): un buen diseño busca módulos con <b>alta cohesión</b> y <b>bajo acoplamiento</b>.</p><ul><li><b>Acoplamiento</b>: cuánto depende un módulo (o una clase) de otros. Acoplamiento alto = para cambiar uno hay que cambiar los otros.</li><li><b>Cohesión</b>: qué tan enfocado está un módulo en una sola tarea. Cohesión alta = todo lo que hay adentro trabaja para lo mismo.</li></ul><p>Un módulo con independencia funcional hace una sola cosa bien (cohesión alta) y se comunica poco, y por interfaces simples, con el resto (acoplamiento bajo). Así es más fácil de entender, de probar y de cambiar, y un error queda acotado.</p>')}
${ej('Una clase <code>GestorClinica</code> que da turnos, factura, manda correos y arma estadísticas tiene <b>baja cohesión</b>: hace cuatro cosas distintas. Si además cada pantalla la llama directamente, el <b>acoplamiento es alto</b>: tocar la facturación puede romper los turnos. Separarla en <code>Agenda</code>, <code>Facturacion</code>, <code>Notificador</code> y <code>Estadisticas</code> sube la cohesión; poner una fachada o interfaces entre las pantallas y esas clases baja el acoplamiento. Ejemplo propio, con las definiciones de arriba.')}
${pensa('¿Por qué Observer baja el acoplamiento entre el modelo y las vistas?', 'Porque el sujeto no conoce las clases concretas de las vistas: solo sabe que son Observer y les llama update(). Se pueden agregar o cambiar vistas sin tocar el modelo.')}
<h3>Los demás atributos y dónde aparecen</h3>
${tabla(['Atributo', 'Qué dice el material', 'Patrones que lo favorecen'], [
  ['<b>Reúso</b>', 'Es el tema de fondo: la EHU se titula «Reutilización del software». Los patrones reutilizan <b>diseños</b> y arquitecturas; los armazones, diseño y código; las bibliotecas, solo código.', 'Delegation y Adapter (aprovechar clases que ya existen), Template Method (código común escrito una vez)'],
  ['<b>Flexibilidad</b>', 'Sin definición: aparece como consecuencia. Los patrones hacen el diseño «flexible y reusable» (EHU); Decorator es más flexible que la herencia; Factory Method, más que crear directamente.', 'Decorator, Strategy, Factory Method'],
  ['<b>Escalabilidad</b>', 'Sin definición: Factory Method «facilita la escalabilidad» y el problema de Composite es «la escalabilidad» (EHU). En ese uso: crecer agregando tipos nuevos sin tocar lo que ya existe.', 'Factory Method, Composite, Observer'],
  ['<b>Portabilidad</b>', 'Es una de las consecuencias a evaluar (Pavón); la Fachada «mejora la independencia de subsistemas y la portabilidad». En los temas 4 y 7: poder funcionar en distintas plataformas.', 'Facade; Bridge y Abstract Factory (varias plataformas o apariencias)'],
  ['<b>Descomposición</b>', 'No aparece con esa palabra: subsistemas y capas (Fachada), jerarquías todo-parte (Composite), programación modular y modularidad (Pavón).', 'Facade (una por capa), Composite'],
  ['<b>Testeabilidad</b>', 'No aparece en ninguna fuente.', 'Ver el recuadro de abajo']
])}
${fuera('<p><b>Definiciones estándar</b> para lo que el material solo nombra:</p><ul><li><b>Flexibilidad</b>: facilidad para adaptar el sistema a usos o requisitos nuevos sin rehacerlo.</li><li><b>Escalabilidad</b>: capacidad de crecer (más usuarios, datos o funciones) sin rediseñar. La EHU la usa en el sentido de crecer en funciones: agregar tipos nuevos tocando lo mínimo.</li><li><b>Descomposición</b> (modularidad): dividir un sistema en partes más chicas (subsistemas, módulos, clases) que se puedan entender, construir y cambiar por separado.</li><li><b>Testeabilidad</b>: qué tan fácil es probar el software. Mejora con bajo acoplamiento y con interfaces: si una clase recibe una interfaz (como en Strategy o en el patrón Interface), en una prueba se le puede pasar un objeto falso. Empeora con el estado global, como el de un Singleton.</li></ul>')}
${clave('Casi todos estos atributos apuntan a lo que Pavón llama <b>diseñar para el cambio</b>: que agregar o cambiar algo toque <b>la menor cantidad posible de código</b>. Los patrones son formas probadas de lograrlo; los antipatrones, formas conocidas de perderlo.')}
${parcial('En una pregunta sobre estos atributos, separá lo que dice el material de la definición general. Por ejemplo: «La Fachada disminuye el acoplamiento entre un subsistema y sus clientes (Pavón); en general, el acoplamiento mide cuánto depende un módulo de otros».')}`,
        mem: ['Antipatrón (video): mala práctica típica, lo contrario a una solución estandarizada.', 'La Fachada disminuye el acoplamiento: se cambia el subsistema sin afectar a los clientes (Pavón).', 'Buen diseño: bajo acoplamiento y alta cohesión (definición estándar, fuera del material).', 'Reúso: patrones = diseño; armazones = diseño y código; bibliotecas = código.', 'Cohesión y testeabilidad no aparecen en las fuentes.'],
        src: 'Video MitoCode; EHU, diap. 2, 29, 45 y 50; Pavón (UCM), diap. 5, 8, 10, 15 y 89-92; definiciones estándar fuera del material (Pressman, GoF)',
        chk: [
          { id: 'pat10-c1', t: 's', q: '¿Qué es un antipatrón según el video de MitoCode?',
            o: ['Una mala práctica típica, lo contrario a una solución estandarizada', 'Un patrón de arquitectura que se opone a uno de diseño', 'Un patrón que todavía no fue publicado por el GoF'],
            w: 'El video los describe como malas prácticas, escenarios muy comunes que se clasifican como lo contrario a una solución estandarizada, que son los patrones.',
            n: [null, 'El video distingue diseño y arquitectura, pero eso no tiene que ver con los antipatrones.', 'No se trata de patrones nuevos: son prácticas que salen mal.'],
            src: 'Video MitoCode (~8:39)' },
          { id: 'pat10-c2', t: 's', fuera: true, q: 'En un buen diseño, ¿cómo se busca que sean el acoplamiento y la cohesión?',
            o: ['Acoplamiento bajo y cohesión alta', 'Acoplamiento alto y cohesión alta', 'Acoplamiento bajo y cohesión baja', 'Acoplamiento alto y cohesión baja'],
            w: 'Es la idea de independencia funcional: cada módulo hace una sola cosa bien (cohesión alta) y depende poco de los demás (acoplamiento bajo).',
            n: [null, 'Con acoplamiento alto, cambiar un módulo obliga a cambiar los otros.', 'Con cohesión baja, cada módulo mezcla tareas que no tienen que ver entre sí.', 'Es justo la combinación que se quiere evitar: es la del Objeto Dios.'],
            src: 'Fuera del material: definición estándar (Pressman, independencia funcional)' },
          { id: 'pat10-c3', t: 's', q: 'La EHU no define «escalabilidad», pero la usa en dos ejemplos: Factory Method «facilita la escalabilidad» (con CFactory, sumar la clase A3) y el problema de Composite es «la escalabilidad» (un documento con páginas, columnas, marcos, líneas e imágenes). ¿En qué sentido usa la palabra?',
            o: ['Poder agregar tipos nuevos sin tocar lo que ya existe', 'Atender a más usuarios a la vez agregando servidores', 'Correr el mismo programa en plataformas distintas', 'Probar el sistema con menos pruebas automáticas'],
            w: 'La EHU no la define, pero el contexto es claro: con CFactory se agregan A nuevos sin tocar la aplicación, y con Composite se agregan componentes nuevos sin afectar a los clientes («una solución extensible»).',
            n: [null, 'Ese es otro uso habitual de la palabra, pero no el de los ejemplos de la EHU.', 'Eso es portabilidad.', 'Eso tendría que ver con la testeabilidad, que no aparece en las fuentes.'],
            src: 'EHU, diap. 29-34 y 44-49 (lectura del contexto: la EHU no la define)' }
        ] }
    ],

    preguntas: [
      /* ── pat1: qué es un patrón ── */
      { id: 'pat-01', l: 'pat1', t: 's', dif: 1,
        q: '¿Quién era Christopher Alexander, autor de la primera definición de patrón que citan las fuentes?',
        o: ['Un arquitecto y urbanista', 'Uno de los cuatro autores del GoF', 'El creador del lenguaje Smalltalk', 'Un profesor de la Universidad Complutense'],
        w: 'La EHU lo presenta como arquitecto y urbanista; Pavón da el año, 1977. La idea de patrón viene de la arquitectura de edificios y ciudades.',
        n: [null, 'El GoF son Gamma, Helm, Johnson y Vlissides (1995); Alexander es anterior.', 'Smalltalk aparece en el material por MVC (Krasner y Pope), no por Alexander.', 'El profesor de la UCM es Juan Pavón, autor de una de las fuentes.'],
        src: 'EHU, diap. 3; Pavón (UCM), diap. 6' },
      { id: 'pat-02', l: 'pat1', t: 'm', dif: 1,
        q: 'Marcá todas las utilidades de los patrones que mencionan las fuentes.',
        o: ['Capturan la experiencia y la hacen accesible', 'Dan un vocabulario común para comunicarse', 'Ayudan a entender un sistema más rápido', 'Facilitan reestructurar un sistema', 'Garantizan que el programa no tenga errores', 'Evitan tener que relevar los requisitos'],
        c: [0, 1, 2, 3],
        w: 'Pavón (diap. 7-8) da esas cuatro, además de la reutilización y de servir de base a un manual de ingeniería de software. La EHU (diap. 5) coincide en capturar la experiencia y en el lenguaje común.',
        n: [null, null, null, null, 'Ninguna fuente lo dice; el video advierte que todo patrón tiene desventajas en algunas situaciones.', 'Los patrones son de diseño: no reemplazan el relevamiento de requisitos.'],
        src: 'EHU, diap. 5; Pavón (UCM), diap. 7-8' },
      { id: 'pat-03', l: 'pat1', t: 'caso', dif: 2,
        q: 'En una reunión, una desarrolladora dice «para la configuración usemos un Singleton» y todo el equipo entiende de inmediato qué propone, sin dibujar nada. ¿Qué utilidad de los patrones se ve ahí?',
        o: ['Sus nombres forman un vocabulario común', 'Facilitan reestructurar un sistema viejo', 'Permiten ahorrar memoria en ejecución', 'Invierten el control entre aplicación y armazón'],
        w: 'Pavón dice que el conjunto de los nombres de los patrones forma un vocabulario que ayuda a que los desarrolladores se comuniquen mejor. Un nombre resume un diseño entero.',
        n: [null, 'No se está reestructurando nada: se está comunicando una idea de diseño.', 'Nada en la escena habla de memoria; lo que se gana es comunicación.', 'La inversión de control es una característica de los armazones, no de un nombre compartido.'],
        src: 'Pavón (UCM), diap. 7; EHU, diap. 5' },
      { id: 'pat-04', l: 'pat1', t: 'vf', dif: 2,
        q: 'Según Pavón, los patrones de diseño están orientados al cambio.',
        o: ['Verdadero: hay que diseñar pensando en qué aspectos pueden cambiar', 'Falso: un patrón sirve para congelar el diseño y que no cambie más', 'Falso: los patrones solo sirven en sistemas que ya no van a cambiar'],
        w: 'Pavón: el software cambia; para anticiparse a los cambios en los requisitos hay que diseñar pensando en qué aspectos pueden cambiar, y los patrones de diseño están orientados al cambio.',
        n: [null, 'Es al revés: buscan que el diseño soporte cambios tocando lo mínimo.', 'Pavón y el video dicen lo contrario: los problemas aparecen justamente cuando el software evoluciona.'],
        src: 'Pavón (UCM), diap. 3 y 8' },
      { id: 'pat-05', l: 'pat1', t: 'par', dif: 1,
        q: 'Uní cada elemento de la descripción de un patrón, según Pavón, con lo que dice.',
        o: [['Nombre e intención', 'Cómo se lo llama y qué busca'], ['Problema y contexto', 'Cuándo conviene aplicarlo'], ['Solución', 'Estructura y un ejemplo de código'], ['Consecuencias', 'Lo que se gana y lo que cuesta'], ['Patrones relacionados', 'Con qué otros patrones se conecta']],
        w: 'Son los cinco elementos de Pavón. Las consecuencias incluyen tiempo, memoria, lenguaje, flexibilidad, extensibilidad y portabilidad.',
        src: 'Pavón (UCM), diap. 15' },
      { id: 'pat-06', l: 'pat1', t: 'caso', dif: 2,
        q: 'Un equipo heredó un sistema de ventas que nadie quiere tocar: cada cambio rompe algo en otra parte. Cuando se lanzó, hace seis años, funcionaba bien. Según el video de MitoCode, ¿cuándo suelen aparecer estos problemas?',
        o: ['Cuando evoluciona y lo tocan varias personas sin un estándar común', 'Cuando el software recién se crea y todavía tiene pocos usuarios', 'Cuando el equipo usa demasiados patrones desde el primer diseño', 'Cuando el sistema se programa en Java en lugar de otro lenguaje'],
        w: 'El video dice que los problemas no vienen al principio, sino cuando el software evoluciona, necesita implementaciones nuevas y lo tocan más personas que no respetan un estándar de trabajo.',
        n: [null, 'El video dice lo contrario: al principio no suelen aparecer; vienen después.', 'El video atribuye el problema a no haber diseñado con patrones, no a usarlos.', 'El video aclara que la teoría de patrones es universal y sirve en cualquier lenguaje.'],
        src: 'Video MitoCode (0:24-0:56)' },
      { id: 'pat-07', l: 'pat1', t: 's', dif: 2,
        q: '¿Por qué Pavón dice que un patrón «enseña»?',
        o: ['Porque permite entender cómo adaptarlo a la variante del problema que se tiene', 'Porque trae un curso con ejercicios para aprender a programar en Java', 'Porque obliga a documentar todo el sistema antes de programarlo', 'Porque reemplaza la experiencia del diseñador por una regla fija'],
        w: 'Uno de sus cuatro rasgos: un patrón «enseña», es decir, permite entender cómo adaptarlo a la variante particular del problema donde se quiere aplicar.',
        n: [null, 'No es un curso: es una descripción de una solución de diseño.', 'Documentar con patrones ayuda a entender un sistema, pero no es eso lo que significa «enseña».', 'Es al revés: captura la experiencia para que se pueda adaptar, no es una regla fija.'],
        src: 'Pavón (UCM), diap. 6' },
      { id: 'pat-08', l: 'pat1', t: 's', dif: 2,
        q: 'La cita de Alexander termina, en la versión de Pavón, «sin siquiera hacerlo de la misma manera dos veces». ¿Qué idea transmite ese final?',
        o: ['La solución se reutiliza, pero cada aplicación se adapta al caso', 'La solución se copia siempre idéntica, sin cambiar nada', 'La solución sirve una sola vez y después hay que inventar otra', 'La solución depende del lenguaje en que se programe'],
        w: 'El núcleo de la solución se puede usar un millón de veces, pero cada vez se aplica de una forma un poco distinta, adaptada al contexto.',
        n: [null, 'Contradice la cita: no se hace de la misma manera dos veces.', 'Contradice la cita: la solución se puede usar un millón de veces.', 'Alexander hablaba de arquitectura; además, los patrones son independientes del lenguaje.'],
        src: 'Pavón (UCM), diap. 6' },

      /* ── pat2: clasificaciones ── */
      { id: 'pat-09', l: 'pat2', t: 'par', dif: 1,
        q: 'Uní cada tipo de patrón con aquello de lo que trata.',
        o: [['De creación', 'Inicialización y configuración de objetos'], ['Estructurales', 'Composición de clases y objetos'], ['De comportamiento', 'Interacción y reparto de responsabilidades'], ['Arquitecturales', 'Estructura de todo el sistema'], ['Idioms', 'Detalles propios de un lenguaje']],
        w: 'Las tres primeras son las categorías por propósito (EHU, Pavón, video); las dos últimas, niveles de Pavón: los arquitecturales estructuran todo el sistema y los idioms son específicos de un lenguaje.',
        src: 'EHU, diap. 8; Pavón (UCM), diap. 9 y 16' },
      { id: 'pat-10', l: 'pat2', t: 'm', dif: 1,
        q: 'Marcá todos los patrones de creación.',
        o: ['Singleton', 'Prototype', 'Builder', 'Proxy', 'Memento', 'Facade'],
        c: [0, 1, 2],
        w: 'Los cinco de creación del GoF son Factory Method, Abstract Factory, Builder, Prototype y Singleton.',
        n: [null, null, null, 'Proxy es estructural: controla el acceso a otro objeto.', 'Memento es de comportamiento: guarda y restaura el estado de un objeto.', 'Facade es estructural: simplifica el acceso a un subsistema.'],
        src: 'EHU, diap. 9 (tabla GoF)' },
      { id: 'pat-11', l: 'pat2', t: 's', dif: 2,
        q: 'En la tabla del GoF, ¿qué tienen en común los patrones de ámbito «de clase»?',
        o: ['Resuelven el problema con herencia, que se fija al compilar', 'Crean una sola instancia de cada clase del sistema', 'Combinan objetos que se pueden cambiar en ejecución', 'Son los únicos que se pueden programar en Java'],
        w: 'La EHU muestra la tabla sin explicar el eje; lo explica Pavón: los de clase usan herencia y los de objeto, composición de objetos en tiempo de ejecución (diap. 55). Y al presentar Bridge aclara que la relación de herencia «se define en tiempo de compilación» (diap. 62). Por eso Factory Method y Template Method, que varían con subclases, son de clase.',
        n: [null, 'Una sola instancia es lo que hace Singleton, que es de objeto.', 'Eso describe a los de ámbito de objeto.', 'Todos los patrones se pueden programar en Java: el ámbito no depende del lenguaje.'],
        src: 'EHU, diap. 9; Pavón (UCM), diap. 23, 55 y 62' },
      { id: 'pat-12', l: 'pat2', t: 'vf', dif: 2,
        q: 'Factory Method es un patrón de creación de ámbito «de objeto», igual que Singleton y Prototype.',
        o: ['Falso: es el único creacional de clase, porque decide con subclases', 'Verdadero: así lo muestra la tabla del GoF que reproduce la EHU', 'Verdadero: todos los patrones de creación son de ámbito de objeto'],
        w: 'En la tabla del GoF, Factory Method es el único creacional en la fila de clase. Una diapositiva de Pavón (la 23) lo pone como de objeto, pero está invertida: su propia discusión (diap. 52) dice que parametriza por herencia.',
        n: [null, 'La tabla del GoF lo pone en la fila de clase; lo pone como de objeto una diapositiva de Pavón que está invertida.', 'Factory Method es la excepción: está en la fila de clase.'],
        src: 'EHU, diap. 9; Pavón (UCM), diap. 23 y 52' },
      { id: 'pat-13', l: 'pat2', t: 'caso', dif: 3,
        q: 'Una empresa usa un framework web: completa unas clases con su propio código y es el framework el que decide cuándo llamar a cada método según lo que pide el usuario. Un compañero dice que eso «es un patrón de diseño». ¿Qué le responderías?',
        o: ['Es un armazón: una aplicación medio acabada que invierte el control', 'Es una biblioteca: la aplicación llama a sus clases cuando las necesita', 'Es un patrón de diseño, porque contiene clases que se reutilizan', 'Es un idiom, porque está programado en un lenguaje concreto'],
        w: 'Según Pavón, un armazón es una aplicación medio acabada de un dominio que se completa por herencia e invierte el control: él decide qué métodos se invocan. Un patrón es una descripción más abstracta, más chica y menos especializada.',
        n: [null, 'En una biblioteca es la aplicación la que llama; acá es el framework el que llama al código de la empresa.', 'Un armazón incorpora varios patrones, pero no es un patrón: ya está programado y se ejecuta.', 'Los idioms describen cómo implementar partes de un patrón en un lenguaje; no son aplicaciones medio acabadas.'],
        src: 'Pavón (UCM), diap. 11-13' },
      { id: 'pat-14', l: 'pat2', t: 'caso', dif: 3,
        q: 'Un analista clasifica dos necesidades de diseño: «una clase que avisa a varias pantallas cuando cambian sus datos» y «una clase que garantiza que haya una sola conexión al servidor». ¿A qué categorías pertenecen, en ese orden?',
        o: ['Comportamiento y creación', 'Estructural y comportamiento', 'Creación y estructural', 'Comportamiento y estructural'],
        w: 'Avisar a varios objetos es comunicación entre objetos (Observer, de comportamiento). Controlar cuántas instancias se crean es un problema de creación (Singleton).',
        n: [null, 'Avisar cambios no es componer piezas, y una sola instancia no es comunicación.', 'Está invertido: el primero es comunicación y el segundo, creación.', 'Controlar cuántas instancias hay es un problema de creación, no de composición.'],
        src: 'EHU, diap. 8; Pavón (UCM), diap. 16' },
      { id: 'pat-15', l: 'pat2', t: 'ord', dif: 1,
        q: 'Pavón propone siete pasos para usar un patrón de diseño. Ordená estos seis (se omitió uno), del primero al último.',
        o: ['Leer el patrón para tener una visión general', 'Estudiar estructura, participantes y colaboraciones', 'Ver un ejemplo codificado del patrón', 'Elegir nombres significativos para los participantes', 'Definir las clases', 'Implementar las operaciones'],
        w: 'Son seis de los siete pasos de Pavón (falta el sexto, nombrar las operaciones según la aplicación, que va antes de implementarlas).',
        src: 'Pavón (UCM), diap. 18' },
      { id: 'pat-16', l: 'pat2', t: 's', dif: 2,
        q: 'Según Pavón, ¿en qué se diferencia un patrón de diseño de un armazón?',
        o: ['El patrón es más abstracto, más chico y menos especializado', 'El patrón ya está programado y se puede ejecutar directamente', 'El patrón siempre pertenece a un dominio de aplicación concreto', 'El patrón incorpora varios armazones en su interior'],
        w: 'Las descripciones de patrones son independientes del lenguaje; un armazón incorpora varios patrones; y los armazones siempre se aplican a un dominio particular.',
        n: [null, 'Eso describe al armazón, no al patrón.', 'Es al revés: el armazón es el que se aplica a un dominio.', 'Es al revés: el armazón incorpora varios patrones.'],
        src: 'Pavón (UCM), diap. 11' },

      /* ── pat3: herencia, composición y fundamentales ── */
      { id: 'pat-17', l: 'pat3', t: 'caso', dif: 3,
        q: 'Una clase <code>Cajero</code> de un comercio ya hereda de <code>Empleado</code>. Necesita calcular descuentos con un método que ya existe en <code>CalculadoraDescuentos</code>, pero esa clase también tiene métodos de administración que el cajero no debe poder usar. ¿Qué conviene?',
        o: ['Que Cajero use una CalculadoraDescuentos y le delegue solo ese cálculo', 'Que Cajero herede también de CalculadoraDescuentos con herencia múltiple', 'Que Cajero copie el código del cálculo para no depender de otra clase', 'Que Cajero deje de heredar de Empleado y herede de CalculadoraDescuentos'],
        w: 'Es el caso de Delegation: sin herencia múltiple y sin querer todos los métodos de la otra clase, Cajero usa un objeto CalculadoraDescuentos y reenvía solo el cálculo que necesita.',
        n: [null, 'Java no permite herencia múltiple, y además Cajero recibiría los métodos de administración.', 'Copiar el código obliga a corregir dos lugares ante cada cambio; Delegation reutiliza sin copiar.', 'Cajero perdería lo que hereda de Empleado y, además, recibiría los métodos de administración que no debe usar.'],
        src: 'Elaboración propia sobre EHU, diap. 11-14' },
      { id: 'pat-18', l: 'pat3', t: 's', dif: 2,
        q: '¿Qué ventaja da declarar un parámetro de un tipo interfaz (patrón Interface)?',
        o: ['El método sirve para cualquier clase que implemente la interfaz', 'El método puede leer los atributos privados de cada clase', 'El método se ejecuta más rápido porque no hay herencia', 'El método obliga a que todo herede de la misma superclase'],
        w: 'La EHU lo resume como «desacople entre comportamiento y clase»: imprimirEstructura(Recorrible o) funciona con cualquier clase que implemente Recorrible, incluso con las que todavía no existen.',
        n: [null, 'Una interfaz no da acceso a lo privado: solo a los métodos que declara.', 'El material no habla de velocidad: la ventaja es el desacople.', 'Es al revés: las clases solo tienen que implementar la interfaz, sin compartir superclase.'],
        src: 'EHU, diap. 15-18' },
      { id: 'pat-19', l: 'pat3', t: 'vf', dif: 2,
        q: 'Con la composición, la relación entre objetos se fija al compilar y no se puede cambiar en ejecución.',
        o: ['Falso: eso describe a la herencia; con composición se cambia el objeto en ejecución', 'Verdadero: un objeto compuesto queda atado para siempre a sus partes', 'Verdadero: por eso los patrones de objeto usan solo herencia'],
        w: 'Pavón distingue: los patrones de clase usan herencia (relación fijada al compilar); los de objeto, composición de objetos en tiempo de ejecución, que permite cambiar el objeto al que se delega.',
        n: [null, 'La composición guarda una referencia que se puede reemplazar por otro objeto.', 'Los patrones de ámbito de objeto se basan justamente en la composición.'],
        src: 'Pavón (UCM), diap. 55 y 62' },
      { id: 'pat-20', l: 'pat3', t: 'comp', dif: 1,
        q: 'Una clase de utilidades pregunta <code>if (o ___ Serializable)</code> para saber si un objeto tiene esa marca, sin conocer su clase concreta.',
        o: ['instanceof', 'extends', 'implements', 'new'],
        w: 'Es el uso de Marker Interface que muestra la EHU: dentro del método se pregunta si el objeto es del tipo de la interfaz marcadora con instanceof.',
        n: [null, 'extends se usa al declarar una subclase, no para preguntar por un objeto.', 'implements se escribe al declarar la clase, no en una condición.', 'new crea un objeto; no pregunta por su tipo.'],
        src: 'EHU, diap. 21-22' },
      { id: 'pat-21', l: 'pat3', t: 'caso', dif: 3,
        q: 'Un sistema de turnos tiene un método <code>enviarRecordatorios(lista)</code> que hoy recibe una <code>ListaDePacientes</code>. Se lo quiere reutilizar con una <code>ListaDeSocios</code>, que mantiene el mismo equipo y se recorre de la misma forma. ¿Qué conviene?',
        o: ['Definir una interfaz con los métodos de recorrido y usarla como tipo del parámetro', 'Hacer que ListaDeSocios herede de ListaDePacientes aunque no sean pacientes', 'Escribir un segundo enviarRecordatorios copiado para la otra lista', 'Marcar las dos listas con una interfaz vacía y preguntar con instanceof'],
        w: 'Es el patrón Interface: el parámetro pasa a ser de un tipo interfaz (como Recorrible) y las dos listas la implementan. El método queda desacoplado de las clases concretas. (Si ListaDeSocios no se pudiera modificar, haría falta además un Adapter que implemente la interfaz.)',
        n: [null, 'Una lista de socios no es una lista de pacientes: heredar solo para encajar ata las dos clases.', 'Duplicar el método obliga a mantener dos copias del mismo código.', 'Una interfaz vacía marca, pero no le da al método las operaciones para recorrer.'],
        src: 'Elaboración propia sobre EHU, diap. 15-18' },
      { id: 'pat-22', l: 'pat3', t: 'par', dif: 1,
        q: 'Uní cada patrón fundamental con su utilidad según la EHU.',
        o: [['Delegation', 'Reutilizar una clase sin heredar de ella'], ['Interface', 'Comportamiento independiente de dónde se use'], ['Marker Interface', 'Indicar atributos semánticos de una clase']],
        w: 'Son los tres patrones fundamentales que la EHU agrega, aunque no estén en la tabla del GoF.',
        src: 'EHU, diap. 10-22' },
      { id: 'pat-23', l: 'pat3', t: 'm', dif: 2,
        q: 'Marcá todas las situaciones en las que la EHU recomienda Delegation.',
        o: ['En lugar de la herencia múltiple', 'Para ocultar métodos que se heredarían', 'Para compartir código que no se puede heredar', 'Para garantizar una única instancia', 'Para recorrer una colección sin conocerla'],
        c: [0, 1, 2],
        w: 'Son las tres ventajas que la EHU le da a Delegation: reemplazar la herencia múltiple, ocultar métodos heredados y compartir código que no se puede heredar.',
        n: [null, null, null, 'Eso es Singleton.', 'Eso es Iterator.'],
        src: 'EHU, diap. 11' },

      /* ── pat4: Singleton y Prototype ── */
      { id: 'pat-24', l: 'pat4', t: 'caso', dif: 3,
        q: 'En la biblioteca de una facultad, las 20 computadoras de la sala mandan a imprimir a tres impresoras. Si cada pantalla del sistema crea su propio gestor de la cola de impresión, dos trabajos salen mezclados en la misma impresora. ¿Qué patrón conviene para ese gestor?',
        o: ['Singleton', 'Prototype', 'Factory Method', 'Observer'],
        w: 'Es el ejemplo de Pavón: un único spooler de impresión aunque haya varias impresoras. La cola es un recurso que hay que gestionar de forma centralizada: una sola instancia del gestor y un punto de acceso global a ella.',
        n: [null, 'Prototype sirve para crear muchas copias de un modelo: es lo contrario de lo que se necesita.', 'Factory Method decide qué clase concreta crear, pero no impide que haya varias instancias.', 'Observer avisa cambios a varios objetos; no controla cuántas instancias hay.'],
        src: 'Elaboración propia sobre EHU, diap. 24; Pavón (UCM), diap. 46' },
      { id: 'pat-25', l: 'pat4', t: 's', dif: 2,
        q: '¿Por qué la EHU dice que una variable global no alcanza para reemplazar a un Singleton?',
        o: ['Porque da acceso al objeto pero no garantiza que se cree una sola vez', 'Porque las variables globales no existen en los lenguajes orientados a objetos', 'Porque una variable global solo puede guardar números y no objetos', 'Porque una variable global obliga a declarar la clase como final'],
        w: 'La EHU lo da como ventaja de Singleton: una variable global no garantiza que solo se instancie una vez. Pavón agrega que la clase misma se encarga de dar el acceso.',
        n: [null, 'Existen; el problema es que no controlan cuántas instancias se crean.', 'Una variable global puede guardar un objeto; lo que no hace es impedir que se cree otro.', 'final es una solución de la EHU contra las subclases clonables, no tiene que ver con las variables globales.'],
        src: 'EHU, diap. 24; Pavón (UCM), diap. 46' },
      { id: 'pat-26', l: 'pat4', t: 'caso', dif: 3,
        q: 'Un sistema de turnos usa un Singleton para la conexión a la base de datos. Abrir la conexión es lento y hay días en que el sistema arranca y nadie la usa. ¿Qué versión conviene?',
        o: ['La perezosa de Pavón: crear la instancia la primera vez que se pide', 'La anticipada de la EHU: crear la instancia al cargar la clase', 'Un Object Pool con tantas conexiones como pantallas haya', 'Un prototipo de conexión que se clona cada vez que se necesita'],
        w: 'En la versión de Pavón, getEjemplar() crea la instancia solo si todavía es null: si nadie la pide, la conexión nunca se abre.',
        n: [null, 'La anticipada abre la conexión aunque nadie la use: justo lo que se quiere evitar.', 'El escenario pide una sola conexión, no un conjunto de ejemplares.', 'Clonar crearía varias conexiones: se pierde la instancia única.'],
        src: 'Pavón (UCM), diap. 50; EHU, diap. 26' },
      { id: 'pat-27', l: 'pat4', t: 'vf', dif: 2,
        q: 'En la versión de la EHU, la clase Singleton se declara <code>final</code>.',
        o: ['Verdadero: así ninguna subclase puede sacar copias con clone()', 'Falso: la EHU la deja heredable con un constructor protected', 'Falso: final impediría llamar a getInstance() desde afuera'],
        w: 'La EHU muestra el inconveniente de una subclase Cloneable que obtiene copias con clone(), y lo soluciona declarando la clase final. (Fuera del material: en Java, con el constructor private, esa subclase ya no compilaría; final deja explícito que la clase no se hereda.)',
        n: [null, 'Esa es la versión de Pavón, no la de la EHU.', 'final impide heredar, no llamar a métodos estáticos.'],
        src: 'EHU, diap. 27' },
      { id: 'pat-28', l: 'pat4', t: 's', dif: 2,
        q: 'Según Pavón, ¿cómo crea objetos nuevos una fábrica que trabaja con prototipos?',
        o: ['Clonando un objeto prototipo que guarda de cada producto', 'Pidiéndole a una subclase que redefina el método de creación', 'Construyendo el producto paso a paso con un director', 'Devolviendo siempre la misma instancia ya creada'],
        w: 'Pavón: se crea la fábrica concreta inicializada con un objeto prototipo de cada producto, y los nuevos se crean haciendo clones del prototipo.',
        n: [null, 'Eso es Factory Method.', 'Eso es Builder.', 'Eso es Singleton.'],
        src: 'Pavón (UCM), diap. 23 y 36' },
      { id: 'pat-29', l: 'pat4', t: 'caso', dif: 3,
        q: 'Una agencia de viajes vende paquetes a Bariloche: casi todos llevan el mismo hotel, traslados, excursiones y seguro, y solo cambian las fechas y el pasajero. Configurar un paquete desde cero lleva muchos pasos y a veces se olvida alguno. ¿Qué patrón conviene?',
        o: ['Prototype: clonar un paquete modelo y cambiar solo lo distinto', 'Singleton: usar un solo paquete para todos los pasajeros', 'Facade: dar una clase única que oculte todos los paquetes', 'Iterator: recorrer los paquetes sin saber cómo se guardan'],
        w: 'Prototype construye un producto copia de otro prototipo: se guarda un paquete ya configurado y cada venta nueva sale de clonarlo y cambiar lo poco que difiere.',
        n: [null, 'Cada pasajero necesita su propio paquete; con uno solo, cambiar las fechas de uno cambiaría las de todos.', 'Facade simplifica el acceso a un subsistema; no resuelve cómo crear objetos parecidos.', 'Iterator recorre colecciones; no crea objetos.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 23 y 52' },
      { id: 'pat-30', l: 'pat4', t: 'm', dif: 1,
        q: 'Marcá todas las piezas de la solución de Singleton.',
        o: ['Constructor privado', 'Atributo estático con la única instancia', 'Método estático que devuelve la instancia', 'Método clone() público para hacer copias', 'Interfaz vacía que marca la clase'],
        c: [0, 1, 2],
        w: 'La EHU lo resume: el constructor debe ser privado y un método estático, getInstance(), devuelve la única instancia, guardada en un atributo estático.',
        n: [null, null, null, 'Es justo lo que hay que evitar: clonar rompería la unicidad.', 'Eso es Marker Interface, otro patrón.'],
        src: 'EHU, diap. 25-26' },
      { id: 'pat-31', l: 'pat4', t: 's', dif: 2,
        q: 'Una de las consecuencias de Singleton, según Pavón, es el «espacio de nombres reducido». ¿Qué significa?',
        o: ['Que evita tener que usar variables globales', 'Que obliga a usar nombres cortos para las clases', 'Que impide que la clase tenga más de un método', 'Que reduce la memoria que ocupa el objeto'],
        w: 'Pavón lo explica así: el Singleton evita la necesidad de utilizar variables globales, porque es la clase la que da el acceso a su ejemplar.',
        n: [null, 'No tiene que ver con el largo de los nombres.', 'Un Singleton puede tener todos los métodos que necesite.', 'No habla de memoria, sino de no llenar el programa de variables globales.'],
        src: 'Pavón (UCM), diap. 49' },

      /* ── pat5: Factory Method, Abstract Factory, Builder ── */
      { id: 'pat-32', l: 'pat5', t: 'caso', dif: 3,
        q: 'El sistema de una farmacia crea objetos de pago (efectivo, tarjeta, billetera virtual) con el mismo <code>if</code> repetido en cinco pantallas. Se va a sumar un medio de pago nuevo. ¿Qué conviene?',
        o: ['Una clase fábrica que concentre la creación y a la que las pantallas pidan el pago por tipo', 'Un Singleton de pago para que todas las pantallas compartan el mismo objeto', 'Un Builder que arme cada pago paso a paso a partir de un director', 'Un Observer que avise a las pantallas cuando aparezca un medio nuevo'],
        w: 'Es el problema de Factory Method que plantea la EHU: separar la clase que crea de la jerarquía de objetos. Con una fábrica, el medio nuevo toca solo la fábrica y no las cinco pantallas.',
        n: [null, 'Cada cobro necesita su propio objeto de pago; una sola instancia no resuelve el if repetido.', 'Un pago no es un objeto complejo que se arme por partes, y el if seguiría repetido.', 'Observer avisa cambios de estado; el problema acá es dónde se crean los objetos.'],
        src: 'Elaboración propia sobre EHU, diap. 29-34' },
      { id: 'pat-33', l: 'pat5', t: 'caso', dif: 3,
        q: 'La app de un banco tiene que funcionar con dos estilos visuales completos, «clásico» y «oscuro». Cada estilo tiene su propio botón, su ventana y su menú, y nunca se pueden mezclar piezas de estilos distintos. ¿Qué patrón conviene?',
        o: ['Abstract Factory', 'Factory Method', 'Builder', 'Decorator'],
        w: 'Es el caso de las apariencias (Look & Feel) de Pavón: una fábrica abstracta, una fábrica concreta por estilo que crea toda su familia, y consistencia garantizada entre los productos.',
        n: [null, 'Decide una clase concreta por vez; no asegura que botón, ventana y menú sean de la misma familia.', 'Arma un objeto complejo paso a paso; acá el problema son familias de objetos que van juntos.', 'Agrega responsabilidades a un objeto; no crea familias consistentes.'],
        src: 'Pavón (UCM), diap. 30-37' },
      { id: 'pat-34', l: 'pat5', t: 'caso', dif: 3,
        q: 'Un club genera el carnet de cada socio siempre con los mismos pasos (foto, datos, código de barras), y tiene que producirlo como PDF para imprimir o como imagen para el celular. ¿Qué patrón conviene?',
        o: ['Builder: el mismo proceso arma representaciones distintas', 'Abstract Factory: crea familias de carnets para varios clubes', 'Singleton: un solo carnet compartido por todos los socios', 'Prototype: clonar el carnet de otro socio y cambiar la foto'],
        w: 'Como en el lector de RTF: un director recorre los pasos y un builder por formato (PDF, imagen) arma la representación. Agregar un formato es sumar un builder.',
        n: [null, 'No hay familias de objetos que tengan que ir juntos: hay un proceso y varias representaciones.', 'Cada socio tiene su propio carnet.', 'Clonar daría otro carnet en el mismo formato; no resuelve las dos representaciones.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 38-45' },
      { id: 'pat-35', l: 'pat5', t: 'vf', dif: 2,
        q: 'En la versión de Factory Method de la EHU, para agregar un tipo nuevo hay que modificar todas las clases que crean objetos.',
        o: ['Falso: alcanza con crear la clase nueva y tocar solo CFactory', 'Verdadero: cada programa conserva su propio if para elegir la clase', 'Verdadero: por eso la EHU termina recomendando un método estático en A'],
        w: 'La EHU dice que se pueden añadir nuevos A sin modificar la Aplicación: basta con añadir la clase A3 y modificar CFactory.',
        n: [null, 'Ese es el problema de partida, el que la fábrica resuelve.', 'El método estático en A es la primera solución, que la EHU descarta porque obliga a recompilar.'],
        src: 'EHU, diap. 30-34' },
      { id: 'pat-36', l: 'pat5', t: 's', dif: 2,
        q: '¿En qué se diferencian Builder y Abstract Factory, según Pavón?',
        o: ['Builder construye paso a paso; Abstract Factory se enfoca en familias', 'Builder crea familias; Abstract Factory construye paso a paso', 'Builder usa herencia; Abstract Factory garantiza una sola instancia', 'Builder copia prototipos; Abstract Factory redefine subclases'],
        w: 'Con los dos se pueden construir objetos complejos, pero el objetivo de Builder es construir paso a paso y el énfasis de Abstract Factory son las familias de objetos.',
        n: [null, 'Está invertido.', 'Los dos parametrizan por composición; y una sola instancia es Singleton.', 'Copiar prototipos es Prototype; redefinir subclases es Factory Method.'],
        src: 'Pavón (UCM), diap. 45' },
      { id: 'pat-37', l: 'pat5', t: 'par', dif: 1,
        q: 'Uní cada patrón de creación con su intención.',
        o: [['Singleton', 'Una sola instancia con acceso global'], ['Prototype', 'Crear objetos copiando un modelo'], ['Factory Method', 'Las subclases deciden qué clase crear'], ['Abstract Factory', 'Crear familias de objetos relacionados'], ['Builder', 'Armar un objeto complejo paso a paso']],
        w: 'Son los cinco creacionales del GoF con sus propósitos según Pavón y la EHU.',
        src: 'Pavón (UCM), diap. 23-52; EHU, diap. 24-34' },
      { id: 'pat-38', l: 'pat5', t: 'vf', dif: 2,
        q: 'Según Pavón, los creacionales que trabajan por composición (Abstract Factory, Builder, Prototype) son más flexibles que Factory Method, pero más complejos.',
        o: ['Verdadero: Factory Method usa herencia y pide una subclase por producto', 'Falso: Factory Method es el más flexible porque no usa herencia', 'Falso: los tres usan herencia, igual que Factory Method'],
        w: 'En la discusión final de los creacionales, Pavón separa la parametrización por herencia (Factory Method) de la parametrización por composición, más flexible pero más compleja de implementar.',
        n: [null, 'Es al revés: Factory Method es justamente el que usa herencia.', 'Los tres trabajan por composición: un objeto conoce qué clases crear.'],
        src: 'Pavón (UCM), diap. 52' },
      { id: 'pat-39', l: 'pat5', t: 's', dif: 1,
        q: '¿Qué otro nombre tiene Factory Method en las fuentes?',
        o: ['Virtual Constructor', 'Kit', 'Handle/Body', 'Policy'],
        w: 'Pavón da como otras denominaciones de Método Factoría: Factory Method y Virtual Constructor.',
        n: [null, 'Kit es otro nombre de Abstract Factory.', 'Handle/Body es otro nombre de Bridge.', 'Policy es otro nombre de Strategy.'],
        src: 'Pavón (UCM), diap. 24' },

      /* ── pat6: Adapter, Facade, Proxy ── */
      { id: 'pat-40', l: 'pat6', t: 'caso', dif: 3,
        q: 'Un sistema contable lista los balances de los últimos diez años con su año y su resultado final. Cada objeto Balance calcula su detalle completo al crearse, y eso tarda varios segundos, aunque el contador casi siempre abre uno solo. Abrir el listado demora un minuto. ¿Qué conviene?',
        o: ['Un proxy virtual por balance que calcule el detalle recién al abrirlo', 'Un adaptador que convierta cada balance a la interfaz que espera el listado', 'Una fachada que agrupe todos los balances detrás de una sola clase', 'Un Singleton que guarde un único balance para todos los años'],
        w: 'Es la motivación de Proxy en Pavón: postergar el costo de crear un objeto caro hasta que haga falta. Como el ImageProxy, que guarda el tamaño de la imagen y la carga recién al dibujarla, el proxy guarda lo que muestra el listado y crea el balance real solo cuando se lo abre, con la misma interfaz.',
        n: [null, 'El problema no es una interfaz incompatible, sino el costo de crear todo de entrada.', 'Una fachada simplifica el acceso, pero no evita crear los diez balances.', 'Cada año tiene su propio balance: no puede haber uno solo.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 68-70' },
      { id: 'pat-41', l: 'pat6', t: 'caso', dif: 3,
        q: 'En el sistema de una cadena de farmacias, cualquier empleado puede consultar una receta, pero solo un farmacéutico puede marcarla como dispensada. Se quiere que las pantallas sigan usando el objeto Receta como siempre, sin cambiar su código. ¿Qué conviene?',
        o: ['Un proxy de protección, con la misma interfaz, que verifique el rol antes de dispensar', 'Un adaptador que le cambie la interfaz a Receta según el empleado que la use', 'Una fachada que reemplace a Receta por una clase más simple para los empleados', 'Un decorador que le agregue a Receta la impresión con el logo de la cadena'],
        w: 'El proxy de protección controla el acceso al objeto original según derechos distintos. Como tiene la misma interfaz, las pantallas no cambian.',
        n: [null, 'Si cambia la interfaz, las pantallas tendrían que cambiar; y adaptar no es controlar permisos.', 'La fachada simplifica un subsistema; no controla quién puede hacer qué.', 'Agregar responsabilidades no restringe el acceso.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 70' },
      { id: 'pat-42', l: 'pat6', t: 'caso', dif: 3,
        q: 'Cada sucursal de una cadena consulta el stock que está en el servidor central como si fuera un objeto local, sin ocuparse de la comunicación por la red. ¿Qué tipo de proxy es?',
        o: ['Remoto', 'Virtual', 'De protección', 'Referencia inteligente'],
        w: 'El proxy remoto representa un objeto que está en otro espacio de memoria o proceso (como los stubs de RPC y CORBA) y oculta dónde está el objeto real.',
        n: [null, 'El virtual posterga crear objetos caros; acá el objeto existe, pero está en otra máquina.', 'El de protección controla permisos; acá no hay derechos de acceso en juego.', 'La referencia inteligente hace tareas extra al acceder (contar referencias, cargar, sincronizar).'],
        src: 'Pavón (UCM), diap. 70 y 72' },
      { id: 'pat-43', l: 'pat6', t: 'caso', dif: 3,
        q: 'Un comercio usa la interfaz <code>MedioDePago</code> con el método <code>cobrar(monto)</code>. Contrata una pasarela de pagos cuya clase tiene <code>processPayment(amountInCents, currency)</code> y que no se puede modificar. ¿Qué conviene?',
        o: ['Un adaptador que implemente MedioDePago y traduzca cobrar() a processPayment()', 'Un proxy con la misma interfaz que la pasarela para controlar el acceso a ella', 'Una fachada que agrupe la pasarela con el resto del módulo de ventas', 'Modificar la pasarela para que su método se llame cobrar(monto)'],
        w: 'Es el problema de Adapter de la EHU: el cliente espera una interfaz (MedioDePago) y la clase existente ofrece otra. El adaptador la implementa, guarda la pasarela y traduce las llamadas.',
        n: [null, 'Un proxy mantiene la interfaz de la pasarela, que es justo la que el comercio no puede usar.', 'Agrupar no resuelve que las interfaces no coincidan.', 'El escenario dice que la pasarela no se puede modificar.'],
        src: 'Elaboración propia sobre EHU, diap. 36-39' },
      { id: 'pat-44', l: 'pat6', t: 'caso', dif: 3,
        q: 'El módulo de facturación de un club tiene clases para calcular cuotas, aplicar descuentos, generar el comprobante y registrarlo en la contabilidad. Diez pantallas llaman a esas clases en el mismo orden, y cada cambio interno obliga a tocarlas todas. ¿Qué conviene?',
        o: ['Una fachada con un método facturar() que coordine esas clases', 'Un adaptador por pantalla que traduzca los métodos de cada clase', 'Un proxy virtual que postergue la creación de cada una de las clases', 'Un Singleton por clase para que haya una sola instancia de cada una'],
        w: 'Es el problema de Facade: muchos clientes que conocen muchas clases del subsistema. La fachada da un único punto de entrada y disminuye el acoplamiento: los cambios internos no llegan a las pantallas.',
        n: [null, 'Diez adaptadores multiplican el problema; además las interfaces no son incompatibles.', 'Postergar la creación no reduce las dependencias de las pantallas.', 'Tener una sola instancia de cada clase no cambia que las pantallas dependan de todas.'],
        src: 'Elaboración propia sobre EHU, diap. 52-55; Pavón (UCM), diap. 89-91' },
      { id: 'pat-45', l: 'pat6', t: 's', dif: 2,
        q: '¿En qué se diferencian Adapter y Proxy?',
        o: ['Adapter da otra interfaz; Proxy mantiene la misma', 'Adapter controla el acceso; Proxy cambia la interfaz', 'Adapter agrupa un subsistema; Proxy crea familias', 'Adapter usa herencia; Proxy garantiza una instancia'],
        w: 'Pavón: el adaptador proporciona una interfaz diferente al objeto que adapta; el proxy tiene la misma interfaz (aunque puede rehusar operaciones, y verse como un subconjunto).',
        n: [null, 'Está invertido.', 'Agrupar un subsistema es Facade; crear familias es Abstract Factory.', 'El Adapter puede ser de clase o de objeto; una sola instancia es Singleton.'],
        src: 'Pavón (UCM), diap. 74' },
      { id: 'pat-46', l: 'pat6', t: 'vf', dif: 2,
        q: 'Según Pavón, una consecuencia de la fachada es que disminuye el acoplamiento entre un subsistema y sus clientes.',
        o: ['Verdadero: así se cambian componentes del subsistema sin afectar a los clientes', 'Falso: la fachada aumenta el acoplamiento porque todos dependen de ella', 'Falso: la fachada solo sirve para ahorrar memoria en el subsistema'],
        w: 'Pavón: un menor acoplamiento facilita el cambio de los componentes del subsistema sin afectar a sus clientes; además permite estructurar en capas y reduce dependencias de compilación.',
        n: [null, 'Los clientes pasan a depender de una sola clase en lugar de muchas: el acoplamiento baja.', 'El material no habla de memoria en la fachada; habla de acoplamiento, capas y portabilidad.'],
        src: 'Pavón (UCM), diap. 91' },
      { id: 'pat-47', l: 'pat6', t: 's', dif: 2,
        q: '¿Qué variante de Adapter puede adaptar una clase y todas sus subclases con un solo adaptador?',
        o: ['La de objeto, porque contiene al adaptado y le delega', 'La de clase, porque hereda de la clase adaptada', 'Las dos por igual, porque implementan la misma interfaz', 'La de clase, siempre que la clase adaptada sea final'],
        w: 'Pavón: el adaptador de objeto permite trabajar con muchos adaptados (la clase adaptada y sus subclases); el de clase no funciona cuando se quieren adaptar la clase y todas sus subclases.',
        n: [null, 'Por heredar de una clase concreta, el de clase no sirve para sus subclases.', 'Pavón marca justamente esa diferencia entre las dos variantes.', 'De una clase final no se puede heredar, así que no habría adaptador de clase.'],
        src: 'Pavón (UCM), diap. 61' },

      /* ── pat7: Composite, Decorator, Bridge ── */
      { id: 'pat-48', l: 'pat7', t: 'caso', dif: 3,
        q: 'Una cadena de farmacias organiza los productos en categorías que tienen subcategorías y productos sueltos (Perfumería → Cuidado capilar → un champú). Se necesita calcular el valor del stock de cualquier categoría sin que el código distinga entre producto y categoría. ¿Qué patrón conviene?',
        o: ['Composite', 'Decorator', 'Iterator', 'Facade'],
        w: 'Es una jerarquía todo-parte en la que simples (productos) y compuestos (categorías) se tratan igual: cada categoría suma el valor de sus hijos, sean productos o subcategorías.',
        n: [null, 'Decorator agrega responsabilidades a un objeto; acá el problema es un árbol todo-parte.', 'Iterator recorre una colección, pero no hace que producto y categoría respondan igual a la misma operación.', 'Facade simplifica el acceso a un subsistema; no modela jerarquías.'],
        src: 'Elaboración propia sobre EHU, diap. 44-47' },
      { id: 'pat-49', l: 'pat7', t: 'caso', dif: 3,
        q: 'Un sistema guarda documentos y, según el cliente, al escribirlos hay que comprimirlos, cifrarlos o agregarles una marca de agua, en cualquier combinación y a veces cifrando dos veces. Con subclases (EscritorComprimidoCifrado, EscritorCifradoConMarca…) ya hay 15 y siguen apareciendo. ¿Qué conviene?',
        o: ['Decorator: envolver el escritor con un objeto por tratamiento', 'Composite: armar un árbol de escritores que contengan escritores', 'Bridge: separar el escritor de su implementación en dos jerarquías', 'Adapter: convertir la interfaz del escritor en la de cada tratamiento'],
        w: 'Es la explosión de clases que evita Decorator: cada tratamiento es un decorador con la misma interfaz que el escritor, que hace lo suyo y le pasa el trabajo al que envuelve. Se combinan en ejecución y hasta se pueden repetir, como el doble borde de Pavón.',
        n: [null, 'Los tratamientos no son partes de un todo: el problema es agregar responsabilidades a un objeto, no representar un árbol todo-parte.', 'No hay una abstracción y una implementación que evolucionen por separado.', 'No hay interfaces incompatibles que traducir: todos escriben documentos.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 81-85' },
      { id: 'pat-50', l: 'pat7', t: 'caso', dif: 3,
        q: 'Un sistema de avisos tiene cuatro tipos de aviso y tres canales de envío, y se prevé sumar canales nuevos. Combinar todo con herencia daría una clase por cada par aviso-canal. ¿Qué conviene?',
        o: ['Bridge: cada aviso guarda un canal y le delega el envío', 'Decorator: envolver cada aviso con un decorador por canal', 'Adapter: un adaptador por canal que traduzca el aviso', 'Composite: tratar cada canal como hijo de un aviso compuesto'],
        w: 'Bridge desacopla la abstracción (el aviso) de la implementación (el canal) para que evolucionen por separado y se reduzca la proliferación de clases: 4 + 3 en lugar de 4 × 3.',
        n: [null, 'Decorator agrega responsabilidades encadenadas; no separa dos jerarquías que crecen por separado.', 'Adapter arregla incompatibilidades de clases que ya existen; acá se está diseñando desde el inicio.', 'Un canal no es parte de un aviso en un árbol todo-parte.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 62-67' },
      { id: 'pat-51', l: 'pat7', t: 'vf', dif: 2,
        q: 'Composite y Decorator compiten entre sí: si un diseño usa uno, no puede usar el otro.',
        o: ['Falso: según Pavón son complementarios y se suelen usar juntos', 'Verdadero: los dos resuelven exactamente el mismo problema', 'Verdadero: Composite usa herencia y Decorator no se puede combinar con ella'],
        w: 'Pavón: ambos se basan en la composición recursiva, pero con propósitos distintos (tratar muchos como uno, o agregar responsabilidades). Los propósitos son complementarios y se suelen usar conjuntamente.',
        n: [null, 'Pavón insiste en que la diferencia está en el propósito.', 'Los dos son de ámbito de objeto, y Pavón dice que se combinan.'],
        src: 'Pavón (UCM), diap. 94' },
      { id: 'pat-52', l: 'pat7', t: 'm', dif: 2,
        q: 'Marcá todas las desventajas que las fuentes le marcan a Composite o a Decorator.',
        o: ['Composite: es difícil restringir los tipos de hijos', 'Decorator: muchos objetos chicos, difíciles de depurar', 'Composite: seguridad frente a flexibilidad en las hojas', 'Decorator: obliga a crear una subclase por combinación', 'Composite: el cliente tiene que distinguir hojas y compuestos'],
        c: [0, 1, 2],
        w: 'Para Composite, las dos fuentes marcan la dificultad de restringir los hijos, y la EHU agrega el dilema seguridad-flexibilidad; Pavón marca para Decorator los muchos objetos chicos, difíciles de entender y depurar.',
        n: [null, null, null, 'Es al revés: Decorator evita la explosión de subclases.', 'Es al revés: la ventaja de Composite es que el cliente los trata igual.'],
        src: 'EHU, diap. 44; Pavón (UCM), diap. 79 y 85' },
      { id: 'pat-53', l: 'pat7', t: 'par', dif: 1,
        q: 'Uní cada patrón estructural con su intención.',
        o: [['Adapter', 'Convertir una interfaz en la esperada'], ['Facade', 'Simplificar el acceso a un subsistema'], ['Proxy', 'Controlar el acceso con la misma interfaz'], ['Composite', 'Tratar igual a simples y compuestos'], ['Decorator', 'Agregar responsabilidades en ejecución'], ['Bridge', 'Separar abstracción de implementación']],
        w: 'Son los seis estructurales que desarrollan las fuentes; el séptimo del GoF, Flyweight, solo aparece nombrado.',
        src: 'EHU, diap. 36-56; Pavón (UCM), diap. 56-92' },
      { id: 'pat-54', l: 'pat7', t: 's', dif: 2,
        q: '¿Por qué la EHU califica de «francamente malo» un <code>Frame</code> con los métodos <code>addButton()</code>, <code>addCheckBox()</code> y <code>addTextField()</code>?',
        o: ['Porque cada componente nuevo obliga a cambiar Frame: no es extensible', 'Porque Frame queda con una sola instancia en todo el sistema', 'Porque los botones no pueden compartir interfaz con el Frame', 'Porque Java no permite métodos cuyo nombre empiece con add'],
        w: 'Si se quisiera añadir un componente nuevo XXX, habría que cambiar Frame y añadirle addXXX: «nada extensible». Con Composite alcanza con un add() que recibe cualquier componente.',
        n: [null, 'El problema no es cuántas instancias hay, sino la extensibilidad.', 'Con Composite justamente comparten la interfaz Componente.', 'No es una restricción de Java.'],
        src: 'EHU, diap. 50' },

      /* ── pat8: Observer, Iterator, Memento ── */
      { id: 'pat-55', l: 'pat8', t: 'caso', dif: 3,
        q: 'La app de un torneo de fútbol muestra el resultado de cada partido en la tabla de posiciones, en el fixture y en la lista de goleadores. Cuando el árbitro carga un gol, las tres tienen que actualizarse, y se piensa sumar un aviso al celular de los hinchas. ¿Qué patrón conviene?',
        o: ['Observer', 'Singleton', 'Iterator', 'Proxy'],
        w: 'Es una dependencia uno a muchos: el partido (sujeto) notifica a las vistas (observadores) y cada una se actualiza. El aviso al celular sería un observador más, sin tocar el sujeto.',
        n: [null, 'Una sola instancia del partido no hace que las vistas se enteren de los cambios.', 'Iterator recorre colecciones; no avisa cambios.', 'Proxy controla el acceso a un objeto; no notifica a varios.'],
        src: 'Elaboración propia sobre EHU, diap. 58-61' },
      { id: 'pat-56', l: 'pat8', t: 'caso', dif: 3,
        q: 'Un juego educativo guarda cómo está la partida (nivel, puntaje, vidas, posición) cada vez que el jugador pasa por un punto de control, para que, si pierde, la partida vuelva a ese estado. ¿Qué patrón conviene?',
        o: ['Memento', 'Prototype', 'Observer', 'State'],
        w: 'Memento, según Pavón, captura el estado de un objeto y lo restaura posteriormente: en cada punto de control se captura el estado de la partida y, si el jugador pierde, se la restaura.',
        n: [null, 'El propósito de Prototype es crear objetos nuevos copiando un modelo, no guardar el estado de la partida en curso para devolverla a él.', 'Observer avisa cambios a otros objetos; no guarda estados anteriores.', 'State hace que el comportamiento dependa del estado actual; no guarda estados anteriores para volver a ellos.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 97' },
      { id: 'pat-57', l: 'pat8', t: 's', dif: 1,
        q: '¿Qué hace Iterator?',
        o: ['Da acceso secuencial a los elementos sin revelar cómo están guardados', 'Notifica a todos los dependientes cuando cambia un objeto', 'Encapsula una petición en un objeto para ejecutarla después', 'Coordina las interacciones entre varios objetos asociados'],
        w: 'La EHU: proporcionar una forma de acceder a los elementos de una colección de manera secuencial sin revelar su representación interna.',
        n: [null, 'Eso es Observer.', 'Eso es Command.', 'Eso es Mediator.'],
        src: 'EHU, diap. 80; Pavón (UCM), diap. 97' },
      { id: 'pat-58', l: 'pat8', t: 'vf', dif: 2,
        q: 'En Observer, para agregar una vista nueva hay que modificar el código del sujeto.',
        o: ['Falso: alcanza con una clase observadora nueva que se registre en el sujeto', 'Verdadero: el sujeto tiene que conocer la clase concreta de cada vista', 'Verdadero: cada vista nueva obliga a reescribir notifyObservers()'],
        w: 'La EHU lo muestra con el observador que escribe números en lugar de pintar: solo hay que escribir la clase nueva que implemente Observer; el sujeto no cambia.',
        n: [null, 'El sujeto solo conoce a sus observadores como Observer y les llama update().', 'notifyObservers() recorre la lista de registrados, sean cuantos sean.'],
        src: 'EHU, diap. 71-72' },
      { id: 'pat-59', l: 'pat8', t: 's', dif: 2, fuera: true,
        q: 'En la versión del GoF de Memento, ¿qué papel cumple el «cuidador» (<em>caretaker</em>)?',
        o: ['Guarda los mementos y los devuelve, sin leer ni cambiar su contenido', 'Crea el memento con una foto de su propio estado interno', 'Avisa a todos los objetos registrados cuando cambia el estado', 'Decide qué clase concreta de memento hay que crear'],
        w: 'En el GoF, el originador crea el memento y se restaura con él; el cuidador solo lo guarda y lo devuelve, sin abrirlo. Así se mantiene el encapsulamiento del originador.',
        n: [null, 'Eso lo hace el originador.', 'Eso es Observer.', 'Eso es propio de un patrón de creación, no del cuidador.'],
        src: 'Fuera del material: definición estándar (GoF)' },
      { id: 'pat-60', l: 'pat8', t: 'par', dif: 1,
        q: 'Uní cada patrón de comportamiento con su definición.',
        o: [['Observer', 'Notifica los cambios a todos los dependientes'], ['Iterator', 'Acceso secuencial a los elementos de una colección'], ['Memento', 'Captura un estado y lo restaura después'], ['Command', 'Encapsula una petición como un objeto'], ['State', 'El comportamiento depende del estado'], ['Mediator', 'Coordina las interacciones entre asociados']],
        w: 'Son las definiciones de una línea que da Pavón para los patrones de comportamiento.',
        src: 'Pavón (UCM), diap. 97-98' },
      { id: 'pat-61', l: 'pat8', t: 's', dif: 2,
        q: 'Si se mira MVC con el patrón Observer, ¿qué papel tiene el modelo?',
        o: ['Es el sujeto: avisa a las vistas cuando cambian los datos', 'Es un observador: se actualiza cuando cambia una vista', 'Es un iterador: recorre las vistas sin conocer su clase', 'Es una fachada: oculta las vistas detrás de una sola clase'],
        w: 'La EHU muestra la clase observada como «Modelo» y las observadoras como «Vistas»; Pavón anota «Observador (MVC)».',
        n: [null, 'Está invertido: las vistas observan al modelo.', 'El modelo no recorre las vistas: les avisa.', 'El modelo no simplifica el acceso a las vistas.'],
        src: 'EHU, diap. 60 y 64-65; Pavón (UCM), diap. 96' },
      { id: 'pat-62', l: 'pat8', t: 'caso', dif: 3,
        q: 'Un sistema de turnos guarda los pacientes del día en una lista y los de la semana en una tabla por fecha. El módulo que imprime el listado tiene un código distinto para recorrer cada estructura, y se va a sumar una tercera. ¿Qué conviene?',
        o: ['Iterator: que cada colección dé su iterador y el listado use solo esa interfaz', 'Composite: convertir las dos estructuras en un único árbol de pacientes', 'Observer: que cada colección le avise al listado cuando cambia', 'Memento: guardar el estado de cada colección antes de imprimirla'],
        w: 'Con Iterator, el listado depende solo de la interfaz del iterador (hay siguiente, dame el siguiente); cada colección devuelve el iterador concreto que sabe recorrerla.',
        n: [null, 'El problema no es una jerarquía todo-parte, sino recorrer colecciones distintas igual.', 'Avisar cambios no resuelve cómo recorrer.', 'Guardar estados no resuelve cómo recorrer.'],
        src: 'Elaboración propia sobre EHU, diap. 80-82' },

      /* ── pat9: Strategy y Template Method ── */
      { id: 'pat-63', l: 'pat9', t: 'caso', dif: 3,
        q: 'La app de un estacionamiento calcula la tarifa según la modalidad que elige el cliente al entrar (por hora, por estadía, nocturna, abono mensual), y el método que cobra tiene un if por cada una. La empresa inventa una modalidad nueva cada temporada. ¿Qué patrón conviene?',
        o: ['Strategy', 'Template Method', 'Observer', 'Singleton'],
        w: 'Strategy encapsula cada forma de calcular la tarifa en una clase intercambiable y elimina los condicionales: una modalidad nueva es una clase nueva, sin tocar el cobro.',
        n: [null, 'Template fija un esqueleto y deja pasos a subclases; acá cambia el cálculo entero según la modalidad y conviene elegirlo en ejecución.', 'Observer avisa cambios; no elige un algoritmo.', 'Singleton controla cuántas instancias hay; no reemplaza los if.'],
        src: 'Elaboración propia sobre EHU, diap. 75-79' },
      { id: 'pat-64', l: 'pat9', t: 'caso', dif: 3,
        q: 'Un banco procesa tres tipos de solicitud (préstamo, tarjeta, apertura de cuenta). Las tres siguen el mismo orden: validar la identidad, revisar la documentación, evaluar el riesgo y notificar al cliente. Solo cambian «revisar la documentación» y «evaluar el riesgo». ¿Qué patrón conviene?',
        o: ['Template Method', 'Strategy', 'Decorator', 'Facade'],
        w: 'El orden de los pasos es fijo y solo varían algunos: un método template en la superclase fija el esqueleto, y cada tipo de solicitud (una subclase) implementa los dos pasos que cambian.',
        n: [null, 'Strategy sirve para variar el algoritmo entero por delegación; acá el orden es fijo y solo cambian dos pasos.', 'Decorator agrega responsabilidades a un objeto; no fija un esqueleto común.', 'Facade simplifica el acceso a un subsistema; no organiza los pasos de un algoritmo.'],
        src: 'Elaboración propia sobre Pavón (UCM), diap. 99-101' },
      { id: 'pat-65', l: 'pat9', t: 'vf', dif: 2,
        q: 'Una desventaja de Strategy es que el cliente tiene que conocer las distintas estrategias para elegir la adecuada.',
        o: ['Verdadero: Pavón la marca como el inconveniente del patrón', 'Falso: el cliente nunca sabe qué estrategia se está usando', 'Falso: según las fuentes, Strategy no tiene ninguna desventaja'],
        w: 'Pavón: «como inconveniente, los clientes tienen que conocer las distintas estrategias para elegir la más apropiada».',
        n: [null, 'Es el cliente el que elige la estrategia, por ejemplo con new Cliente(new StrConcr1()).', 'Pavón le marca ese inconveniente; además, el video dice que todo patrón tiene desventajas en alguna situación.'],
        src: 'Pavón (UCM), diap. 105' },
      { id: 'pat-66', l: 'pat9', t: 's', dif: 2,
        q: '¿Por qué se dice que Template Method «invierte el control»?',
        o: ['Porque la superclase llama a los métodos que implementa la subclase', 'Porque la subclase llama a la superclase cada vez que la necesita', 'Porque el cliente decide en ejecución qué algoritmo se usa', 'Porque el objeto avisa a sus dependientes cuando cambia'],
        w: 'Pavón: da soporte a los frameworks invirtiendo el flujo de control: los métodos que nos deja implementar son llamados por el framework (el método template).',
        n: [null, 'Eso es el flujo normal, no la inversión.', 'Eso describe a Strategy.', 'Eso describe a Observer.'],
        src: 'Pavón (UCM), diap. 101' },
      { id: 'pat-67', l: 'pat9', t: 'm', dif: 2,
        q: 'Marcá todas las afirmaciones correctas sobre Strategy y Template Method.',
        o: ['Template Method usa herencia', 'Strategy usa delegación', 'Strategy permite cambiar el algoritmo en ejecución', 'Template Method varía el algoritmo entero', 'Strategy pide una subclase del contexto por algoritmo'],
        c: [0, 1, 2],
        w: 'Pavón: el método template usa herencia para variar parte de un algoritmo; la estrategia usa delegación para variar todo el algoritmo, y se puede cambiar dinámicamente (EHU).',
        n: [null, null, null, 'Template varía solo una parte: el esqueleto queda fijo.', 'Las estrategias son clases aparte; el contexto no se subclasifica.'],
        src: 'EHU, diap. 75; Pavón (UCM), diap. 106' },
      { id: 'pat-68', l: 'pat9', t: 'caso', dif: 3,
        q: 'Un equipo encuentra dos clases que exportan datos, a Excel y a CSV, con métodos casi iguales: solo difieren en cómo se escribe cada fila. Según Pavón, ¿cómo se refactoriza con Template Method?',
        o: ['Separar lo distinto en una operación nueva y llamarla desde un método template común', 'Definir una interfaz Exportador y que cada clase la implemente con su propio método', 'Hacer que una clase herede de la otra y redefina el método de exportar completo', 'Unir las dos clases en una con un if que pregunte el formato en cada fila'],
        w: 'Pavón describe la refactorización: identificar las diferencias, separarlas en operaciones nuevas y reemplazar el código diferente con un método template que llama a esas operaciones.',
        n: [null, 'Una interfaz común desacopla a quien exporta, pero cada clase sigue teniendo su propia copia del algoritmo: la duplicación queda.', 'Si la subclase redefine el método entero, el código común sigue repetido; con Template Method se redefine solo el paso que cambia.', 'Es el condicional que los patrones de comportamiento buscan evitar: cada formato nuevo obligaría a tocar ese método.'],
        src: 'Pavón (UCM), diap. 99' },

      /* ── pat10: antipatrones y atributos ── */
      { id: 'pat-69', l: 'pat10', t: 'caso', dif: 3, fuera: true,
        q: 'Una clase <code>SistemaFarmacia</code> vende, controla stock, liquida sueldos, manda correos y arma estadísticas, y todas las pantallas la llaman directamente. ¿Qué diagnóstico corresponde?',
        o: ['Baja cohesión y alto acoplamiento: hace demasiado y todos dependen de ella', 'Alta cohesión y bajo acoplamiento: concentra todo en un solo lugar fácil de ubicar', 'Alta cohesión y alto acoplamiento: hace una sola cosa pero muchos la usan', 'Baja cohesión y bajo acoplamiento: hace muchas cosas pero nadie depende de ella'],
        w: 'Mezcla tareas que no tienen que ver entre sí (cohesión baja) y todas las pantallas dependen de ella (acoplamiento alto). Es lo que la bibliografía llama Objeto Dios.',
        n: [null, 'Concentrar tareas distintas no es cohesión: la cohesión mide qué tan enfocada está la clase en una sola tarea.', 'No hace una sola cosa: hace cinco.', 'Todas las pantallas la llaman directamente: dependen de ella.'],
        src: 'Fuera del material: definiciones estándar (Pressman, independencia funcional)' },
      { id: 'pat-70', l: 'pat10', t: 'caso', dif: 3,
        q: 'Un sistema de un club tiene que poder trabajar con dos motores de base de datos distintos según la sede, y el resto del sistema no debería enterarse de cuál se usa. ¿Qué atributo de diseño se busca y qué patrón del material ayuda?',
        o: ['Portabilidad; una fachada que aísle el acceso a la base de datos', 'Testeabilidad; un Singleton que guarde la conexión de cada sede', 'Cohesión; un decorador que le agregue la segunda base a la primera', 'Escalabilidad; un iterador que recorra las dos bases de datos'],
        w: 'Funcionar en distintas plataformas es portabilidad (temas 4 y 7). Pavón dice que la fachada desacopla el subsistema de los clientes y «mejora la independencia de subsistemas y la portabilidad». Bridge o Abstract Factory también ayudarían; lo que descarta a las otras opciones es el atributo, que no corresponde.',
        n: [null, 'Ni el atributo ni el patrón corresponden: lo que se busca es que cambie la plataforma sin afectar al resto.', 'Agregar una base a la otra no aísla al resto del sistema.', 'Recorrer las dos bases no las oculta detrás de un punto de acceso único.'],
        src: 'Pavón (UCM), diap. 89; temas 4 y 7 (portabilidad)' },
      { id: 'pat-71', l: 'pat10', t: 'vf', dif: 1,
        q: 'La cohesión es uno de los atributos de diseño que definen las fuentes de la unidad al presentar los patrones.',
        o: ['Falso: no aparece en ninguna fuente; su definición es externa al material', 'Verdadero: Pavón la define al hablar de la Fachada', 'Verdadero: la EHU la define junto con la escalabilidad'],
        w: 'Del par «acoplamiento y cohesión», el material solo trae acoplamiento (Fachada: «disminuye el acoplamiento»). La cohesión no aparece; en la página está con una definición estándar marcada como fuera del material.',
        n: [null, 'Al hablar de la Fachada, Pavón habla de acoplamiento, no de cohesión.', 'La EHU nombra la escalabilidad, pero no define ninguna de las dos.'],
        src: 'EHU; Pavón (UCM); video MitoCode (revisión de las tres fuentes)' },
      { id: 'pat-72', l: 'pat10', t: 's', dif: 2,
        q: 'Según Pavón, ¿qué se reutiliza con cada cosa?',
        o: ['Patrón: diseño; armazón: diseño y código; biblioteca: código', 'Patrón: código; armazón: diseño; biblioteca: diseño y código', 'Patrón: diseño y código; armazón: código; biblioteca: diseño', 'Patrón: código; armazón: código; biblioteca: diseño'],
        w: 'Pavón: los patrones «facilitan la reutilización de diseños y arquitecturas software» (diap. 6); los armazones soportan la reutilización del diseño y del código (diap. 8 y 13); una biblioteca de clases da reutilización de código (diap. 13).',
        n: [null, 'Está invertido: los patrones no son código.', 'Un patrón es una descripción, no código; y una biblioteca reutiliza código.', 'Un patrón no es código, y un armazón reutiliza también el diseño.'],
        src: 'Pavón (UCM), diap. 6, 8 y 13' },
      { id: 'pat-73', l: 'pat10', t: 'caso', dif: 3, fuera: true,
        q: 'Un equipo quiere probar el cálculo de envíos de un comercio sin conectarse al servicio real del correo, que es lento y cobra por consulta. El cálculo recibe un objeto que cumple la interfaz <code>CalculoEnvio</code>. ¿Por qué ese diseño facilita las pruebas?',
        o: ['Porque en la prueba se le puede pasar un objeto falso que cumpla la interfaz', 'Porque la interfaz hace que el servicio del correo responda más rápido', 'Porque al usar una interfaz el cálculo ya no necesita ser probado', 'Porque la interfaz guarda una sola instancia del servicio del correo'],
        w: 'Como el cálculo depende de una interfaz y no de la clase concreta (patrones Interface y Strategy), en la prueba se le puede dar un objeto falso que responda al instante. Eso es testeabilidad, un concepto que no aparece en las fuentes.',
        n: [null, 'La interfaz no cambia la velocidad del servicio real; permite no usarlo en la prueba.', 'Todo código se prueba; la interfaz hace más fácil probarlo.', 'Una interfaz no controla cuántas instancias hay: eso es Singleton.'],
        src: 'Fuera del material: testeabilidad (definición estándar); patrones Interface y Strategy (EHU)' },
      { id: 'pat-74', l: 'pat10', t: 'm', dif: 1, fuera: true,
        q: 'Marcá todos los que son antipatrones conocidos en la bibliografía.',
        o: ['Objeto Dios (God Object)', 'Código espagueti', 'Copiar y pegar', 'Observer', 'Template Method'],
        c: [0, 1, 2],
        w: 'El material solo da el concepto (video: mala práctica, lo contrario a una solución estandarizada). Los nombres de antipatrones vienen de la bibliografía general.',
        n: [null, null, null, 'Observer es un patrón de comportamiento del GoF, no un antipatrón.', 'Template Method es un patrón de comportamiento del GoF, no un antipatrón.'],
        src: 'Fuera del material: antipatrones con nombre (bibliografía general); concepto: video MitoCode' },
      { id: 'pat-75', l: 'pat10', t: 'caso', dif: 2, fuera: true,
        q: 'El sistema de gestión de un club creció como un único bloque. El equipo decide dividirlo en subsistemas (socios, cobranzas, reservas) y que cada uno ofrezca una sola clase de entrada para los demás. ¿Qué idea de diseño aplica y qué patrón usa?',
        o: ['Descomposición en subsistemas, con una fachada por subsistema', 'Reúso de código, con un prototipo que se clona por subsistema', 'Escalabilidad, con un Singleton que concentre todo el sistema', 'Portabilidad, con un adaptador entre cada par de subsistemas'],
        w: 'Dividir el sistema en partes que se entienden y cambian por separado es descomponerlo. Pavón dice que la fachada sirve para estructurar en capas y define el punto de entrada de cada nivel.',
        n: [null, 'No se está copiando nada: se está dividiendo el sistema.', 'Concentrar todo en un objeto es lo contrario de dividir.', 'No hay plataformas distintas ni interfaces incompatibles.'],
        src: 'Pavón (UCM), diap. 89 (fachada por capa); «descomposición» no aparece con esa palabra: definición fuera del material' }
    ],

    tarjetas: [
      ['Patrón (Alexander, 1977)', 'Describe un problema que ocurre una y otra vez y el núcleo de su solución, para poder usarla un millón de veces sin hacerla nunca exactamente igual.', 'pat1'],
      ['Patrón de diseño (Gamma)', 'Descripción de clases y objetos que se comunican, adaptada para resolver un problema de diseño general en un contexto particular.', 'pat1'],
      ['Cuatro rasgos de un patrón (Pavón)', 'Es una solución a un problema en un contexto, es recurrente, enseña a adaptarlo a la variante del problema y tiene nombre.', 'pat1'],
      ['Elementos de un patrón', 'EHU: nombre, problema y solución. Pavón: nombre e intención, problema y contexto, solución (estructura y código), consecuencias y patrones relacionados.', 'pat1'],
      ['GoF', 'Gang of Four: Gamma, Helm, Johnson y Vlissides, autores de Design Patterns (1995), el catálogo de 23 patrones de diseño.', 'pat1'],
      ['Las tres categorías del GoF', 'De creación (crear e inicializar objetos), estructurales (componer clases y objetos) y de comportamiento (interacción y reparto de responsabilidades).', 'pat2'],
      ['Ámbito de clase vs. de objeto', 'De clase: herencia, fijada al compilar (Factory Method, Adapter de clase, Template Method, Interpreter). De objeto: composición de objetos en ejecución (todos los demás).', 'pat2'],
      ['Patrón de arquitectura vs. de diseño', 'Arquitectura: estructura todo el sistema (capas, cliente/servidor, MVC; referencia POSA). Diseño: estructura subsistemas y componentes (los 23 del GoF).', 'pat2'],
      ['Armazón (framework)', 'Aplicación medio acabada de un dominio que se completa por herencia; invierte el control (él llama a tu código). Reúso de diseño y código.', 'pat2'],
      ['MVC', 'Modelo (datos), Vista (pantalla) y Controlador (eventos). Patrón de arquitectura (Smalltalk, Swing); el modelo es el sujeto y las vistas, observadores.', 'pat2'],
      ['Composición vs. herencia', 'Herencia: la subclase recibe lo de la superclase, fijado al compilar. Composición: un objeto usa a otro y le delega; se cambia en ejecución y expone solo lo necesario.', 'pat3'],
      ['Delegation', 'Reutilizar una clase sin heredar: se guarda un objeto de la otra clase y se le reenvían solo los métodos que se quieren ofrecer. Sirve en lugar de la herencia múltiple.', 'pat3'],
      ['Patrón Interface', 'Declarar parámetros de un tipo interfaz para que el método sirva con cualquier clase que la implemente. Desacopla comportamiento y clase.', 'pat3'],
      ['Marker Interface', 'Interfaz vacía que marca un atributo semántico de una clase; se consulta con instanceof. Ej.: Serializable, Cloneable.', 'pat3'],
      ['Singleton', 'Asegura que una clase tenga una sola instancia y da un punto de acceso global. Constructor privado, atributo static con la instancia y getInstance() static.', 'pat4'],
      ['Singleton anticipado vs. perezoso', 'Anticipado (EHU): la instancia se crea al cargar la clase. Perezoso (Pavón): se crea la primera vez que se pide (if ejemplar == null).', 'pat4'],
      ['Object Pool', 'Variante que menciona Pavón: como Singleton, pero asegura un conjunto determinado de ejemplares en lugar de uno solo.', 'pat4'],
      ['Prototype', 'Patrón de creación: los objetos nuevos se obtienen clonando un objeto modelo (prototipo). No confundir con el modelo de prototipos del tema 2.', 'pat4'],
      ['Factory Method', 'Una clase difiere la instanciación a sus subclases, que deciden qué clase concreta crear (Pavón). Versión EHU: una clase fábrica con create(tipo).', 'pat5'],
      ['Abstract Factory', 'Interfaz para crear familias de objetos relacionados sin nombrar sus clases concretas. Cambia la familia entera de una vez; cuesta agregar productos nuevos.', 'pat5'],
      ['Builder', 'Construye un objeto complejo paso a paso: el director dirige y el builder arma las partes. Mismo proceso, distintas representaciones.', 'pat5'],
      ['Creacionales: herencia vs. composición', 'Por herencia: Factory Method (una subclase por producto). Por composición: Abstract Factory, Builder y Prototype, más flexibles pero más complejos.', 'pat5'],
      ['Adapter', 'Convierte la interfaz de una clase en la que esperan los clientes. De clase (hereda del adaptado) o de objeto (contiene al adaptado y le delega).', 'pat6'],
      ['Facade', 'Una única clase de entrada a un subsistema. Oculta sus clases, disminuye el acoplamiento con los clientes y permite capas. Suele ser Singleton.', 'pat6'],
      ['Proxy', 'Sustituto de otro objeto, con su misma interfaz, que controla el acceso a él. Introduce un nivel de indirección.', 'pat6'],
      ['Tipos de proxy', 'Remoto (objeto en otro proceso), virtual (posterga crear algo caro), de protección (derechos de acceso) y referencia inteligente (contar referencias, cargar, sincronizar).', 'pat6'],
      ['Adapter vs. Proxy vs. Facade', 'Adapter da otra interfaz; Proxy mantiene la misma y controla el acceso; Facade ofrece una interfaz nueva y más simple a un subsistema.', 'pat6'],
      ['Composite', 'Jerarquías todo-parte en las que el cliente trata igual a simples (hojas) y compuestos. El compuesto aplica la operación a cada hijo.', 'pat7'],
      ['Decorator', 'Agrega responsabilidades a un objeto en ejecución envolviéndolo con otro de la misma interfaz. Alternativa a las subclases; evita la explosión de clases.', 'pat7'],
      ['Bridge', 'Desacopla una abstracción de su implementación para que evolucionen por separado. Reduce la proliferación de clases.', 'pat7'],
      ['Adapter vs. Bridge', 'Los dos reenvían a un objeto con otra interfaz. Adapter resuelve incompatibilidades de clases que ya existen; Bridge se planifica al empezar el diseño.', 'pat7'],
      ['Observer', 'Dependencia 1 a n: cuando el sujeto cambia, notifica a sus observadores y cada uno se actualiza. Base de MVC (modelo = sujeto, vistas = observadores).', 'pat8'],
      ['Iterator', 'Recorre una colección secuencialmente sin revelar cómo está guardada. En Java: Enumeration con hasMoreElements() y nextElement().', 'pat8'],
      ['Memento', 'Captura el estado de un objeto y lo restaura posteriormente (Pavón). El material no lo desarrolla más. Fuera del material: en el GoF, su uso típico es deshacer.', 'pat8'],
      ['Command y State', 'Command encapsula una petición como un objeto. State: el comportamiento depende del estado, y el objeto parece cambiar de clase.', 'pat8'],
      ['Strategy', 'Familia de algoritmos encapsulados en clases intercambiables. Elimina condicionales y permite cambiar en ejecución; el cliente debe conocer las estrategias.', 'pat9'],
      ['Template Method', 'Esqueleto del algoritmo en la superclase; las subclases completan los pasos. Reutiliza código e invierte el control.', 'pat9'],
      ['Template Method vs. Strategy', 'Template: herencia, varía una parte del algoritmo. Strategy: delegación, varía todo el algoritmo y se puede cambiar en ejecución.', 'pat9'],
      ['Antipatrón', 'Mala práctica típica, «lo contrario a una solución estandarizada» (video de MitoCode). Las fuentes no dan ejemplos con nombre.', 'pat10'],
      ['Acoplamiento y cohesión (fuera del material)', 'Acoplamiento: cuánto depende un módulo de otros. Cohesión: qué tan enfocado está en una sola tarea. Se busca bajo acoplamiento y alta cohesión.', 'pat10'],
      ['Fachada y acoplamiento', 'Pavón: la fachada disminuye el acoplamiento entre un subsistema y sus clientes; así se cambian componentes del subsistema sin afectarlos.', 'pat10'],
      ['Testeabilidad (fuera del material)', 'Qué tan fácil es probar el software. Mejora con bajo acoplamiento e interfaces (se pasan objetos falsos); empeora con estado global, como un Singleton.', 'pat10']
    ],

    desarrollo: [
      { id: 'pat-d1', l: 'pat6',
        q: 'Adapter, Proxy y Decorator envuelven a otro objeto. Explicá en qué se diferencian por su propósito y por la interfaz que le ofrecen al cliente, y dá un ejemplo de cada uno en un sistema de turnos.',
        a: '<p>Los tres guardan una referencia a otro objeto y le pasan los pedidos, pero cada uno tiene otro propósito. El <b>Adapter</b> <b>cambia la interfaz</b>: convierte la de una clase existente en la que espera el cliente. Ej.: el sistema espera un Notificador con enviar(destino, texto) y se compra una librería con sendMessage(phone, body, priority); el adaptador implementa Notificador y traduce.</p><p>El <b>Proxy</b> <b>mantiene la misma interfaz</b> y <b>controla el acceso</b> al objeto real. Ej.: un proxy de protección sobre la Agenda que solo deja cancelar turnos a la recepción, o uno virtual que carga los estudios por imágenes recién al abrirlos.</p><p>El <b>Decorator</b> también <b>mantiene la interfaz</b>, pero <b>agrega responsabilidades</b> en ejecución. Ej.: envolver el envío de un recordatorio con un decorador que además lo registra en un historial. Pavón lo resume: el decorador añade responsabilidades, el proxy solo controla el acceso, y el adaptador da una interfaz diferente.</p>',
        k: ['Adapter cambia la interfaz para hacer encajar una clase existente', 'Proxy mantiene la misma interfaz y controla el acceso', 'Decorator mantiene la interfaz y agrega responsabilidades en ejecución', 'Los tres envuelven a otro objeto: la diferencia es el propósito', 'Un ejemplo coherente para cada uno'],
        src: 'Pavón (UCM), diap. 56-61, 68-74, 81-86 y 93-94; EHU, diap. 36-43' },
      { id: 'pat-d2', l: 'pat9',
        q: 'Explicá la diferencia entre Strategy y Template Method. Después justificá cuál usarías para calcular el costo de envío de un comercio con tres formas de envío, si el cliente puede cambiar la forma elegida hasta confirmar la compra.',
        a: '<p><b>Template Method</b> define el <b>esqueleto</b> de un algoritmo en una superclase y deja que las <b>subclases</b> completen algunos pasos: usa <b>herencia</b> para variar <b>una parte</b> del algoritmo, y el orden lo fija el método template, que llama a las subclases (inversión del control). <b>Strategy</b> encapsula cada variante del algoritmo en una clase con una interfaz común; el contexto guarda una estrategia y le <b>delega</b> el cálculo: usa <b>delegación</b> para variar <b>todo</b> el algoritmo, y la estrategia se puede <b>cambiar en ejecución</b>.</p><p>Para el envío conviene <b>Strategy</b>: las tres formas (retiro, moto, correo) se calculan de maneras completamente distintas, no comparten un esqueleto con pasos fijos, y el cliente puede cambiar de idea antes de confirmar, así que el Pedido tiene que poder reemplazar su estrategia mientras el programa corre. Además elimina los if: una forma nueva es una clase nueva. Su costo es que quien elige tiene que conocer las estrategias.</p>',
        k: ['Template Method: esqueleto fijo en la superclase, pasos en subclases (herencia)', 'Strategy: algoritmos intercambiables por delegación', 'Template varía una parte; Strategy varía todo el algoritmo', 'Elige Strategy y lo justifica por el cambio en ejecución', 'Menciona que Strategy elimina condicionales o su desventaja'],
        src: 'Pavón (UCM), diap. 99-106; EHU, diap. 75-79' },
      { id: 'pat-d3', l: 'pat10',
        q: 'Explicá qué son el acoplamiento y la cohesión con un ejemplo propio, y mostrá cómo un patrón del material (Fachada u Observer) ayuda a bajar el acoplamiento. Aclará qué parte de tu respuesta sale del material y qué parte no.',
        a: '<p>Fuera del material (definición estándar, Pressman): el <b>acoplamiento</b> mide cuánto depende un módulo de otros; la <b>cohesión</b>, qué tan enfocado está en una sola tarea. Se busca <b>acoplamiento bajo y cohesión alta</b>: así un cambio queda acotado y el código es más fácil de entender y probar. Ejemplo: una clase GestorClinica que da turnos, factura y manda correos tiene cohesión baja; si todas las pantallas la llaman, el acoplamiento es alto y tocar la facturación puede romper los turnos. Conviene separarla en Agenda, Facturacion y Notificador.</p><p>Del material: Pavón dice que la <b>Fachada</b> «disminuye el acoplamiento entre un subsistema y sus clientes», porque los clientes dependen de una sola clase y no de todas las del subsistema; así se pueden cambiar sus componentes sin afectarlos. Con Observer pasa algo parecido: el sujeto solo conoce a sus observadores como Observer, y se pueden agregar vistas sin tocarlo. La palabra cohesión no aparece en ninguna fuente.</p>',
        k: ['Define acoplamiento (dependencia entre módulos)', 'Define cohesión (enfoque en una sola tarea)', 'Se busca bajo acoplamiento y alta cohesión', 'Ejemplo propio coherente con las dos ideas', 'Explica cómo la Fachada (u Observer) baja el acoplamiento', 'Distingue lo que dice el material de las definiciones externas'],
        src: 'Pavón (UCM), diap. 89-92; EHU, diap. 58-72; fuera del material: Pressman (independencia funcional)' },
      { id: 'pat-d4', l: 'pat4',
        q: 'Explicá cómo se implementa un Singleton y por qué hace falta cada pieza. Compará la versión de la EHU con la de Pavón y decí en qué caso elegirías cada una.',
        a: '<p>Singleton asegura que una clase tenga <b>una sola instancia</b> y da un <b>punto de acceso global</b>. Tiene tres piezas: el <b>constructor privado</b>, para que nadie de afuera pueda hacer new; un <b>atributo estático</b> que guarda la única instancia; y un <b>método estático</b> (getInstance) que la devuelve, estático porque se llama sobre la clase cuando todavía no se tiene ningún objeto. Una variable global no alcanza: da acceso, pero no garantiza una sola instancia.</p><p>La EHU crea la instancia <b>al cargar la clase</b> (anticipada) y declara la clase <b>final</b>, para que ninguna subclase clonable saque copias. Pavón la crea <b>la primera vez que se pide</b> (perezosa) y usa un constructor <b>protected</b>, porque considera una ventaja heredar el Singleton para configurar el ejemplar. Elegiría la perezosa si crear la instancia es caro y puede no usarse (una conexión a la base que a veces nadie abre); la anticipada con final, si la instancia siempre se usa y quiero asegurar que nadie la herede.</p>',
        k: ['Intención: una sola instancia y acceso global', 'Constructor privado: impide el new desde afuera', 'Atributo y método estáticos, y por qué el método es estático', 'EHU: anticipada y final; Pavón: perezosa y heredable (protected)', 'Criterio de elección justificado para cada versión'],
        src: 'EHU, diap. 24-28; Pavón (UCM), diap. 46-51' },
      { id: 'pat-d5', l: 'pat5',
        q: 'A partir del problema que plantea la EHU (un if repetido para crear objetos), explicá qué resuelve Factory Method y en qué se diferencia la versión de la EHU de la de Pavón. Cerrá comparándolo con Abstract Factory.',
        a: '<p>La EHU parte de varios programas que crean objetos con el mismo <b>if</b> («si el tipo es 1, A\'; si no, A\'\'»). Si aparece un tipo nuevo, hay que tocar todos. Un método estático en la superclase obliga a recompilar las subclases. La solución es <b>separar la clase que crea</b> de la jerarquía de objetos: una clase <b>CFactory</b> con <b>create(tipo)</b> concentra el if, y la aplicación ya no hace new. Un tipo nuevo toca solo la fábrica: creación centralizada, escalabilidad y un cliente que no conoce las clases concretas.</p><p>Pavón da la versión del GoF: una clase <b>difiere la instanciación a sus subclases</b>, que <b>redefinen</b> el método factoría (MiProcesadorTextos redefine crearDocumento()). La versión de la EHU coincide con lo que Pavón llama método factoría <b>parametrizado</b>. Factory Method decide <b>una clase</b> por vez y usa herencia; <b>Abstract Factory</b> crea <b>familias</b> de objetos relacionados con un objeto fábrica (composición), y permite cambiar la familia entera de una vez, aunque le cuesta sumar productos nuevos.</p>',
        k: ['Problema: el if de creación repetido en varios clientes', 'Solución EHU: clase fábrica con create(tipo); un tipo nuevo toca solo la fábrica', 'Versión de Pavón: las subclases redefinen el método factoría', 'La de la EHU es la variante parametrizada', 'Diferencia con Abstract Factory: una clase vs. familias, herencia vs. composición'],
        src: 'EHU, diap. 29-34; Pavón (UCM), diap. 24-37 y 52' },
      { id: 'pat-d6', l: 'pat1',
        q: '¿Qué significa que los patrones estén «orientados al cambio»? Explicalo con dos patrones del material que permitan agregar algo nuevo sin modificar lo que ya funciona, y relacionalo con la idea de antipatrón.',
        a: '<p>Pavón dice que el software cambia y que, para anticiparse a los cambios en los requisitos, hay que diseñar pensando en <b>qué aspectos pueden cambiar</b>; los patrones están <b>orientados al cambio</b> porque organizan el diseño para que esos cambios toquen la menor cantidad posible de código. El video muestra el lado opuesto: los problemas aparecen cuando el software evoluciona y nadie lo diseñó pensando en eso.</p><p>Dos ejemplos. Con <b>Observer</b>, agregar una vista nueva de los datos es escribir una clase observadora que se registre en el sujeto: el sujeto y las otras vistas no cambian (la EHU lo muestra con el observador que escribe números). Con <b>Strategy</b>, una forma nueva de calcular algo es una clase estrategia más, y el contexto no se toca, porque no hay if que elijan el algoritmo. Un <b>antipatrón</b>, según el video, es lo contrario de una solución estandarizada: por ejemplo, el método con un if por caso o el Frame con un addX() por componente (EHU), donde cada novedad obliga a modificar lo que ya funcionaba.</p>',
        k: ['Diseñar pensando en qué puede cambiar (Pavón)', 'Ejemplo correcto de Observer (nueva vista sin tocar el sujeto)', 'Ejemplo correcto de otro patrón (Strategy, Factory Method, Composite…)', 'Antipatrón: lo contrario de una solución estandarizada (video)', 'Relaciona el mal diseño con tener que modificar lo que ya funciona'],
        src: 'Pavón (UCM), diap. 3 y 8; EHU, diap. 50, 71-72 y 75-79; video MitoCode' }
    ],

    casos: [
      { id: 'pat-k1', t: 'Cadena de farmacias', l: 'pat6',
        esc: '<p><b>Farmacias del Litoral</b> tiene 35 sucursales y quiere renovar su sistema. Cada venta genera un comprobante con <b>numeración correlativa única</b> para toda la cadena, que lleva un componente del servidor central. Los cobros con tarjeta pasan por una <b>pasarela de pagos</b> comprada a un proveedor: su clase tiene el método <code>processPayment(cents, currency)</code> y no se puede modificar, mientras que el sistema trabaja con la interfaz <code>MedioDePago</code> y su método <code>cobrar(monto)</code>.</p><p>Las <b>recetas</b> se guardan escaneadas en alta resolución y la ficha de un cliente puede tener decenas, aunque casi siempre se consulta la última. Solo un <b>farmacéutico</b> puede marcar una receta como dispensada. El <b>stock</b> de cada producto se ve en el mostrador, en el depósito y en la tienda web, y las tres vistas tienen que actualizarse con cada venta. Por último, cada <b>obra social</b> tiene su propia regla de descuento, y todos los meses se firma convenio con alguna nueva.</p>',
        src: 'Elaboración propia sobre EHU y Pavón (UCM)',
        preguntas: [
          { id: 'pat-k1-1', l: 'pat4', t: 'caso', dif: 3,
            q: '¿Qué patrón conviene para el componente que lleva la numeración correlativa de los comprobantes?',
            o: ['Singleton', 'Prototype', 'Observer', 'Facade'],
            w: 'La numeración es un recurso que hay que gestionar de forma centralizada: si hubiera dos numeradores, se repetirían números. Singleton garantiza una sola instancia con un punto de acceso global.',
            n: [null, 'Prototype produce copias de un modelo: habría varios numeradores.', 'Observer avisa cambios; no controla cuántas instancias hay.', 'Facade simplifica un subsistema; no garantiza una instancia única (aunque suele implementarse como Singleton).'],
            src: 'EHU, diap. 24; Pavón (UCM), diap. 46' },
          { id: 'pat-k1-2', l: 'pat6', t: 'caso', dif: 3,
            q: '¿Qué patrón permite usar la pasarela de pagos desde el sistema sin modificar ninguno de los dos?',
            o: ['Adapter', 'Proxy', 'Bridge', 'Decorator'],
            w: 'El sistema espera MedioDePago.cobrar(monto) y la pasarela ofrece processPayment(cents, currency): un adaptador implementa MedioDePago, guarda la pasarela y traduce la llamada (incluso pasando el monto a centavos).',
            n: [null, 'Un proxy mantiene la interfaz de la pasarela, que es justo la que el sistema no usa.', 'Bridge se planifica desde el inicio para separar abstracción e implementación; acá hay que encajar una clase que ya existe.', 'Decorator agrega responsabilidades sin cambiar la interfaz.'],
            src: 'EHU, diap. 36-39; Pavón (UCM), diap. 56-61 y 93' },
          { id: 'pat-k1-3', l: 'pat6', t: 'caso', dif: 3,
            q: 'Teniendo en cuenta cómo se guardan y se consultan las recetas, ¿qué conviene para que abrir la ficha de un cliente sea rápido?',
            o: ['Un proxy virtual por receta que cargue la imagen recién al abrirla', 'Un proxy remoto que oculte en qué servidor están las recetas', 'Un iterador que recorra las recetas sin saber cómo se guardan', 'Una fachada que reúna todas las recetas detrás de una clase'],
            w: 'El proxy virtual posterga la creación de objetos caros hasta que se necesitan, como las imágenes de un documento en el ejemplo de Pavón. La ficha muestra los proxies y solo se carga la receta que se abre.',
            n: [null, 'El problema no es dónde están las recetas, sino el costo de cargarlas todas de entrada.', 'Recorrer de otra manera no evita cargar las imágenes.', 'Una fachada simplifica el acceso, pero no posterga la carga.'],
            src: 'Pavón (UCM), diap. 68-72' },
          { id: 'pat-k1-4', l: 'pat6', t: 'caso', dif: 3,
            q: '¿Qué tipo de proxy resuelve la regla de que solo un farmacéutico pueda marcar una receta como dispensada?',
            o: ['De protección', 'Virtual', 'Remoto', 'Referencia inteligente'],
            w: 'El proxy de protección controla el acceso al objeto original según derechos distintos: deja consultar a todos y dispensar solo al farmacéutico, con la misma interfaz que la receta.',
            n: [null, 'El virtual posterga la creación de objetos caros; no controla permisos.', 'El remoto representa un objeto que está en otro proceso.', 'La referencia inteligente hace tareas extra (contar referencias, cargar, sincronizar), no controla derechos.'],
            src: 'Pavón (UCM), diap. 70' },
          { id: 'pat-k1-5', l: 'pat8', t: 'caso', dif: 3,
            q: '¿Cómo conviene mantener sincronizadas las tres vistas del stock (mostrador, depósito y web)?',
            o: ['Observer: el stock avisa y cada vista se actualiza', 'Iterator: cada vista recorre el stock cuando quiere', 'Singleton: una sola vista del stock para toda la cadena', 'Composite: las tres vistas forman un árbol de stock'],
            w: 'Es el caso de las varias vistas sincronizadas de los mismos datos: el stock es el sujeto, las vistas son observadores, y cada venta dispara la notificación.',
            n: [null, 'Si cada vista recorre cuando quiere, puede mostrar datos viejos; nadie le avisa del cambio.', 'El escenario necesita tres vistas distintas, no una.', 'Las vistas no son partes de un todo: son presentaciones distintas de los mismos datos.'],
            src: 'EHU, diap. 58-61' },
          { id: 'pat-k1-6', l: 'pat9', t: 'caso', dif: 3,
            q: '¿Qué patrón conviene para los descuentos por obra social, sabiendo que todos los meses se suma una?',
            o: ['Strategy: una clase por regla de descuento, elegida según la obra social', 'Template Method: una subclase de Venta por obra social con el orden fijo', 'Decorator: envolver cada venta con todos los descuentos que existen', 'Abstract Factory: una familia de objetos distinta por cada obra social'],
            w: 'Cada regla es un algoritmo distinto e intercambiable: Strategy elimina los condicionales y una obra social nueva es una clase nueva, sin tocar el cobro.',
            n: [null, 'Haría falta una subclase de Venta por obra social, y la regla se elige por cliente, en ejecución.', 'A cada venta le corresponde un solo descuento, el de su obra social, no todos.', 'No hay familias de objetos que tengan que ir juntos: hay una regla de cálculo por obra social.'],
            src: 'EHU, diap. 75-79; Pavón (UCM), diap. 102-106' },
          { id: 'pat-k1-7', l: 'pat2', t: 'm', dif: 3,
            q: 'Marcá todas las necesidades del escenario que se resuelven con un patrón estructural.',
            o: ['Usar la pasarela de pagos sin modificarla', 'Postergar la carga de las recetas escaneadas', 'Que solo el farmacéutico dispense una receta', 'Que la numeración de comprobantes sea única', 'Que las tres vistas del stock se actualicen', 'Aplicar el descuento de cada obra social'],
            c: [0, 1, 2],
            w: 'La pasarela se resuelve con Adapter y las recetas con Proxy (virtual para la carga, de protección para dispensar): los dos son estructurales, porque tratan de cómo se componen y se conectan los objetos.',
            n: [null, null, null, 'Se resuelve con Singleton, que es de creación: controla cuántas instancias se crean.', 'Se resuelve con Observer, que es de comportamiento: organiza la comunicación entre objetos.', 'Se resuelve con Strategy, que es de comportamiento: encapsula algoritmos intercambiables.'],
            src: 'EHU, diap. 9 (tabla GoF)' }
        ] },
      { id: 'pat-k2', t: 'Club deportivo', l: 'pat8',
        esc: '<p>El <b>Club Atlético Río Grande</b> tiene 4.000 socios y quiere ordenar su sistema. Hoy todo está en una sola clase enorme, <code>GestorClub</code>, que cobra cuotas, reserva canchas, manda correos y arma estadísticas; cada pantalla la llama directamente y cualquier cambio rompe algo en otro lado.</p><p>El club tiene <b>actividades</b> (fútbol, natación, tenis…) cuyas fichas comparten casi todo: sede, reglamento, seguro y materiales; para cada actividad nueva hoy se completan veinte campos a mano. El <b>menú</b> del sistema tiene opciones y submenús anidados, y se quieren agregar opciones sin tocar el código que lo dibuja. La <b>cuota</b> de un socio parte de un valor base y suma recargos combinables (pileta, casillero, estacionamiento), que se repiten si alguien tiene dos casilleros. Hay tres <b>reportes</b> mensuales que siguen el mismo orden (abrir el período, juntar los datos, calcular los totales, armar el PDF) y difieren en dos pasos. Al <b>editar la ficha</b> de un socio, la secretaría quiere poder volver al estado anterior si se equivoca.</p>',
        src: 'Elaboración propia sobre EHU y Pavón (UCM)',
        preguntas: [
          { id: 'pat-k2-1', l: 'pat10', t: 'caso', dif: 3, fuera: true,
            q: '¿Qué conviene hacer con <code>GestorClub</code>?',
            o: ['Dividirlo en clases enfocadas (cuotas, reservas, avisos, estadísticas) con una fachada', 'Convertirlo en un Singleton para que haya una sola instancia de GestorClub', 'Ponerle una fachada adelante, sin dividirlo, para que las pantallas no lo llamen', 'Clonarlo para que cada pantalla trabaje con su propia copia de GestorClub'],
            w: 'GestorClub tiene baja cohesión (hace cuatro cosas distintas) y alto acoplamiento (todas las pantallas dependen de él). Separarlo sube la cohesión; una fachada entre las pantallas y las clases nuevas disminuye el acoplamiento, como dice Pavón.',
            n: [null, 'Una sola instancia no cambia que haga de todo ni que todos dependan de él.', 'GestorClub ya es un único punto de entrada: una fachada delante de una sola clase no cambia que haga de todo (cohesión baja) ni que cada cambio interno siga rompiendo otras partes.', 'Copiarlo multiplica el problema: cada copia sigue haciendo de todo.'],
            src: 'Pavón (UCM), diap. 89-91; fuera del material: cohesión y acoplamiento (Pressman)' },
          { id: 'pat-k2-2', l: 'pat4', t: 'caso', dif: 3,
            q: '¿Qué patrón ahorra completar a mano los veinte campos de cada actividad nueva?',
            o: ['Prototype', 'Singleton', 'Builder', 'Iterator'],
            w: 'Las fichas comparten casi todo: se guarda una ficha modelo ya completa y cada actividad nueva se obtiene clonándola y cambiando solo lo distinto.',
            n: [null, 'Cada actividad necesita su propia ficha, no una compartida.', 'Builder arma un objeto complejo paso a paso con distintas representaciones; acá se trata de copiar un modelo ya armado.', 'Iterator recorre colecciones; no crea fichas.'],
            src: 'Pavón (UCM), diap. 23, 36 y 52' },
          { id: 'pat-k2-3', l: 'pat7', t: 'caso', dif: 3,
            q: '¿Qué patrón conviene para el menú del sistema?',
            o: ['Composite', 'Decorator', 'Bridge', 'Observer'],
            w: 'El menú es una jerarquía todo-parte: las opciones son hojas y los submenús, compuestos que contienen más ítems. Con una interfaz común, el código que dibuja los trata igual y se agregan opciones sin tocarlo.',
            n: [null, 'Decorator agrega responsabilidades a un objeto; no modela una jerarquía de ítems.', 'Bridge separa abstracción e implementación; no hay dos jerarquías que crezcan por separado.', 'Observer avisa cambios; no resuelve la estructura del menú.'],
            src: 'EHU, diap. 44-49' },
          { id: 'pat-k2-4', l: 'pat7', t: 'caso', dif: 3,
            q: '¿Cómo conviene calcular la cuota con sus recargos combinables?',
            o: ['Decorator: envolver la cuota base con un objeto por recargo', 'Composite: armar un árbol de cuotas que contengan otras cuotas', 'Template Method: una subclase de Cuota por cada combinación', 'Singleton: una única cuota con todos los recargos incluidos'],
            w: 'Cada recargo es un decorador con la misma interfaz que la cuota, que suma lo suyo. Se combinan en ejecución, se pueden repetir (dos casilleros) y se evita la explosión de subclases.',
            n: [null, 'Los recargos no son partes de un todo: agregan algo a un mismo objeto.', 'Una subclase por combinación es justo la explosión de clases que se quiere evitar.', 'Cada socio tiene su propia combinación de recargos.'],
            src: 'Pavón (UCM), diap. 81-85' },
          { id: 'pat-k2-5', l: 'pat9', t: 'caso', dif: 3,
            q: '¿Qué patrón conviene para los tres reportes mensuales?',
            o: ['Template Method', 'Strategy', 'Builder', 'Facade'],
            w: 'Los tres siguen el mismo orden y difieren en dos pasos: el método template fija el esqueleto en la superclase y cada reporte implementa los pasos que cambian.',
            n: [null, 'Strategy varía el algoritmo entero por delegación; acá el orden es fijo y varían dos pasos.', 'Builder varía la representación de un objeto complejo; acá los tres reportes salen en PDF y lo que cambia son pasos del proceso.', 'Facade simplifica un subsistema; no organiza los pasos de un algoritmo.'],
            src: 'Pavón (UCM), diap. 99-101 y 106' },
          { id: 'pat-k2-6', l: 'pat8', t: 'caso', dif: 3,
            q: '¿Qué patrón responde al pedido de la secretaría de volver al estado anterior de la ficha?',
            o: ['Memento', 'Observer', 'Prototype', 'State'],
            w: 'Memento captura el estado de un objeto y lo restaura posteriormente (Pavón): antes de editar se guarda el estado de la ficha y, si hay un error, se la restaura.',
            n: [null, 'Observer avisa cambios a otros objetos; no guarda estados anteriores.', 'El propósito de Prototype es crear objetos nuevos copiando un modelo, no guardar el estado de una ficha existente para volver a él.', 'State hace que el comportamiento dependa del estado; no guarda estados para restaurarlos.'],
            src: 'Pavón (UCM), diap. 97' }
        ] }
    ]
  });

})();
