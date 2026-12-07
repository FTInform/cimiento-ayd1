/* Tema 4 · Ingeniería de requerimientos
   Fuentes: clase (pptx), apunte de cátedra, Sommerville cap. 5 (diapositivas, 6.ª ed.),
   tesis LEL cap. 2, plantilla IEEE 830-1998, EcuRed y 00_RESUMEN_GENERAL.md (sección 4). */
TEMA({
  id: 'ir', n: 4, t: 'Ingeniería de requerimientos',
  c: 'Tipos de requisitos, proceso, elicitación, ERS (IEEE 830)',
  pp: 'La <b>ingeniería de requerimientos (IR)</b> es el proceso de descubrir, documentar y mantener los requisitos de un sistema: qué tiene que hacer y con qué restricciones. Su resultado es la <b>ERS</b>, el documento que sirve de acuerdo entre el cliente y los desarrolladores.',

  lecciones: [

    /* ───────────────────────── ir1 ───────────────────────── */
    {
      id: 'ir1',
      t: 'Qué es un requisito y qué es la IR',
      min: 5,
      pp: 'Un <b>requisito</b> es una condición o capacidad que el sistema tiene que tener: algo que tiene que hacer o una restricción que tiene que respetar. La <b>ingeniería de requisitos (IR)</b> es el proceso de descubrirlos, documentarlos y mantenerlos de forma ordenada.',
      obj: [
        'Definir requisito e ingeniería de requisitos en una frase.',
        'Reconocer las tres acepciones de «requisito» del IEEE.',
        'Explicar con un ejemplo para qué sirve la IR.'
      ],
      html: `
${def('<p><b>Un requisito es</b> una condición o capacidad que el sistema tiene que tener. Puede ser algo que el sistema <b>hace</b> («permitirá reservar una cancha») o una <b>restricción</b> que respeta («responderá en menos de 2 segundos»).</p>')}
${ojo('«Requisito» y «requerimiento» son <b>sinónimos</b>: el material usa las dos palabras. En estas lecciones decimos «requisito».')}
${ej('Un club quiere una app para sus socios. Algunos requisitos: «El socio podrá reservar una cancha hasta 48 horas antes», «La app mostrará la deuda de cada socio» y «La app no mostrará el teléfono de otros socios» (esto último lo exige la ley de datos personales).')}
<h3>Las tres acepciones de «requisito» (IEEE)</h3>
<p>El glosario de ingeniería de software del <b>IEEE</b> (la organización que publica estándares como el 830, que vas a ver en la lección 7) le da a la palabra tres acepciones, es decir, tres sentidos:</p>
${tabla(['Acepción', 'Qué es', 'En la app del club'], [
  ['1. Necesidad del <b>usuario</b>', 'Condición o capacidad que necesita un usuario para resolver un problema o lograr un objetivo.', 'El socio necesita reservar cancha sin tener que llamar por teléfono.'],
  ['2. Exigencia <b>formal</b> al sistema', 'Condición o capacidad que el sistema tiene que tener para cumplir un <b>contrato, un estándar</b> u otro documento formal.', 'La ley obliga a no mostrar datos personales de otros socios.'],
  ['3. El <b>documento</b>', 'La <b>representación escrita</b> de una condición o capacidad como las de 1 o 2.', 'La frase «La app no mostrará el teléfono de otros socios», escrita en el documento de requisitos.']
])}
${pensa('Una ley obliga a que el sistema no muestre ciertos datos personales, aunque ningún usuario lo haya pedido. ¿Es un requisito de todos modos? ¿Qué acepción lo cubre?', 'Sí. La <b>segunda</b> acepción incluye lo que el sistema tiene que cumplir por un contrato, un estándar u otro documento formal, como una ley. No hace falta que lo pida un usuario.')}
${ojo('En la práctica, la palabra no se usa siempre igual: a veces es una declaración <b>abstracta</b>, general, de un servicio («el sistema permitirá reservar») y a veces una <b>restricción</b> concreta del sistema. Por eso después se separan <b>tipos</b> (lección 2) y <b>niveles de detalle</b> (lección 4).')}
<h3>Qué es la ingeniería de requisitos (IR)</h3>
${def('<p><b>La ingeniería de requisitos (IR) es</b> el proceso de <b>descubrir, documentar y mantener</b> los requisitos de un sistema de forma <b>sistemática y repetible</b>, es decir, con pasos ordenados que se pueden volver a aplicar en otro proyecto. Su meta es una <b>especificación correcta y completa</b>: el documento que le comunica al desarrollador lo que necesita el cliente.</p>')}
<p>Dicho simple: antes de diseñar o programar hay que saber <b>qué</b> tiene que hacer el sistema. La IR se ocupa de eso y lo deja por escrito, como un <b>acuerdo</b> entre el cliente y los desarrolladores.</p>
${pensa('¿Por qué la definición dice <b>mantener</b> y no solo descubrir y documentar los requisitos?', 'Porque los requisitos cambian durante el proyecto: cambia el ambiente y cambia lo que cliente y desarrollador entienden del problema. Si la IR terminara al escribirlos, el documento quedaría viejo enseguida.')}
<h3>Para qué sirve: seis beneficios</h3>
${tabla(['Beneficio', 'Por qué'], [
  ['<b>Gestión estructurada</b> del proyecto', 'Cada actividad tiene pasos organizados.'],
  ['<b>Mejores estimaciones</b>', 'Da un punto de partida para calcular costos, tiempos y recursos, y así predecir el cronograma.'],
  ['<b>Menos costos y retrasos</b>', 'Corregir un error que no se detectó a tiempo es muy caro, sobre todo si viene de la especificación.'],
  ['<b>Más calidad</b>', 'La calidad del software tiene que ver con cumplir sus requisitos: funcionalidad, facilidad de uso, confiabilidad, desempeño.'],
  ['<b>Mejor comunicación</b> entre equipos', 'La especificación es un <b>consenso</b> entre clientes y desarrolladores.'],
  ['<b>Menos rechazos</b> de los usuarios', 'El cliente revisa sus requisitos y participa durante todo el proyecto.']
])}
${ej('En la app del club, si nadie aclaró que las canchas se reservan «hasta 48 horas antes» y eso se descubre con la app ya instalada, hay que rehacer diseño, código y pruebas. Si se detectaba al escribir los requisitos, alcanzaba con corregir una línea del documento.')}
${pensa('Si un error de requisitos cuesta más cuanto más tarde se descubre, ¿cuándo conviene revisarlos con más cuidado? ¿Qué beneficio de la IR lo justifica?', 'Al especificarlos, antes de diseñar y programar: ahí corregir es cambiar una línea; después obliga a rehacer diseño, código y pruebas. Es el beneficio «menos costos y retrasos».')}
${extra(`<p><b>Otras definiciones de IR</b> que trae el material. Cada una subraya algo distinto:</p>
${tabla(['Fuente', 'Qué subraya'], [
  ['Zave', 'Rama de la ingeniería de software que establece los <b>objetivos, funciones y restricciones</b> de los sistemas, y cómo se relacionan, para lograr especificaciones precisas.'],
  ['Boehm', 'Disciplina para desarrollar una especificación <b>completa, consistente y no ambigua</b>, base de acuerdos entre todas las partes.'],
  ['Loucopoulos', 'Trabajo sistemático, con un proceso <b>iterativo y cooperativo</b> de análisis del problema, que documenta los resultados y prueba que el conocimiento obtenido sea exacto.'],
  ['Leite', 'Proceso en el que se <b>intercambian puntos de vista</b> para recopilar y modelar lo que va a hacer el sistema. Su producto es un modelo del que sale el documento de requisitos.'],
  ['Cátedra', 'Proceso de desarrollar una especificación de software: principios, métodos, técnicas y herramientas para <b>descubrir, documentar y mantener</b> requisitos de forma sistemática y repetible. Es la definición que usamos arriba.'],
  ['Tesis LEL', 'Proceso de <b>recopilar, analizar y verificar</b> las necesidades del cliente, con la meta de entregar una especificación <b>correcta y completa</b>.'],
  ['Sommerville', 'Proceso de <b>descubrir, analizar, documentar y verificar</b> los servicios y restricciones del sistema. Para él, los requisitos son las <b>descripciones de los servicios</b> que el sistema debe dar.']
])}
<p><b>Por qué cuesta:</b> entender el problema que hay detrás de los requisitos puede ser muy difícil, sobre todo cuando el sistema es nuevo.</p>`)}
`,
      mem: [
        'Requisito (= requerimiento) = condición o capacidad que el sistema tiene que tener.',
        'IEEE: necesidad del usuario · exigencia de un contrato o estándar · su versión escrita.',
        'IR = descubrir + documentar + mantener requisitos, de forma sistemática y repetible.',
        'Error de requisitos: cuanto más tarde se descubre, más caro.',
        'Beneficios: orden · estimaciones · menos costos · calidad · comunicación · menos rechazos.'
      ],
      src: 'Apunte de cátedra · Clase de IR · Tesis LEL, cap. 2 · Sommerville, cap. 5',
      chk: [
        { id: 'ir1-c1', t: 's', q: '¿Cuál es la tercera acepción de <b>requisito</b> según el IEEE?',
          o: ['La representación documentada de una condición o capacidad',
              'La descripción abstracta del diseño que guía la implementación',
              'La restricción que la organización impone al proceso de desarrollo',
              'El servicio que el usuario describe con sus propias palabras'],
          w: 'La tercera acepción del IEEE es la representación en forma de documento de una condición o capacidad como las de las acepciones 1 (usuario) o 2 (contrato o estándar).',
          n: [null, 'Eso es la especificación del diseño del software, un nivel que menciona Sommerville.', 'Eso describe un requisito no funcional organizacional, no una acepción del IEEE.', 'Se parece a la primera acepción (necesidad del usuario), no a la tercera.'],
          src: 'Apunte de cátedra' },
        { id: 'ir1-c2', t: 'vf', q: 'La IR solo se ocupa de descubrir los requisitos al comienzo del proyecto.',
          o: ['Falso: además de descubrirlos, hay que documentarlos y mantenerlos',
              'Verdadero: una vez descubiertos, los requisitos pasan al equipo de diseño',
              'Verdadero: documentar y mantener requisitos es tarea de la etapa de pruebas'],
          w: 'La IR trata de descubrir, documentar y mantener los requisitos, de forma sistemática y repetible.',
          n: [null, 'La IR no termina al descubrir: el documento de requisitos se escribe y se mantiene.', 'La documentación y el mantenimiento de requisitos forman parte de la propia IR.'],
          src: 'Apunte de cátedra' },
        { id: 'ir1-c3', t: 's', q: '¿Qué beneficio de la IR se apoya en que corregir tarde un error de especificación es muy caro?',
          o: ['Disminuye los costos y retrasos del proyecto',
              'Mejora la comunicación entre los equipos',
              'Evita el rechazo de los usuarios finales',
              'Permite gestionar las necesidades en forma estructurada'],
          w: 'El apunte justifica «disminuye costos y retrasos» con que reparar errores no descubiertos a tiempo, sobre todo los de especificación, es sumamente caro.',
          n: [null, 'Ese beneficio se justifica con el consenso entre cliente y desarrolladores.', 'Ese beneficio se justifica con la participación del cliente durante todo el proyecto.', 'Ese beneficio se justifica con que cada actividad tiene pasos organizados.'],
          src: 'Apunte de cátedra' }
      ]
    },

    /* ───────────────────────── ir2 ───────────────────────── */
    {
      id: 'ir2',
      t: 'Funcionales, no funcionales y del dominio',
      min: 7,
      pp: 'Un requisito <b>funcional</b> es un servicio que el sistema tiene que dar: dice <b>qué hace</b>. Uno <b>no funcional</b> es una restricción o una propiedad del sistema entero (rapidez, fiabilidad, seguridad), y uno <b>del dominio</b> sale del rubro donde se usa el sistema y puede ser de cualquiera de los dos tipos.',
      obj: [
        'Distinguir requisitos funcionales, no funcionales y del dominio en ejemplos.',
        'Detectar si a un conjunto de funcionales le falta completitud o consistencia.',
        'Explicar por qué un no funcional puede ser más crítico que un funcional.'
      ],
      html: `
${def('<p><b>Un requisito funcional es</b> la descripción de un <b>servicio</b> que da el sistema y de cómo <b>reacciona</b> en ciertas situaciones. Responde a «¿qué tiene que hacer el sistema?».</p>')}
${ej('App de un gimnasio: «El socio podrá reservar un lugar en una clase», «El sistema avisará cuando la cuota esté por vencer» y «Si la clase está llena, el sistema ofrecerá anotarse en lista de espera».')}
<p>El conjunto de requisitos funcionales tiene que ser:</p>
${tabla(['Propiedad', 'Qué significa', 'Cómo falla'], [
  ['<b>Completo</b> (completitud o compleción)', 'Están definidos <b>todos</b> los servicios que pidió el usuario.', 'Nadie escribió cómo se cancela una reserva.'],
  ['<b>Consistente</b>', 'Los requisitos <b>no se contradicen</b> entre sí.', 'Uno dice que cancela solo el encargado y otro, que cancela cualquier empleado.']
])}
${pensa('Un requisito dice que solo el encargado puede anular una venta y otro, que cualquier cajero puede hacerlo. ¿Falla la completitud o la consistencia?', 'La consistencia: hay dos definiciones que se contradicen. La completitud fallaría si faltara definir algún servicio que pidió el usuario.')}
<h3>Requisitos no funcionales</h3>
${def('<p><b>Un requisito no funcional es</b> una <b>restricción</b> sobre los servicios del sistema o una <b>propiedad del sistema entero</b>: rapidez, fiabilidad, espacio de almacenamiento, seguridad. No dice <em>qué</em> hace el sistema, sino <em>con qué condiciones</em> lo hace.</p>')}
<p>Por eso se dice que tratan de <b>propiedades emergentes</b>: propiedades que tiene el sistema como un todo y no una función suelta (como la emergencia que viste en TGS). La fiabilidad o el tiempo de respuesta no están en una pantalla puntual: son de todo el sistema.</p>
${ej('En la app del gimnasio: «La reserva se confirmará en menos de 3 segundos», «Los datos de los socios se guardarán cifrados» y «La app no se caerá más de una vez por mes».')}
${clave('Los no funcionales suelen ser <b>más críticos</b> que un funcional aislado: si falta una función, el resto sigue sirviendo; si falla un no funcional, el sistema entero puede quedar <b>inutilizable</b>.')}
${pensa('Dá un ejemplo de un sistema que hace todo lo que tiene que hacer pero igual resulta inútil por un requisito no funcional.', 'El cobro de un supermercado que registra bien cada venta pero tarda un minuto por producto: cumple los funcionales, pero el tiempo de respuesta lo vuelve inutilizable en la caja.')}
<p>Algunos no funcionales ni siquiera hablan del software: <b>restringen el proceso</b> de desarrollo (por ejemplo, «se seguirá el estándar de proceso de la empresa»). Salen del presupuesto, de las políticas de la organización, de la necesidad de <b>operar junto con otros sistemas</b> (interoperar) o de leyes y reglamentos. La clasificación completa está en la lección siguiente.</p>
<p>El apunte de cátedra los agrupa de forma más simple, en tres categorías:</p>
${tabla(['Categoría (apunte)', 'Qué fija', 'Ejemplo'], [
  ['<b>Rendimiento</b>', '<b>Tiempo de respuesta</b> (cuánto tarda en responder) y <b>rendimiento</b> (cuántas solicitudes puede atender).', 'Atenderá 200 reservas por minuto.'],
  ['<b>Seguridad</b>', 'Proteger los datos del acceso no autorizado: <b>autenticación, autorización y cifrado</b>.', 'Solo el socio, con su clave, verá sus pagos.'],
  ['<b>Calidad</b>', 'El nivel de calidad exigido, con cuatro medidas: <b>conformidad, usabilidad, confiabilidad y mantenibilidad</b>.', 'Un socio nuevo podrá reservar sin ayuda.']
])}
<h3>Requisitos del dominio</h3>
${def('<p><b>Un requisito del dominio es</b> uno que sale del <b>área de aplicación</b> del sistema (el rubro: bibliotecas, bancos, salud), no de lo que pide un usuario puntual. Puede ser <b>funcional o no funcional</b>.</p>')}
${ej('Sistema para bibliotecas: «Habrá una interfaz de usuario estándar para todas las bases de datos, basada en el estándar <b>Z39.50</b>» (restringe la interfaz). «Por <b>derechos de autor</b>, ciertos documentos se borrarán apenas lleguen; según el usuario, se imprimirán en el lugar o en la impresora de red» (funcional: es un servicio).')}
${pensa('Si un requisito del dominio puede ser funcional o no funcional, ¿es realmente un «tercer tipo»? ¿Qué indica entonces?', '«Del dominio» indica <b>de dónde sale</b> el requisito (el área de aplicación), no qué describe. Borrar ciertos documentos apenas llegan es un servicio; respetar el estándar Z39.50 restringe la interfaz.')}
<h3>Los tres, lado a lado</h3>
${tabla(['Tipo', 'Pregunta que responde', 'Ejemplo'], [
  ['Funcional', '¿Qué servicio da y cómo reacciona?', 'El sistema permitirá registrar un préstamo.'],
  ['No funcional', '¿Con qué restricción o propiedad?', 'La consulta responderá en menos de 2 segundos.'],
  ['Del dominio', '¿Qué impone el rubro?', 'La interfaz respetará el estándar Z39.50.']
])}
${ojo('La frontera entre tipos <b>no siempre es clara</b>. El apunte de cátedra pone entre los funcionales cosas como plataformas, colores y fuentes o <b>plazos de finalización</b>; con la clasificación de Sommerville (lección 3), un plazo de entrega es un no funcional <b>organizacional</b>. En un examen, aclará con qué criterio clasificás.')}
${extra(`<p><b>Funcionales según el apunte:</b> se suelen dividir en <b>reglas de negocio</b> (declaraciones de alto nivel de lo que el sistema debe hacer) y <b>casos de uso</b> (descripciones más detalladas de cómo debe funcionar el sistema).</p>
<p><b>Más detalle de las categorías del apunte:</b> los de rendimiento son críticos en sistemas interactivos; los de seguridad a veces fijan un nivel de protección (confidencial, alto secreto); los de calidad pueden indicar cómo medirla (densidad de defectos, satisfacción del cliente).</p>
<p><b>Sommerville</b> da como ejemplos de no funcionales las restricciones de tiempo, las del proceso de desarrollo y los estándares. Dice que los del dominio reflejan las características del dominio más que las necesidades de un usuario, y advierte que la distinción entre tipos no es tan clara como sugieren las definiciones.</p>`)}
`,
      mem: [
        'Funcional = qué servicio da el sistema y cómo reacciona.',
        'Funcionales: completos (está todo lo pedido) y consistentes (nada se contradice).',
        'No funcional = restricción o propiedad del sistema entero (emergente). Si falla, puede inutilizar todo.',
        'Apunte: no funcionales de rendimiento · seguridad · calidad.',
        'Del dominio = sale del rubro; puede ser funcional o no funcional (biblioteca: Z39.50).'
      ],
      src: 'Sommerville, cap. 5 · Apunte de cátedra',
      chk: [
        { id: 'ir2-c1', t: 'caso', q: 'En un sistema de un supermercado se pide: «El sistema deberá permitir al cajero anular una venta ya registrada». ¿Qué tipo de requisito es?',
          o: ['Funcional: describe un servicio que el sistema debe dar',
              'No funcional: fija una restricción sobre ese servicio',
              'Del dominio: lo impone un estándar del rubro comercial'],
          w: 'Anular una venta es un servicio concreto del sistema: dice qué tiene que hacer. Eso es un requisito funcional.',
          n: [null, 'No restringe nada (ni tiempo, ni plataforma, ni estándar): describe una función.', 'No surge de un estándar o característica del dominio, sino de lo que pide el usuario.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir2-c2', t: 'vf', q: 'Los requisitos del dominio son siempre no funcionales.',
          o: ['Falso: pueden ser funcionales o no funcionales',
              'Verdadero: siempre restringen cómo se presta un servicio',
              'Verdadero: describen propiedades emergentes del dominio'],
          w: 'Sommerville dice que los requisitos del dominio reflejan características del área de aplicación y que pueden ser funcionales o no funcionales.',
          n: [null, 'Pueden describir servicios (por ejemplo, borrar ciertos documentos al llegar).', 'Las propiedades emergentes caracterizan a los no funcionales, no a los del dominio.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir2-c3', t: 's', q: 'Que estén definidos <b>todos</b> los servicios solicitados por el usuario es la…',
          o: ['completitud de los requisitos funcionales',
              'consistencia de los requisitos funcionales',
              'trazabilidad de los requisitos funcionales',
              'verificabilidad de los requisitos funcionales'],
          w: 'Sommerville llama compleción o completitud a que todos los servicios pedidos estén definidos; la consistencia es que no haya definiciones contradictorias.',
          n: [null, 'La consistencia significa que no haya contradicciones entre requisitos.', 'La trazabilidad es conocer el origen y el destino de cada requisito.', 'La verificabilidad es poder comprobar que el sistema cumple el requisito.'],
          src: 'Sommerville, cap. 5' }
      ]
    },

    /* ───────────────────────── ir3 ───────────────────────── */
    {
      id: 'ir3',
      t: 'Clasificación de los no funcionales y cómo medirlos',
      min: 7,
      pp: 'Los no funcionales se dividen en tres grupos según <b>quién los impone</b> (es la clasificación de Sommerville): <b>del producto</b>, <b>organizacionales</b> y <b>externos</b>. Además, un no funcional sirve solo si es <b>verificable</b>, es decir, si tiene una medida que se puede comprobar.',
      obj: [
        'Clasificar un no funcional como del producto, organizacional o externo.',
        'Convertir una meta vaga en un requisito verificable con una métrica.'
      ],
      html: `
${def('<p>Los requisitos no funcionales se clasifican según <b>quién los impone</b>: el comportamiento del <b>producto</b>, las políticas de la <b>organización</b> o factores <b>externos</b>. Es la clasificación de <b>Sommerville</b>, la que se usa en las preguntas «¿qué tipo de requisito es…?».</p>', 'La clasificación')}
${tabla(['Grupo', 'Qué es', 'Subtipos', 'Ejemplo'], [
  ['<b>Del producto</b>', 'Fijan cómo se tiene que <b>comportar el producto</b>.', '<b>Eficiencia</b>: desempeño (rapidez) y espacio (memoria) · <b>fiabilidad</b>: cuántas fallas se aceptan · <b>portabilidad</b>: correr en distintas plataformas · <b>usabilidad</b>: facilidad de uso.', '«Funcionará con 2 GB de memoria.»'],
  ['<b>Organizacionales</b>', 'Salen de las <b>políticas y procedimientos</b> de la empresa cliente o de la desarrolladora.', '<b>Entrega</b>: plazos y qué se entrega · <b>implementación</b>: lenguaje y herramientas · <b>estándares</b>: el proceso de desarrollo a seguir.', '«Por política de la empresa, se usarán solo herramientas de licencia libre.»'],
  ['<b>Externos</b>', 'Vienen de <b>afuera</b> del sistema y de su proceso de desarrollo.', '<b>Interoperabilidad</b>: operar junto con otros sistemas · <b>éticos</b> · <b>legislativos</b>: privacidad, seguridad.', '«Cumplirá la ley de protección de datos personales.»']
])}
${parcial('Para clasificar un no funcional, preguntate <b>quién lo impone</b>: <ul><li>¿describe cómo se comporta el producto (rapidez, memoria, fallas, plataformas, facilidad de uso)? → <b>del producto</b>;</li><li>¿sale de una política de la empresa cliente o desarrolladora (fecha de entrega, lenguaje o herramienta, estándar de proceso)? → <b>organizacional</b>;</li><li>¿viene de afuera (una ley, la ética, otro sistema con el que hay que operar)? → <b>externo</b>.</li></ul>')}
${pensa('«Se programará en el lenguaje que usa el área de sistemas del cliente» y «Correrá en Windows y en Linux». Los dos hablan de tecnología: ¿por qué no van en el mismo grupo?', 'El primero sale de una política de la organización sobre cómo construirlo (organizacional, de implementación). El segundo fija cómo se comporta el producto en distintas plataformas (del producto, de portabilidad). Decide quién lo impone, no el tema.')}
${ojo('La <b>seguridad</b> cambia de lugar según la fuente: Sommerville la pone entre los <b>externos legislativos</b> (junto con la privacidad); el apunte de cátedra la trata como una <b>categoría propia</b> (autenticación, autorización, cifrado); la ERS del IEEE 830 la pone en <b>3.5 Atributos del sistema</b>. Fijate qué fuente pide la pregunta.')}
<h3>Meta no es lo mismo que requisito verificable</h3>
${def('<p><b>Una meta es</b> una intención general del cliente («que sea fácil de usar»). <b>Un requisito verificable es</b> uno que tiene una <b>medida</b> que se puede comprobar con una prueba.</p>')}
${tabla(['Meta (así no sirve)', 'Requisito verificable'], [
  ['«El sistema tiene que ser rápido.»', '«Responderá cada consulta en menos de 2 segundos.»'],
  ['«Será fácil de usar para los controladores y minimizará sus errores.»', '«Después de una capacitación de <b>dos horas</b>, los controladores podrán usar todas las funciones y no cometerán más de <b>dos errores por día</b>.» (ejemplo de Sommerville)']
])}
<p>Para poner esas medidas hay <b>métricas</b> para cada propiedad:</p>
${tabla(['Propiedad', 'Cómo se mide'], [
  ['Rapidez', 'Transacciones procesadas por segundo · tiempo de respuesta al usuario y a eventos · tiempo de actualización de la pantalla.'],
  ['Tamaño', 'Kilobytes (KB).'],
  ['Fiabilidad', 'Tiempo promedio entre fallas · probabilidad de no disponibilidad · tasa de ocurrencia de fallas · disponibilidad.'],
  ['Robustez', 'Tiempo de reinicio después de una falla · porcentaje de eventos que provocan fallas · probabilidad de corrupción (daño) de los datos después de una falla.'],
  ['Portabilidad', 'Porcentaje de declaraciones (instrucciones del código) que dependen del sistema objetivo · número de sistemas objetivo.']
])}
${pensa('Reescribí la meta «el sistema casi no tiene que fallar» como requisito verificable, usando una métrica de la tabla.', 'Por ejemplo: «El tiempo promedio entre fallas será de al menos 30 días» (fiabilidad). Lo que importa es que tenga un valor que se pueda medir en una prueba.')}
<h3>Lo que pasa en la práctica</h3>
<ul>
<li>A los clientes <b>les cuesta traducir sus metas</b> en números.</li>
<li>Los no funcionales a menudo <b>chocan entre sí</b> y se mezclan con los funcionales.</li>
</ul>
${pensa('Si a los clientes les cuesta traducir sus metas en números, ¿quién hace ese trabajo y cómo?', 'El analista, junto con el cliente: parte de la meta, elige una métrica que la represente y propone valores concretos para que el cliente los acepte o los ajuste.')}
${extra(`<p><b>Ejemplos originales de Sommerville:</b> del producto, «la comunicación entre el entorno APSE y el usuario se podrá expresar con el conjunto de caracteres de Ada»; organizacional, «el proceso de desarrollo y los documentos a entregar deberán apegarse al proceso y a los productos definidos» (un estándar); externo, «el sistema no revelará a sus operadores información personal de los clientes, salvo su nombre y número de referencia» (privacidad).</p>
<p><b>Dentro de los del producto</b>, los de desempeño fijan la rapidez de ejecución y cuánta memoria se necesita, y los de fiabilidad fijan la tasa de fallas aceptable.</p>
<p><b>En el documento</b>, los no funcionales se escriben separados de los funcionales (aunque se pueden poner juntos para ver cómo se relacionan). Los que tratan de propiedades emergentes conviene <b>resaltarlos</b>.</p>
<p><b>Seguridad en el IEEE 830:</b> además de 3.5, las «consideraciones acerca de la seguridad» aparecen entre las restricciones de 2.4.</p>`)}
`,
      mem: [
        'Del producto = cómo se comporta: eficiencia (desempeño + espacio), fiabilidad, portabilidad, usabilidad.',
        'Organizacionales = políticas de la empresa: entrega, implementación, estándares.',
        'Externos = vienen de afuera: interoperabilidad, éticos, legislativos (privacidad, seguridad).',
        'Meta + medida = requisito verificable (2 h de capacitación → máx. 2 errores por día).',
        'Fiabilidad → tiempo promedio entre fallas, disponibilidad. Robustez → tiempo de reinicio.'
      ],
      src: 'Sommerville, cap. 5',
      chk: [
        { id: 'ir3-c1', t: 'caso', q: 'Un cliente pide: «El sistema deberá poder ejecutarse en Windows y en Linux». Según la clasificación de no funcionales de Sommerville, ¿de qué tipo es?',
          o: ['Del producto, de portabilidad',
              'Organizacional, de implementación',
              'Externo, de interoperabilidad'],
          w: 'Fija cómo se comporta el producto respecto de las plataformas donde corre: es un requisito del producto de portabilidad (una métrica es el número de sistemas objetivo). Ojo: el apunte de cátedra pone las plataformas entre los funcionales; por eso la pregunta aclara que usa la clasificación de Sommerville.',
          n: [null, 'Sería organizacional si saliera de una política interna sobre cómo construirlo, no de dónde debe correr.', 'La interoperabilidad trata de operar junto con otros sistemas, no de correr en varias plataformas.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir3-c2', t: 's', q: '¿Cuál de estos es un requisito no funcional <b>organizacional</b> según Sommerville?',
          o: ['El desarrollo deberá seguir el estándar de proceso de la empresa',
              'El sistema no mostrará a los operadores datos personales de clientes',
              'El sistema deberá procesar al menos 50 transacciones por segundo',
              'El sistema intercambiará datos con el sistema que ya usa el banco'],
          w: 'Los organizacionales derivan de políticas y procedimientos de la organización; seguir un estándar de proceso es el ejemplo que da Sommerville.',
          n: [null, 'Es externo (legislativo, privacidad): es el ejemplo de externo de Sommerville.', 'Es del producto (eficiencia, desempeño).', 'Es externo, de interoperabilidad.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir3-c3', t: 'vf', q: '«El sistema deberá ser fácil de usar» es un requisito no funcional verificable.',
          o: ['Falso: es una meta; para verificarla hay que fijar una medida',
              'Verdadero: la usabilidad es un no funcional del producto',
              'Verdadero: se verifica preguntándole al usuario si le gusta'],
          w: 'Sommerville lo presenta como una meta. Se vuelve verificable al decir, por ejemplo, que tras 2 h de capacitación no se cometen más de 2 errores por día.',
          n: [null, 'Que la usabilidad sea un no funcional del producto no hace verificable esta redacción vaga.', 'Una opinión no es una medida objetiva; hace falta una métrica.'],
          src: 'Sommerville, cap. 5' }
      ]
    },

    /* ───────────────────────── ir4 ───────────────────────── */
    {
      id: 'ir4',
      t: 'Requisitos del usuario y del sistema',
      min: 6,
      pp: 'Los <b>requisitos del usuario</b> son la versión simple, en lenguaje natural, de lo que tiene que hacer el sistema, para que la entienda alguien sin formación técnica. Los <b>requisitos del sistema</b> son la versión detallada y precisa de esos mismos servicios: sirven de <b>contrato</b> y de punto de partida para diseñar.',
      obj: [
        'Diferenciar requisitos del usuario, del sistema y especificación del diseño.',
        'Detectar problemas de redacción (ambigüedad, conjunción) y corregirlos.',
        'Explicar por qué para licitar conviene escribir las necesidades en forma general.'
      ],
      html: `
${def('<p>Un mismo requisito se escribe con distinto <b>nivel de detalle</b> según quién lo va a leer:</p><ul><li><b>Un requisito del usuario es</b> una declaración <b>general (abstracta, de alto nivel)</b>, en lenguaje natural y con diagramas simples, de un servicio o una restricción. Sin detalles técnicos.</li><li><b>Un requisito del sistema es</b> la versión <b>detallada y precisa</b> del anterior. Sirve de <b>contrato</b> entre quien compra el sistema y quien lo desarrolla.</li></ul>')}
${ej('Biblioteca. <b>Del usuario</b>: «El sistema permitirá registrar préstamos de libros». <b>Del sistema</b>: «1.1 El bibliotecario ingresará el número de socio y el código del ejemplar. 1.2 El sistema rechazará el préstamo si el socio tiene préstamos vencidos. 1.3 El préstamo vencerá a los 14 días».')}
<p>Hay un tercer nivel, que ya es el comienzo del diseño: la <b>especificación del diseño</b>, una descripción abstracta de cómo se va a construir el software, base para el diseño y la implementación detallados.</p>
${tabla(['Nivel', 'Cómo se escribe', 'Para qué sirve', 'Quién lo lee'], [
  ['<b>Del usuario</b>', 'Lenguaje natural, tablas y diagramas simples. Sin diseño.', 'Que el cliente entienda y acuerde qué se va a hacer.', 'Administradores del cliente y del contratista, usuarios finales (y también ingenieros clientes y arquitectos).'],
  ['<b>Del sistema</b>', 'Detallado, preciso y numerado.', 'Contrato entre comprador y desarrollador; punto de partida del diseño.', 'Usuarios finales, ingenieros clientes, arquitectos y desarrolladores.'],
  ['<b>Especificación del diseño</b>', 'Descripción abstracta del diseño.', 'Base para el diseño y la implementación detallados.', 'Arquitectos y desarrolladores (quizás ingenieros clientes).']
])}
${clave('Los <b>administradores</b> (del cliente y del contratista) leen los requisitos del usuario, pero <b>no</b> los del sistema. Los <b>desarrolladores</b> leen los del sistema y la especificación del diseño, pero <b>no</b> los del usuario.')}
${pensa('¿Por qué tiene sentido que los administradores del cliente no lean los requisitos del sistema?', 'Porque son detallados y técnicos. A un administrador le interesa qué servicios va a dar el sistema y con qué restricciones, y eso ya lo dicen los requisitos del usuario en lenguaje natural.')}
${ojo('Muchos problemas de la IR vienen de <b>no separar bien</b> estos niveles.')}
<h3>Cómo escribir los requisitos del usuario</h3>
<p>Se escriben para alguien <b>sin conocimiento técnico</b>: lenguaje natural, tablas, formularios y diagramas simples, <b>sin detalles de diseño</b> ni notaciones formales. El lenguaje natural trae tres problemas:</p>
${tabla(['Problema', 'Qué es', 'Ejemplo'], [
  ['<b>Ambigüedad</b>', 'Una frase admite varias lecturas.', '«El sistema avisará a tiempo.» ¿Cuándo es a tiempo?'],
  ['<b>Conjunción de requerimientos</b>', 'Varios requisitos mezclados en una sola frase.', '«Registrará el pedido, avisará al depósito y emitirá la factura.»'],
  ['<b>Demasiada información</b>', 'Detalles que sobran: cuesta entenderlo y le quita al desarrollador libertad para proponer soluciones nuevas.', 'Indicar en qué tabla de la base de datos se guarda cada dato.']
])}
<p>Cuatro pautas para evitar malentendidos:</p>
<ol>
<li>Usar un <b>formato estándar</b> para todos los requisitos (reduce olvidos y facilita revisarlos).</li>
<li>Usar el lenguaje de forma <b>consistente</b>: distinguir siempre lo obligatorio de lo deseable.</li>
<li><b>Resaltar</b> (negrita o cursiva) las partes clave.</li>
<li><b>Evitar la jerga</b> informática (los términos propios del rubro son inevitables).</li>
</ol>
${pensa('«El sistema deberá registrar el pedido, avisar al depósito y emitir la factura». ¿Qué problema ves y cómo lo corregirías?', 'Es una conjunción de requerimientos: tres requisitos en una sola frase. Conviene separarlos en tres, cada uno con su número, para poder verificarlos y cambiarlos por separado.')}
<h3>Cómo son los requisitos del sistema</h3>
<p>Son la <b>versión ampliada</b> de los del usuario: describen con detalle los mismos servicios. Tienen que ser <b>completos y consistentes</b>, porque son el <b>punto de partida</b> de los ingenieros para diseñar. Dos dificultades: cuesta <b>no meter diseño</b> (cómo se arma por dentro, cómo se conecta con otros subsistemas) y el lenguaje natural sigue siendo ambiguo. Por eso a veces se usan otras notaciones (lección 7).</p>
<h3>Dos documentos y un contrato</h3>
<p>Si una empresa quiere contratar un desarrollo, primero escribe sus necesidades de forma <b>general (abstracta)</b>, para que <b>varios contratistas puedan licitar</b> con soluciones distintas. Cuando elige uno, ese contratista escribe la versión <b>detallada</b> para que el cliente entienda y valide qué va a hacer el software.</p>
${pensa('¿Qué pasaría si la empresa licitara directamente con requisitos del sistema muy detallados?', 'Les quitaría a los contratistas la libertad de proponer soluciones distintas: todos tendrían que ofrecer lo mismo. Por eso primero se definen las necesidades en forma general y el detalle se escribe después de elegir al contratista.')}
${extra(`<p><b>Lectores completos según Sommerville.</b> Requisitos del usuario: administradores clientes, usuarios finales, ingenieros clientes, administradores contratistas, arquitectos del sistema. Requisitos del sistema: usuarios finales, ingenieros clientes, arquitectos del sistema, desarrolladores del software. Especificación del diseño: ingenieros clientes (quizás), arquitectos del sistema, desarrolladores del software.</p>
<p><b>Otros nombres:</b> a los requisitos del sistema a veces se los llama <b>especificación funcional</b>. Sommerville llama a los dos documentos (el general y el detallado) «documento de requerimientos para el sistema». El apunte de cátedra llama a los del sistema la «versión ampliada» de los del usuario.</p>
<p><b>Ejemplos de Sommerville</b> (un editor de diagramas). Requisito del usuario: «El editor deberá proporcionar un recurso para agregar a su diseño nodos de un tipo específico», con la secuencia de pasos del usuario y un <em>fundamento</em> (el usuario es quien mejor decide dónde ubicar un nodo). Requisitos del sistema, numerados: «1.1 Al usuario se le proveerán recursos para definir el tipo de archivos externos. 1.2 Cada tipo de archivo externo tendrá una herramienta asociada que será aplicada al archivo. 1.3 Cada tipo se representará con un ícono específico en la pantalla».</p>`)}
`,
      mem: [
        'Del usuario = general (abstracto), lenguaje natural, sin diseño, para no técnicos.',
        'Del sistema = versión detallada y precisa → contrato + punto de partida del diseño.',
        'Especificación del diseño = descripción abstracta del diseño → base para implementar.',
        'Administradores: solo los del usuario. Desarrolladores: los del sistema y el diseño.',
        'Pautas: formato estándar · lenguaje consistente · resaltar · sin jerga técnica.'
      ],
      src: 'Sommerville, cap. 5 · Apunte de cátedra',
      chk: [
        { id: 'ir4-c1', t: 's', q: '¿Qué nivel de requisitos funciona como <b>contrato</b> entre el comprador del sistema y el desarrollador?',
          o: ['Los requisitos del sistema',
              'Los requisitos del usuario',
              'Los requisitos del dominio',
              'La especificación del diseño'],
          w: 'Sommerville dice que el documento de requisitos del sistema (especificación funcional) debe ser preciso y sirve como contrato entre comprador y desarrollador.',
          n: [null, 'Los del usuario son abstractos y en lenguaje natural: no alcanzan como contrato.', 'Los del dominio son un tipo de requisito, no un nivel de detalle.', 'La especificación del diseño es la base para implementar, no el contrato.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir4-c2', t: 'vf', q: 'Los requisitos del usuario deben incluir detalles del diseño para que el desarrollador no tenga dudas.',
          o: ['Falso: van sin detalles de diseño, para lectores no técnicos',
              'Verdadero: así se evita la ambigüedad del lenguaje natural',
              'Verdadero: los desarrolladores son sus principales lectores'],
          w: 'Los requisitos del usuario se escriben para gente sin formación técnica, sin detalles de diseño; demasiada información además limita la libertad del desarrollador.',
          n: [null, 'La ambigüedad se combate con pautas o notaciones, no metiendo diseño en los requisitos del usuario.', 'Según Sommerville, los desarrolladores no figuran entre los lectores de los requisitos del usuario.'],
          src: 'Sommerville, cap. 5 · Apunte de cátedra' },
        { id: 'ir4-c3', t: 'caso', q: 'En un documento aparece: «1.2 Cada tipo de archivo externo tendrá una herramienta asociada que será aplicada al archivo». ¿A qué nivel corresponde?',
          o: ['Requisito del sistema: es una descripción detallada y numerada',
              'Requisito del usuario: está redactado en lenguaje natural común',
              'Especificación del diseño: describe cómo se implementa el servicio'],
          w: 'Es uno de los ejemplos de Sommerville de especificación de requisitos del sistema: detalla con precisión un servicio, numerado dentro de una lista.',
          n: [null, 'Estar en lenguaje natural no lo hace de usuario: es el detalle de un requisito más general.', 'No dice cómo se construye (estructura interna), sino qué debe ofrecer el sistema.'],
          src: 'Sommerville, cap. 5' }
      ]
    },

    /* ───────────────────────── ir5 ───────────────────────── */
    {
      id: 'ir5',
      t: 'El proceso de IR: actividades',
      min: 6,
      pp: 'El proceso de IR son cuatro actividades que se repiten en ciclos: <b>extracción</b> (descubrir los requisitos), <b>análisis</b> (estudiarlos y discutirlos), <b>especificación</b> (escribirlos) y <b>validación</b> (comprobar con el equipo y con el cliente que estén bien).',
      obj: [
        'Ordenar y explicar las cuatro actividades de la IR.',
        'Distinguir el análisis de la especificación.',
        'Explicar por qué cuesta especificar requisitos.'
      ],
      html: `
${def('<p><b>El proceso de IR es</b> el camino que lleva de las <b>ideas vagas</b> del cliente a un documento de requisitos <b>acordado</b>. La cátedra lo ordena en cuatro actividades: <b>extracción → análisis → especificación → validación</b>.</p>')}
${ojo('<b>Extracción</b>, <b>elicitación</b> y <b>captura</b> de requisitos son lo mismo: la actividad de descubrirlos. El material usa las tres palabras.')}
${tabla(['Actividad', 'Qué se hace', 'En la app del club'], [
  ['1. <b>Extracción</b>', '<b>Descubrir</b> los requisitos con clientes y usuarios. Es el <b>comienzo de cada ciclo</b>.', 'Entrevistar al tesorero y a varios socios.'],
  ['2. <b>Análisis</b>', 'Sobre un <b>bosquejo</b> del documento: leer e investigar los requisitos, intercambiar ideas en el equipo, <b>resaltar problemas</b>, buscar alternativas y reunirse con el cliente para discutirlos.', 'Notar que dos pedidos chocan y llevarle opciones a la comisión.'],
  ['3. <b>Especificación</b>', '<b>Documentar</b> lo acordado con el nivel de detalle adecuado: es el «<b>pasar en limpio</b>» del análisis. En la práctica se hace junto con él.', 'Escribir el documento de requisitos.'],
  ['4. <b>Validación</b>', 'Etapa final: comprobar que el documento describa el sistema al menos de forma aceptable, es decir, que sea <b>consistente y completo</b>.', 'Revisar el documento con la comisión del club.']
])}
${clave('La validación es un control <b>interno</b> (el equipo revisa su propio trabajo) y <b>externo</b> (se revisa con el cliente).')}
${pensa('En la práctica el análisis y la especificación se hacen juntos. Entonces, ¿en qué se diferencian?', 'El análisis <b>estudia</b> los requisitos: los investiga, resalta problemas, busca alternativas y los discute con el cliente. La especificación <b>escribe</b> lo ya acordado con el detalle adecuado: es el «pasar en limpio» del análisis.')}
<p>Las actividades forman un <b>ciclo</b>: si en la validación aparece algo que nadie relevó, se vuelve a empezar por la extracción.</p>
${ojo('Para la cátedra la validación es la <b>etapa final</b>. Loucopoulos propone validar <b>en paralelo</b> con las otras actividades, también sobre los resultados intermedios. No se contradicen del todo: siempre hay una validación final, pero conviene validar antes, cuando corregir es más barato.')}
${pensa('¿Qué riesgo corrés si validás los requisitos solo al final, cuando el documento ya está terminado?', 'Que un error de una etapa temprana se arrastre a todo el documento y haya que rehacer mucho. Validar también lo intermedio lo detecta antes, cuando corregirlo es más barato.')}
<h3>Por qué cuesta especificar</h3>
<p>Hay que traducir ideas vagas en funciones y restricciones concretas, hablando con muchas personas que se expresan distinto y tienen necesidades propias. Además, cliente y desarrollador usan <b>palabras distintas</b> y miran el problema desde lugares distintos. Cinco factores lo hacen difícil:</p>
<ol>
<li>Poca calidad en la <b>comunicación</b>.</li>
<li>Técnicas o herramientas <b>no adecuadas</b>.</li>
<li>Tendencia a <b>recortar el tiempo</b> del análisis.</li>
<li><b>No considerar alternativas</b> antes de especificar.</li>
<li>Los requisitos <b>cambian</b>, porque cambian el ambiente y lo que entienden las dos partes.</li>
</ol>
${pensa('¿Cuál de estos cinco factores ataca directamente usar el vocabulario del cliente? ¿Por qué?', 'La poca calidad en la comunicación: si analista y cliente usan los mismos términos (los del cliente), hay menos malentendidos y el cliente puede validar lo que se escribió.')}
${extra(`<p><b>Otros procesos del material.</b> No existe un proceso ideal de IR: cada autor ordena las actividades a su manera.</p>
<p><b>Pressman</b> identifica cinco tareas en el análisis de requisitos: <b>reconocimiento del problema</b> (estudiar las especificaciones y el plan del proyecto; reconocer el problema como lo ve el usuario) → <b>evaluación y síntesis</b> (flujo y estructura de la información, funciones, interfaz, restricciones de diseño) → <b>modelización</b> (modelos del sistema que sirven de base al diseño y a la especificación) → <b>especificación</b> (una representación del software) → <b>revisión</b> (criterios de validación y revisión del cliente, que puede traer cambios en funciones, plan y estimaciones).</p>
<p><b>Loucopoulos</b> pide considerar tres aspectos: <b>comprender</b> el problema, <b>describirlo formalmente</b> y <b>obtener un acuerdo</b> sobre su naturaleza. De ahí salen tres etapas: <b>elicitación</b> (ganar conocimiento relevante del problema; un problema es «la diferencia entre las cosas como se perciben y las cosas como se desean», según Gause y Weinberg) → <b>especificación</b> (un <b>contrato</b> entre usuarios y desarrolladores que define el comportamiento deseado, y propiedades como desempeño o confiabilidad, <b>sin decir cómo</b> se logrará) → <b>validación</b> (certifica que el modelo coincide con las intenciones de clientes y usuarios; ocurre <b>en paralelo</b> con las otras dos y se aplica también a los <b>modelos intermedios</b>, cada vez que entra una pieza nueva de información o se integran varias en un todo).</p>
<p><b>Método CORE</b> (<em>Controlled Requirements Expression</em>): primero define el problema y después lo divide en <b>puntos de vista</b>. Tiene siete etapas, y la salida de cada una alimenta a la siguiente: definición del problema → estructuración de puntos de vista → colección tabular → estructuración de datos → modelado individual de puntos de vista → modelado combinado → análisis de restricciones (desempeño, seguridad).</p>
<p><b>Otras ideas:</b> Booch señala la <b>complejidad del dominio</b> como fuente de problemas. Cuando es difícil especificar temprano, se pueden usar <b>prototipos</b>: un modelo que se puede ejecutar y a partir del cual se refinan los requisitos. Para la especificación, el apunte menciona técnicas o estándares como UML.</p>`)}
`,
      mem: [
        'Extracción → análisis → especificación → validación (y otra vuelta si falta algo).',
        'Extracción = elicitación = captura: descubrir requisitos.',
        'Análisis = estudiar y discutir. Especificación = pasar en limpio lo acordado.',
        'Validación = consistente y completo; control interno (equipo) + externo (cliente).',
        'Cuesta por: comunicación · técnicas · poco tiempo · sin alternativas · cambios.'
      ],
      src: 'Apunte de cátedra · Clase de IR · Tesis LEL, cap. 2',
      chk: [
        { id: 'ir5-c1', t: 'ord', q: 'Ordená las actividades de la IR, de la primera a la última.',
          o: ['Extracción', 'Análisis', 'Especificación', 'Validación'],
          w: 'La extracción abre cada ciclo, el análisis trabaja sobre el bosquejo, la especificación pasa en limpio lo acordado y la validación es la etapa final.',
          src: 'Apunte de cátedra' },
        { id: 'ir5-c2', t: 'caso', q: 'El equipo ya discutió los requisitos con el cliente y llegó a un acuerdo. Ahora los documenta con el nivel de detalle adecuado, «pasando en limpio» lo trabajado. ¿En qué actividad de la IR está?',
          o: ['Especificación', 'Validación', 'Extracción', 'Análisis'],
          w: 'La especificación documenta los requisitos acordados con el nivel de detalle adecuado; el apunte la llama el «pasar en limpio» del análisis.',
          n: [null, 'La validación viene después: verifica que el documento sea consistente y completo.', 'La extracción descubre los requisitos; acá ya están acordados.', 'El análisis es la discusión previa (problemas, alternativas, reuniones); acá ya se documenta lo acordado.'],
          src: 'Apunte de cátedra' },
        { id: 'ir5-c3', t: 'vf', q: 'Para Loucopoulos, la validación se aplica solamente al modelo final de requisitos.',
          o: ['Falso: se aplica también a los modelos intermedios',
              'Verdadero: es la última de sus tres etapas',
              'Verdadero: antes del final no hay nada que validar'],
          w: 'Loucopoulos dice que la validación ocurre en paralelo con la elicitación y la especificación y que se aplica también a los modelos intermedios.',
          n: [null, 'Aunque figure última en la lista, se produce en paralelo con las otras.', 'Cada nueva pieza de información incorporada al modelo ya requiere validación.'],
          src: 'Tesis LEL, cap. 2' }
      ]
    },

    /* ───────────────────────── ir6 ───────────────────────── */
    {
      id: 'ir6',
      t: 'Técnicas de elicitación',
      min: 9,
      pp: 'Las <b>técnicas de elicitación</b> son las formas de descubrir requisitos: preguntar (entrevistas, cuestionarios), registrar el trabajo (grabaciones), generar ideas en grupo (brainstorming, JAD) o describir cómo se usa el sistema (casos de uso). Ninguna sirve siempre: se elige según el proyecto y se combinan.',
      obj: [
        'Elegir una técnica de elicitación para una situación y justificarla.',
        'Explicar las fases de la entrevista y del brainstorming.',
        'Distinguir caso de uso de evento, y JAD de entrevista.'
      ],
      html: `
${def('<p><b>Una técnica de elicitación es</b> una forma organizada de <b>descubrir requisitos</b> con clientes y usuarios. No hay una que sirva siempre: la adecuada depende del proyecto y, en la práctica, se usa <b>más de una</b> por actividad.</p>')}
${tabla(['Técnica', 'Qué es', 'Conviene para…'], [
  ['<b>Entrevistas y cuestionarios</b>', 'Preguntarle a la gente, en persona (entrevista) o por escrito (cuestionario).', 'Casi todo: la entrevista es la técnica más usada.'],
  ['<b>Grabaciones</b> de video o audio', 'Registrar una entrevista o un proceso de trabajo.', 'Analizar un proceso en detalle, varias veces.'],
  ['<b>Brainstorming</b>', 'Reunión para generar muchas ideas, sin críticas.', 'El comienzo, cuando los requisitos son difusos.'],
  ['<b>Casos de uso</b>', 'Descripción del diálogo entre quien usa el sistema y el sistema.', 'Ver el sistema desde el punto de vista del usuario.'],
  ['<b>JAD</b>', 'Reuniones grupales de varios días, trabajando sobre los documentos.', 'Muchos sectores con opiniones distintas.']
])}
<h3>Antes de empezar: conocer el dominio</h3>
<p>Antes de reunirte con el cliente tenés que conocer su <b>dominio</b>: su rubro y su vocabulario. Si no, no vas a entender sus necesidades, el producto final puede no ser el esperado y perdés su <b>confianza</b>. Sirven fuentes <b>externas</b> (folletos, informes del sector, publicaciones, expertos) e <b>internas</b> del negocio (documentación, observar el trabajo en el lugar, cuestionarios).</p>
<h3>Entrevistas y cuestionarios</h3>
${def('<p><b>La entrevista es</b> una conversación planificada con una persona para que cuente cómo trabaja y qué necesita. Es la técnica <b>más usada</b> y casi inevitable.</p>')}
${tabla(['Fase', 'Qué se hace'], [
  ['1. <b>Preparación</b>', 'Estudiar el dominio (para no hacerle explicar lo obvio) · elegir a quién entrevistar, <b>de arriba hacia abajo</b> (top-down) · fijar el objetivo y el contenido · acordar fecha, hora, lugar y duración según la agenda del entrevistado.'],
  ['2. <b>Realización</b>', '<b>Apertura</b>: presentarse y explicar el motivo. <b>Desarrollo</b>: no más de <b>2 horas</b>; habla <b>20 % el entrevistador y 80 % el entrevistado</b>; nada de monólogos. <b>Terminación</b>: resumir, agradecer y dejar abierta otra cita.'],
  ['3. <b>Análisis</b>', 'Pasar en limpio las notas, ordenarlas, compararlas con otras fuentes, mandárselas al entrevistado para que las confirme y evaluar cómo salió la entrevista.']
])}
<p><b>De arriba hacia abajo</b> quiere decir: primero los <b>directivos</b>, que dan la visión global, ayudan a fijar los objetivos y reducen la reticencia (la resistencia) de sus empleados; al final, los <b>futuros usuarios</b>, que dan el detalle de cada tarea.</p>
${pensa('¿Por qué conviene empezar por los directivos y terminar con los futuros usuarios, y no al revés?', 'Los directivos dan la visión global, ayudan a fijar los objetivos y reducen la reticencia de sus empleados. Con eso claro, los futuros usuarios aportan el detalle de cada tarea; al revés, juntarías detalle sin saber a qué objetivo responde.')}
<p>En entrevistas y cuestionarios, las preguntas pueden ser:</p>
${tabla(['Tipo', 'Qué es', 'Ejemplo'], [
  ['<b>Abierta</b>', 'La persona responde con <b>sus propias palabras</b> (su propia terminología).', '«¿Qué problemas tenés al cobrar las cuotas?»'],
  ['<b>Cerrada</b>', 'Las respuestas posibles ya están fijadas: la persona elige una.', '«¿Cobrás en efectivo, con tarjeta o con transferencia?»']
])}
<h3>Grabaciones de video y audio</h3>
<p>Sirven para dos cosas: <b>registrar las entrevistas</b> (así te concentrás en la conversación en lugar de tomar notas) y <b>analizar un proceso</b> en detalle, viéndolo tantas veces como haga falta.</p>
<h3>Brainstorming (tormenta de ideas)</h3>
${def('<p><b>El brainstorming es</b> una reunión en grupo para <b>generar la mayor cantidad de ideas sin criticarlas</b>. Participan de <b>4 a 10 personas</b> (clientes, usuarios, ingenieros de requisitos, desarrolladores, algún experto) y un <b>jefe de sesión</b>, que la abre y da la palabra más que controlarla. Es útil al <b>comienzo</b>, cuando los requisitos todavía son difusos.</p>')}
${tabla(['Fase', 'Qué se hace'], [
  ['1. <b>Preparación</b>', 'Elegir participantes y jefe, citarlos y preparar la sala.'],
  ['2. <b>Generación</b>', 'El jefe plantea el problema («semilla»). Reglas: <b>prohibido criticar</b>, valen las ideas audaces, se buscan <b>muchas</b> ideas y se <b>combinan</b> las de otros.'],
  ['3. <b>Consolidación</b>', '<b>Revisar</b> (aclarar y unir ideas parecidas), <b>descartar</b> las demasiado avanzadas y <b>priorizar</b> (esenciales, deseables, para una próxima versión).'],
  ['4. <b>Documentación</b>', 'El jefe deja por escrito las ideas priorizadas.']
])}
${pensa('¿Qué pasaría si en la generación se criticara cada idea apenas aparece?', 'La gente se cuidaría de proponer ideas audaces y saldrían muchas menos. Por eso la crítica se deja para la consolidación, donde se revisa, se descarta y se prioriza.')}
<h3>Casos de uso</h3>
${def('<p><b>Un caso de uso es</b> la descripción de una secuencia de interacciones entre el sistema y uno o más <b>actores</b> (personas u otros sistemas que lo usan). El sistema se mira como <b>caja negra</b>: importa qué hace el actor y cómo responde el sistema, no cómo está hecho por dentro.</p>')}
${ej('Caso de uso «extraer dinero» en un cajero automático: el cliente inserta la tarjeta, el sistema pide la clave, el cliente la ingresa y elige el monto, y el sistema entrega los billetes.')}
<p>Los casos de uso los entienden fácilmente clientes y usuarios, y sirven de base para las <b>pruebas</b> y para la documentación del usuario. Se suelen confundir con los <b>eventos</b>:</p>
${tabla(['', 'Evento', 'Caso de uso'], [
  ['Qué es', 'Algo que pasa <b>afuera</b> del sistema y al que el sistema tiene que responder.', 'El <b>diálogo</b> completo entre el actor y el sistema.'],
  ['Cuánto dura', '<b>Atómico</b>: una entrada, un proceso, una salida.', 'Dura <b>toda la interacción</b>; por eso puede agrupar varios eventos.'],
  ['En qué se fija', 'En <b>qué hace</b> el sistema y en los datos que entran y salen.', 'En el <b>diálogo</b>; el detalle de los datos es secundario.']
])}
${pensa('En el cajero, ¿«ingresar la clave» es un evento o un caso de uso? ¿Y «extraer dinero»?', '«Ingresar la clave» se parece a un <b>evento</b>: un estímulo puntual al que el sistema responde con entrada, proceso y salida. «Extraer dinero» es un <b>caso de uso</b>: todo el diálogo entre el cliente y el sistema, que agrupa varios eventos.')}
<h3>JAD (Joint Application Development)</h3>
${def('<p><b>JAD es</b> una alternativa a las entrevistas individuales: una serie de <b>reuniones en grupo, durante 2 a 4 días</b>, donde clientes y usuarios plantean problemas y buscan soluciones juntos. La creó <b>IBM en 1977</b>.</p>')}
<p>Se basa en cuatro principios: <b>dinámica de grupo</b>, <b>ayudas visuales</b>, un <b>proceso organizado y racional</b> y documentación <b>WYSIWYG</b> («lo que ves es lo que obtenés»: se trabaja directamente sobre los documentos que hay que producir).</p>
<p>Frente a las entrevistas, <b>ahorra tiempo</b> (no hay que contrastar las opiniones una por una), todo el grupo revisa los documentos y los usuarios se involucran más. Pero exige mucha <b>organización</b> y no se adapta bien a los horarios de clientes y usuarios: por eso <b>se usa poco</b>, aunque cuando se aplica suele dar buenos resultados.</p>
<h3>Ventajas y desventajas</h3>
${tabla(['Técnica', 'Ventaja', 'Desventaja'], [
  ['Entrevistas y cuestionarios', 'Mucha información del usuario; flexibles; dan visión general; se pueden combinar.', 'Al principio la información puede ser redundante o incompleta; si es mucha, hay que organizarla.'],
  ['Tormenta de ideas', 'En grupo es más efectiva que de a uno; salen muchas ideas sin ataduras.', 'Necesita que el grupo esté bien compenetrado.'],
  ['Casos de uso', 'Muestran el punto de vista del usuario; cubren varios roles; descubren requisitos nuevos.', 'En sistemas grandes llevan mucho tiempo; dependen de que la descripción inicial sea buena.'],
  ['JAD', 'Ahorra tiempo; reduce errores arrastrados; evita funciones de más y requisitos muy vagos o muy específicos.', 'Es costoso sumar al patrocinador, a los gerentes y a los expertos.']
])}
${ojo('Sea cual sea la técnica, hablá con el <b>vocabulario del cliente</b> (su léxico), no con la jerga informática.')}
${extra(`<p><b>Técnicas por actividad</b> (tabla de EcuRed): entrevistas, observación, aprendiz, arqueología de documentos y estudio de sistemas existentes sirven para <b>extraer</b>; FODA y cadena de valor, para <b>analizar</b>; prototipos, para extraer, especificar o validar; checklist, para extraer y validar; casa de calidad (QFD), para <b>validar</b>. <b>Casos de uso</b> y <b>ESRE</b> figuran en las <b>cuatro</b> actividades.</p>
<p><b>Por qué no hay una guía única:</b> la gran variedad de técnicas es, incluso, una causa de errores al relevar requisitos.</p>
<p><b>Más detalles de la entrevista:</b> una tercera persona puede tomar notas, o se puede grabar si el entrevistado acepta.</p>
<p><b>Origen de los casos de uso y los eventos:</b> los casos de uso los propuso <b>Jacobson</b> y hoy forman parte de UML. El <b>evento</b> viene del análisis estructurado (McMenamin y Palmer).</p>
<p><b>El léxico del cliente:</b> la idea de centrarse en el vocabulario del cliente, y no en el del informático, es de Leite.</p>`)}
`,
      mem: [
        'Entrevista: preparación → realización (apertura, desarrollo, terminación) → análisis.',
        'Entrevista: máx. 2 h · 20 % entrevistador / 80 % entrevistado · de arriba hacia abajo.',
        'Brainstorming: 4-10 personas · preparación → generación (sin críticas) → consolidación → documentación.',
        'Caso de uso = diálogo actor-sistema, con el sistema como caja negra; agrupa varios eventos.',
        'JAD (IBM, 1977) = reuniones grupales de 2-4 días sobre los documentos (WYSIWYG).'
      ],
      src: 'Tesis LEL, cap. 2 · Apunte de cátedra · EcuRed: Ingeniería de requisitos',
      chk: [
        { id: 'ir6-c1', t: 's', q: 'En el desarrollo de una entrevista, ¿cómo se reparte el tiempo?',
          o: ['20 % habla el entrevistador y 80 % el entrevistado',
              '50 % habla el entrevistador y 50 % el entrevistado',
              '80 % habla el entrevistador y 20 % el entrevistado',
              '20 % para preguntas abiertas y 80 % para cerradas'],
          w: 'La entrevista no debería pasar de dos horas, con 20 % del tiempo para el entrevistador y 80 % para el entrevistado.',
          n: [null, 'El entrevistado tiene que hablar mucho más: es quien aporta la información.', 'Está invertido: así el entrevistador haría un monólogo.', 'El 20/80 reparte el tiempo entre las personas, no entre tipos de pregunta.'],
          src: 'Tesis LEL, cap. 2' },
        { id: 'ir6-c2', t: 'vf', q: 'En la fase de generación del brainstorming, el jefe de sesión descarta en el momento las ideas poco factibles.',
          o: ['Falso: en la generación no se critica; se descarta en la consolidación',
              'Verdadero: así la sesión no pierde tiempo discutiendo ideas inútiles',
              'Verdadero: el jefe controla la sesión y filtra cada idea que aparece'],
          w: 'En la generación está prohibido criticar y se fomentan incluso ideas audaces; descartar las excesivamente avanzadas es un paso de la consolidación.',
          n: [null, 'Cortar ideas en la generación va contra la regla de no criticar.', 'El jefe da la palabra y abre la sesión, más que controlarla; no filtra en esa fase.'],
          src: 'Tesis LEL, cap. 2' },
        { id: 'ir6-c3', t: 's', q: '¿Qué diferencia hay entre un evento y un caso de uso?',
          o: ['El evento es atómico; el caso de uso dura toda la interacción',
              'El evento describe el diálogo; el caso de uso, solo los datos',
              'El evento ocurre dentro del sistema; el caso de uso, afuera',
              'El evento lo propuso Jacobson; el caso de uso, el estructurado'],
          w: 'El evento es atómico (entrada, proceso, salida) mientras que el caso de uso se prolonga mientras dura la interacción; por eso un caso de uso puede agrupar varios eventos.',
          n: [null, 'Es al revés: el caso de uso se centra en el diálogo y el evento en qué datos entran y salen.', 'El evento ocurre fuera de los límites del sistema, que debe responder.', 'Los casos de uso son de Jacobson; los eventos vienen del análisis estructurado.'],
          src: 'Tesis LEL, cap. 2' }
      ]
    },

    /* ───────────────────────── ir7 ───────────────────────── */
    {
      id: 'ir7',
      t: 'Especificación y documento ERS (IEEE 830)',
      min: 8,
      pp: 'La <b>ERS</b> (especificación de requisitos del software) es el documento oficial que dice qué se les pide a los desarrolladores. El estándar <b>IEEE 830</b> la organiza en cuatro secciones: introducción, descripción general, requisitos específicos y apéndices.',
      obj: [
        'Decir qué es la ERS y ubicar un contenido en su sección del IEEE 830.',
        'Elegir una notación para reducir la ambigüedad del lenguaje natural.',
        'Completar la forma estándar de un requisito funcional.'
      ],
      html: `
${def('<p><b>La ERS es</b> la <b>declaración oficial</b> de lo que se les pide a los desarrolladores. También se la llama <b>documento de requisitos</b>. Incluye los requisitos del usuario y los del sistema (a veces juntos, en una sola descripción).</p>')}
<p>La usan los <b>clientes</b>, los <b>administradores</b> y los ingenieros <b>del sistema</b>, <b>de pruebas</b> y <b>de mantenimiento</b>: cada uno la consulta para algo distinto (acordar qué se pide, planificar, construir, probar, entender el sistema para cambiarlo).</p>
<h3>La ERS según el IEEE 830</h3>
<p>El <b>IEEE 830</b> es un estándar que propone cómo organizar una ERS. No obliga a copiar su formato al pie de la letra, pero un buen documento tiene que incluir, de una forma u otra, toda esa información.</p>
${tabla(['Sección', 'Qué va', 'Subsecciones'], [
  ['<b>1. Introducción</b>', 'De qué trata el documento.', '1.1 Propósito (y a quién va dirigido) · 1.2 Ámbito del sistema (nombre, qué hará y qué <b>no</b> hará, beneficios) · 1.3 Definiciones, acrónimos y abreviaturas · 1.4 Referencias · 1.5 Visión general del documento.'],
  ['<b>2. Descripción general</b>', 'El <b>contexto</b>, no los requisitos: los factores que afectan al producto y a sus requisitos. Ayuda a entender la sección 3.', '2.1 Perspectiva del producto (relación con otros productos) · 2.2 Funciones del producto (resumen) · 2.3 Características de los usuarios · 2.4 Restricciones · 2.5 Suposiciones y dependencias · 2.6 Requisitos futuros.'],
  ['<b>3. Requisitos específicos</b>', 'Los requisitos en detalle. Es la sección <b>más larga e importante</b>.', '3.1 Interfaces externas · 3.2 Funciones · 3.3 Requisitos de rendimiento · 3.4 Restricciones de diseño · 3.5 Atributos del sistema · 3.6 Otros requisitos.'],
  ['<b>4. Apéndices</b>', 'Información útil que no forma parte de la ERS.', 'Formatos de entrada y salida, resultados de análisis de costos, restricciones del lenguaje de programación.']
])}
<p>Las subsecciones que más se preguntan:</p>
${tabla(['Subsección', 'Qué va', 'Ejemplo (app de un gimnasio)'], [
  ['<b>1.2 Ámbito del sistema</b>', 'Qué hará y qué <b>no</b> hará el sistema, y sus beneficios.', '«Gestionará reservas y cuotas; no venderá los productos del bar.»'],
  ['<b>2.3 Características de los usuarios</b>', 'El perfil de quienes lo usan: nivel de estudios, experiencia y experiencia técnica.', '«Los profesores tienen poca experiencia con computadoras.»'],
  ['<b>2.4 Restricciones</b>', 'Límites impuestos a los desarrolladores: políticas de la empresa, hardware, interfaces, lenguajes, protocolos, seguridad.', '«Se usará la base de datos que ya tiene el gimnasio.»'],
  ['<b>2.5 Suposiciones y dependencias</b>', 'Factores que, si cambian, obligan a revisar los requisitos.', '«Se supone que las computadoras de recepción usan Windows.»'],
  ['<b>3.3 Rendimiento</b>', 'La carga esperada: terminales, usuarios a la vez, transacciones por segundo; también requisitos de datos.', '«Soportará 100 socios conectados a la vez.»'],
  ['<b>3.5 Atributos del sistema</b>', 'Atributos de calidad: fiabilidad, mantenibilidad, portabilidad y, muy importante, <b>seguridad</b> (quién puede hacer qué).', '«Solo el administrador podrá cambiar el precio de la cuota.»']
])}
${clave('En la sección 3, cada requisito tiene que ser <b>unívocamente identificable</b>: con un código o número propio (R1, R2… o 3.2.1, 3.2.2…).')}
${pensa('¿Para qué sirve que cada requisito de la sección 3 tenga un código único?', 'Para nombrarlo sin confusión: al probarlo, al rastrear qué componente lo realiza, al pedir un cambio o al saber de dónde salió. Sin identificador no hay trazabilidad.')}
<h3>Cómo escribir cada requisito con menos ambigüedad</h3>
<p>El lenguaje natural es ambiguo. Hay cuatro alternativas que ayudan:</p>
${tabla(['Notación', 'En qué consiste'], [
  ['Lenguaje natural <b>estructurado</b>', 'Lenguaje natural con reglas: <b>formas estándar o plantillas</b>, y construcciones de control tomadas de la programación (si…, mientras…).'],
  ['Lenguajes de <b>descripción de diseño</b>', 'Un lenguaje parecido a uno de programación, pero más abstracto, que describe un <b>modelo operacional</b> del sistema (cómo funciona paso a paso). El <b>PDL</b> es de este tipo.'],
  ['Notaciones <b>gráficas</b>', 'Un lenguaje gráfico con anotaciones de texto para definir los requisitos funcionales.'],
  ['Especificaciones <b>matemáticas</b>', 'Basadas en máquinas de estado finito o en conjuntos. Como no son ambiguas, <b>reducen las discusiones</b> entre cliente y contratista.']
])}
<p>Si se usa una <b>forma estándar</b> para un requisito funcional, tiene que incluir:</p>
<ol>
<li>La descripción de la función o entidad.</li>
<li>Sus <b>entradas</b> y de dónde vienen.</li>
<li>Sus <b>salidas</b> y adónde van.</li>
<li>Qué otras entidades usa.</li>
<li>Si el enfoque es funcional, una <b>precondición</b> (lo que tiene que cumplirse <b>antes</b> de usarla) y una <b>postcondición</b> (lo que es verdad <b>después</b>).</li>
<li>Los <b>efectos colaterales</b> (otras consecuencias), si los hay.</li>
</ol>
${pensa('Para la función «asignar un turno» de una clínica, dá una precondición y una postcondición.', 'Precondición: el paciente está registrado y el horario elegido está libre. Postcondición: el turno queda asignado al paciente y ese horario figura ocupado. Una dice qué tiene que cumplirse antes; la otra, qué es verdad después.')}
<p><b>El PDL</b> (lenguaje de descripción de programas) <b>es</b> una notación que deriva de un lenguaje de programación, como Java o Ada, con algunas construcciones más abstractas. Describe los requisitos de forma <b>operacional</b>, paso a paso. Su gran ventaja: se puede <b>verificar con herramientas</b>, en su forma (sintaxis) y en su significado (semántica), y así aparecen omisiones e inconsistencias. Conviene cuando una operación es una <b>secuencia de acciones simples cuyo orden importa</b> y para especificar <b>interfaces de hardware y software</b>.</p>
${pensa('Si el PDL es tan preciso y se puede verificar con herramientas, ¿por qué no se escriben todos los requisitos en PDL?', 'Porque se parece a un lenguaje de programación y un usuario sin formación técnica no lo entiende: no podría validar lo que pidió. Sirve para requisitos del sistema en casos puntuales (secuencias ordenadas, interfaces).')}
${extra(`<p><b>Organizar 3.2 Funciones:</b> la versión de 1983 del estándar pedía una <b>jerarquía funcional</b> (en paralelo con los DFD). Hoy se puede organizar por <b>tipos de usuario</b>, por <b>objetos</b>, por <b>objetivos</b>, por <b>estímulos</b> o por <b>jerarquía funcional</b>, siempre <b>justificando</b> la elección. Organizar por objetos <b>no obliga</b> a que el diseño siga la orientación a objetos.</p>
<p><b>La estructura de Sommerville</b> es parecida pero no idéntica (por ejemplo, «Restricciones generales» en 2.4, sin «Requisitos futuros» y con una sección 5 de índice). Si te piden la estructura del <b>IEEE 830</b>, usá la de la plantilla: cuatro secciones.</p>
<p><b>Críticas:</b> la plantilla menciona que el estándar fue criticado por múltiples autores.</p>
<p><b>Interfaces con sistemas existentes:</b> se especifican al principio y con precisión (por ejemplo, en un apéndice). Hay tres tipos: de <b>procedimientos</b> (servicios que se invocan), <b>estructuras de datos</b> que pasan de un subsistema a otro (para esto son mejores los diagramas E/R) y <b>representaciones de datos</b> (como el orden de los bits), para las que no se recomienda un PDL basado en Java.</p>`)}
`,
      mem: [
        'ERS = documento oficial de requisitos (del usuario + del sistema).',
        'IEEE 830: 1 Introducción · 2 Descripción general (contexto) · 3 Requisitos específicos (la más larga) · 4 Apéndices.',
        'Contra la ambigüedad: lenguaje estructurado · lenguajes de descripción de diseño (PDL) · gráficos · matemática.',
        'Forma estándar: entradas, salidas, precondición (antes), postcondición (después), efectos colaterales.',
        'PDL: se verifica con herramientas; sirve para secuencias ordenadas e interfaces.'
      ],
      src: 'IEEE 830 (plantilla ERS) · Sommerville, cap. 5',
      chk: [
        { id: 'ir7-c1', t: 'ord', q: 'Ordená las secciones de la ERS según el IEEE 830.',
          o: ['Introducción', 'Descripción general', 'Requisitos específicos', 'Apéndices'],
          w: 'La plantilla IEEE 830 tiene cuatro secciones: introducción, descripción general (contexto), requisitos específicos y apéndices.',
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir7-c2', t: 's', q: '¿Cuál es la principal ventaja de especificar con un PDL?',
          o: ['Se puede verificar sintáctica y semánticamente con herramientas',
              'La entienden sin esfuerzo los usuarios finales no técnicos',
              'Reemplaza por completo al documento de requisitos del usuario',
              'Permite describir el orden de los bits de cualquier sistema'],
          w: 'El PDL se verifica de manera sintáctica y semántica con herramientas de software, y de esas verificaciones se infieren omisiones e inconsistencias.',
          n: [null, 'Es parecido a un lenguaje de programación: no está pensado para lectores no técnicos.', 'Es una notación para requisitos del sistema; no reemplaza a los del usuario.', 'Para representaciones de datos como el orden de bits no se recomienda un PDL basado en Java.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir7-c3', t: 'vf', q: 'La sección 2 de la ERS (descripción general) detalla todos los requisitos del sistema.',
          o: ['Falso: describe el contexto; los requisitos van en la sección 3',
              'Verdadero: es la sección más larga e importante de toda la ERS',
              'Verdadero: ahí van las funciones del producto con todo su detalle'],
          w: 'La plantilla dice que en la sección 2 no se describen los requisitos sino su contexto; el detalle está en la sección 3, la más larga e importante.',
          n: [null, 'La más larga e importante es la sección 3, requisitos específicos.', 'En 2.2 va solo un resumen de las funciones, sin su detalle.'],
          src: 'IEEE 830 (plantilla ERS)' }
      ]
    },

    /* ───────────────────────── ir8 ───────────────────────── */
    {
      id: 'ir8',
      t: 'Una buena ERS: validación y gestión de requisitos',
      min: 7,
      pp: 'Una <b>buena ERS</b> es la que cumple ocho características: correcta, no ambigua, completa, consistente, clasificada, verificable, modificable y trazable. <b>Validar</b> es comprobar con el equipo y con el cliente que el documento describe lo que se quiere; <b>gestionar</b> los requisitos es mantener todo eso cuando cambian.',
      obj: [
        'Detectar qué característica de una buena ERS falla en un requisito.',
        'Reescribir un requisito ambiguo para que sea verificable.',
        'Diferenciar trazabilidad hacia atrás y hacia adelante.'
      ],
      html: `
${def('<p><b>Una buena ERS es</b> la que cumple las ocho características que pide el IEEE 830. En la práctica no siempre se logran todas, pero son la meta.</p>')}
${tabla(['Característica', 'Qué significa', 'Falla si…'], [
  ['<b>Correcta</b>', 'Cada requisito refleja una <b>necesidad real</b>: el sistema que se construya será el deseado.', 'Hay un requisito que nadie necesita.'],
  ['<b>No ambigua</b>', 'Cada requisito tiene <b>una sola interpretación</b>. Ayudan los gráficos, las notaciones formales y un glosario con los términos que tienen varios sentidos.', 'Dice «un nivel adecuado».'],
  ['<b>Completa</b>', 'Están <b>todos</b> los requisitos importantes, incluida la respuesta del sistema a entradas <b>válidas y no válidas</b>.', 'No dice qué pasa si la clave es incorrecta.'],
  ['<b>Consistente</b>', 'Los requisitos <b>no se contradicen</b>. Un conjunto contradictorio no se puede implementar.', 'Un punto dice que la cuota vence el día 1 y otro, que el día 10.'],
  ['<b>Clasificada</b>', 'Los requisitos están ordenados por <b>importancia</b> (esenciales, condicionales u opcionales) o por <b>estabilidad</b> (cuánto pueden cambiar).', 'No se sabe qué asegurar primero si falta tiempo.'],
  ['<b>Verificable</b>', 'Para cada requisito hay un <b>proceso finito y no costoso</b> (una prueba razonable) que demuestra que el sistema lo cumple.', 'Dice «responderá rápido».'],
  ['<b>Modificable</b>', 'Está organizada para que los cambios se hagan de forma <b>fácil, completa y consistente</b>.', 'Para cambiar un requisito hay que reescribir medio documento.'],
  ['<b>Trazable</b>', 'Se conoce el <b>origen</b> de cada requisito y se lo puede seguir en el diseño y la implementación.', 'Nadie sabe quién pidió un requisito.']
])}
${pensa('¿Para qué sirve clasificar los requisitos por importancia si, al final, hay que hacerlos todos?', 'Para no gastar recursos de más en lo que no es esencial: si falta tiempo o presupuesto, ya se sabe qué asegurar primero (esenciales) y qué puede esperar (opcionales).')}
<h3>Trazabilidad: hacia atrás y hacia adelante</h3>
${tabla(['Sentido', 'Qué indica', 'Ejemplo'], [
  ['<b>Hacia atrás</b>', 'De dónde <b>salió</b> el requisito (un documento, una persona).', '«Lo pidió la tesorera en la entrevista del 3 de mayo.»'],
  ['<b>Hacia adelante</b>', 'Qué <b>componentes</b> del sistema lo realizan.', '«Lo resuelven el módulo de cobros y la pantalla de pagos.»']
])}
${pensa('El cliente pide cambiar un requisito a mitad del proyecto. ¿Qué te aporta cada sentido de la trazabilidad?', 'Hacia atrás te dice de dónde salió (con quién hablar o qué documento revisar antes de cambiarlo); hacia adelante, qué componentes lo realizan y, por lo tanto, cuáles se ven afectados por el cambio.')}
<h3>Verificable: la característica más práctica</h3>
<p>Un requisito <b>ambiguo</b>, en general, <b>no es verificable</b>: cada uno lo probaría a su manera. Palabras como <em>a veces</em>, <em>bien</em> o <em>adecuado</em> meten ambigüedad. Tampoco es verificable algo que sería <b>carísimo</b> comprobar, como «en caso de accidente, la nube tóxica no se extenderá más allá de 25 km».</p>
${ej('<b>Mal</b>: «El sistema responderá rápido». <b>Mejor</b>: «El sistema responderá cada consulta en menos de 2 segundos con 50 usuarios conectados». La segunda se puede probar.')}
<h3>Validación</h3>
${def('<p><b>Validar es</b> comprobar que los requisitos escritos describan, al menos de forma aceptable, el sistema que se quiere: que sean <b>consistentes y completos</b>. Lo revisa el equipo (control <b>interno</b>) y lo revisa el cliente (control <b>externo</b>).</p>')}
<p>Para que el usuario pueda participar, los requisitos se escriben de forma que los entiendan tanto los expertos como los usuarios, y con el <b>vocabulario del cliente</b>.</p>
${pensa('¿En qué se diferencia que una ERS sea «correcta» de que esté «validada»?', 'Correcta es una <b>propiedad</b> del documento: cada requisito refleja una necesidad real. Validar es la <b>actividad</b> que lo comprueba, revisando el documento con el equipo y con el cliente.')}
${tabla(['Concepto', 'Qué es', 'Ejemplo'], [
  ['<b>Correcta</b>', 'Una <b>propiedad</b> del documento: cada requisito responde a una necesidad real.', 'Todo lo que pide la ERS del gimnasio, el gimnasio lo necesita.'],
  ['<b>Verificable</b>', 'Una <b>propiedad</b> de cada requisito: hay una prueba razonable para comprobarlo.', '«Menos de 2 segundos» se puede medir.'],
  ['<b>Validación</b>', 'Una <b>actividad</b>: revisar el documento con el equipo y con el cliente.', 'El dueño del gimnasio lee la ERS y confirma que es lo que quiere.']
])}
<h3>Gestionar requisitos que cambian</h3>
<p>Los requisitos <b>cambian</b>, porque cambian el ambiente y lo que entienden cliente y desarrollador. Por eso la IR también tiene que <b>mantenerlos</b>. El material no tiene una sección propia de gestión de requisitos, pero tres características de la ERS la facilitan: clasificarlos por <b>estabilidad</b>, que el documento sea <b>modificable</b> y mantener la <b>trazabilidad</b> para saber qué se ve afectado por un cambio.</p>
${fuera('En la bibliografía general, la «gestión de requisitos» suele incluir además un procedimiento formal de control de cambios (solicitar, analizar el impacto, aprobar y registrar cada cambio). Ese procedimiento no aparece desarrollado en el material de la materia.')}
${extra(`<p><b>Otras miradas sobre la validación</b> (ver también la lección 5): Loucopoulos dice que certifica que el modelo coincide con las <b>intenciones de clientes y usuarios</b>, y que se hace en paralelo, también sobre modelos intermedios. En el proceso de Pressman, la validación es la <b>revisión</b>: el cliente revisa la documentación y puede pedir cambios que obligan a revisar el plan y las estimaciones.</p>
<p><b>Herramientas</b> como RequisitePro o Doors ayudan a que la ERS sea modificable.</p>`)}
`,
      mem: [
        'Buena ERS: correcta · no ambigua · completa · consistente · clasificada · verificable · modificable · trazable.',
        'Verificable = hay una prueba finita y no costosa. «A veces», «bien», «adecuado» → ambiguo → no verificable.',
        'Completa = no falta nada (también entradas no válidas). Consistente = nada se contradice.',
        'Trazabilidad: hacia atrás = de dónde salió; hacia adelante = qué componentes lo realizan.',
        'Validar = revisar con el equipo (interno) y con el cliente (externo) que sea consistente y completo.'
      ],
      src: 'IEEE 830 (plantilla ERS) · Apunte de cátedra · Tesis LEL, cap. 2',
      chk: [
        { id: 'ir8-c1', t: 'caso', q: 'Una ERS dice: «El sistema deberá emitir una alerta cuando el stock baje a un nivel adecuado para reponer». ¿Qué característica de una buena ERS falla principalmente?',
          o: ['No ambigua: «adecuado» admite más de una interpretación',
              'Trazable: no se sabe qué componente emitirá las alertas',
              'Clasificada: no indica si el requisito es esencial u opcional'],
          w: 'El IEEE 830 cita «adecuado» como ejemplo de palabra que introduce ambigüedad: el requisito admite varias interpretaciones (y por eso tampoco es verificable).',
          n: [null, 'La trazabilidad hacia adelante se resuelve en el diseño; el problema de la redacción es la ambigüedad.', 'Puede faltar la prioridad, pero el defecto evidente está en la palabra vaga.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir8-c2', t: 's', q: '¿Qué indica la trazabilidad <b>hacia atrás</b> de un requisito?',
          o: ['El documento o la persona de donde salió',
              'Los componentes del sistema que lo realizan',
              'Los requisitos que lo contradicen en la ERS',
              'La prioridad que tiene frente a los demás'],
          w: 'La plantilla IEEE 830 define la trazabilidad hacia atrás como el origen del requisito (documento, persona) y hacia adelante como los componentes que lo realizan.',
          n: [null, 'Eso es la trazabilidad hacia adelante.', 'Detectar contradicciones tiene que ver con la consistencia.', 'La prioridad corresponde a la característica «clasificada».'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir8-c3', t: 'vf', q: 'Un requisito es verificable si existe un proceso finito y no costoso para demostrar que el sistema lo cumple.',
          o: ['Verdadero: es la definición de requisito verificable del IEEE 830',
              'Falso: alcanza con que exista algún proceso, aunque sea muy costoso',
              'Falso: verificable significa que el cliente lo aprobó por escrito'],
          w: 'La plantilla define así la verificabilidad; por eso el requisito de la nube tóxica de 25 km no es verificable: comprobarlo costaría demasiado.',
          n: [null, 'El costo importa: el ejemplo de la nube tóxica no es verificable por el alto costo.', 'La aprobación del cliente tiene que ver con la validación, no con la verificabilidad.'],
          src: 'IEEE 830 (plantilla ERS)' }
      ]
    }
  ],

  /* ═════════════════════════ BANCO ═════════════════════════ */
  preguntas: [

    /* ── ir1 ── */
    { id: 'ir-01', l: 'ir1', dif: 1, t: 's', q: '¿Qué autor define la IR como la disciplina para desarrollar una especificación <b>completa, consistente y no ambigua</b>, base de acuerdos entre las partes?',
      o: ['Boehm', 'Zave', 'Leite', 'Loucopoulos'],
      w: 'Esa es la definición de Boehm. Zave habla de objetivos, funciones y restricciones; Leite, de intercambio de puntos de vista; Loucopoulos, de un proceso iterativo y cooperativo.',
      n: [null, 'Zave la define como la rama que establece objetivos, funciones y restricciones.', 'Leite pone el acento en intercambiar puntos de vista para modelar el sistema.', 'Loucopoulos habla de un trabajo sistemático, iterativo y cooperativo.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-02', l: 'ir1', dif: 1, t: 'par', q: 'Uní cada autor con la idea central de su definición de IR.',
      o: [['Zave', 'Objetivos, funciones y restricciones del sistema'],
          ['Boehm', 'Especificación completa, consistente y no ambigua'],
          ['Loucopoulos', 'Proceso iterativo y cooperativo de análisis'],
          ['Leite', 'Intercambio de puntos de vista para modelar'],
          ['Cátedra', 'Descubrir, documentar y mantener de forma sistemática y repetible']],
      w: 'Son las cinco definiciones del material: cuatro de la tesis LEL y la del apunte de cátedra.',
      src: 'Tesis LEL, cap. 2 · Apunte de cátedra' },
    { id: 'ir-03', l: 'ir1', dif: 2, t: 'vf', q: 'Según el IEEE, un requisito puede surgir de un contrato o un estándar, y no solo de lo que necesita el usuario.',
      o: ['Verdadero: la segunda acepción habla de satisfacer un contrato o estándar',
          'Falso: el IEEE solo considera requisito lo que necesita el usuario final',
          'Falso: lo que exige un contrato es una restricción y no un requisito propio'],
      w: 'La segunda acepción del IEEE es la condición o capacidad que debe tener un sistema para satisfacer un contrato, estándar u otro documento impuesto formalmente.',
      n: [null, 'Esa es solo la primera de las tres acepciones.', 'El IEEE lo incluye explícitamente como requisito (segunda acepción).'],
      src: 'Apunte de cátedra' },
    { id: 'ir-04', l: 'ir1', dif: 1, t: 'm', q: 'Marcá todos los que son beneficios de la IR.',
      o: ['Mejora la capacidad de predecir cronogramas',
          'Mejora la comunicación entre equipos',
          'Evita rechazos de los usuarios finales',
          'Elimina la necesidad de probar el sistema',
          'Garantiza que los requisitos no cambien'],
      c: [0, 1, 2],
      w: 'Los seis beneficios son: gestión estructurada, mejor predicción de cronogramas, menos costos y retrasos, mejor calidad, mejor comunicación y menos rechazos.',
      n: [null, null, null, 'La IR no reemplaza las pruebas; de hecho, requisitos verificables facilitan probar.', 'Los requisitos cambian; por eso la IR también se ocupa de mantenerlos.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-05', l: 'ir1', dif: 3, t: 'caso', q: 'Una empresa entregó un sistema de turnos y los usuarios finales se negaron a usarlo: nunca los habían consultado ni les habían hecho revisar los requisitos. ¿Qué beneficio de la IR se perdió más directamente?',
      o: ['Evitar rechazos, porque la IR involucra al cliente todo el proyecto',
          'Predecir cronogramas, porque la IR da base para estimar tiempos',
          'Gestionar las necesidades con pasos organizados y bien definidos'],
      w: 'El apunte justifica «evita rechazos de usuarios finales» con que la IR obliga al cliente a revisar sus requisitos y lo involucra durante todo el desarrollo.',
      n: [null, 'Ese beneficio trata de estimar costos, tiempos y recursos, no de la aceptación del usuario.', 'Ese beneficio habla de la organización del trabajo, no de la participación del usuario.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-06', l: 'ir1', dif: 2, t: 's', q: '¿Por qué la definición de IR habla de <b>mantener</b> los requisitos y no solo de descubrirlos y documentarlos?',
      o: ['Porque los requisitos cambian con el ambiente y con lo que se entiende del problema',
          'Porque, una vez documentados, quedan fijos y alcanza con guardarlos en un archivo',
          'Porque mantenerlos es tarea del equipo de soporte y no de los analistas del proyecto',
          'Porque el documento solo se usa después de instalar el sistema, en el mantenimiento'],
      w: 'Los requisitos cambian por variaciones del ambiente y de la comprensión de cliente y desarrollador (uno de los factores de dificultad de la tesis). Por eso la IR no termina al descubrirlos: tiene que mantenerlos al día.',
      n: [null, 'Es al revés: si quedaran fijos, no haría falta mantenerlos.', 'La definición pone el mantenimiento dentro de la propia IR.', 'El documento se usa desde el comienzo: es el acuerdo entre cliente y desarrolladores.'],
      src: 'Apunte de cátedra · Tesis LEL, cap. 2' },
    { id: 'ir-07', l: 'ir1', dif: 1, t: 'vf', q: 'En la industria, el término «requerimiento» se usa siempre con el mismo significado.',
      o: ['Falso: a veces es una declaración abstracta y otras una restricción',
          'Verdadero: siempre designa un servicio que el sistema debe proveer',
          'Verdadero: siempre designa una restricción sobre el sistema'],
      w: 'El término no se usa de forma consistente: a veces es una declaración abstracta de alto nivel de un servicio y otras una restricción del sistema.',
      n: [null, 'Esa es solo una de las formas en que se usa.', 'Esa es la otra forma; justamente conviven las dos.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-85', l: 'ir1', dif: 1, t: 'comp', q: 'La meta de la IR es entregar una especificación de requerimientos de software ___.',
      o: ['correcta y completa', 'breve y flexible', 'formal y matemática', 'técnica y detallada'],
      w: 'La tesis define la IR como el proceso de recopilar, analizar y verificar las necesidades del cliente, con la meta de entregar una especificación de requerimientos de software correcta y completa.',
      n: [null, 'El material no pone la brevedad como meta.', 'Las especificaciones matemáticas son una notación posible, no la meta de la IR.', 'El detalle técnico corresponde a los requisitos del sistema, no es la meta general.'],
      src: 'Tesis LEL, cap. 2' },

    /* ── ir2 ── */
    { id: 'ir-08', l: 'ir2', dif: 3, t: 'caso', q: 'En un sistema de reservas se pide: «Las búsquedas de vuelos deberán mostrar resultados en menos de 2 segundos». ¿Qué tipo de requisito es?',
      o: ['No funcional: fija una propiedad de respuesta en el tiempo',
          'Funcional: describe el servicio de búsqueda de vuelos',
          'Del dominio: lo impone el estándar del rubro aéreo'],
      w: 'No agrega un servicio nuevo: restringe cómo se presta la búsqueda con un tiempo de respuesta, que es una propiedad típica de los no funcionales.',
      n: [null, 'El servicio de búsqueda sería otro requisito; este solo le pone un límite de tiempo.', 'No sale de una característica del dominio sino de una exigencia de desempeño.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-09', l: 'ir2', dif: 3, t: 'caso', q: 'Un sistema para las bibliotecas de una provincia deberá catalogar cada libro con el sistema de clasificación que usan todas las bibliotecas, sin importar lo que prefiera cada usuario. ¿Qué tipo de requisito es?',
      o: ['Del dominio: lo impone el área de aplicación, no un usuario puntual',
          'Organizacional: lo impone una política interna de la empresa desarrolladora',
          'Del producto: fija la eficiencia con la que el sistema guarda cada libro'],
      w: 'Los requisitos del dominio salen de las características del área de aplicación (acá, cómo trabajan las bibliotecas) más que de las necesidades de un usuario puntual. Es el mismo razonamiento del ejemplo de Sommerville con el estándar Z39.50.',
      n: [null, 'No sale de una política del desarrollador, sino de cómo funciona el dominio bibliotecario.', 'No dice nada de rapidez ni de memoria: dice qué clasificación hay que usar.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-10', l: 'ir2', dif: 2, t: 's', q: 'Los requisitos no funcionales se refieren principalmente a…',
      o: ['las propiedades emergentes, como fiabilidad o tiempo de respuesta',
          'los servicios concretos que el sistema le da a cada usuario',
          'la secuencia de pantallas que recorre el usuario en cada tarea',
          'las reglas de negocio de alto nivel que definen qué hacer'],
      w: 'Los no funcionales no se refieren a funciones específicas sino a propiedades emergentes del sistema: fiabilidad, respuesta en el tiempo, capacidad de almacenamiento.',
      n: [null, 'Los servicios concretos son requisitos funcionales.', 'Eso describe un caso de uso, que el apunte ubica entre los funcionales.', 'El apunte ubica las reglas de negocio dentro de los funcionales.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-11', l: 'ir2', dif: 2, t: 'vf', q: 'Una falla en un requisito no funcional puede dejar inutilizable todo el sistema.',
      o: ['Verdadero: por eso suelen ser más críticos que un funcional aislado',
          'Falso: solo un funcional puede inutilizar el sistema completo',
          'Falso: los no funcionales son mejoras deseables pero opcionales'],
      w: 'Sommerville afirma que los no funcionales a menudo son más críticos que los funcionales particulares: si falla uno, el sistema puede quedar inútil.',
      n: [null, 'Es al revés: Sommerville destaca justamente la criticidad de los no funcionales.', 'No son opcionales; pueden ser los más críticos del sistema.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-12', l: 'ir2', dif: 1, t: 'par', q: 'Uní cada término del apunte de cátedra con lo que describe.',
      o: [['Reglas de negocio', 'Declaraciones de alto nivel de lo que el sistema debe hacer'],
          ['Casos de uso', 'Descripciones detalladas de cómo debe funcionar el sistema'],
          ['Requisitos de rendimiento', 'Tiempo de respuesta y cantidad de solicitudes atendidas'],
          ['Requisitos de seguridad', 'Autenticación, autorización y cifrado'],
          ['Requisitos de calidad', 'Conformidad, usabilidad, confiabilidad y mantenibilidad']],
      w: 'El apunte divide los funcionales en reglas de negocio y casos de uso, y los no funcionales en rendimiento, seguridad y calidad.',
      src: 'Apunte de cátedra' },
    { id: 'ir-13', l: 'ir2', dif: 2, t: 'vf', q: 'Todos los requisitos no funcionales se refieren al software que se va a construir.',
      o: ['Falso: algunos restringen el proceso de desarrollo del sistema',
          'Verdadero: describen solo propiedades del producto terminado',
          'Verdadero: el proceso de desarrollo nunca es un requisito'],
      w: 'Sommerville aclara que los no funcionales no siempre se refieren al software: algunos restringen el proceso de desarrollo (por presupuesto, políticas, estándares).',
      n: [null, 'Los organizacionales, por ejemplo, fijan el proceso o los estándares de desarrollo.', 'Los estándares de proceso son requisitos no funcionales organizacionales.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-14', l: 'ir2', dif: 3, t: 'caso', q: 'En los requisitos de un sistema de ventas, el punto 4 dice que solo el encargado puede anular una venta y el punto 9, que cualquier cajero puede anularla. ¿Qué propiedad de los requisitos funcionales se incumple?',
      o: ['Consistencia', 'Completitud', 'Trazabilidad', 'Portabilidad'],
      w: 'Sommerville pide que los funcionales sean consistentes, es decir, sin definiciones contradictorias. Los puntos 4 y 9 se contradicen: el sistema no podría cumplir los dos.',
      n: [null, 'La completitud falla cuando falta definir algún servicio pedido; acá sobran definiciones que chocan.', 'La trazabilidad es conocer el origen de cada requisito; el problema es la contradicción.', 'La portabilidad es un no funcional del producto sobre plataformas.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-68', l: 'ir2', dif: 3, t: 'caso', q: 'En una tienda online se pide: «Solo los usuarios autenticados verán su historial de compras y los datos de pago se guardarán cifrados». Según las categorías del apunte de cátedra, ¿qué tipo de requisito no funcional es?',
      o: ['De seguridad: protege los datos del acceso no autorizado',
          'De rendimiento: fija cuántas solicitudes atiende el sistema',
          'De calidad: fija la conformidad y la confiabilidad del sistema'],
      w: 'El apunte define los requisitos de seguridad como las medidas para proteger los datos del acceso no autorizado: autenticación, autorización y cifrado.',
      n: [null, 'Rendimiento es tiempo de respuesta y cantidad de solicitudes; acá no hay nada de eso.', 'Calidad se mide con conformidad, usabilidad, confiabilidad y mantenibilidad, no con el acceso a los datos.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-69', l: 'ir2', dif: 3, t: 'm', q: 'Para el sistema de un gimnasio surgieron estos requisitos. Marcá todos los que son <b>funcionales</b>.',
      o: ['El sistema permitirá registrar el pago de la cuota mensual',
          'El sistema avisará al socio cuando su cuota esté por vencer',
          'El socio podrá reservar un lugar en una clase del día',
          'La reserva se confirmará en menos de 3 segundos',
          'Los datos de los socios se guardarán cifrados'],
      c: [0, 1, 2],
      w: 'Registrar pagos, avisar vencimientos y reservar clases son servicios: dicen qué hace el sistema y cómo reacciona. El tiempo de confirmación y el cifrado restringen cómo se prestan esos servicios.',
      n: [null, null, null, 'Es un no funcional: fija un tiempo de respuesta (rendimiento).', 'Es un no funcional de seguridad (cifrado de datos).'],
      src: 'Sommerville, cap. 5 · Apunte de cátedra' },
    { id: 'ir-70', l: 'ir2', dif: 2, t: 'vf', q: 'Un sistema de reservas que ofrece todas las funciones pedidas, pero tarda dos minutos en confirmar cada reserva, cumple con sus requisitos porque los funcionales están completos.',
      o: ['Falso: falla un no funcional de tiempo de respuesta y puede quedar inutilizable',
          'Verdadero: si los funcionales están completos, se cumple toda la especificación',
          'Verdadero: el tiempo de respuesta es una mejora deseable y no un requisito'],
      w: 'Los no funcionales también son requisitos, y Sommerville dice que suelen ser más críticos: si falla uno, el sistema entero puede volverse inutilizable.',
      n: [null, 'La especificación incluye también los no funcionales; la completitud de los funcionales no alcanza.', 'El tiempo de respuesta es una propiedad emergente típica de los no funcionales, no un adorno.'],
      src: 'Sommerville, cap. 5' },

    /* ── ir3 ── */
    { id: 'ir-15', l: 'ir3', dif: 2, t: 'caso', q: 'Un banco exige: «El sistema no deberá revelar a los operadores datos personales de los clientes, salvo nombre y número de referencia». Dentro de los no funcionales de Sommerville, ¿de qué tipo es?',
      o: ['Externo, legislativo',
          'Organizacional, de estándares',
          'Del producto, de usabilidad',
          'Del producto, de fiabilidad'],
      w: 'Es el ejemplo de requisito externo de Sommerville: responde a factores externos al sistema, como las leyes de privacidad.',
      n: [null, 'No deriva de un estándar interno de proceso sino de una exigencia externa sobre datos personales.', 'No trata de lo fácil que es usar el sistema.', 'No fija una tasa de fallas aceptable.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-16', l: 'ir3', dif: 3, t: 'caso', q: 'Se pide: «El nuevo sistema deberá operar junto con el sistema contable que la empresa ya tiene instalado». Dentro de los no funcionales de Sommerville, ¿de qué tipo es?',
      o: ['Externo, de interoperabilidad',
          'Del producto, de portabilidad',
          'Organizacional, de implementación'],
      w: 'La necesidad de operar con otros sistemas de software o hardware es interoperabilidad, que Sommerville ubica entre los requisitos externos.',
      n: [null, 'La portabilidad trata de correr en distintas plataformas, no de trabajar junto con otro sistema.', 'Los de implementación salen de políticas internas sobre cómo construirlo.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-17', l: 'ir3', dif: 3, t: 's', q: 'Un requisito como «el sistema no podrá tener más de una caída por mes», dentro de los no funcionales de Sommerville, es…',
      o: ['Del producto, de fiabilidad',
          'Del producto, de eficiencia',
          'Externo, legislativo',
          'Organizacional, de entrega'],
      w: 'Los requisitos de fiabilidad fijan la tasa de fallas aceptable; son requisitos del producto.',
      n: [null, 'La eficiencia trata de desempeño (rapidez) y espacio (memoria), no de fallas.', 'No viene de una ley sino del comportamiento esperado del producto.', 'La entrega trata de plazos y de lo que se entrega, no de fallas.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-18', l: 'ir3', dif: 3, t: 'caso', q: 'Por política de la empresa cliente, «el sistema se programará en el lenguaje que ya usa su área de sistemas». Dentro de los no funcionales de Sommerville, ¿de qué tipo es?',
      o: ['Organizacional, de implementación',
          'Del producto, de portabilidad',
          'Externo, de interoperabilidad',
          'Externo, ético'],
      w: 'Sale de una política de la organización del cliente sobre cómo construir el sistema: es un requisito organizacional de implementación.',
      n: [null, 'No fija en qué plataformas corre el producto.', 'No trata de operar junto con otro sistema.', 'No responde a una cuestión ética.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-19', l: 'ir3', dif: 1, t: 'm', q: 'Marcá todas las subcategorías que Sommerville ubica dentro de los requisitos <b>externos</b>.',
      o: ['Interoperabilidad', 'Éticos', 'Legislativos', 'Entrega', 'Portabilidad', 'Estándares'],
      c: [0, 1, 2],
      w: 'Los externos son interoperabilidad, éticos y legislativos (estos últimos con privacidad y seguridad).',
      n: [null, null, null, 'Entrega es organizacional.', 'Portabilidad es del producto.', 'Estándares es organizacional.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-20', l: 'ir3', dif: 1, t: 'par', q: 'Uní cada propiedad con una métrica que sirve para especificarla.',
      o: [['Rapidez', 'Transacciones procesadas por segundo'],
          ['Tamaño', 'Kilobytes'],
          ['Fiabilidad', 'Tiempo promedio entre fallas'],
          ['Robustez', 'Tiempo de reinicio después de una falla'],
          ['Portabilidad', 'Número de sistemas objetivo']],
      w: 'Son métricas de la tabla de Sommerville para que los no funcionales se puedan verificar.',
      src: 'Sommerville, cap. 5' },
    { id: 'ir-21', l: 'ir3', dif: 2, t: 's', q: '¿Qué convierte una <b>meta</b> del sistema en un requisito no funcional <b>verificable</b>?',
      o: ['Expresarla con una medida objetiva que se pueda comprobar',
          'Redactarla en lenguaje natural para que la entienda el usuario',
          'Ubicarla en la sección de requisitos funcionales del documento',
          'Conseguir que el cliente la firme como parte del contrato'],
      w: 'En el ejemplo de los controladores, «fácil de usar» pasa a ser verificable al fijar 2 h de capacitación y no más de 2 errores por día.',
      n: [null, 'La meta original ya estaba en lenguaje natural y no era verificable.', 'Moverla de sección no le agrega una medida.', 'La firma no la vuelve medible.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-22', l: 'ir3', dif: 2, t: 'vf', q: 'Si el cliente pide «el sistema tiene que ser rápido», el analista puede copiarlo tal cual en la especificación, porque el cliente es quien mejor conoce sus necesidades.',
      o: ['Falso: es una meta; hay que traducirla, con el cliente, a una medida verificable',
          'Verdadero: la especificación tiene que respetar las palabras exactas del cliente',
          'Verdadero: «rápido» ya es un requisito no funcional del producto, de eficiencia'],
      w: 'Sommerville distingue meta de requisito verificable y advierte que a los clientes les cuesta traducir sus metas en requisitos cuantitativos. Hay que fijar una métrica, como el tiempo de respuesta en segundos.',
      n: [null, 'Respetar la necesidad no obliga a copiar una redacción que no se puede comprobar.', 'Que trate de eficiencia no lo vuelve verificable: le falta la medida.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-23', l: 'ir3', dif: 1, t: 'comp', q: 'Dentro de los requisitos del producto, los de ___ se dividen en desempeño y espacio.',
      o: ['eficiencia', 'fiabilidad', 'usabilidad', 'portabilidad'],
      w: 'En el esquema de Sommerville, los requisitos del producto de eficiencia se dividen en desempeño (rapidez) y espacio (memoria).',
      n: [null, 'La fiabilidad fija la tasa de fallas aceptable.', 'La usabilidad trata de la facilidad de uso.', 'La portabilidad trata de correr en distintos sistemas.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-71', l: 'ir3', dif: 3, t: 'caso', q: 'La empresa desarrolladora fija que «el sistema se entregará en tres etapas, cada una con su manual de usuario». Dentro de los no funcionales de Sommerville, ¿de qué tipo es?',
      o: ['Organizacional, de entrega',
          'Del producto, de usabilidad',
          'Externo, legislativo',
          'Externo, de interoperabilidad'],
      w: 'Sale de una política de la organización sobre cómo y cuándo se entrega el producto: es un requisito organizacional de entrega.',
      n: [null, 'No fija qué tan fácil es usar el sistema, sino cómo se entrega.', 'No responde a ninguna ley.', 'No trata de operar junto con otro sistema.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-72', l: 'ir3', dif: 3, t: 'caso', q: 'El cliente pide que «el sistema esté siempre disponible». ¿Cuál de estas redacciones lo convierte en un requisito verificable?',
      o: ['Estará disponible el 99 % del horario de atención, medido por mes',
          'Estará disponible siempre que los usuarios lo necesiten para trabajar',
          'Tendrá la mayor disponibilidad que permita la tecnología del momento',
          'Será muy confiable y se recuperará enseguida de cualquier falla'],
      w: 'La disponibilidad es una de las métricas de fiabilidad de Sommerville. Solo la primera redacción fija un valor y un período de medición, así que se puede comprobar.',
      n: [null, '«Siempre que lo necesiten» no se puede medir: sigue siendo una meta.', '«La mayor que permita la tecnología» no da un valor contra el cual probar.', '«Muy confiable» y «enseguida» introducen ambigüedad.'],
      src: 'Sommerville, cap. 5 · IEEE 830 (plantilla ERS)' },
    { id: 'ir-73', l: 'ir3', dif: 2, t: 'vf', q: 'La seguridad se clasifica en el mismo lugar en todas las fuentes del material.',
      o: ['Falso: para Sommerville es externa; el apunte le da categoría propia',
          'Verdadero: todas las fuentes la tratan como un requisito funcional',
          'Verdadero: todas la ubican entre los no funcionales organizacionales'],
      w: 'Sommerville la ubica entre los externos legislativos (junto con la privacidad); el apunte la trata como una categoría propia de no funcional; el IEEE 830 la pone en 3.5 Atributos del sistema. Hay que aclarar con qué fuente se clasifica.',
      n: [null, 'Ninguna fuente la trata como funcional: es una restricción o un atributo.', 'Ninguna fuente la pone entre los organizacionales.'],
      src: 'Sommerville, cap. 5 · Apunte de cátedra · IEEE 830 (plantilla ERS)' },

    /* ── ir4 ── */
    { id: 'ir-24', l: 'ir4', dif: 2, t: 'm', q: 'Marcá todas las características que corresponden a los requisitos <b>del usuario</b> (y no a los del sistema).',
      o: ['Se escriben en lenguaje natural para lectores sin formación técnica',
          'Entre sus lectores figuran los administradores del cliente y del contratista',
          'Evitan los detalles de diseño y las notaciones formales',
          'Funcionan como contrato preciso entre comprador y desarrollador',
          'Son el punto de partida de los ingenieros para diseñar el sistema'],
      c: [0, 1, 2],
      w: 'Los requisitos del usuario son abstractos, en lenguaje natural y sin diseño, y los leen incluso los administradores. Los del sistema son la versión detallada: sirven de contrato y son el punto de partida del diseño.',
      n: [null, null, null, 'Eso es propio de los requisitos del sistema (la especificación funcional).', 'El apunte dice eso de los requisitos del sistema, la versión ampliada de los del usuario.'],
      src: 'Sommerville, cap. 5 · Apunte de cátedra' },
    { id: 'ir-25', l: 'ir4', dif: 1, t: 's', q: '¿Cuál de estas es una pauta para redactar requisitos del usuario?',
      o: ['Definir un formato estándar y que todos los requisitos lo respeten',
          'Usar la mayor cantidad posible de vocabulario técnico informático',
          'Escribirlos directamente en un lenguaje de programación como Java',
          'Evitar las negritas y cursivas para no distraer a quien los lee'],
      w: 'Las pautas son: formato estándar, lenguaje consistente, resaltar las partes clave y evitar la jerga técnica de computación.',
      n: [null, 'La pauta es la contraria: evitar la jerga técnica.', 'Eso se parece a un PDL, que se usa para requisitos del sistema.', 'La pauta recomienda resaltar con negrita o cursiva las partes clave.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-26', l: 'ir4', dif: 2, t: 'vf', q: 'Si los requisitos del usuario incluyen demasiada información, restringen la libertad del desarrollador para proponer soluciones innovadoras.',
      o: ['Verdadero: además los vuelve difíciles de comprender',
          'Falso: cuanta más información, mejor para el desarrollador',
          'Falso: el desarrollador nunca lee los requisitos del usuario'],
      w: 'Sommerville advierte que el exceso de información en los requisitos del usuario limita las soluciones innovadoras y dificulta entenderlos.',
      n: [null, 'El material dice lo contrario: el exceso de detalle perjudica.', 'Aunque no figure como lector directo, el texto habla de limitar la libertad del desarrollador.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-27', l: 'ir4', dif: 3, t: 'caso', q: 'Una analista le presenta al gerente de una cadena de farmacias: «El sistema deberá permitir registrar ventas en efectivo y con tarjeta», escrito en lenguaje natural y sin detalles técnicos. ¿A qué nivel corresponde?',
      o: ['Requisito del usuario',
          'Requisito del sistema',
          'Especificación del diseño'],
      w: 'Es una declaración abstracta, en lenguaje natural, dirigida a un administrador del cliente sin conocimiento técnico: un requisito del usuario.',
      n: [null, 'Los del sistema detallan con precisión cada servicio y sirven de contrato.', 'La especificación del diseño describe el diseño del software y la leen arquitectos y desarrolladores.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-28', l: 'ir4', dif: 1, t: 's', q: '¿Qué es una descripción abstracta del diseño del software que sirve de base para un diseño e implementación detallados?',
      o: ['La especificación del diseño', 'Los requisitos del sistema', 'Los requisitos del usuario', 'Los requisitos del dominio'],
      w: 'Sommerville separa tres niveles: requisitos del usuario (abstractos), del sistema (detallados, contrato) y especificación del diseño (base para el diseño e implementación detallados).',
      n: [null, 'Los del sistema detallan servicios y restricciones, pero no describen el diseño.', 'Los del usuario están en lenguaje natural y evitan los detalles de diseño.', 'Los del dominio son un tipo de requisito que sale del área de aplicación.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-29', l: 'ir4', dif: 3, t: 'caso', q: 'Un requisito del usuario dice: «El sistema deberá registrar el pedido, descontar el stock, avisar al depósito y emitir la factura». ¿Qué problema del lenguaje natural muestra principalmente?',
      o: ['Conjunción de requerimientos: junta varios en uno solo',
          'Ambigüedad: cada palabra admite varias interpretaciones',
          'Exceso de diseño: describe cómo se programa cada paso',
          'Jerga técnica: usa términos que el usuario no entiende'],
      w: 'Sommerville nombra la conjunción de requerimientos (varios requisitos expresados como uno solo) entre los problemas del lenguaje natural. Conviene separarlo en cuatro requisitos que se puedan verificar por separado.',
      n: [null, 'Las acciones están claras; el problema es que son cuatro requisitos juntos.', 'No dice cómo se implementa nada: enumera servicios.', 'Registrar, descontar, avisar y facturar son términos del negocio, no jerga informática.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-30', l: 'ir4', dif: 2, t: 's', q: 'Antes de licitar un desarrollo, ¿por qué una empresa debería definir sus necesidades de forma abstracta?',
      o: ['Para que varios contratistas ofrezcan distintas formas de cumplirlas',
          'Para que el contratista no pueda pedir cambios una vez firmado',
          'Para evitar que el cliente tenga que validar después el sistema',
          'Para poder saltear la redacción de requisitos del sistema'],
      w: 'Sommerville dice que las necesidades se definen de forma abstracta para que varios contratistas puedan licitar ofreciendo formas diferentes de cumplirlas.',
      n: [null, 'El material no plantea la abstracción como forma de impedir cambios.', 'Después, el contratista redacta una definición detallada justamente para que el cliente la valide.', 'Una vez adjudicado, se redacta la definición detallada del sistema.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-74', l: 'ir4', dif: 2, t: 's', q: '¿Qué relación hay entre un requisito del usuario y los requisitos del sistema que salen de él?',
      o: ['Los del sistema detallan con precisión lo que el del usuario dice en abstracto',
          'Los del sistema reemplazan al del usuario, que se descarta una vez redactados',
          'El del usuario describe el diseño y los del sistema describen las necesidades',
          'Son independientes: cada nivel describe servicios distintos del mismo sistema'],
      w: 'El apunte llama a los requisitos del sistema la versión ampliada de los del usuario: describen con detalle los mismos servicios y restricciones, con la precisión suficiente para ser contrato y base del diseño.',
      n: [null, 'Los dos niveles conviven en el documento de requisitos, para lectores distintos.', 'Ninguno de los dos describe el diseño: eso es la especificación del diseño.', 'Describen lo mismo con distinto nivel de detalle, no servicios distintos.'],
      src: 'Apunte de cátedra · Sommerville, cap. 5' },

    /* ── ir5 ── */
    { id: 'ir-31', l: 'ir5', dif: 1, t: 'ord', q: 'Ordená las tareas del análisis de requisitos según Pressman.',
      o: ['Reconocimiento del problema', 'Evaluación y síntesis', 'Modelización', 'Especificación', 'Revisión'],
      w: 'Pressman identifica cinco tareas: reconocer el problema, evaluarlo y sintetizarlo, modelizar, especificar y revisar con el cliente.',
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-32', l: 'ir5', dif: 1, t: 'ord', q: 'Ordená estas etapas del método CORE (no están todas).',
      o: ['Definición del problema', 'Estructuración de puntos de vista', 'Colección tabular', 'Estructuración de datos', 'Modelado combinado de puntos de vista', 'Análisis de restricciones'],
      w: 'CORE primero define el problema y lo divide en puntos de vista; luego reúne flujos (colección tabular), estructura los datos, modela cada punto de vista y su combinación, y al final analiza restricciones.',
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-33', l: 'ir5', dif: 2, t: 'caso', q: 'Con un bosquejo inicial del documento, el equipo lee los requisitos, los investiga, resalta problemas, busca alternativas y agenda reuniones con el cliente para discutirlos. ¿En qué actividad de la IR está?',
      o: ['Análisis', 'Extracción', 'Especificación', 'Validación'],
      w: 'El apunte describe así el análisis: parte del bosquejo inicial, conceptúa e investiga los requisitos, resalta problemas, busca soluciones y se reúne con el cliente.',
      n: [null, 'La extracción es descubrir los requisitos; acá ya hay un bosquejo.', 'La especificación documenta lo ya acordado, «pasando en limpio».', 'La validación es la etapa final, sobre el documento especificado.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-34', l: 'ir5', dif: 2, t: 's', q: '¿Por qué se dice que la validación es un punto de control <b>interno y externo</b>?',
      o: ['Porque el equipo revisa su trabajo y además se valida con el cliente',
          'Porque se validan tanto los requisitos funcionales como los otros',
          'Porque la hace primero el analista y después el programador',
          'Porque revisa los modelos intermedios y también el modelo final'],
      w: 'Interno, porque se verifica dentro del equipo lo que se está haciendo; externo, porque se valida con el cliente.',
      n: [null, 'Interno/externo se refiere a quién controla, no al tipo de requisito.', 'El material no habla de analista y programador en este punto.', 'Validar modelos intermedios es la idea de Loucopoulos, no el sentido de interno/externo.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-35', l: 'ir5', dif: 1, t: 'm', q: 'Marcá todos los factores que dificultan especificar requisitos.',
      o: ['Poca calidad en la comunicación',
          'Técnicas o herramientas no adecuadas',
          'Tendencia a reducir el tiempo de análisis',
          'Cambios en los requisitos durante el desarrollo',
          'Usar el vocabulario propio del cliente',
          'Involucrar al usuario en la validación'],
      c: [0, 1, 2, 3],
      w: 'Los cinco factores son: poca comunicación, técnicas inadecuadas, poco tiempo de análisis, no considerar alternativas y cambios en los requisitos.',
      n: [null, null, null, null, 'Usar el léxico del cliente es lo que la tesis recomienda para mejorar la comunicación.', 'La participación del usuario en la validación es recomendada, no un problema.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-36', l: 'ir5', dif: 1, t: 's', q: 'Según Loucopoulos, ¿qué tres aspectos hay que considerar en la IR?',
      o: ['Comprender el problema, describirlo formalmente y acordar su naturaleza',
          'Entrevistar, hacer brainstorming y documentar con casos de uso',
          'Definir el problema, dividirlo en puntos de vista y analizar restricciones',
          'Reconocer el problema, modelizarlo y revisarlo con el cliente'],
      w: 'Loucopoulos plantea comprender el problema, describirlo formalmente y obtener un acuerdo sobre su naturaleza; de ahí salen sus tres etapas.',
      n: [null, 'Son técnicas de elicitación, no los aspectos de Loucopoulos.', 'Eso resume etapas del método CORE.', 'Eso mezcla tareas del proceso de Pressman.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-37', l: 'ir5', dif: 2, t: 'vf', q: 'El método CORE empieza dividiendo el sistema en puntos de vista y recién después define el problema.',
      o: ['Falso: primero define el problema y luego lo divide en puntos de vista',
          'Verdadero: los puntos de vista son la primera de sus siete etapas',
          'Verdadero: el problema se define al final, con las restricciones'],
      w: 'CORE se basa en el principio de definir primero el problema y luego dividirlo en puntos de vista; la definición del problema es su primera etapa.',
      n: [null, 'La estructuración de puntos de vista es la segunda etapa.', 'Al final va el análisis de restricciones, no la definición del problema.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-38', l: 'ir5', dif: 2, t: 's', q: 'Para la cátedra la validación es la etapa final; para Loucopoulos ocurre en paralelo desde el principio. ¿Cómo se pueden conciliar las dos posturas?',
      o: ['Hay una validación final del documento, pero conviene validar también lo intermedio',
          'No se concilian: en cada proyecto hay que elegir una postura y descartar la otra',
          'La cátedra valida con el cliente y Loucopoulos valida solo dentro del equipo',
          'Loucopoulos valida el código y la cátedra valida los requisitos del documento'],
      w: 'Siempre hay una validación del documento especificado, pero validar los modelos intermedios (cada vez que entra o se integra información nueva) detecta errores antes. Las dos ideas se complementan.',
      n: [null, 'Las posturas no se excluyen: una pone el foco en el cierre y la otra en el camino.', 'La cátedra valida dentro del equipo y con el cliente; Loucopoulos habla de las intenciones de clientes y usuarios.', 'Las dos hablan de validar requisitos y modelos, no código.'],
      src: 'Apunte de cátedra · Tesis LEL, cap. 2' },
    { id: 'ir-75', l: 'ir5', dif: 2, t: 'm', q: 'Marcá todas las tareas que corresponden a la actividad de <b>análisis</b>.',
      o: ['Leer e investigar los requisitos del bosquejo inicial',
          'Resaltar problemas y buscar alternativas y soluciones',
          'Fijar reuniones con el cliente para discutir los requisitos',
          'Pasar en limpio lo acordado con el nivel de detalle adecuado',
          'Verificar que el documento final sea consistente y completo'],
      c: [0, 1, 2],
      w: 'El análisis parte del bosquejo inicial: se leen, conceptúan e investigan los requisitos, se resaltan problemas, se buscan alternativas y se discuten con el cliente.',
      n: [null, null, null, 'Eso es la especificación.', 'Eso es la validación.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-76', l: 'ir5', dif: 3, t: 'caso', q: 'Durante la validación, el equipo descubre que nadie relevó las necesidades del área de depósito. ¿Qué corresponde hacer?',
      o: ['Abrir un nuevo ciclo, empezando por la extracción con esa área',
          'Agregar en la ERS lo que el equipo supone que necesita el depósito',
          'Darlo por cerrado, porque la validación es la última actividad',
          'Dejarlo para el mantenimiento, cuando el sistema ya esté instalado'],
      w: 'La extracción es «el comienzo de cada ciclo»: si falta información, hay que volver a descubrir requisitos con esa área y después analizarlos, especificarlos y validarlos de nuevo.',
      n: [null, 'Requisitos supuestos por el equipo no reflejan necesidades reales: la ERS no sería correcta.', 'Que sea la última actividad no impide empezar otro ciclo; justamente detectó un problema.', 'Corregir tarde un error de requisitos es mucho más caro.'],
      src: 'Apunte de cátedra' },

    /* ── ir6 ── */
    { id: 'ir-39', l: 'ir6', dif: 3, t: 'caso', q: 'Un analista necesita entender en detalle cómo los operarios arman un pedido en el depósito y poder revisarlo cuantas veces haga falta. ¿Qué técnica le conviene?',
      o: ['Grabación de video del proceso',
          'Cuestionario con preguntas cerradas',
          'Brainstorming con los operarios',
          'Entrevista con el gerente general'],
      w: 'El apunte dice que las grabaciones, sobre todo de video, son inestimables para analizar un proceso porque permiten verlo en detalle las veces que sea necesario.',
      n: [null, 'Las preguntas cerradas limitan las respuestas a opciones fijas: no muestran el proceso real.', 'El brainstorming genera ideas; no registra cómo se hace hoy el trabajo.', 'El gerente da visión global, no el detalle de cómo se arma el pedido.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-40', l: 'ir6', dif: 1, t: 'ord', q: 'Ordená los pasos de una entrevista, de la preparación al final.',
      o: ['Preparación', 'Apertura', 'Desarrollo', 'Terminación', 'Análisis'],
      w: 'La entrevista tiene preparación, realización (apertura, desarrollo y terminación) y análisis de la información recogida.',
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-41', l: 'ir6', dif: 2, t: 's', q: 'Al elegir a quién entrevistar con un enfoque top-down, ¿por qué se empieza por los directivos?',
      o: ['Dan una visión global, ayudan a fijar objetivos y reducen reticencias',
          'Conocen mejor que nadie el detalle de cada tarea operativa diaria',
          'Son quienes después van a usar el sistema todos los días',
          'Tienen menos tiempo, así que conviene terminar pronto con ellos'],
      w: 'Los directivos ofrecen visión global, ayudan a determinar objetivos y reducen reticencias en sus subordinados; los futuros usuarios, al final, aportan el detalle.',
      n: [null, 'El detalle lo aportan los futuros usuarios, que se entrevistan al final.', 'Los usuarios diarios son los futuros usuarios, no los directivos.', 'El material no justifica el orden por la agenda de los directivos.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-42', l: 'ir6', dif: 3, t: 'caso', q: 'Una analista quiere que los empleados de mesa de entradas cuenten con sus propias palabras qué problemas tienen al registrar expedientes. ¿Qué tipo de pregunta le conviene?',
      o: ['Abiertas, para que respondan con su propia terminología',
          'Cerradas, para que elijan entre respuestas predeterminadas',
          'Cerradas, para comparar fácilmente a todos los empleados'],
      w: 'Las preguntas abiertas permiten que el encuestado responda con su propia terminología; las cerradas predeterminan las respuestas posibles.',
      n: [null, 'Con respuestas predeterminadas no podrían contar los problemas con sus palabras.', 'Comparar puede ser útil, pero no cumple el objetivo de oírlos con sus propias palabras.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-43', l: 'ir6', dif: 1, t: 'ord', q: 'Ordená las fases del brainstorming.',
      o: ['Preparación', 'Generación', 'Consolidación', 'Documentación'],
      w: 'Se preparan participantes y sala, se generan ideas sin crítica, se consolidan (revisar, descartar, priorizar) y el jefe las documenta.',
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-44', l: 'ir6', dif: 2, t: 'caso', q: 'Una obra social tiene muchos sectores con opiniones distintas. Entrevistar a cada uno por separado y luego contrastar sus opiniones llevaría meses. Se propone reunirlos en sesiones grupales de 2 a 4 días, trabajando directamente sobre los documentos. ¿Qué técnica es?',
      o: ['JAD', 'Brainstorming', 'Casos de uso', 'Entrevistas'],
      w: 'JAD es la alternativa grupal a las entrevistas individuales: reuniones de 2 a 4 días, con documentación WYSIWYG, que ahorra tiempo al no contrastar opiniones por separado.',
      n: [null, 'El brainstorming es una sesión para generar ideas sin crítica, no reuniones de varios días sobre los documentos.', 'Los casos de uso son una forma de especificar interacciones, no un formato de reunión.', 'Es justamente lo que se quiere evitar: las entrevistas individuales.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-45', l: 'ir6', dif: 1, t: 'm', q: 'Marcá todos los principios en los que se basa JAD.',
      o: ['Dinámica de grupo', 'Uso de ayudas visuales', 'Proceso organizado y racional', 'Documentación WYSIWYG', 'Entrevistas bilaterales con cada usuario', 'Prohibir la crítica de cualquier idea'],
      c: [0, 1, 2, 3],
      w: 'JAD se basa en dinámica de grupo, ayudas visuales, un proceso organizado y racional y la documentación WYSIWYG (se trabaja sobre los documentos a generar).',
      n: [null, null, null, null, 'JAD es justamente una alternativa a las entrevistas individuales.', 'Prohibir la crítica es una regla de la generación en el brainstorming.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-46', l: 'ir6', dif: 2, t: 'par', q: 'Uní cada problema que apareció en un proyecto con la técnica de elicitación que tiene esa desventaja.',
      o: [['Las primeras respuestas se repiten y dejan huecos', 'Entrevistas y cuestionarios'],
          ['El grupo no se entiende y las ideas no fluyen', 'Tormenta de ideas'],
          ['El sistema es enorme y describir cada interacción lleva meses', 'Casos de uso'],
          ['Los gerentes y expertos no pueden dejar su trabajo varios días', 'JAD']],
      w: 'Son las desventajas del cuadro de la tesis: información inicial redundante o incompleta (entrevistas), necesidad de compenetración del grupo (tormenta de ideas), mucho tiempo en sistemas grandes (casos de uso) y costo de involucrar a patrocinador, gerentes y expertos (JAD).',
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-47', l: 'ir6', dif: 2, t: 's', q: '¿Qué significa que un caso de uso considere al sistema como una <b>caja negra</b>?',
      o: ['Que describe lo que hace el actor y cómo responde el sistema, sin su interior',
          'Que describe las partes internas del sistema y cómo se comunican entre sí',
          'Que es un documento técnico que el cliente no necesita leer ni revisar',
          'Que el sistema se documenta recién al final, cuando ya está programado'],
      w: 'En el caso de uso importa la secuencia de interacciones entre el actor y el sistema, vista desde afuera; cómo está construido por dentro no se describe. Por eso lo entienden clientes y usuarios.',
      n: [null, 'Eso sería mirarlo como caja blanca, justo lo contrario.', 'Es al revés: la tesis destaca que los casos de uso son fáciles de entender para clientes y usuarios.', 'Los casos de uso se usan desde la elicitación, antes de construir.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-48', l: 'ir6', dif: 2, t: 's', q: '¿Por qué en la práctica se combina más de una técnica de elicitación en cada actividad de la IR?',
      o: ['Porque no hay una técnica mejor siempre: la adecuada depende del proyecto',
          'Porque una norma obliga a usar al menos dos técnicas en cada actividad',
          'Porque cada técnica sirve para una sola actividad y nunca para otras',
          'Porque así se evita tener que conocer el dominio antes de las reuniones'],
      w: 'El material dice que no existe una guía única, que cada técnica puede aplicarse en una o más actividades y que la más apropiada depende del proyecto; por eso se usa más de una.',
      n: [null, 'El material no menciona ninguna norma así.', 'Varias técnicas sirven para más de una actividad (casos de uso y ESRE, para las cuatro).', 'Conocer el dominio es imprescindible sea cual sea la técnica.'],
      src: 'Apunte de cátedra · Tesis LEL, cap. 2 · EcuRed: Ingeniería de requisitos' },
    { id: 'ir-49', l: 'ir6', dif: 2, t: 'vf', q: 'El brainstorming es especialmente útil al comienzo de la elicitación, cuando los requisitos todavía son difusos.',
      o: ['Verdadero: ayuda a generar muchas vistas del problema al inicio',
          'Falso: sirve solo para validar requisitos ya especificados',
          'Falso: solo sirve cuando los requisitos ya están muy claros'],
      w: 'La tesis dice que el brainstorming genera variedad de vistas del problema, sobre todo al comienzo de la elicitación, cuando los requisitos son muy difusos.',
      n: [null, 'Su objetivo es generar ideas, no validar un documento terminado.', 'Es al revés: rinde más cuando los requisitos todavía son difusos.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-77', l: 'ir6', dif: 3, t: 'caso', q: 'Al comienzo del proyecto de una cooperativa nadie tiene claro qué debería hacer el sistema. Se quiere juntar en una sola reunión la mayor cantidad posible de ideas de socios, empleados y técnicos. ¿Qué técnica conviene?',
      o: ['Brainstorming, con un jefe de sesión y sin críticas al generar',
          'Cuestionario con preguntas cerradas enviado a todos los socios',
          'Grabación en video del trabajo diario de los empleados',
          'Entrevistas individuales, empezando por el consejo directivo'],
      w: 'El brainstorming busca la máxima cantidad de ideas en grupo, sin críticas, y es especialmente útil al comienzo, cuando los requisitos todavía son difusos.',
      n: [null, 'Las preguntas cerradas predeterminan las respuestas: no sirven si todavía no se sabe qué preguntar.', 'La grabación sirve para analizar un proceso que ya existe, no para generar ideas nuevas.', 'Las entrevistas son individuales y lo que se pide es una sola reunión grupal.'],
      src: 'Tesis LEL, cap. 2 · Apunte de cátedra' },
    { id: 'ir-78', l: 'ir6', dif: 3, t: 'caso', q: 'Vas a entrevistar al dueño, a la encargada y a tres cajeros de un supermercado. ¿En qué orden conviene hacerlo?',
      o: ['Dueño, encargada y cajeros: de la visión global al detalle de cada tarea',
          'Cajeros, encargada y dueño: primero el detalle y al final los objetivos',
          'Todos juntos en una sola entrevista, para ahorrar tiempo de agenda',
          'Primero quien tenga la agenda más libre, sin importar su función'],
      w: 'El enfoque top-down empieza por los directivos, que dan la visión global, ayudan a fijar objetivos y reducen reticencias, y termina con los futuros usuarios, que aportan el detalle.',
      n: [null, 'Es el orden inverso: sin objetivos claros, el detalle cuesta ubicarlo.', 'Eso ya no es una entrevista individual; se parece más a una técnica grupal como JAD.', 'La agenda se tiene en cuenta para planificar fecha y hora, no para decidir el orden.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-79', l: 'ir6', dif: 2, t: 'vf', q: 'JAD se usa poco porque, cuando se aplica, suele dar malos resultados.',
      o: ['Falso: se usa poco por la organización que exige; cuando se aplica, rinde bien',
          'Verdadero: las reuniones grupales suelen terminar sin requisitos concretos',
          'Verdadero: los usuarios no participan y la documentación queda incompleta'],
      w: 'La tesis dice que JAD no se emplea con frecuencia por las necesidades de organización y porque no se adapta a los horarios de clientes y usuarios, pero que cuando se aplica suele tener buenos resultados.',
      n: [null, 'La tesis destaca lo contrario: evita requisitos demasiado vagos o demasiado específicos.', 'Una de sus ventajas es que involucra más a clientes y usuarios, que revisan la documentación.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-80', l: 'ir6', dif: 2, t: 's', q: '¿Por qué conviene estudiar el dominio del problema antes de reunirse con clientes y usuarios?',
      o: ['Para entender su vocabulario y sus necesidades sin perder su confianza',
          'Para poder escribir los requisitos sin necesidad de entrevistarlos',
          'Para imponerles la terminología técnica que va a usar el equipo',
          'Para saltear la validación, porque ya se sabe lo que necesitan'],
      w: 'La tesis advierte que reunirse sin conocer la actividad del cliente hace que no se entiendan sus necesidades y que se deteriore su confianza; además, el producto final puede no ser el esperado.',
      n: [null, 'Conocer el dominio prepara las reuniones; no las reemplaza.', 'Es al revés: la tesis pide centrarse en el léxico del cliente.', 'Conocer el dominio no reemplaza validar con el cliente.'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-86', l: 'ir6', dif: 1, t: 's', q: 'En la tabla de técnicas por actividad de EcuRed, ¿qué técnicas figuran en las <b>cuatro</b> actividades de la IR?',
      o: ['Casos de uso y ESRE', 'Entrevistas y observación', 'FODA y cadena de valor', 'Casa de calidad y checklist'],
      w: 'Según la tabla de EcuRed, casos de uso y ESRE sirven para extracción, análisis, especificación y validación.',
      n: [null, 'Figuran solo en extracción.', 'Figuran solo en análisis.', 'La casa de calidad figura en validación; el checklist, en extracción y validación.'],
      src: 'EcuRed: Ingeniería de requisitos' },

    /* ── ir7 ── */
    { id: 'ir-50', l: 'ir7', dif: 2, t: 'par', q: 'Uní cada subsección con la sección de la ERS (IEEE 830) en la que va.',
      o: [['Definiciones, acrónimos y abreviaturas', '1. Introducción'],
          ['Características de los usuarios', '2. Descripción general'],
          ['Requisitos de rendimiento', '3. Requisitos específicos'],
          ['Resultados de análisis de costos', '4. Apéndices']],
      w: 'Definiciones es la 1.3; características de los usuarios, la 2.3; rendimiento, la 3.3; y el análisis de costos es un ejemplo de contenido de los apéndices.',
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-51', l: 'ir7', dif: 3, t: 'caso', q: 'En la ERS de un sistema de ventas hay que dejar asentado que soportará 200 usuarios conectados a la vez y 30 transacciones por segundo. ¿En qué subsección del IEEE 830 va?',
      o: ['3.3 Requisitos de rendimiento',
          '3.5 Atributos del sistema',
          '2.4 Restricciones',
          '3.1 Interfaces externas'],
      w: 'La 3.3 detalla la carga esperada: número de terminales, usuarios simultáneos y transacciones por segundo.',
      n: [null, 'La 3.5 trata atributos de calidad como fiabilidad, mantenibilidad, portabilidad y seguridad.', 'La 2.4 describe limitaciones impuestas a los desarrolladores.', 'La 3.1 describe interfaces de usuario, con otros sistemas y de comunicaciones.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-52', l: 'ir7', dif: 1, t: 's', q: '¿Qué subsección de la ERS (IEEE 830) describe los factores que, si cambian (por ejemplo, el sistema operativo previsto), obligan a revisar los requisitos?',
      o: ['2.5 Suposiciones y dependencias',
          '2.6 Requisitos futuros',
          '1.2 Ámbito del sistema',
          '2.1 Perspectiva del producto'],
      w: 'La 2.5 describe los factores que, si cambian, pueden afectar a los requisitos; la plantilla usa justamente el ejemplo del sistema operativo.',
      n: [null, 'La 2.6 esboza mejoras futuras del sistema.', 'La 1.2 dice qué hará y qué no hará el sistema y sus beneficios.', 'La 2.1 relaciona el producto con otros productos o con el sistema mayor.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-53', l: 'ir7', dif: 2, t: 'm', q: 'Marcá todas las situaciones en las que conviene usar un PDL.',
      o: ['Una operación es una secuencia de acciones simples cuyo orden importa',
          'Hay que especificar interfaces de hardware y software',
          'Hay que explicarle los servicios a un gerente sin formación técnica',
          'Hay que especificar el orden de los bits de un subsistema existente'],
      c: [0, 1],
      w: 'Sommerville recomienda el PDL para secuencias de acciones simples con orden importante y para especificar interfaces de hardware y software.',
      n: [null, null, 'Para lectores no técnicos se usan requisitos del usuario en lenguaje natural.', 'Para representaciones de datos como el orden de bits no se recomienda un PDL basado en Java.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-54', l: 'ir7', dif: 1, t: 'vf', q: 'El IEEE 830 obliga a seguir estrictamente su organización y formato para que el documento sea válido.',
      o: ['Falso: no es obligatorio, pero debe incluir toda esa información',
          'Verdadero: cualquier cambio de formato invalida la ERS ante el cliente',
          'Verdadero: es un estándar que ningún autor ha criticado nunca'],
      w: 'La plantilla aclara que no es obligatorio seguir estrictamente la organización del estándar, pero un buen documento debe incluir de una forma u otra toda su información.',
      n: [null, 'La plantilla dice explícitamente que no es obligatorio seguir el formato al pie de la letra.', 'La plantilla menciona que el estándar fue criticado por múltiples autores.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-55', l: 'ir7', dif: 1, t: 's', q: '¿Qué notación se basa en máquinas de estado finito o conjuntos y, por no ser ambigua, reduce las discusiones entre cliente y contratista?',
      o: ['Especificaciones matemáticas', 'Lenguaje natural estructurado', 'Notaciones gráficas', 'Lenguajes de descripción de diseño'],
      w: 'Sommerville describe así las especificaciones matemáticas, una de las cuatro alternativas al lenguaje natural.',
      n: [null, 'El lenguaje estructurado usa formas estándar o plantillas.', 'Las notaciones gráficas usan un lenguaje gráfico con anotaciones de texto.', 'Los lenguajes de descripción de diseño se parecen a uno de programación, pero más abstractos.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-67', l: 'ir7', dif: 1, t: 'vf', q: 'En la sección 3 de la ERS, cada requisito debe poder identificarse de manera unívoca con un código o numeración.',
      o: ['Verdadero: la plantilla lo pide como principio de la sección 3',
          'Falso: alcanza con que los requisitos estén en lenguaje natural',
          'Falso: la numeración solo se exige en la sección de apéndices'],
      w: 'Entre los principios de la sección 3, la plantilla IEEE 830 pide que todo requisito sea unívocamente identificable mediante un código o sistema de numeración.',
      n: [null, 'El lenguaje natural no reemplaza la identificación de cada requisito.', 'La identificación unívoca se pide justamente para los requisitos específicos.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-56', l: 'ir7', dif: 1, t: 's', q: 'Al organizar la subsección 3.2 (Funciones) de la ERS «por objetos», ¿qué aclara el IEEE 830?',
      o: ['Que no obliga a que el diseño siga el paradigma orientado a objetos',
          'Que obliga a diseñar el sistema con el paradigma orientado a objetos',
          'Que es la única organización que admite la versión actual del estándar',
          'Que reemplaza a la organización por jerarquía funcional de los DFD'],
      w: 'La plantilla dice que organizar por objetos no implica que el diseño siga la orientación a objetos; además, cualquier organización elegida debe justificarse.',
      n: [null, 'La plantilla aclara justamente lo contrario.', 'Hoy se admiten varias: por usuario, objetos, objetivos, estímulos o jerarquía funcional.', 'La jerarquía funcional sigue siendo una opción válida.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-57', l: 'ir7', dif: 3, t: 'caso', q: 'Al especificar con forma estándar la función «registrar préstamo» de una biblioteca se anota: «el socio está registrado y no tiene préstamos vencidos». ¿Qué ítem de la forma estándar es?',
      o: ['Precondición', 'Postcondición', 'Efecto colateral', 'Salida de la función'],
      w: 'La precondición indica lo que tiene que cumplirse antes de invocar la función; la postcondición, lo que será verdad después (por ejemplo, que el ejemplar figure como prestado).',
      n: [null, 'La postcondición describe el estado después de ejecutar la función, no una condición previa.', 'Un efecto colateral es una consecuencia adicional de ejecutar la función.', 'Las salidas son lo que la función produce y adónde va.'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-81', l: 'ir7', dif: 3, t: 'caso', q: 'En la ERS de un sistema de turnos querés delimitar su alcance: dejar escrito, en una sola subsección, qué hará (turnos y recordatorios) y, sobre todo, que <b>no</b> facturará a las obras sociales. ¿En qué subsección del IEEE 830 va?',
      o: ['1.2 Ámbito del sistema', '2.2 Funciones del producto', '2.6 Requisitos futuros', '3.2 Funciones'],
      w: 'En 1.2 Ámbito del sistema se explica lo que el sistema hará y lo que no hará, junto con sus beneficios y objetivos.',
      n: [null, '2.2 resume las funciones que sí tendrá, sin delimitar lo que queda afuera.', '2.6 esboza mejoras posibles a futuro; acá se trata de fijar el límite del sistema actual.', '3.2 detalla cada función del sistema; no es el lugar para delimitar el alcance.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-82', l: 'ir7', dif: 2, t: 's', q: '¿Para qué sirve que la sección 2 de la ERS describa el contexto de los requisitos y no los requisitos mismos?',
      o: ['Para que los requisitos de la sección 3 se detallen y se entiendan mejor',
          'Para que el cliente pueda aprobar el sistema sin tener que leer la sección 3',
          'Para reemplazar a los apéndices con información que no forma parte de la ERS',
          'Para dejar los requisitos abiertos y poder cambiarlos sin avisarle al cliente'],
      w: 'La plantilla dice que la sección 2 describe los factores que afectan al producto y a sus requisitos; eso permite definir con detalle los requisitos en la sección 3 y hace que sean más fáciles de entender.',
      n: [null, 'La sección 3 es la más importante; la 2 no la reemplaza.', 'Los apéndices siguen existiendo para la información que no forma parte de la ERS.', 'La ERS busca un acuerdo con el cliente, no dejar los requisitos abiertos.'],
      src: 'IEEE 830 (plantilla ERS)' },

    /* ── ir8 ── */
    { id: 'ir-58', l: 'ir8', dif: 3, t: 'caso', q: 'En la ERS de un sistema escolar aparece un requisito que nadie sabe de dónde salió: no figura en ninguna entrevista ni documento. ¿Qué característica de una buena ERS no se cumple?',
      o: ['Trazable', 'Consistente', 'Modificable', 'Clasificada'],
      w: 'La trazabilidad hacia atrás indica el origen (documento, persona) de cada requisito.',
      n: [null, 'Consistente se refiere a que los requisitos no se contradigan.', 'Modificable se refiere a poder hacer cambios de forma fácil y completa.', 'Clasificada se refiere a la importancia o la estabilidad de cada requisito.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-59', l: 'ir8', dif: 3, t: 'vf', q: 'Si una ERS dice en un punto que los turnos se cancelan con 24 h de anticipación y en otro que con 48 h, la característica que falla es la completitud.',
      o: ['Falso: falla la consistencia, porque los requisitos se contradicen',
          'Verdadero: falta definir cuál de los dos plazos es el válido',
          'Falso: falla la trazabilidad, porque no se sabe quién los pidió'],
      w: 'Dos requisitos contradictorios hacen inconsistente la ERS; un conjunto contradictorio no es implementable.',
      n: [null, 'No falta un requisito: sobran dos que se contradicen.', 'El enunciado no dice nada del origen; el defecto es la contradicción.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-60', l: 'ir8', dif: 3, t: 'caso', q: 'La ERS de un cajero automático describe qué hace el sistema con tarjetas válidas, pero no dice qué hace si se ingresa una tarjeta vencida. ¿Qué característica falla?',
      o: ['Completa', 'No ambigua', 'Modificable', 'Clasificada'],
      w: 'La plantilla pide, para que la ERS sea completa, incluir las respuestas del sistema a entradas válidas y no válidas.',
      n: [null, 'Lo que hay escrito no admite varias interpretaciones: lo que falta es un caso.', 'Modificable trata de poder cambiar la ERS con facilidad.', 'Clasificada trata de la importancia o estabilidad de los requisitos.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-61', l: 'ir8', dif: 1, t: 'par', q: 'Uní cada característica de una buena ERS con su definición.',
      o: [['Correcta', 'Cada requisito refleja alguna necesidad real'],
          ['No ambigua', 'Cada requisito tiene una sola interpretación'],
          ['Clasificada', 'Requisitos ordenados por importancia o estabilidad'],
          ['Verificable', 'Hay un proceso finito y no costoso para comprobarlo'],
          ['Modificable', 'Los cambios se hacen de forma fácil, completa y consistente']],
      w: 'Son definiciones de la plantilla IEEE 830. Las otras tres características de la lista son completa, consistente y trazable.',
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-62', l: 'ir8', dif: 2, t: 'vf', q: 'La trazabilidad hacia adelante indica de qué documento o persona salió un requisito.',
      o: ['Falso: eso es hacia atrás; hacia adelante indica qué componentes lo realizan',
          'Verdadero: hacia adelante muestra el origen del requisito dentro del proyecto',
          'Falso: hacia adelante indica qué requisitos se van a agregar en versiones futuras'],
      w: 'Hacia atrás: el origen del requisito. Hacia adelante: los componentes del sistema que realizan ese requisito.',
      n: [null, 'Ese es el sentido de la trazabilidad hacia atrás.', 'Los requisitos futuros son una subsección de la ERS (2.6), no la trazabilidad.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-63', l: 'ir8', dif: 2, t: 'm', q: 'Marcá todas las expresiones que introducen ambigüedad en un requisito.',
      o: ['«a veces»', '«bien»', '«adecuado»', '«en menos de 2 segundos»', '«no más de dos errores por día»'],
      c: [0, 1, 2],
      w: 'La plantilla cita «a veces», «bien» y «adecuado» como expresiones que introducen ambigüedad y hacen que el requisito no sea verificable.',
      n: [null, null, null, 'Es una medida concreta y comprobable.', 'Es la medida que usa Sommerville para volver verificable una meta.'],
      src: 'IEEE 830 (plantilla ERS) · Sommerville, cap. 5' },
    { id: 'ir-64', l: 'ir8', dif: 1, t: 's', q: 'En una ERS «clasificada», ¿cómo se ordenan los requisitos por importancia?',
      o: ['Esenciales, condicionales u opcionales',
          'Funcionales, no funcionales o del dominio',
          'Del usuario, del sistema o de diseño',
          'Del producto, organizacionales o externos'],
      w: 'La característica «clasificada» ordena los requisitos por importancia (esenciales, condicionales u opcionales) o por estabilidad.',
      n: [null, 'Esa es la clasificación por tipo de Sommerville, no por importancia.', 'Esos son los niveles de descripción de Sommerville.', 'Esa es la clasificación de los no funcionales.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-65', l: 'ir8', dif: 3, t: 'caso', q: 'Un requisito dice: «El sistema funcionará sin fallas durante 50 años de uso continuo». Aunque tiene un número, ¿por qué no es verificable?',
      o: ['Porque no hay un proceso finito y no costoso para comprobarlo',
          'Porque usa una palabra ambigua, como «adecuado» o «bien»',
          'Porque no indica de qué documento o persona salió el requisito',
          'Porque contradice a otro requisito de fiabilidad de la ERS'],
      w: 'Verificable exige un proceso finito y no costoso para demostrar que el sistema cumple el requisito. Comprobarlo llevaría 50 años: pasa lo mismo que con el ejemplo de la nube tóxica de la plantilla.',
      n: [null, 'La redacción es precisa: el problema no es la ambigüedad sino el costo de probarlo.', 'Eso sería un problema de trazabilidad, no de verificabilidad.', 'El enunciado no menciona ningún otro requisito: no hay contradicción.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-66', l: 'ir8', dif: 2, t: 'vf', q: 'Validar los requisitos implica verificar que sean consistentes y completos.',
      o: ['Verdadero: la validación busca que describan un sistema aceptable',
          'Falso: validar es solo pedirle al cliente que firme el documento',
          'Falso: validar es escribir el código que cumple los requisitos'],
      w: 'El apunte dice que la validación verifica todos los requisitos del documento para asegurar que describen el sistema al menos de forma aceptable, lo que implica que sean consistentes y completos.',
      n: [null, 'La validación también es un control interno del equipo, no solo una firma.', 'La validación es parte de la IR, no de la implementación.'],
      src: 'Apunte de cátedra' },
    { id: 'ir-83', l: 'ir8', dif: 2, t: 'vf', q: 'Un requisito ambiguo igual puede ser verificable si se lo prueba muchas veces.',
      o: ['Falso: si admite varias lecturas, no hay una prueba única que lo demuestre',
          'Verdadero: con suficientes pruebas, cualquier requisito termina verificado',
          'Verdadero: la ambigüedad afecta la trazabilidad, no la verificabilidad'],
      w: 'El IEEE 830 dice que un requisito ambiguo no es, en general, verificable: cada uno lo interpretaría y lo probaría a su manera.',
      n: [null, 'Probar muchas veces no resuelve qué se está probando si el requisito admite varias lecturas.', 'La trazabilidad trata del origen y del destino del requisito; la ambigüedad impide verificar.'],
      src: 'IEEE 830 (plantilla ERS)' },
    { id: 'ir-84', l: 'ir8', dif: 3, t: 'caso', q: 'Un programador agregó a la ERS de una farmacia un requisito para mandar promociones por SMS porque le pareció útil. Quedó anotado que la idea fue suya, pero la farmacia no lo necesita. ¿Qué característica de una buena ERS falla?',
      o: ['Correcta', 'Trazable', 'Consistente', 'Verificable'],
      w: 'La ERS es correcta si todo requisito refleja alguna necesidad real. Este requisito no responde a ninguna necesidad de la farmacia, así que el sistema implementado no sería exactamente el deseado.',
      n: [null, 'El origen está anotado (fue idea del programador): la trazabilidad hacia atrás se cumple.', 'No se contradice con otro requisito.', 'Se podría probar fácilmente si se envían o no los SMS: el problema es que nadie lo necesita.'],
      src: 'IEEE 830 (plantilla ERS)' }
  ],

  /* ═════════════════════════ TARJETAS ═════════════════════════ */
  tarjetas: [
    ['Requisito', 'Condición o capacidad que el sistema tiene que tener: algo que hace o una restricción que respeta. El IEEE le da tres acepciones: necesidad del usuario, exigencia formal (contrato, estándar) y su representación escrita.', 'ir1', 'Requisito (IEEE)'],
    ['Ingeniería de requisitos (IR)', 'Proceso de descubrir, documentar y mantener los requisitos de un sistema de forma sistemática y repetible. Su meta: una especificación correcta y completa, acordada entre cliente y desarrolladores.', 'ir1', 'Ingeniería de requisitos (cátedra)'],
    ['¿Qué subraya la definición de IR de Boehm?', 'Que la especificación sea completa, consistente y no ambigua, y sirva de base de acuerdos entre todas las partes.', 'ir1', 'IR según Boehm'],
    ['¿Qué subraya la definición de IR de Leite?', 'El intercambio de puntos de vista para recopilar y modelar lo que hará el sistema. Su producto es un modelo del que sale el documento de requisitos.', 'ir1', 'IR según Leite'],
    ['Beneficios de la IR', 'Gestión estructurada, mejor predicción de cronogramas, menos costos y retrasos, más calidad, mejor comunicación y menos rechazos de usuarios.', 'ir1'],
    ['Requisito funcional', 'Declaración de un servicio que provee el sistema y de cómo reacciona en situaciones particulares.', 'ir2'],
    ['Requisito no funcional', 'Restricción sobre los servicios o funciones (tiempo, proceso, estándares). Se refiere a propiedades emergentes: fiabilidad, tiempo de respuesta, almacenamiento. Suele ser más crítico.', 'ir2'],
    ['Requisito del dominio', 'Sale del dominio de aplicación y refleja sus características. Puede ser funcional o no funcional. Ej.: biblioteca con interfaz basada en el estándar Z39.50.', 'ir2'],
    ['Completitud y consistencia', 'Completitud: están definidos todos los servicios pedidos. Consistencia: no hay definiciones contradictorias.', 'ir2'],
    ['No funcionales según el apunte', 'Rendimiento (tiempo de respuesta y solicitudes atendidas), seguridad (autenticación, autorización, cifrado) y calidad (conformidad, usabilidad, confiabilidad, mantenibilidad).', 'ir2'],
    ['No funcionales del producto', 'Especifican el comportamiento del producto: eficiencia (desempeño y espacio), fiabilidad, portabilidad, usabilidad.', 'ir3'],
    ['No funcionales organizacionales', 'Derivan de políticas y procedimientos de la organización del cliente y del desarrollador: entrega, implementación, estándares.', 'ir3'],
    ['No funcionales externos', 'Factores externos al sistema y a su proceso: interoperabilidad, éticos, legislativos (privacidad, seguridad).', 'ir3'],
    ['Meta vs. requisito verificable', 'Meta: «fácil de usar». Verificable: «tras 2 h de capacitación, no más de 2 errores por día». Hay que poder medirlo.', 'ir3'],
    ['Métricas de fiabilidad y robustez', 'Fiabilidad: tiempo promedio entre fallas, disponibilidad, tasa de fallas. Robustez: tiempo de reinicio tras una falla, probabilidad de corrupción de datos.', 'ir3'],
    ['Requisitos del usuario', 'Declaraciones en lenguaje natural y diagramas simples de los servicios y restricciones, para lectores sin conocimiento técnico y sin detalles de diseño.', 'ir4'],
    ['Requisitos del sistema', 'Versión detallada y precisa de los del usuario (especificación funcional). Sirve de contrato entre comprador y desarrollador y es el punto de partida del diseño.', 'ir4'],
    ['Especificación del diseño', 'Descripción abstracta del diseño del software, base para un diseño e implementación detallados. La leen arquitectos del sistema, desarrolladores y, quizás, ingenieros clientes.', 'ir4'],
    ['Pautas para redactar requisitos del usuario', 'Formato estándar, lenguaje consistente, resaltar las partes clave y evitar la jerga técnica de computación.', 'ir4', 'Pautas de redacción (Sommerville)'],
    ['Actividades del proceso de IR', 'Extracción → análisis → especificación → validación.', 'ir5', 'Actividades de IR (cátedra)'],
    ['Validación de requisitos', 'Etapa final: comprobar que los requisitos escritos describan, al menos de forma aceptable, el sistema que se quiere (consistentes y completos). La revisan el equipo (control interno) y el cliente (control externo).', 'ir5', 'Validación (cátedra)'],
    ['Proceso de Pressman', 'Reconocimiento del problema → evaluación y síntesis → modelización → especificación → revisión.', 'ir5'],
    ['Proceso de Loucopoulos', 'Elicitación → especificación → validación. La validación va en paralelo y se aplica también a modelos intermedios.', 'ir5'],
    ['Método CORE', 'Siete etapas: definición del problema, puntos de vista, colección tabular, estructuración de datos, modelado individual, modelado combinado, análisis de restricciones.', 'ir5'],
    ['Factores que dificultan especificar', 'Poca comunicación, técnicas inadecuadas, poco tiempo de análisis, no considerar alternativas y cambios en los requisitos.', 'ir5'],
    ['Fases de la entrevista', 'Preparación → realización (apertura, desarrollo, terminación) → análisis. Máx. 2 h, 20 % entrevistador / 80 % entrevistado, orden top-down.', 'ir6'],
    ['Preguntas abiertas y cerradas', 'Abiertas: el encuestado responde con su propia terminología. Cerradas: se predeterminan las respuestas y elige una.', 'ir6'],
    ['Fases del brainstorming', 'Preparación → generación (sin críticas, muchas ideas, combinar) → consolidación (revisar, descartar, priorizar) → documentación. De 4 a 10 participantes.', 'ir6'],
    ['Caso de uso', 'Secuencia de interacciones entre el sistema, visto como caja negra, y uno o más actores (personas u otros sistemas). Propuesto por Jacobson.', 'ir6'],
    ['Evento vs. caso de uso', 'Evento: algo puntual de afuera al que el sistema responde (una entrada, un proceso, una salida). Caso de uso: el diálogo completo entre actor y sistema; puede agrupar varios eventos.', 'ir6'],
    ['JAD', 'Joint Application Development (IBM, 1977): reuniones grupales de 2 a 4 días. Principios: dinámica de grupo, ayudas visuales, proceso organizado, documentación WYSIWYG.', 'ir6'],
    ['ERS', 'Especificación de requisitos del software: la declaración oficial de lo que se les pide a los desarrolladores (documento de requisitos). Incluye los requisitos del usuario y los del sistema. El IEEE 830 la organiza en 4 secciones.', 'ir7'],
    ['PDL', 'Lenguaje de descripción de programas: deriva de uno de programación (Java, Ada) y especifica de forma operacional. Se verifica con herramientas; útil para secuencias de acciones ordenadas e interfaces de hardware y software.', 'ir7'],
    ['Estructura de la ERS (IEEE 830)', '1 Introducción · 2 Descripción general (contexto) · 3 Requisitos específicos (la más larga) · 4 Apéndices.', 'ir7'],
    ['Organizar las funciones (3.2)', 'Por tipos de usuario, objetos, objetivos, estímulos o jerarquía funcional, justificando la elección.', 'ir7'],
    ['Buena ERS (IEEE 830)', 'Correcta, no ambigua, completa, consistente, clasificada, verificable, modificable y trazable.', 'ir8'],
    ['Requisito verificable', 'Existe un proceso finito y no costoso para demostrar que el sistema lo cumple. «A veces», «bien», «adecuado» lo impiden.', 'ir8'],
    ['Trazabilidad', 'Hacia atrás: origen del requisito (documento, persona). Hacia adelante: componentes del sistema que lo realizan.', 'ir8']
  ],

  /* ═════════════════════════ DESARROLLO ═════════════════════════ */
  desarrollo: [
    { id: 'ir-d1', l: 'ir2',
      q: 'Explicá la diferencia entre requisitos funcionales y no funcionales, dá un ejemplo de cada uno para un sistema de turnos médicos y justificá por qué los no funcionales suelen ser más críticos.',
      a: '<p>Los requisitos <b>funcionales</b> declaran los servicios que el sistema tiene que proveer y cómo reacciona en situaciones particulares: responden a «¿qué hace?». Por ejemplo: «El sistema permitirá al paciente pedir un turno eligiendo médico, día y horario».</p><p>Los <b>no funcionales</b> no describen una función puntual, sino restricciones sobre los servicios o propiedades emergentes del sistema, como la fiabilidad, el tiempo de respuesta o la capacidad de almacenamiento. Por ejemplo: «El sistema confirmará cada turno en menos de 3 segundos con 100 usuarios conectados».</p><p>Los no funcionales suelen ser más críticos que un funcional aislado porque afectan al sistema entero: si falta una función, el resto sigue sirviendo; pero si el sistema es tan lento o tan poco confiable que nadie puede usarlo, todas las funciones quedan inutilizables. Por eso además conviene escribirlos de forma verificable, con una medida concreta.</p>',
      k: ['Define funcional como servicio que da el sistema y cómo reacciona',
          'Define no funcional como restricción o propiedad emergente',
          'Da un ejemplo funcional pertinente para turnos',
          'Da un ejemplo no funcional con una medida concreta',
          'Justifica la criticidad: si falla un no funcional, el sistema puede quedar inutilizable'],
      src: 'Sommerville, cap. 5' },
    { id: 'ir-d2', l: 'ir3',
      q: 'Un cliente pide que el sistema sea «rápido y fácil de usar». Explicá por qué así no sirve como requisito y reescribilo para que sea verificable, justificando tu respuesta.',
      a: '<p>«Rápido y fácil de usar» es una <b>meta</b>, no un requisito verificable. La meta expresa una intención general; el requisito no funcional verificable fija una medida que se puede comprobar. Un requisito es verificable si existe un proceso finito y no costoso para demostrar que el sistema lo cumple, y palabras vagas como «bien» o «adecuado» introducen ambigüedad. Así como está, cada uno entendería algo distinto por «rápido».</p><p>Conviene separarlo en dos requisitos (así se evita además la conjunción de requerimientos) y ponerles métricas: «El sistema responderá cada consulta en menos de 2 segundos con 50 usuarios conectados» (tiempo de respuesta) y «Después de una capacitación de dos horas, los usuarios no cometerán más de dos errores por día» (usabilidad, como en el ejemplo de Sommerville). Como a los clientes les cuesta traducir sus metas en números, el analista propone los valores y el cliente los valida.</p>',
      k: ['Identifica que es una meta y no un requisito verificable',
          'Usa la definición de verificable (proceso finito y no costoso) o el problema de la ambigüedad',
          'Separa rapidez y facilidad de uso en dos requisitos',
          'Reescribe la rapidez con una métrica (tiempo de respuesta, transacciones por segundo)',
          'Reescribe la facilidad de uso con una medida (capacitación y errores por día)'],
      src: 'Sommerville, cap. 5 · IEEE 830 (plantilla ERS)' },
    { id: 'ir-d3', l: 'ir4',
      q: 'Compará los requisitos del usuario y los del sistema: cómo se escriben, quién los lee y para qué sirve cada uno. Dá un ejemplo de los dos niveles para un mismo servicio.',
      a: '<p>Los <b>requisitos del usuario</b> son declaraciones abstractas, en lenguaje natural y con diagramas simples, de los servicios y las restricciones del sistema. Se escriben para lectores sin formación técnica (administradores del cliente y del contratista, usuarios finales) y no incluyen detalles de diseño. Sirven para que el cliente entienda y acuerde qué se va a construir, y para licitar sin atar a los contratistas a una solución.</p><p>Los <b>requisitos del sistema</b> son su versión ampliada: describen con detalle y precisión los mismos servicios. Los leen usuarios finales, ingenieros clientes, arquitectos y desarrolladores; funcionan como <b>contrato</b> entre comprador y desarrollador y son el punto de partida del diseño.</p><p>Ejemplo. Del usuario: «El sistema permitirá registrar préstamos de libros». Del sistema: «1.1 El bibliotecario ingresará el número de socio y el código del ejemplar. 1.2 El sistema rechazará el préstamo si el socio tiene préstamos vencidos. 1.3 El préstamo vencerá a los 14 días».</p>',
      k: ['Del usuario: lenguaje natural, abstracto, sin diseño',
          'Del sistema: detallado y preciso (versión ampliada)',
          'Señala lectores distintos (administradores solo los del usuario; desarrolladores los del sistema)',
          'Los del sistema sirven de contrato y de punto de partida del diseño',
          'El ejemplo muestra el mismo servicio en los dos niveles'],
      src: 'Sommerville, cap. 5 · Apunte de cátedra' },
    { id: 'ir-d4', l: 'ir5',
      q: 'Explicá las cuatro actividades de la IR según la cátedra y compará el lugar que ocupa la validación con la postura de Loucopoulos.',
      a: '<p>Para la cátedra la IR tiene cuatro actividades. La <b>extracción</b> (elicitación) abre cada ciclo: es descubrir los requisitos con clientes y usuarios. El <b>análisis</b> trabaja sobre un bosquejo inicial: se leen e investigan los requisitos, se resaltan problemas, se buscan alternativas y se discuten con el cliente. La <b>especificación</b> documenta lo acordado con el nivel de detalle adecuado; es el «pasar en limpio» del análisis y en la práctica se hace junto con él. La <b>validación</b> es la etapa final: verifica que los requisitos del documento sean consistentes y completos, con un control interno (el equipo) y externo (el cliente).</p><p>Loucopoulos también termina su lista con la validación, pero dice que ocurre <b>en paralelo</b> con la elicitación y la especificación y que se aplica a los modelos intermedios, cada vez que entra o se integra información nueva. No se contradicen: siempre hay una validación final, pero validar antes detecta los errores cuando corregirlos es más barato.</p>',
      k: ['Nombra las cuatro actividades en orden',
          'Explica qué se hace en cada una (al menos distingue análisis de especificación)',
          'Validación de la cátedra: final, consistente y completo, control interno y externo',
          'Loucopoulos: validación en paralelo y sobre modelos intermedios',
          'Concilia las posturas o explica la ventaja de validar temprano'],
      src: 'Apunte de cátedra · Tesis LEL, cap. 2' },
    { id: 'ir-d5', l: 'ir6',
      q: 'Compará la entrevista y JAD como técnicas de elicitación: cómo se hacen, qué ventajas y desventajas tiene cada una y en qué situación elegirías cada una.',
      a: '<p>La <b>entrevista</b> es la técnica más usada. Se prepara (estudiar el dominio, elegir a quién entrevistar de arriba hacia abajo, fijar objetivo y agenda), se realiza (apertura, desarrollo de no más de dos horas con el 80 % del tiempo para el entrevistado, terminación) y se analiza. Es flexible, da mucha información y se combina con otras técnicas, pero al principio la información puede ser redundante o incompleta y contrastar muchas opiniones lleva tiempo.</p><p><b>JAD</b> (IBM, 1977) reemplaza las entrevistas individuales por reuniones grupales de 2 a 4 días, con dinámica de grupo, ayudas visuales, un proceso organizado y documentación WYSIWYG. Ahorra tiempo porque las opiniones no se contrastan por separado, todo el grupo revisa los documentos y los usuarios se involucran más; pero exige mucha organización y es costoso sacar a gerentes y expertos de su trabajo.</p><p>Elegiría entrevistas con pocos interesados o agendas difíciles, y JAD cuando hay muchos sectores con opiniones distintas que pueden reunirse varios días.</p>',
      k: ['Describe las fases o reglas de la entrevista (preparación, 2 h, 20/80, top-down)',
          'Describe JAD: reuniones grupales de 2 a 4 días y sus principios',
          'Da una ventaja y una desventaja de la entrevista',
          'Da una ventaja y una desventaja de JAD',
          'Justifica en qué situación conviene cada una'],
      src: 'Tesis LEL, cap. 2' },
    { id: 'ir-d6', l: 'ir8',
      q: 'Elegí tres características de una buena ERS según el IEEE 830, explicá qué significa cada una y dá un ejemplo de un requisito que no la cumpla.',
      a: '<p><b>No ambigua</b>: cada requisito tiene una sola interpretación; los términos con varios sentidos se definen en el glosario. No la cumple «El sistema emitirá una alerta cuando el stock llegue a un nivel adecuado», porque cada uno entiende «adecuado» a su manera.</p><p><b>Consistente</b>: los requisitos no se contradicen, porque un conjunto contradictorio no se puede implementar. No la cumple una ERS que en un punto dice que los turnos se cancelan con 24 h de anticipación y en otro, con 48 h.</p><p><b>Verificable</b>: existe un proceso finito y no costoso para demostrar que el sistema cumple el requisito. No la cumple «El sistema responderá rápido» (no hay medida) ni «en caso de accidente, la nube tóxica no superará los 25 km» (comprobarlo costaría demasiado). Se arregla con medidas concretas: «responderá en menos de 2 segundos».</p><p>Las otras cinco características son correcta, completa, clasificada, modificable y trazable.</p>',
      k: ['Nombra correctamente tres de las ocho características',
          'Define cada una de acuerdo con la plantilla',
          'Da un contraejemplo pertinente para cada una',
          'Muestra cómo se corregiría al menos uno de los ejemplos'],
      src: 'IEEE 830 (plantilla ERS)' }
  ],

  /* ═════════════════════════ CASOS ═════════════════════════ */
  casos: [
    { id: 'ir-k1', t: 'Turnos de una clínica', l: 'ir3',
      esc: '<p>Una clínica de barrio con doce médicos da los turnos por teléfono y los anota en una agenda de papel. Cada semana hay turnos superpuestos y pacientes que llegan sin estar anotados. La directora, que no tiene formación técnica, quiere un sistema en el que los pacientes pidan turno por la web, las cinco recepcionistas confirmen o cancelen turnos y cada médico vea su agenda del día.</p><p>En la primera reunión, la directora pidió además: «tiene que ser rápido y fácil de usar», «tiene que funcionar con el sistema de facturación que ya usamos», «los datos de los pacientes no los puede ver cualquiera: lo exige la ley» y «lo queremos funcionando antes de marzo». Los médicos tienen muy poco tiempo libre; las recepcionistas son las que saben dónde se producen hoy los errores.</p>',
      src: 'Elaboración propia sobre Sommerville, cap. 5 · Tesis LEL, cap. 2 · IEEE 830 (plantilla ERS)',
      preguntas: [
        { id: 'ir-k1-1', l: 'ir2', dif: 3, t: 'm', q: 'Con el criterio de Sommerville, marcá todos los pedidos que son requisitos <b>funcionales</b>.',
          o: ['Los pacientes podrán pedir turno por la web',
              'Las recepcionistas podrán confirmar o cancelar turnos',
              'Cada médico podrá consultar su agenda del día',
              'El sistema funcionará con el de facturación actual',
              'El sistema estará funcionando antes de marzo',
              'El sistema será rápido y fácil de usar'],
          c: [0, 1, 2],
          w: 'Pedir turno, confirmarlo o cancelarlo y consultar la agenda son servicios del sistema. Los otros tres son no funcionales para Sommerville (interoperabilidad, entrega y una meta de rendimiento y usabilidad). Ojo: el apunte de cátedra pone los plazos de finalización (y la integración con otros sistemas) entre los funcionales; por eso la consigna fija el criterio.',
          n: [null, null, null, 'Es un no funcional externo: fija con qué otro sistema tiene que operar (interoperabilidad).', 'Es un no funcional organizacional: fija un plazo de entrega.', 'Es una meta no funcional (rendimiento y usabilidad), no un servicio.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir-k1-2', l: 'ir3', dif: 3, t: 'caso', q: '«Lo queremos funcionando antes de marzo». Dentro de los no funcionales de Sommerville, ¿de qué tipo es?',
          o: ['Organizacional, de entrega',
              'Externo, legislativo',
              'Del producto, de eficiencia',
              'Externo, de interoperabilidad'],
          w: 'Un plazo de entrega sale de las políticas y necesidades de la organización, no del comportamiento del producto ni de un factor externo: es organizacional, de entrega.',
          n: [null, 'Los legislativos vienen de una ley, como el pedido sobre los datos de los pacientes.', 'La eficiencia fija rapidez o memoria del producto, no una fecha.', 'La interoperabilidad es el pedido de funcionar con el sistema de facturación.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir-k1-3', l: 'ir8', dif: 3, t: 'caso', q: '¿Qué problema tiene el pedido «tiene que ser rápido y fácil de usar» tal como lo dijo la directora, y cómo se resuelve?',
          o: ['No es verificable: hay que fijarle medidas, como segundos o errores por día',
              'No es consistente: contradice el pedido de proteger los datos de los pacientes',
              'No es trazable: no queda claro quién de la clínica hizo ese pedido y cuándo',
              'No es correcto: la clínica en realidad no necesita un sistema que sea rápido'],
          w: 'Es una meta: «rápido» y «fácil» no se pueden comprobar. Se vuelve verificable con medidas, como un tiempo de respuesta máximo o una cantidad de errores por día después de una capacitación (el ejemplo de Sommerville).',
          n: [null, 'Rapidez y protección de datos no se contradicen.', 'El origen se conoce: lo pidió la directora en la primera reunión.', 'La necesidad es real (hoy el proceso falla); el problema es cómo está redactada.'],
          src: 'Sommerville, cap. 5 · IEEE 830 (plantilla ERS)' },
        { id: 'ir-k1-4', l: 'ir6', dif: 3, t: 'caso', q: 'El analista quiere entender cómo se arma hoy la agenda y en qué momento aparecen los turnos superpuestos. ¿Qué técnica le conviene más?',
          o: ['Observar y grabar en video la recepción mientras se dan los turnos',
              'Un JAD de cuatro días con todos los médicos y las recepcionistas',
              'Un cuestionario con preguntas cerradas para que lo responda la directora',
              'Un brainstorming con los médicos para generar ideas sobre el sistema'],
          w: 'Las grabaciones de video permiten analizar un proceso en detalle tantas veces como haga falta, y la observación in situ es una técnica para conocer el dominio desde adentro. Además, no le quita tiempo a los médicos.',
          n: [null, 'Los médicos casi no tienen tiempo: es justo la desventaja de JAD (es costoso involucrar a todos varios días).', 'La directora no conoce el detalle de la recepción y las preguntas cerradas no dejan contar problemas nuevos.', 'El brainstorming genera ideas nuevas; no muestra cómo se trabaja hoy ni dónde aparecen los errores.'],
          src: 'Apunte de cátedra · Tesis LEL, cap. 2' },
        { id: 'ir-k1-5', l: 'ir4', dif: 3, t: 'caso', q: 'La directora tiene que aprobar el alcance del sistema antes de seguir. ¿Qué nivel de requisitos le conviene presentarle?',
          o: ['Los requisitos del usuario, en lenguaje natural y sin diseño',
              'Los requisitos del sistema, numerados y con todo el detalle',
              'La especificación del diseño, para que vea cómo se construirá'],
          w: 'Según Sommerville, los administradores del cliente leen los requisitos del usuario, escritos para personas sin formación técnica; los del sistema y la especificación del diseño son para lectores técnicos.',
          n: [null, 'Los administradores no figuran entre los lectores de los requisitos del sistema: son detallados y técnicos.', 'La especificación del diseño la leen arquitectos y desarrolladores; además, no sirve para aprobar qué hará el sistema.'],
          src: 'Sommerville, cap. 5' },
        { id: 'ir-k1-6', l: 'ir7', dif: 3, t: 'caso', q: 'En la ERS hay que escribir que solo las recepcionistas y los médicos podrán ver los datos de los pacientes, cada uno con su usuario y contraseña. ¿En qué subsección del IEEE 830 va?',
          o: ['3.5 Atributos del sistema', '1.2 Ámbito del sistema', '2.3 Características de los usuarios', '3.3 Requisitos de rendimiento'],
          w: 'La plantilla pone en 3.5 los atributos de calidad y destaca la seguridad: qué tipos de usuario están autorizados a hacer qué tareas y cómo se implementan los mecanismos (por ejemplo, con login y contraseña).',
          n: [null, '1.2 dice qué hará y qué no hará el sistema, sin detallar permisos.', '2.3 describe el perfil de los usuarios (formación, experiencia), no sus permisos.', '3.3 trata la carga esperada: usuarios simultáneos, transacciones por segundo.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k1-7', l: 'ir6', dif: 3, t: 'caso', q: 'El analista describe en forma textual el caso de uso «pedir turno por la web». ¿Quién es el actor y qué se describe?',
          o: ['El paciente; su diálogo con el sistema, visto desde afuera',
              'La base de datos; las tablas donde queda guardado el turno',
              'El programador; las funciones internas que lo resuelven',
              'La directora; los objetivos de negocio de la clínica'],
          w: 'El actor es quien interactúa con el sistema (acá, el paciente). El caso de uso describe la secuencia de interacciones entre el actor y el sistema, considerado como caja negra: no cómo está hecho por dentro.',
          n: [null, 'La base de datos es parte del interior del sistema, que en un caso de uso no se describe.', 'El programador construye el sistema, no lo usa; y lo interno queda fuera del caso de uso.', 'La directora no interactúa en este caso de uso, y los objetivos no son una secuencia de interacciones.'],
          src: 'Tesis LEL, cap. 2' }
      ] },
    { id: 'ir-k2', t: 'Préstamos de una biblioteca', l: 'ir8',
      esc: '<p>Una biblioteca municipal con unos 3000 socios registra los préstamos en fichas de papel. La bibliotecaria jefa y cuatro auxiliares atienden el mostrador; los auxiliares tienen secundario completo y poca experiencia con computadoras. Un analista armó este borrador de requisitos después de una sola entrevista con la jefa:</p><ul><li>R1. El sistema permitirá registrar el préstamo de un ejemplar a un socio.</li><li>R2. Cada préstamo durará 7 días.</li><li>R3. El sistema avisará a tiempo a los socios que tengan libros atrasados.</li><li>R4. El sistema responderá adecuadamente aunque haya muchos usuarios.</li><li>R5. El sistema permitirá buscar libros por título, autor o tema.</li><li>R6. El socio tendrá 14 días para devolver cada libro.</li></ul><p>El borrador no dice qué hace el sistema si alguien intenta registrar un préstamo con un número de socio que no existe.</p>',
      src: 'Elaboración propia sobre IEEE 830 (plantilla ERS) · Apunte de cátedra · Tesis LEL, cap. 2',
      preguntas: [
        { id: 'ir-k2-1', l: 'ir8', dif: 3, t: 'caso', q: '¿Qué característica de una buena ERS incumplen R2 y R6 juntos?',
          o: ['Consistente: R2 y R6 fijan plazos que se contradicen',
              'Completa: al borrador le falta indicar el plazo de préstamo',
              'Trazable: no se sabe quién pidió cada uno de los plazos',
              'Clasificada: no se sabe cuál de los dos es más importante'],
          w: 'Dos requisitos que fijan plazos distintos para lo mismo se contradicen, y un conjunto contradictorio no es implementable: la ERS no es consistente.',
          n: [null, 'El plazo no falta: hay dos, y chocan.', 'Los dos salen de la entrevista con la jefa; el problema es la contradicción.', 'Priorizar no resuelve que digan cosas incompatibles.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k2-2', l: 'ir8', dif: 3, t: 'caso', q: '¿Cuál es la mejor reescritura de R3 para que sea verificable?',
          o: ['«El sistema enviará un aviso al socio el día siguiente al vencimiento»',
              '«El sistema avisará lo antes posible a los socios con libros atrasados»',
              '«El sistema avisará de manera adecuada a todos los socios atrasados»',
              '«El sistema avisará a los socios atrasados cuando sea conveniente»'],
          w: '«A tiempo» es ambiguo. La primera redacción fija un momento concreto, así que se puede probar con un caso: un préstamo vencido ayer tiene que haber generado un aviso hoy.',
          n: [null, '«Lo antes posible» sigue sin dar un momento que se pueda comprobar.', '«Adecuada» es una de las palabras que el IEEE 830 señala como ambiguas.', '«Cuando sea conveniente» deja el momento librado a la interpretación.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k2-3', l: 'ir8', dif: 3, t: 'm', q: 'Marcá todos los requisitos del borrador que <b>no son verificables</b> tal como están escritos.',
          o: ['R3', 'R4', 'R1', 'R2', 'R5'],
          c: [0, 1],
          w: 'R3 («a tiempo») y R4 («adecuadamente», «muchos usuarios») usan expresiones ambiguas, sin un valor contra el cual probar. Los demás se pueden comprobar con una prueba concreta.',
          n: [null, null, 'Registrar un préstamo se comprueba con una prueba concreta.', 'Un plazo de 7 días se puede comprobar, aunque choque con R6 (eso es un problema de consistencia).', 'Se puede probar buscando por cada uno de los tres criterios.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k2-4', l: 'ir8', dif: 3, t: 'caso', q: 'El borrador no dice qué pasa si se ingresa un número de socio inexistente. ¿Qué característica de una buena ERS falla?',
          o: ['Completa: faltan las respuestas a entradas no válidas',
              'No ambigua: «socio» admite varias interpretaciones',
              'Modificable: cambiar un requisito obliga a reescribir todo',
              'Correcta: registrar préstamos no es una necesidad real'],
          w: 'La plantilla pide, para que la ERS sea completa, incluir las respuestas del sistema a las entradas válidas y también a las no válidas.',
          n: [null, 'El término se entiende sin problema; lo que falta es un caso.', 'Nada indica que el borrador sea difícil de modificar.', 'Registrar préstamos es justamente la necesidad central de la biblioteca.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k2-5', l: 'ir7', dif: 3, t: 'caso', q: '¿En qué subsección de la ERS (IEEE 830) va que los auxiliares tienen secundario completo y poca experiencia con computadoras?',
          o: ['2.3 Características de los usuarios', '2.4 Restricciones', '3.1 Interfaces externas', '1.3 Definiciones, acrónimos y abreviaturas'],
          w: 'La 2.3 describe las características generales de los usuarios: nivel educacional, experiencia y experiencia técnica. Es contexto que ayuda a entender requisitos como los de la interfaz.',
          n: [null, '2.4 trata limitaciones impuestas a los desarrolladores (políticas, hardware, lenguajes).', '3.1 especifica las interfaces de usuario y con otros sistemas, no el perfil de los usuarios.', '1.3 define términos usados en la ERS.'],
          src: 'IEEE 830 (plantilla ERS)' },
        { id: 'ir-k2-6', l: 'ir6', dif: 3, t: 'caso', q: 'El borrador salió de una sola entrevista con la jefa. Antes de cerrar la ERS, ¿qué conviene hacer?',
          o: ['Entrevistar también a los auxiliares, que conocen el detalle del mostrador',
              'Cerrarla así, porque la jefa es quien toma las decisiones de la biblioteca',
              'Reescribir todo el borrador en PDL para eliminar cualquier ambigüedad',
              'Pasar directamente al diseño y corregir los requisitos durante las pruebas'],
          w: 'El enfoque top-down empieza por los directivos, que dan la visión global, y sigue con los futuros usuarios, que aportan el detalle. Faltan los auxiliares, que son quienes van a usar el sistema todos los días.',
          n: [null, 'La jefa da la visión global, pero el detalle de las tareas lo conocen los futuros usuarios.', 'El PDL no lo entienden los usuarios, y la ambigüedad no reemplaza la información que falta.', 'Corregir requisitos tarde es mucho más caro que completarlos ahora.'],
          src: 'Tesis LEL, cap. 2' },
        { id: 'ir-k2-7', l: 'ir5', dif: 3, t: 'caso', q: 'Con el borrador corregido, la jefa y los auxiliares lo leen para confirmar que describe lo que necesitan. ¿Qué actividad de la IR es y qué tipo de control representa?',
          o: ['Validación, como control externo con el cliente',
              'Validación, como control interno del equipo',
              'Análisis, porque se discuten alternativas',
              'Extracción, porque se descubren requisitos'],
          w: 'La validación verifica que el documento describa de forma aceptable el sistema a construir. Cuando la hace el cliente es un control externo; cuando la hace el equipo sobre su propio trabajo, interno.',
          n: [null, 'Quienes revisan son la jefa y los auxiliares (el cliente), no el equipo de desarrollo.', 'Acá no se buscan alternativas: se confirma un documento ya especificado.', 'No se están descubriendo requisitos nuevos, sino revisando los escritos.'],
          src: 'Apunte de cátedra' }
      ] }
  ]
});
