/* Tema 3 · Metodologías ágiles
   Fuentes: clase de la Ing. Luciana Terreni (pptx), apunte de metodologías ágiles (PDF),
   diagramas de XP y Scrum de la clase (tomados de Pressman) y resumen general de la materia. */
TEMA({
  id: 'agi', n: 3, t: 'Metodologías ágiles',
  c: 'Manifiesto ágil, 12 principios, XP, Scrum, Kanban, roles',
  pp: 'Las <b>metodologías ágiles</b> son formas de desarrollar software en ciclos cortos: se entrega seguido software que funciona, se trabaja junto al cliente y se aceptan los cambios. Su base es el Manifiesto ágil (4 valores y 12 principios), y las más conocidas son XP y Scrum.',

  lecciones: [
    /* ───────────────────────── Lección 1 ───────────────────────── */
    { id: 'agi1',
      t: 'Qué es lo ágil y el Manifiesto ágil',
      min: 6,
      pp: 'Una <b>metodología ágil</b> es una forma de desarrollar software en ciclos cortos: se entrega seguido software que funciona, el cliente opina en cada entrega y las decisiones se toman sobre la marcha. El <b>Manifiesto ágil</b> es su base: 4 valores que dicen qué pesa más que qué.',
      obj: [
        'Decir qué es una metodología ágil y en qué se diferencia de la cascada.',
        'Enunciar los 4 valores del Manifiesto ágil con la fórmula «X más que Y».',
        'Reconocer en un caso qué valor se está dejando de lado.'
      ],
      html: `
${def('<p><b>Las metodologías ágiles son</b> formas de organizar el desarrollo de software en <b>ciclos cortos que se repiten</b>. En cada ciclo se entrega software que funciona, el cliente lo ve y opina, y el equipo ajusta. Las decisiones se toman <b>durante la marcha</b>, no todas al principio.</p>')}
${ej('Cocinar para invitados probando la salsa mientras la hacés: ajustás la sal sobre la marcha. Lo contrario sería seguir la receta a ciegas y probar recién al servir, cuando ya no hay arreglo.')}
<h3>Por qué existe: la respuesta a la cascada</h3>
<p>Los ágiles aparecen como <b>la respuesta flexible a la rigidez de la cascada</b>. En lugar de planificar todo al inicio y cerrar los requisitos, trabajan en ciclos cortos, con el cliente cerca y aceptando que lo que se necesita va a cambiar. Comparten con el espiral y los prototipos la idea de <b>iterar</b>.</p>
${tabla(['', 'Cascada', 'Ágil'], [
  ['Cuándo se decide', 'Casi todo al principio', 'Durante la marcha'],
  ['Requisitos', 'Se cierran al inicio', 'Cambian, y el cambio se acepta'],
  ['Entregas', 'Una, al final', 'Frecuentes, en ciclos cortos'],
  ['El cliente', 'Participa al principio y al final', 'Participa todo el tiempo'],
  ['Ejemplo', 'Dibujar todos los planos de la casa y después construir', 'Construir una habitación, mostrarla y seguir']
])}
${clave('La base de lo ágil es la <b>retroalimentación constante</b> y la <b>comunicación con el cliente</b>: se lanzan versiones seguido, se analizan sus comentarios y se mejora de forma periódica (mejora continua).')}
${pensa('¿Por qué lanzar versiones seguido ayuda a adaptarse, en lugar de entregar todo junto al final?', 'Porque cada versión trae comentarios del cliente mientras todavía se puede corregir el rumbo. Si todo se entrega al final, un malentendido aparece recién cuando el sistema ya está terminado.')}
<h3>La filosofía ágil</h3>
<p>Lo ágil pone el énfasis en:</p>
<ul>
<li>la <b>satisfacción del cliente</b> y la <b>entrega rápida de software incremental</b> (de a partes que se van sumando);</li>
<li><b>equipos pequeños y muy motivados</b>;</li>
<li><b>métodos informales</b> y productos del trabajo con <b>mínima ingeniería de software</b>;</li>
<li><b>sencillez</b> en todo el desarrollo;</li>
<li><b>comunicación activa y continua</b> entre desarrolladores y clientes.</li>
</ul>
${ojo('Lo ágil <b>enfatiza la entrega por sobre el análisis y el diseño</b>, pero esas actividades <b>no se desalientan</b>: se analiza y se diseña, solo que no se frena la entrega esperando tenerlo todo cerrado.')}
<p>Un proceso ágil, además, tiene estas <b>características</b>: flexibilidad, adaptación a los cambios, fluidez, colaboración, respeto mutuo, enfoque común, resolución de problemas y competencias. Ninguna habla de rigidez ni de jerarquía.</p>
<h3>El Manifiesto ágil: 4 valores</h3>
${def('<p><b>El Manifiesto ágil es</b> la declaración que da origen a lo ágil. Tiene <b>4 valores</b>, y cada uno compara dos cosas: se valora <b>más</b> la de la izquierda que la de la derecha.</p>')}
${tabla(['Se valora más…', '…que', 'Ejemplo'], [
  ['<b>Individuos e interacciones</b>', 'procesos y herramientas', 'Preguntarle al compañero de al lado en vez de abrirle un ticket'],
  ['<b>Software que funciona</b>', 'documentación exhaustiva', 'Mostrar una pantalla andando antes que un manual de 200 páginas'],
  ['<b>Colaboración con el cliente</b>', 'negociación del contrato', 'Invitar al cliente a las revisiones en vez de remitirlo a las cláusulas'],
  ['<b>Responder al cambio</b>', 'seguir un plan', 'Ajustar el plan cuando aparece una norma nueva']
])}
${ojo('Es una balanza, no una prohibición. El manifiesto <b>no</b> dice que la documentación, los planes, los contratos o las herramientas no sirvan: dice que valen <b>menos</b> que lo otro. En un examen, «elimina la documentación» o «no hay plan» es incorrecto.')}
${pensa('A mitad del proyecto el cliente cambia de idea y el equipo tiene un plan escrito. Según el manifiesto, ¿tiran el plan a la basura?', 'No. El plan sigue teniendo valor, pero entre seguirlo al pie de la letra y responder al cambio, pesa más responder al cambio: el plan se ajusta a lo nuevo.')}
${parcial('Si te piden los valores, escribí los cuatro pares completos con la fórmula «X <b>más que</b> Y». Si te dan un caso, buscá qué se está poniendo por encima de qué: ¿la herramienta por encima de las personas?, ¿los papeles por encima del software?, ¿el contrato por encima del cliente?, ¿el plan por encima del cambio? Ese par es el valor en juego.')}
${pensa('Un equipo dice: «Somos ágiles, así que no analizamos ni diseñamos: programamos directo». ¿Qué le contestarías?', 'Que confunde «enfatizar la entrega» con «no hacer análisis». Lo ágil sigue analizando y diseñando; lo que no hace es frenar la entrega hasta tener todo cerrado.')}
${extra(`<p><b>Otros datos del apunte:</b> al conjunto de metodologías ágiles se lo llama formalmente <b>Agile Project Management</b> (gestión de proyectos ágil). El apunte describe su enfoque como «práctico y activo», porque las decisiones se toman y se aplican mientras se produce. También pone al <b>cliente</b> como punto de foco: es el indicador de la rentabilidad y la base de la producción, y responder a lo que pide el mercado obliga a adaptarse con flexibilidad.</p>
<p><b>De dónde sale cada cosa:</b> los cuatro valores, la filosofía ágil y las ocho características del proceso ágil (un esquema de la diapositiva 4) son de la clase. La retroalimentación constante como base es del apunte PDF. Que los ágiles son la respuesta a la cascada sale del resumen de la materia.</p>
<p><b>Un ejemplo más:</b> un equipo pasa dos meses escribiendo especificaciones de cientos de páginas y el cliente todavía no vio nada funcionando. El manifiesto le diría que priorice <b>software que funciona</b> sobre <b>documentación exhaustiva</b>: entregar algo andando, recibir comentarios y seguir.</p>`)}
${fuera('El Manifiesto ágil se publicó en 2001, firmado por un grupo de desarrolladores de software. El material de la materia no da la fecha ni los autores.')}
`,
      mem: [
        'Ágil = ciclos cortos + entregas frecuentes + cliente cerca + decisiones sobre la marcha.',
        'Ágil = respuesta flexible a la rigidez de la cascada. Base: retroalimentación constante con el cliente.',
        '4 valores: <b>individuos</b> · <b>software que funciona</b> · <b>colaboración con el cliente</b> · <b>responder al cambio</b>.',
        '«X <b>más que</b> Y»: lo de la derecha vale, pero menos. No es «en vez de».',
        'Entrega > análisis y diseño, pero estos no se desalientan.'
      ],
      src: 'Clase Terreni (diap. 2-4) · Apunte de metodologías ágiles (PDF) · Resumen general de la materia',
      chk: [
        { id: 'agi1-c1', t: 's',
          q: 'En el Manifiesto ágil, ¿qué se valora más que la <b>negociación del contrato</b>?',
          o: ['La colaboración con el cliente', 'La respuesta ante el cambio', 'El software que funciona', 'Los individuos y sus interacciones'],
          w: 'El tercer valor del manifiesto dice: colaboración con el cliente, y no tanto la negociación del contrato.',
          n: [null, 'Responder al cambio se compara con seguir un plan.', 'El software que funciona se compara con la documentación exhaustiva.', 'Los individuos e interacciones se comparan con procesos y herramientas.'],
          src: 'Clase Terreni, diap. 2' },
        { id: 'agi1-c2', t: 'vf',
          q: 'El Manifiesto ágil dice que los procesos y las herramientas no tienen valor.',
          o: ['Falso: tienen valor, pero menos que las personas', 'Verdadero: el manifiesto propone trabajar sin procesos', 'Falso: los procesos se valoran más que las personas'],
          w: 'El manifiesto valora más a los individuos e interacciones que a los procesos y herramientas; no dice que estos últimos no sirvan.',
          n: [null, 'El manifiesto no elimina los procesos: los pone en segundo plano.', 'Es al revés: las personas y sus interacciones pesan más.'],
          src: 'Clase Terreni, diap. 2' },
        { id: 'agi1-c3', t: 'm',
          q: 'Marcá todas las que son <b>características del proceso ágil</b>.',
          o: ['Flexibilidad', 'Fluidez', 'Respeto mutuo', 'Enfoque común', 'Rigidez de etapas', 'Jerarquía estricta'],
          c: [0, 1, 2, 3],
          w: 'Las características del proceso ágil son flexibilidad, adaptación a los cambios, fluidez, colaboración, respeto mutuo, enfoque común, resolución de problemas y competencias.',
          n: [null, null, null, null, 'La rigidez es lo contrario de la flexibilidad que busca lo ágil.', 'Lo ágil apunta a colaboración y respeto mutuo, no a jerarquías rígidas.'],
          src: 'Clase Terreni, diap. 4' }
      ] },

    /* ───────────────────────── Lección 2 ───────────────────────── */
    { id: 'agi2',
      t: 'Los 12 principios y el ciclo ágil',
      min: 7,
      pp: 'Los <b>12 principios ágiles</b> son reglas de trabajo que bajan los 4 valores a la práctica: entregar seguido, aceptar cambios, trabajar a diario con el negocio, ritmo sostenible, simplicidad y reflexión. Ojo: la lista de «12 principios» del apunte PDF no es la oficial; vale la de la clase.',
      obj: [
        'Reconocer los 12 principios oficiales y distinguirlos de la lista del apunte.',
        'Relacionar un síntoma de un proyecto con el principio que se incumple.',
        'Ordenar los pasos del ciclo ágil y explicar sus ventajas y desventajas.'
      ],
      html: `
${def('<p><b>Los 12 principios ágiles son</b> reglas concretas de trabajo que salen de los 4 valores. Los valores dicen <em>qué</em> se prioriza; los principios, <em>cómo</em> se nota eso en el día a día.</p>')}
${ej('El valor «software que funciona más que documentación exhaustiva» se vuelve un principio concreto: «la medida principal de avance es el software que funciona». Un jefe que informa el avance en horas trabajadas lo está incumpliendo.')}
<h3>Los 12 principios (versión oficial)</h3>
${tabla(['N°', 'Principio', 'Síntoma si se incumple'], [
  ['1', '<b>Cliente y entregas:</b> la prioridad es satisfacer al cliente con la entrega <b>pronta y continua</b> de software valioso.', 'El cliente espera un año sin ver nada.'],
  ['2', '<b>Cambio bienvenido:</b> se aceptan los <b>requerimientos cambiantes</b>, aun en una etapa avanzada. El cambio se aprovecha para la ventaja competitiva del cliente.', '«No se puede cambiar, ya diseñamos.»'],
  ['3', '<b>Entrega frecuente:</b> entregar software que funcione de <b>dos semanas a un par de meses</b>, cuanto antes mejor.', 'Una sola entrega, al final del proyecto.'],
  ['4', '<b>Negocio + equipo:</b> la gente de negocios y los desarrolladores trabajan <b>juntos, a diario</b>, durante todo el proyecto.', 'El gerente del cliente aparece una vez por trimestre.'],
  ['5', '<b>Motivación y confianza:</b> trabajar con <b>individuos motivados</b>, darles el ambiente y el apoyo que necesitan, y confiar en ellos.', 'Se desconfía del equipo y se lo deja sin lo que necesita.'],
  ['6', '<b>Cara a cara:</b> la <b>conversación cara a cara</b> es el método más eficiente y eficaz para pasarse información en el equipo.', 'Todo circula por correos y documentos, con malentendidos.'],
  ['7', '<b>Avance = software:</b> la <b>medida principal de avance</b> es el <b>software que funciona</b>.', 'El avance se informa en horas o en páginas.'],
  ['8', '<b>Ritmo sostenible (desarrollo sostenible):</b> patrocinadores, desarrolladores y usuarios mantienen un ritmo constante <b>en forma indefinida</b>.', 'Gente agotada por meses de horas extra.'],
  ['9', '<b>Excelencia técnica:</b> la atención continua a la excelencia técnica y al buen diseño mejora la agilidad.', 'Código desprolijo: cada cambio cuesta más.'],
  ['10', '<b>Simplicidad:</b> es esencial.', 'Funciones «por las dudas» que nadie pidió.'],
  ['11', '<b>Autoorganización:</b> las mejores arquitecturas, requerimientos y diseños surgen de <b>equipos con organización propia</b>.', 'El gerente dicta cada tarea y cada decisión de diseño.'],
  ['12', '<b>Reflexión y ajuste:</b> el equipo <b>reflexiona</b> a intervalos regulares sobre cómo ser más eficaz y ajusta su conducta.', 'Los mismos problemas, ciclo tras ciclo.']
])}
<p>Para estudiarlos, agrupalos: <b>cliente y entrega</b> (1, 2, 3, 7), <b>personas y comunicación</b> (4, 5, 6, 11), <b>calidad y ritmo</b> (8, 9, 10) y <b>mejora continua</b> (12).</p>
${clave('Los dos que más se preguntan. Uno: la <b>medida principal de avance es el software que funciona</b>, no las horas, los documentos ni el plan cumplido. Dos: la <b>conversación cara a cara</b> es la forma más eficaz de comunicarse en el equipo.')}
${pensa('¿Por qué medir el avance con horas trabajadas o páginas escritas puede engañar?', 'Porque un equipo puede trabajar muchas horas y escribir mucho sin que exista nada que el cliente pueda usar. El principio 7 mide lo que de verdad cuenta: software que funciona.')}
${parcial('En un caso, identificá el síntoma y buscá el principio que lo nombra: gente agotada → ritmo sostenible; malentendidos por correos y documentos → cara a cara; el negocio aparece poco → trabajar juntos a diario; «ya no se puede cambiar» → cambio bienvenido aun tarde; avance medido en horas o páginas → software que funciona.')}
${ojo('El apunte PDF trae una lista titulada «Los 12 principios del Manifiesto Ágil» que <b>no es la oficial</b>. Algunos de sus ítems, como el <b>soporte</b> posventa o la <b>coordinación</b> de tareas, no están en el manifiesto. Para el examen, usá la tabla de arriba, que es la de la clase.', 'Ojo: dos listas de «12 principios»')}
${pensa('En un parcial te piden «un principio del Manifiesto ágil» y escribís «establecer medios de soporte y mantenimiento después de comercializar». ¿Está bien?', 'No. Ese ítem sale de la lista del apunte PDF, que no es la oficial. Un principio válido sería, por ejemplo, «es esencial la simplicidad».')}
<h3>Cómo se aplica: un ciclo que se repite</h3>
${def('<p><b>El ciclo ágil es</b> una serie de cinco pasos que se aplican de forma <b>periódica y cíclica</b>: al terminar, se vuelve a empezar con los resultados y los cambios nuevos. No es un esquema obligatorio (justamente, para ser flexible), pero es la guía habitual.</p>')}
<ol>
<li><b>Análisis de los requisitos</b>: qué pide el mercado, los objetivos y las opiniones de los posibles clientes.</li>
<li><b>Planificación de las actividades</b>: quién hace qué y los plazos de entrega de cada componente.</li>
<li><b>Reunión del equipo</b>: cada miembro propone cambios y se unifican los objetivos en una sola misión.</li>
<li><b>Producción</b>: se desarrollan los <b>sprints</b> (ciclos cortos de trabajo; los vas a ver en Scrum). Se puede modificar sobre la marcha.</li>
<li><b>Análisis, documentación y lanzamiento</b>: se documenta lo hecho, se lanza y se estudian los comentarios de los clientes.</li>
</ol>
${ojo('El apunte usa «prototipos o sprints» como si fueran lo mismo, y es impreciso. Un <b>sprint</b> es un ciclo de trabajo (en el diagrama de Scrum, de 30 días) que termina con funcionalidad nueva. Un <b>prototipo</b> es una versión preliminar para validar con el cliente.')}
<h3>Ventajas y desventajas</h3>
${tabla(['Ventajas', 'Desventajas'], [
  ['Propicia la innovación y la renovación constante', 'Hay que aplicarlas de forma periódica y cíclica para obtener resultados'],
  ['Mayor nivel competitivo', 'Exigen analizar constantemente el escenario del mercado'],
  ['Permite aplicar cambios y adaptarse al mercado', 'Al aceptar cambios, hay cierto riesgo en la producción y en el orden de las actividades'],
  ['Agiliza la producción y, según el apunte, garantiza la calidad', '']
])}
${pensa('Lo ágil permite aplicar cambios y, a la vez, tiene como desventaja el riesgo en el orden de las actividades. ¿Es una contradicción?', 'No: son dos caras de la misma característica. Aceptar cambios permite adaptarse al mercado, pero cada cambio puede alterar el orden de trabajo que estaba previsto.')}
${extra(`<p><b>La lista no oficial del apunte PDF</b> («Los 12 principios del Manifiesto Ágil») es una paráfrasis libre: cliente como objetivo, flexibilidad, producción de prototipos, integración del equipo, motivación, comunicación, funcionalidad como indicador de progreso, <b>soporte</b> (establecer medios de soporte y mantenimiento después de comercializar), excelencia, sencillez, <b>coordinación</b> (de las tareas interdependientes de la empresa) y aprendizaje.</p>
<p>Algunos ítems se parecen a los oficiales: «sencillez» ↔ simplicidad; «funcionalidad como indicador» ↔ el avance es el software que funciona; «aprendizaje» ↔ reflexión periódica. Otros no están en el manifiesto: soporte y coordinación. Y el PDF habla de «comunicación» en general, sin decir que la cara a cara es la más eficaz.</p>
<p><b>Fuentes:</b> los 12 principios oficiales están en la clase (diapositivas 5 a 7). El ciclo de cinco pasos y las ventajas y desventajas son del apunte PDF.</p>`)}
`,
      mem: [
        'Valores = qué se prioriza · principios = cómo se nota en el día a día.',
        'Avance = <b>software que funciona</b>. Comunicación más eficaz = <b>cara a cara</b>.',
        'Entregas de <b>2 semanas a un par de meses</b> · cambios bienvenidos <b>aun tarde</b> · negocio y equipo <b>a diario</b>.',
        'Ritmo (desarrollo) <b>sostenible</b> · excelencia técnica · simplicidad · equipos autoorganizados · reflexión periódica.',
        'Los «12 principios» del PDF <b>no</b> son los oficiales (soporte y coordinación no están).'
      ],
      src: 'Clase Terreni (diap. 5-7, 12 principios oficiales) · Apunte de metodologías ágiles (PDF)',
      chk: [
        { id: 'agi2-c1', t: 's',
          q: 'Según los principios ágiles, ¿cuál es el método más eficiente y eficaz para transmitir información dentro del equipo?',
          o: ['La conversación cara a cara', 'Los documentos formales firmados', 'Los correos con copia a todos', 'Los tickets de una herramienta'],
          w: 'El sexto principio dice que el método más eficiente y eficaz para transmitir información en un equipo de desarrollo es la conversación cara a cara.',
          n: [null, 'Los documentos formales no son el medio que destacan los principios.', 'El principio no habla de correos sino de conversación directa.', 'Las herramientas se valoran menos que las interacciones entre personas.'],
          src: 'Clase Terreni, diap. 6' },
        { id: 'agi2-c2', t: 'vf',
          q: 'Los «12 principios» que trae el apunte PDF coinciden con los 12 principios oficiales del Manifiesto ágil.',
          o: ['Falso: es una paráfrasis libre con ítems no oficiales', 'Verdadero: el apunte los copia tal cual aparecen en la clase', 'Verdadero: solo cambia el orden en que se presentan'],
          w: 'La lista del apunte incluye ideas como soporte o coordinación que no están en el manifiesto. La versión oficial es la de la clase.',
          n: [null, 'La redacción y varios ítems son distintos a los de la clase.', 'No es solo el orden: hay principios que no existen en la versión oficial.'],
          src: 'Apunte de metodologías ágiles (PDF) · Clase Terreni, diap. 5-7' },
        { id: 'agi2-c3', t: 's',
          q: '¿Cómo se implementan en el tiempo las metodologías ágiles?',
          o: ['De forma periódica y cíclica', 'Una sola vez, al inicio del proyecto', 'Solo al final, como una auditoría', 'En etapas lineales que no se repiten'],
          w: 'Están pensadas para implementarse de manera periódica y cíclica: al terminar un ciclo, se repite el proceso con nuevos cambios.',
          n: [null, 'No se aplican una vez: el ciclo se repite.', 'Se aplican durante todo el trabajo, no solo al cierre.', 'Las etapas lineales sin vuelta atrás son propias de la cascada.'],
          src: 'Apunte de metodologías ágiles (PDF)' }
      ] },

    /* ───────────────────────── Lección 3 ───────────────────────── */
    { id: 'agi3',
      t: 'XP, Scrum, otras metodologías y roles',
      min: 8,
      pp: '<b>XP</b> (Programación extrema) es una metodología ágil que repite un ciclo de planeación, diseño, codificación y prueba. <b>Scrum</b> es una metodología ágil que trabaja en sprints de 30 días, con dos listas de pendientes (backlogs) y una reunión diaria de 15 minutos.',
      obj: [
        'Ubicar las prácticas de XP en sus cuatro actividades.',
        'Explicar un sprint de Scrum: backlogs, reunión diaria y demostración final.',
        'Distinguir Kanban, Lean, Agile Inception y Design Sprint, y los cuatro roles ágiles.'
      ],
      html: `
<p>«Ágil» es el paraguas; debajo hay metodologías concretas, cada una con sus prácticas. Las dos principales son <b>XP</b> y <b>Scrum</b>.</p>
<h3>XP (Programación extrema)</h3>
${def('<p><b>XP (Programación extrema) es</b> una metodología ágil que repite un ciclo de cuatro actividades: <b>planeación, diseño, codificación y prueba</b>. Cada vuelta termina con un <b>incremento de software</b> (una parte nueva que funciona). Busca <b>relaciones duraderas entre el cliente y el equipo</b>, con mucho trabajo en equipo.</p>')}
${fig('xp-ciclo.png', 'Diagrama circular con cuatro actividades conectadas en ciclo y las prácticas de cada una, que termina en un lanzamiento', 'Ciclo de XP (diagrama de Pressman visto en clase).')}
${tabla(['Actividad', 'Prácticas', 'Ejemplo: app de reservas de un club'], [
  ['<b>Planeación</b>', '<b>Historias del usuario</b>, valores, criterios de pruebas de aceptación, plan de iteración.', 'El club cuenta qué necesita: «quiero reservar cancha desde el celular».'],
  ['<b>Diseño</b>', 'Diseño simple, <b>tarjetas CRC</b>, soluciones en punta (prototipos).', 'Se elige la solución más simple y se prueba rápido una idea dudosa.'],
  ['<b>Codificación</b>', '<b>Programación por parejas</b> y rediseño (refactorización).', 'Dos programadores trabajan juntos en la misma computadora.'],
  ['<b>Prueba</b>', '<b>Prueba unitaria</b>, <b>integración continua</b> y pruebas de aceptación.', 'Cada parte se prueba apenas se escribe, y el club verifica que la reserva funcione.'],
  ['Lanzamiento', 'Un <b>incremento de software</b> y la velocidad calculada del proyecto.', 'Sale la versión con reservas y arranca la vuelta siguiente.']
])}
${fuera('Qué quieren decir estos términos (el material solo los nombra): una <b>historia del usuario</b> cuenta en una frase algo que el usuario necesita; una <b>tarjeta CRC</b> («Clase-Responsabilidad-Colaborador») describe una clase, lo que hace y con qué otras clases trabaja; la <b>refactorización</b> mejora el código sin cambiar lo que hace; la <b>prueba unitaria</b> prueba cada parte por separado; la <b>integración continua</b> junta seguido el código nuevo con el resto.')}
${pensa('Un equipo que dice usar XP arranca a programar sin historias del usuario ni criterios de aceptación. ¿Qué actividad se está salteando y qué problema le puede traer?', 'Se saltea la planeación. Sin historias del usuario no queda claro qué quiere el cliente, y sin criterios de aceptación no hay forma acordada de comprobar que lo entregado está bien.')}
<h3>Scrum</h3>
${def('<p><b>Scrum es</b> una metodología ágil que divide el trabajo en <b>sprints</b>: ciclos cortos (en el diagrama, de <b>30 días</b>) que terminan mostrándole al cliente una funcionalidad nueva. Se caracteriza por los sprints y por la <b>división de responsabilidades</b>.</p><p>Un <b>backlog</b> es una lista de pendientes (el diagrama lo traduce como «retraso»).</p>')}
${fig('scrum-ciclo-sprint.png', 'Diagrama de un ciclo de trabajo con dos listas de pendientes, un ciclo largo, un ciclo interno diario y una reunión breve del equipo', 'Ciclo de un sprint en Scrum (diagrama de Pressman visto en clase).')}
${tabla(['Elemento', 'Qué es', 'Ejemplo: app de reservas de un club'], [
  ['<b>Backlog del producto</b>', '<b>Todo</b> lo que quiere el cliente, <b>con prioridad</b>.', 'Reservas, pagos, ranking, avisos… ordenados por importancia.'],
  ['<b>Backlog del sprint</b>', 'Solo lo <b>asignado a este sprint</b>. Después el equipo lo amplía (lo detalla).', 'Este mes: reservar y cancelar una cancha.'],
  ['<b>Sprint</b>', 'Ciclo de <b>30 días</b>. Adentro hay un ciclo diario de <b>24 horas</b>.', 'El mes de trabajo sobre las reservas.'],
  ['<b>Reunión diaria</b>', '<b>15 minutos</b> y tres preguntas: ¿qué hiciste desde la última reunión?, ¿tenés algún obstáculo?, ¿qué vas a hacer antes de la próxima?', 'Cada mañana, cada integrante responde las tres preguntas.'],
  ['<b>Demostración</b>', 'Al <b>final del sprint</b> se muestra la nueva funcionalidad.', 'Se le muestra al club la reserva andando.']
])}
${ojo('No confundas los dos backlogs: el <b>del producto</b> tiene <em>todo</em>, priorizado; el <b>del sprint</b>, solo lo de <em>este</em> sprint. Y no confundas los tiempos: sprint = 30 días · ciclo diario = 24 horas · reunión = 15 minutos.')}
${pensa('¿Qué pasaría si un equipo cargara todo el backlog del producto como backlog de un solo sprint?', 'El sprint dejaría de ser un ciclo acotado: no podría cerrarse en 30 días con funcionalidad nueva para demostrar, y se perdería la prioridad que decide qué se hace primero.')}
<h3>Otras metodologías ágiles</h3>
${tabla(['Metodología', 'Qué es', 'Ejemplo'], [
  ['<b>Kanban</b>', 'Divide el proyecto en etapas y usa un <b>tablero con tarjetas</b> que muestran cada tarea y su importancia.', 'Columnas «pendiente», «en curso» y «terminada»; las tarjetas se van moviendo.'],
  ['<b>Lean</b>', 'Identifica los procesos que <b>no aportan</b> a los objetivos para enfocarse en los que sí y ahorrar recursos.', 'Sacar aprobaciones que no cambian nada del resultado.'],
  ['<b>Agile Inception</b>', 'Todos los integrantes proponen objetivos para unificarlos en una <b>visión y misión compartidas</b>.', 'Una reunión inicial donde el equipo acuerda hacia dónde va.'],
  ['<b>Design Sprint</b>', 'Diseña un <b>prototipo</b> del producto para mostrarlo y obtener retroalimentación.', 'En pocos días se arma una maqueta y se la muestra a usuarios.']
])}
${clave('Asociaciones rápidas: <b>programación por parejas</b> e <b>integración continua</b> → XP · <b>sprint</b> y <b>reunión diaria</b> → Scrum · <b>tablero</b> → Kanban · <b>sacar lo que no aporta</b> → Lean · <b>visión compartida</b> → Agile Inception · <b>prototipo para feedback</b> → Design Sprint.')}
<h3>Roles</h3>
${tabla(['Rol', 'De qué se ocupa', 'Ejemplo'], [
  ['<b>Product Owner</b>', 'Del correcto desarrollo de un <b>producto</b> específico.', 'Define con el cliente qué funcionalidades del producto van primero.'],
  ['<b>Scrum Master</b>', 'De que se cumpla el <b>esquema planificado</b> de actividades y objetivos. Cuida la calidad de los procedimientos y se enfoca en los <b>sprints</b>.', 'Nota que la reunión diaria se alarga y la vuelve a los 15 minutos.'],
  ['<b>Agile Coach</b>', 'De <b>capacitar y organizar</b> al equipo (el capital humano), y de que tenga buenos medios de trabajo.', 'Enseña prácticas ágiles a un equipo que recién empieza.'],
  ['<b>Project Manager</b>', 'De <b>gestionar el proyecto</b> en ejecución, conociendo cada proceso para responder a lo que surja.', 'Reacomoda recursos cuando aparece un imprevisto.']
])}
${pensa('El cliente quiere discutir qué funcionalidades del producto deberían hacerse primero. ¿Le corresponde más al Product Owner o al Scrum Master? ¿Por qué?', 'Al Product Owner, que se ocupa del correcto desarrollo del producto. El Scrum Master vela por que se cumpla el esquema planificado de actividades y por los sprints, no por el contenido del producto.')}
${parcial('Si te muestran un diagrama, buscá las pistas: <b>historias del usuario, tarjetas CRC o programación por parejas</b> → XP; <b>backlogs, un ciclo de 30 días y una reunión diaria</b> → Scrum. En roles, no mezcles al Product Owner (el producto) con el Scrum Master (el esquema y los sprints).')}
${extra(`<p><b>De dónde sale cada cosa:</b> los diagramas de XP y Scrum son de <b>Pressman</b> (<em>Ingeniería del software</em>) y se vieron en la clase (diapositivas 8 y 9); la clase no tiene texto propio sobre ellos. Las otras metodologías, los roles y la descripción de XP y Scrum en palabras salen del apunte PDF, que llama a los sprints «proyectos breves» que van armando el producto final.</p>
<p><b>Traducción:</b> en el diagrama de Scrum, <em>backlog</em> aparece como «retraso» («retraso del producto», «retraso del sprint»), y la ampliación del backlog del sprint figura como «aspectos con retraso ampliados por el equipo».</p>
<p><b>Un detalle del dibujo de XP:</b> «prueba unitaria» e «integración continua» cuelgan de la flecha que va de la codificación a la prueba. El resumen de la materia las ubica en la prueba, y así las tomamos acá.</p>`)}
${fuera('En la guía oficial de Scrum, el equipo se forma con Product Owner, Scrum Master y desarrolladores. Agile Coach y Project Manager no son roles de Scrum: el apunte los presenta como roles de las metodologías ágiles en general.')}
`,
      mem: [
        'XP: planeación → diseño → codificación → prueba → incremento. Parejas, CRC, prueba unitaria, integración continua.',
        'Scrum: sprint de <b>30 días</b> · ciclo de 24 h · reunión diaria de <b>15 min</b> (3 preguntas) · demo al final.',
        'Backlog del producto = todo, priorizado · backlog del sprint = solo lo de este sprint.',
        'Kanban = tablero · Lean = sacar lo que no aporta · Agile Inception = visión compartida · Design Sprint = prototipo para feedback.',
        'Product Owner = producto · Scrum Master = esquema y sprints · Agile Coach = capacitar · Project Manager = gestionar el proyecto.'
      ],
      src: 'Clase Terreni (diap. 8-9, diagramas de Pressman) · Apunte de metodologías ágiles (PDF)',
      chk: [
        { id: 'agi3-c1', t: 's',
          q: '¿En qué metodología aparecen la <b>programación por parejas</b> y la <b>integración continua</b>?',
          o: ['XP', 'Scrum', 'Kanban', 'Lean'],
          w: 'Ambas prácticas figuran en el ciclo de XP (Programación extrema): la programación por parejas en la codificación y la integración continua junto a la prueba unitaria.',
          n: [null, 'Scrum se organiza en sprints, backlogs y reunión diaria.', 'Kanban se basa en un tablero con tarjetas por etapa.', 'Lean se centra en eliminar lo que no aporta valor.'],
          src: 'Pressman, diagrama de XP (clase Terreni, diap. 8)' },
        { id: 'agi3-c2', t: 's',
          q: '¿Cuánto dura la reunión diaria de Scrum?',
          o: ['15 minutos', '30 minutos', '1 hora', '24 horas'],
          w: 'El diagrama indica una reunión diaria de 15 minutos en la que cada miembro responde tres preguntas básicas.',
          n: [null, 'El diagrama dice 15 minutos, no 30.', 'Es una reunión breve, no de una hora.', '24 horas es el ciclo diario, no lo que dura la reunión.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
        { id: 'agi3-c3', t: 'vf',
          q: 'El backlog del sprint contiene todas las características del producto que desea el cliente.',
          o: ['Falso: ese es el backlog del producto, no el del sprint', 'Verdadero: es la lista completa y priorizada del producto', 'Verdadero: los dos backlogs son la misma lista con otro nombre'],
          w: 'El backlog del producto reúne todo lo que desea el cliente, con prioridad; el backlog del sprint tiene solo las características asignadas a ese sprint.',
          n: [null, 'Esa descripción corresponde al backlog del producto.', 'Son listas distintas: una se alimenta de la otra.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' }
      ] }
  ],

  /* ───────────────────────── Banco de preguntas ───────────────────────── */
  preguntas: [
    /* agi1 */
    { id: 'agi-01', l: 'agi1', dif: 2, t: 's',
      q: '¿Qué plantea el Manifiesto ágil respecto de la documentación?',
      o: ['Valora más el software que funciona que la documentación', 'Elimina la documentación para que el equipo gane más tiempo', 'Exige documentar todo el sistema antes de empezar a programar', 'Reemplaza la documentación por las cláusulas del contrato'],
      w: 'El segundo valor dice: el software que funciona, más que la documentación exhaustiva. La documentación no se elimina, se valora menos.',
      n: [null, 'El manifiesto no elimina nada: compara qué se valora más.', 'Documentar todo antes de programar es más propio de la cascada.', 'El contrato aparece en otro valor y también se valora menos.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-02', l: 'agi1', dif: 1, t: 'comp',
      q: 'Primer valor del Manifiesto ágil: individuos e interacciones sobre ___.',
      o: ['procesos y herramientas', 'documentación exhaustiva', 'negociación del contrato', 'seguir un plan'],
      w: 'El primer valor compara a los individuos y sus interacciones con los procesos y las herramientas.',
      n: [null, 'La documentación exhaustiva se compara con el software que funciona.', 'La negociación del contrato se compara con la colaboración con el cliente.', 'Seguir un plan se compara con responder al cambio.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-03', l: 'agi1', dif: 1, t: 'par',
      q: 'Uní cada valor del Manifiesto ágil con aquello que se valora <b>menos</b> que él.',
      o: [
        ['Individuos e interacciones', 'Procesos y herramientas'],
        ['Software que funciona', 'Documentación exhaustiva'],
        ['Colaboración con el cliente', 'Negociación del contrato'],
        ['Responder al cambio', 'Seguir un plan']
      ],
      w: 'Son los cuatro valores del manifiesto: en cada par se valora más lo de la izquierda que lo de la derecha.',
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-04', l: 'agi1', dif: 2, t: 'vf',
      q: 'Según el Manifiesto ágil, seguir un plan no tiene ningún valor.',
      o: ['Falso: el plan tiene valor, pero pesa más responder al cambio', 'Verdadero: el manifiesto pide descartar los planes e improvisar', 'Falso: el manifiesto valora más el plan que responder al cambio'],
      w: 'El cuarto valor dice responder al cambio, mejor que apegarse a un plan. Planificar sigue sirviendo, pero ante un cambio se prioriza adaptarse.',
      n: [null, 'El manifiesto compara prioridades; no descarta los planes.', 'Es al revés: responder al cambio se valora más que seguir el plan.'],
      src: 'Clase Terreni, diap. 2 · Resumen general de la materia' },
    { id: 'agi-05', l: 'agi1', dif: 3, t: 'caso',
      q: 'Una consultora pasa dos meses redactando especificaciones y manuales de cientos de páginas. El cliente asiste a una reunión semanal y aprueba cada documento, pero todavía no vio ninguna pantalla funcionando. ¿Qué valor del Manifiesto ágil se está dejando de lado?',
      o: ['Software que funciona sobre documentación exhaustiva', 'Responder al cambio sobre seguir un plan', 'Individuos e interacciones sobre procesos y herramientas', 'Colaboración con el cliente sobre negociación del contrato'],
      w: 'El equipo invierte todo en documentación y no entrega nada andando: justo lo que el segundo valor pide evitar.',
      n: [null, 'En el caso no hay un cambio de requisitos ni un plan en discusión.', 'El problema no está en las herramientas ni en la forma de comunicarse.', 'El cliente participa todas las semanas y no hay conflicto por el contrato.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-06', l: 'agi1', dif: 3, t: 'caso',
      q: 'En un equipo de cinco personas que se sientan una al lado de la otra, la empresa impone que toda consulta entre compañeros se haga por tickets en una herramienta de gestión, aunque eso demore las respuestas. ¿Qué valor del Manifiesto ágil contradice esta decisión?',
      o: ['Individuos e interacciones sobre procesos y herramientas', 'Software que funciona sobre documentación exhaustiva', 'Colaboración con el cliente sobre negociación del contrato', 'Responder al cambio sobre seguir un plan'],
      w: 'Se pone la herramienta y el procedimiento por encima de la interacción directa entre las personas, que es lo que el primer valor prioriza.',
      n: [null, 'No se discute cuánto se documenta ni si el software funciona.', 'El caso es interno del equipo; el cliente no participa.', 'No hay ningún cambio ni plan en juego.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-07', l: 'agi1', dif: 1, t: 'm',
      q: 'Marcá todas las que forman parte de la <b>filosofía ágil</b>.',
      o: ['Equipos pequeños y muy motivados', 'Métodos informales', 'Entrega rápida de software incremental', 'Comunicación continua entre desarrolladores y clientes', 'Análisis y diseño completos antes de entregar', 'Equipos grandes con roles muy formales'],
      c: [0, 1, 2, 3],
      w: 'La filosofía ágil pone el énfasis en la satisfacción del cliente, la entrega rápida de software incremental, equipos pequeños y motivados, métodos informales, mínima ingeniería, sencillez y comunicación continua con el cliente.',
      n: [null, null, null, null, 'La filosofía ágil enfatiza la entrega por sobre el análisis y el diseño.', 'Habla de equipos pequeños y métodos informales.'],
      src: 'Clase Terreni, diap. 3' },
    { id: 'agi-08', l: 'agi1', dif: 2, t: 'vf',
      q: 'La filosofía ágil enfatiza la entrega por sobre el análisis y el diseño.',
      o: ['Verdadero: prioriza entregar, pero igual se analiza y se diseña', 'Falso: la filosofía ágil prohíbe hacer análisis y diseño formales', 'Falso: exige terminar el análisis y el diseño antes de entregar'],
      w: 'Los lineamientos ágiles enfatizan la entrega sobre el análisis y el diseño, aunque estas actividades no se desalientan.',
      n: [null, 'No se prohíben: se siguen haciendo, sin frenar la entrega.', 'Eso describe un enfoque secuencial como la cascada, no el ágil.'],
      src: 'Clase Terreni, diap. 3' },
    { id: 'agi-09', l: 'agi1', dif: 2, t: 's',
      q: '¿Por qué lanzar versiones con frecuencia está en la base de las metodologías ágiles?',
      o: ['Porque cada versión trae comentarios del cliente para mejorar', 'Porque así se cumple antes el plazo final firmado en el contrato', 'Porque así se evita tener que analizar los requisitos del proyecto', 'Porque así se reduce la documentación que se escribe en cada etapa'],
      w: 'La base de lo ágil es la retroalimentación constante y la comunicación con los clientes: se lanzan versiones, se analizan los comentarios y se aplican mejoras de forma periódica.',
      n: [null, 'El objetivo no es cumplir el contrato antes: la colaboración con el cliente pesa más que la negociación del contrato.', 'Los requisitos se siguen analizando; de hecho, es el primer paso del ciclo ágil del apunte.', 'Documentar menos no es el motivo: el valor de lanzar seguido está en los comentarios que vuelven.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-10', l: 'agi1', dif: 2, t: 's',
      q: '¿Qué relación tienen las metodologías ágiles con el modelo en cascada?',
      o: ['Son una respuesta flexible a la rigidez de la cascada', 'Son una variante de la cascada que agrega más documentación', 'Son el nombre moderno del modelo en cascada de Royce', 'Son la etapa de pruebas que sigue a la cascada'],
      w: 'Los ágiles son la respuesta flexible a la cascada: ciclos cortos y adaptación al cambio en lugar de etapas rígidas.',
      n: [null, 'Lo ágil valora menos la documentación, no más.', 'La cascada de Royce es un modelo secuencial; lo ágil es iterativo.', 'Lo ágil es una forma de organizar todo el desarrollo, no una etapa.'],
      src: 'Resumen general de la materia · Índice del material (conexiones entre temas)' },

    /* agi2 */
    { id: 'agi-11', l: 'agi2', dif: 1, t: 's',
      q: 'Según los principios ágiles, ¿cuál es la <b>medida principal de avance</b> de un proyecto?',
      o: ['El software que funciona', 'La documentación entregada', 'El cumplimiento del plan inicial', 'Las horas trabajadas por el equipo'],
      w: 'Uno de los 12 principios dice que la medida principal de avance es el software que funciona.',
      n: [null, 'La documentación se valora menos que el software que funciona.', 'Responder al cambio pesa más que cumplir el plan.', 'Los principios no miden el avance por esfuerzo, sino por software funcionando.'],
      src: 'Clase Terreni, diap. 6' },
    { id: 'agi-12', l: 'agi2', dif: 2, t: 'vf',
      q: 'Los principios ágiles rechazan los cambios de requerimientos cuando el desarrollo ya está avanzado.',
      o: ['Falso: los cambios son bienvenidos aun en una etapa avanzada', 'Verdadero: después del diseño los requerimientos quedan congelados', 'Verdadero: solo se aceptan cambios al comienzo del proyecto'],
      w: 'El segundo principio dice que son bienvenidos los requerimientos cambiantes, aun en una etapa avanzada del desarrollo, para la ventaja competitiva del cliente.',
      n: [null, 'Congelar los requerimientos es propio de enfoques rígidos, no del ágil.', 'El principio dice justamente que se aceptan aun tarde.'],
      src: 'Clase Terreni, diap. 5' },
    { id: 'agi-13', l: 'agi2', dif: 1, t: 'comp',
      q: 'Principio ágil: entregar con frecuencia software que funcione, de ___, de preferencia lo antes posible.',
      o: ['dos semanas a un par de meses', 'seis meses a un año y medio', 'un día a una semana como máximo', 'uno a dos años de trabajo'],
      w: 'El tercer principio fija entregas frecuentes de software que funcione, de dos semanas a un par de meses.',
      n: [null, 'Es un plazo demasiado largo para hablar de entrega frecuente.', 'El principio no plantea entregas diarias.', 'Eso se parece más a una entrega única al final.'],
      src: 'Clase Terreni, diap. 5' },
    { id: 'agi-14', l: 'agi2', dif: 3, t: 'caso',
      q: 'Para llegar a la fecha de lanzamiento, un equipo trabaja 60 horas semanales durante cuatro meses seguidos. Al final, varios integrantes están agotados y piden licencia. ¿Qué principio ágil se dejó de lado?',
      o: ['El desarrollo sostenible a ritmo constante', 'La atención continua a la excelencia técnica', 'Que la simplicidad es esencial en el desarrollo', 'Los equipos que se organizan por sí mismos'],
      w: 'El principio de desarrollo sostenible pide que patrocinadores, desarrolladores y usuarios puedan mantener un ritmo constante en forma indefinida.',
      n: [null, 'El caso no habla de la calidad técnica ni del diseño.', 'No se plantea que el trabajo sea innecesariamente complejo.', 'No se discute quién organiza el trabajo, sino cuánto se trabaja.'],
      src: 'Clase Terreni, diap. 7' },
    { id: 'agi-15', l: 'agi2', dif: 3, t: 'caso',
      q: 'En un equipo de desarrollo, toda la información entre los integrantes circula por documentos formales y correos largos, y hay malentendidos todo el tiempo. Una analista propone reemplazarlo por charlas breves en persona. ¿Qué principio ágil respalda el medio que ella propone?',
      o: ['La conversación cara a cara como el medio más eficaz', 'La reflexión periódica del equipo para ajustar su conducta', 'La entrega frecuente de software que funcione al cliente', 'La atención continua al buen diseño técnico'],
      w: 'El principio dice que el método más eficiente y eficaz para transmitir información a los integrantes del equipo, y entre ellos, es la conversación cara a cara.',
      n: [null, 'Reflexionar sirve para ajustar el comportamiento, pero no dice cuál es el mejor medio para comunicarse.', 'El problema es cómo se comunican, no cada cuánto entregan.', 'El caso no trata sobre la calidad del diseño.'],
      src: 'Clase Terreni, diap. 6' },
    { id: 'agi-16', l: 'agi2', dif: 2, t: 'vf',
      q: 'El soporte y mantenimiento de los productos después de comercializarlos es uno de los 12 principios oficiales del Manifiesto ágil.',
      o: ['Falso: figura en la lista del apunte, que no es la oficial', 'Verdadero: figura igual en la clase y en el apunte', 'Verdadero: es el principio que reemplaza al ritmo sostenible'],
      w: 'El «soporte» aparece en la lista del apunte PDF, que es una paráfrasis libre. Los 12 principios oficiales, los de la clase, no lo incluyen.',
      n: [null, 'La clase no menciona el soporte entre sus principios.', 'El ritmo sostenible sí es oficial y nada lo reemplaza.'],
      src: 'Apunte de metodologías ágiles (PDF) · Clase Terreni, diap. 5-7' },
    { id: 'agi-17', l: 'agi2', dif: 2, t: 'm',
      q: 'Marcá todas las que son <b>principios oficiales</b> del Manifiesto ágil (versión de la clase).',
      o: ['Es esencial la simplicidad', 'Las mejores arquitecturas surgen de equipos con organización propia', 'El equipo reflexiona a intervalos regulares y ajusta su conducta', 'Negocio y desarrolladores trabajan juntos a diario', 'Establecer medios de soporte después de comercializar', 'Coordinar las tareas interdependientes de la empresa'],
      c: [0, 1, 2, 3],
      w: 'Simplicidad, equipos autoorganizados, reflexión periódica y trabajo diario conjunto con el negocio están en los principios de la clase. Soporte y coordinación vienen de la lista no oficial del apunte.',
      n: [null, null, null, null, 'Es el «soporte» de la lista del apunte, no un principio oficial.', 'Es la «coordinación» de la lista del apunte, no un principio oficial.'],
      src: 'Clase Terreni, diap. 5-7 · Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-18', l: 'agi2', dif: 1, t: 'ord',
      q: 'Ordená los pasos del ciclo para aplicar una metodología ágil, del primero al último.',
      o: ['Análisis de los requisitos del proyecto', 'Planificación de las actividades', 'Reunión del equipo', 'Producción (desarrollo de sprints)', 'Análisis, documentación y lanzamiento'],
      w: 'El ciclo va así: análisis de requisitos, planificación, reunión del equipo, producción y, por último, análisis, documentación y lanzamiento. Después se repite.',
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-19', l: 'agi2', dif: 2, t: 's',
      q: 'Desde que su equipo adoptó una metodología ágil, un gerente nota que los cambios frecuentes de prioridad a veces desordenan el orden previsto de las tareas. ¿Cómo se interpreta esto?',
      o: ['Es una desventaja conocida de lo ágil: aceptar cambios trae riesgo en la secuencia', 'Es señal de que no aplican la metodología de forma periódica y cíclica, como corresponde', 'Es un problema que desaparece si se documenta todo el plan antes de empezar a trabajar', 'Es un resto de la cascada que el equipo arrastra de su forma de trabajo anterior'],
      w: 'Una desventaja de lo ágil es que, al propiciar cambios, se mantiene cierto riesgo en la producción y en la secuencia de las actividades. Es la contracara de poder adaptarse.',
      n: [null, 'Aplicarla en ciclos es otra desventaja (exige constancia), pero no explica que los cambios desordenen las tareas.', 'Documentar todo antes de empezar va contra lo ágil y no impide que lleguen cambios.', 'En la cascada las etapas siguen un orden fijo; el desorden descripto viene de aceptar cambios, que es propio de lo ágil.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-20', l: 'agi2', dif: 2, t: 's',
      q: 'Un principio ágil dice que las mejores arquitecturas, requerimientos y diseños surgen de <b>equipos con organización propia</b>. ¿Qué implica en la práctica?',
      o: ['Que el propio equipo decide cómo organizarse y diseñar, con confianza', 'Que un arquitecto externo diseña y el equipo se limita a programar', 'Que el equipo trabaja aislado del cliente para evitar interferencias', 'Que no hace falta diseñar, porque el equipo improvisa sobre la marcha'],
      w: 'Los equipos autoorganizados deciden cómo hacer su trabajo; eso se apoya en otro principio: darles a las personas motivadas el ambiente y el apoyo que necesitan, y confiar en ellas.',
      n: [null, 'Es lo contrario: el principio pone el diseño en manos del propio equipo.', 'Otro principio pide que negocio y desarrolladores trabajen juntos a diario.', 'Se sigue diseñando: otro principio pide atención continua al buen diseño.'],
      src: 'Clase Terreni, diap. 7' },

    /* agi3 */
    { id: 'agi-21', l: 'agi3', dif: 1, t: 'img',
      img: 'xp-ciclo.png',
      alt: 'Diagrama circular con cuatro actividades conectadas en ciclo, cada una con sus prácticas, que termina en un lanzamiento',
      q: '¿Qué metodología representa este diagrama?',
      o: ['XP', 'Scrum', 'Kanban', 'Design Sprint'],
      w: 'Es el ciclo de XP (Programación extrema): planeación, diseño, codificación y prueba, con prácticas como historias del usuario, tarjetas CRC, programación por parejas e integración continua.',
      n: [null, 'Scrum se dibuja con backlogs, un sprint de 30 días y la reunión diaria.', 'Kanban se basa en un tablero con tarjetas por etapa.', 'Design Sprint se centra en un prototipo para obtener retroalimentación.'],
      src: 'Pressman, diagrama de XP (clase Terreni, diap. 8)' },
    { id: 'agi-22', l: 'agi3', dif: 2, t: 'img',
      img: 'scrum-ciclo-sprint.png',
      alt: 'Diagrama de un ciclo de trabajo con dos listas de pendientes, un ciclo largo, un ciclo interno diario y una reunión breve del equipo',
      q: 'En este diagrama aparecen dos listas de pendientes. ¿Qué relación hay entre ellas?',
      o: ['La del sprint toma lo asignado a ese ciclo de la lista priorizada del producto', 'La del producto se arma recién al final, con lo que quedó sin hacer en el sprint', 'Son la misma lista: una la usa el cliente y la otra el equipo de desarrollo', 'La del sprint junta los errores que el cliente encontró en la demostración'],
      w: 'Es Scrum: el backlog del producto tiene las características que desea el cliente, con prioridad; el backlog del sprint toma las asignadas a ese sprint, y el equipo después las amplía.',
      n: [null, 'El backlog del producto existe desde el principio y alimenta cada sprint.', 'Son listas distintas: una tiene todo lo pedido y la otra solo lo de este sprint.', 'El diagrama no define el backlog del sprint como una lista de errores.'],
      src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
    { id: 'agi-23', l: 'agi3', dif: 1, t: 'par',
      q: 'Uní cada práctica o idea con la metodología ágil a la que corresponde.',
      o: [
        ['Programación por parejas', 'XP'],
        ['Reunión diaria de 15 minutos', 'Scrum'],
        ['Tablero con tarjetas por etapa', 'Kanban'],
        ['Eliminar procesos que no aportan', 'Lean'],
        ['Prototipo para obtener feedback', 'Design Sprint']
      ],
      w: 'Cada práctica identifica a su metodología: parejas en XP, daily en Scrum, tablero en Kanban, eliminación de lo que no aporta en Lean y prototipo para feedback en Design Sprint.',
      src: 'Apunte de metodologías ágiles (PDF) · Clase Terreni, diap. 8-9' },
    { id: 'agi-24', l: 'agi3', dif: 1, t: 'par',
      q: 'Uní cada rol ágil con su responsabilidad.',
      o: [
        ['Product Owner', 'El correcto desarrollo de un producto específico'],
        ['Scrum Master', 'Que se cumpla el esquema planificado y los sprints'],
        ['Agile Coach', 'La capacitación y organización del capital humano'],
        ['Project Manager', 'La gestión del proyecto en ejecución']
      ],
      w: 'Son los cuatro roles principales de las metodologías ágiles, cada uno con su responsabilidad.',
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-25', l: 'agi3', dif: 1, t: 'ord',
      q: 'Ordená las actividades del ciclo de XP, desde el inicio hasta el lanzamiento.',
      o: ['Planeación', 'Diseño', 'Codificación', 'Prueba', 'Lanzamiento del incremento de software'],
      w: 'El ciclo de XP va de planeación a diseño, codificación y prueba, y termina en el lanzamiento de un incremento de software.',
      src: 'Pressman, diagrama de XP (clase Terreni, diap. 8)' },
    { id: 'agi-26', l: 'agi3', dif: 1, t: 's',
      q: 'En Scrum, ¿qué es el <b>backlog (retraso) del producto</b>?',
      o: ['Las características que desea el cliente, con prioridad', 'Las tareas que cada persona va a hacer durante ese mismo día', 'La lista de errores pendientes de corregir', 'Las funcionalidades ya demostradas al cliente'],
      w: 'Según el diagrama, el retraso del producto son las características del producto que desea el cliente, con prioridad.',
      n: [null, 'Eso se conversa en la reunión diaria, no es el backlog del producto.', 'El diagrama no lo define como una lista de errores.', 'Lo demostrado es el resultado del sprint, no lo pendiente.'],
      src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
    { id: 'agi-27', l: 'agi3', dif: 1, t: 'vf',
      q: 'En la reunión diaria de Scrum, cada miembro cuenta qué hizo desde la última reunión, qué obstáculos tiene y qué hará antes de la próxima.',
      o: ['Verdadero: son las tres preguntas básicas de la reunión de 15 minutos', 'Falso: la reunión diaria sirve para demostrar funcionalidad al cliente', 'Falso: esas preguntas se responden solo al final de cada sprint'],
      w: 'El diagrama de Scrum muestra una reunión diaria de 15 minutos con esas tres preguntas básicas.',
      n: [null, 'La demostración de funcionalidad ocurre al final del sprint.', 'Se responden todos los días, no solo al cierre.'],
      src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
    { id: 'agi-28', l: 'agi3', dif: 2, t: 'caso',
      q: 'Una pequeña agencia quiere ver de un vistazo en qué etapa está cada tarea (pendiente, en curso, terminada) y cuáles son las más importantes. Para eso arma un tablero con tarjetas que va moviendo. ¿Qué metodología está aplicando?',
      o: ['Kanban', 'Agile Inception', 'Programación extrema (XP)', 'Lean'],
      w: 'Kanban divide el proyecto en etapas y usa un tablero con tarjetas que representan las tareas y su importancia.',
      n: [null, 'Agile Inception busca una visión compartida, no seguir tareas en un tablero.', 'XP se centra en prácticas de desarrollo como parejas y pruebas.', 'Lean apunta a eliminar procesos que no aportan, no a un tablero.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-29', l: 'agi3', dif: 2, t: 'caso',
      q: 'Antes de arrancar un proyecto, la líder reúne a todo el equipo para que cada uno proponga objetivos y así unificarlos en una visión y una misión compartidas. ¿Qué metodología describe mejor esta práctica?',
      o: ['Agile Inception', 'Design Sprint', 'Kanban', 'Lean'],
      w: 'Agile Inception propicia que todos los integrantes propongan objetivos para unificar las aspiraciones individuales en una visión y misión.',
      n: [null, 'Design Sprint se centra en un prototipo para obtener retroalimentación.', 'Kanban organiza tareas en un tablero por etapas.', 'Lean elimina los procesos que no aportan a los objetivos.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-30', l: 'agi3', dif: 3, t: 's',
      q: 'Un equipo que trabaja con XP ya tiene las historias del usuario y el plan de iteración. Ahora arma tarjetas CRC, busca la solución más simple y prueba una idea dudosa con una solución en punta. ¿En qué actividad del ciclo está y cuál sigue?',
      o: ['En el diseño; después viene la codificación', 'En la planeación; después viene el diseño', 'En la codificación; después viene la prueba', 'En la prueba; después viene el lanzamiento'],
      w: 'Diseño simple, tarjetas CRC y soluciones en punta (prototipos) son prácticas del diseño en XP. El ciclo sigue con la codificación, donde se programa por parejas.',
      n: [null, 'La planeación (historias del usuario, plan de iteración) ya la terminaron.', 'En la codificación se programa por parejas y se refactoriza; acá todavía no programan.', 'En la prueba están la prueba unitaria y las pruebas de aceptación.'],
      src: 'Pressman, diagrama de XP (clase Terreni, diap. 8)' },
    { id: 'agi-31', l: 'agi3', dif: 2, t: 'vf',
      q: 'El Scrum Master es el rol que se encarga del correcto desarrollo de un producto específico.',
      o: ['Falso: ese es el Product Owner, no el Scrum Master', 'Verdadero: es la principal responsabilidad de ese rol', 'Falso: eso le corresponde al Agile Coach del equipo'],
      w: 'El Product Owner se encarga del producto; el Scrum Master garantiza que se cumpla el esquema planificado y se enfoca en los sprints.',
      n: [null, 'Al Scrum Master le toca el cumplimiento del esquema, no el producto.', 'El Agile Coach se ocupa de capacitar y organizar al equipo.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-32', l: 'agi3', dif: 2, t: 'comp',
      q: 'En Scrum, si el equipo quiere mostrarle al cliente la funcionalidad nueva que terminó, el momento previsto es el cierre del ___.',
      o: ['sprint', 'ciclo de 24 horas', 'proyecto completo'],
      w: 'El sprint (en el diagrama, de 30 días) termina con la demostración de la nueva funcionalidad. El ciclo de 24 horas es el trabajo diario, y Scrum no espera al final del proyecto para mostrar avances.',
      n: [null, 'El ciclo de 24 horas es el trabajo diario, que se sincroniza en la reunión de 15 minutos; no es para demostrar al cliente.', 'Esperar al final del proyecto es lo contrario de lo ágil: cada sprint termina con una demostración.'],
      src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
    { id: 'agi-33', l: 'agi3', dif: 1, t: 'm',
      q: 'Marcá todas las prácticas que forman parte del ciclo de <b>XP</b>.',
      o: ['Programación por parejas', 'Tarjetas CRC', 'Prueba unitaria', 'Historias del usuario', 'Reunión diaria de 15 minutos', 'Tablero de tarjetas por etapa'],
      c: [0, 1, 2, 3],
      w: 'El ciclo de XP incluye historias del usuario (planeación), tarjetas CRC (diseño), programación por parejas (codificación) y prueba unitaria (prueba).',
      n: [null, null, null, null, 'La reunión diaria de 15 minutos es de Scrum.', 'El tablero con tarjetas por etapa es de Kanban.'],
      src: 'Pressman, diagrama de XP (clase Terreni, diap. 8)' },

    /* Aplicación (agregadas) · agi1 */
    { id: 'agi-34', l: 'agi1', dif: 3, t: 'caso',
      q: 'Un estudio desarrolla una app para una cadena de farmacias. El cliente pide participar en las revisiones para opinar sobre lo que se va haciendo, pero el estudio le contesta que todo lo que le corresponde ya está en las cláusulas firmadas y que se vuelven a ver en la entrega final. ¿Qué valor del Manifiesto ágil se deja de lado?',
      o: ['Colaboración con el cliente sobre negociación del contrato', 'Responder al cambio sobre seguir un plan', 'Software que funciona sobre documentación exhaustiva', 'Individuos e interacciones sobre procesos y herramientas'],
      w: 'El estudio se escuda en el contrato para dejar afuera al cliente, cuando el tercer valor pide priorizar el trabajo conjunto con él por sobre la negociación del contrato.',
      n: [null, 'El cliente no pide cambiar nada: pide participar. No hay un plan en discusión.', 'No se discute cuánto se documenta, sino si el cliente participa.', 'El conflicto no es interno del equipo ni sobre herramientas, sino con el cliente.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-35', l: 'agi1', dif: 3, t: 'caso',
      q: 'A mitad de un proyecto, una normativa nueva obliga al cliente a pedir un dato extra en cada venta. El líder del equipo responde: «El plan aprobado no lo incluye; lo hacemos como estaba y vemos después». ¿Qué valor del Manifiesto ágil contradice esa respuesta?',
      o: ['Responder al cambio sobre seguir un plan', 'Colaboración con el cliente sobre negociación del contrato', 'Individuos e interacciones sobre procesos y herramientas', 'Software que funciona sobre documentación exhaustiva'],
      w: 'Aparece un cambio real y el líder se aferra al plan. El cuarto valor pide lo contrario: el plan sigue sirviendo, pero ante un cambio pesa más adaptarse.',
      n: [null, 'El cliente no queda afuera ni se discute el contrato: el eje es el plan frente al cambio.', 'No se habla de herramientas ni de cómo se comunica el equipo.', 'El caso no trata sobre documentación.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-36', l: 'agi1', dif: 3, t: 'm',
      q: 'Marcá todas las prácticas que son <b>coherentes</b> con el Manifiesto ágil.',
      o: ['Tener un plan y ajustarlo cuando cambian las prioridades del cliente', 'Documentar lo necesario mientras se entrega software que funciona', 'Usar una herramienta de tareas sin que reemplace las charlas del equipo', 'Mostrarle al cliente avances periódicos y escuchar sus comentarios', 'Postergar toda entrega hasta tener la documentación completa', 'Rechazar un cambio porque el contrato ya está firmado'],
      c: [0, 1, 2, 3],
      w: 'Las cuatro primeras respetan la fórmula «X más que Y»: hay plan, documentación y herramientas, pero pesan más el cambio, el software que funciona, las personas y la colaboración con el cliente.',
      n: [null, null, null, null, 'Pone la documentación exhaustiva por encima del software que funciona.', 'Pone la negociación del contrato por encima de la colaboración y del cambio.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-37', l: 'agi1', dif: 2, t: 's',
      q: '¿Por qué los valores del Manifiesto ágil se formulan como «X <b>más que</b> Y» y no como «X <b>en vez de</b> Y»?',
      o: ['Porque Y también tiene valor: la fórmula dice qué pesa más al elegir', 'Porque Y se elimina recién cuando el equipo ya tiene experiencia', 'Porque Y es obligatorio y X es opcional según el tipo de proyecto', 'Porque Y corresponde a la cascada y X al prototipo evolutivo'],
      w: 'El manifiesto no descarta procesos, documentación, contratos ni planes: dice que, si hay que elegir, se valoran más las personas, el software que funciona, la colaboración y el cambio.',
      n: [null, 'Y no se elimina nunca: se sigue valorando, aunque menos.', 'Es al revés: lo que más se valora es X.', 'El manifiesto no reparte los valores entre modelos de proceso.'],
      src: 'Clase Terreni, diap. 2' },
    { id: 'agi-38', l: 'agi1', dif: 2, t: 'vf',
      q: 'En un proyecto ágil, las decisiones importantes se toman todas al principio para no cambiar el rumbo durante la producción.',
      o: ['Falso: las decisiones se toman y aplican durante la marcha', 'Verdadero: decidir al inicio es lo que permite entregar rápido', 'Verdadero: el manifiesto pide seguir el plan inicial sin cambios'],
      w: 'En lo ágil las decisiones se toman y se aplican durante la marcha, mientras se produce; por eso su enfoque es práctico y activo.',
      n: [null, 'Decidir todo al inicio y no moverse es lo que lo ágil busca evitar.', 'El manifiesto valora más responder al cambio que seguir un plan.'],
      src: 'Apunte de metodologías ágiles (PDF)' },

    /* Aplicación (agregadas) · agi2 */
    { id: 'agi-39', l: 'agi2', dif: 3, t: 'caso',
      q: 'En el desarrollo de un sistema de stock, el gerente comercial del cliente solo aparece una vez por trimestre para aprobar avances. Mientras tanto, el equipo resuelve las dudas del negocio como puede y después tiene que rehacer partes. ¿Qué principio ágil se está incumpliendo?',
      o: ['Negocio y desarrolladores trabajan juntos a diario', 'El equipo reflexiona y se ajusta a intervalos regulares', 'Es esencial la simplicidad en el desarrollo', 'Se mantiene un ritmo de trabajo sostenible'],
      w: 'El principio 4 pide que las personas de negocios y los desarrolladores trabajen juntos, a diario, durante todo el proyecto. Con un contacto trimestral, las dudas se acumulan y aparecen los retrabajos.',
      n: [null, 'El problema no es que el equipo no revise su forma de trabajar, sino la ausencia del negocio.', 'No hay nada innecesariamente complejo en el caso.', 'No se habla de horas extra ni de cansancio.'],
      src: 'Clase Terreni, diap. 6' },
    { id: 'agi-40', l: 'agi2', dif: 3, t: 'caso',
      q: 'Un equipo cierra ciclo tras ciclo con los mismos problemas: estimaciones que no se cumplen y tareas que se pisan. Nunca se detienen a conversar sobre cómo vienen trabajando porque «no hay tiempo». ¿Qué principio ágil están dejando de aplicar?',
      o: ['Reflexionar a intervalos regulares y ajustar la conducta', 'Recibir bien los cambios de requerimientos aun tarde', 'Entregar con frecuencia software que funcione', 'Comunicarse cara a cara con la gente del negocio'],
      w: 'El principio 12 dice que el equipo reflexiona a intervalos regulares sobre cómo ser más eficaz y ajusta su comportamiento. Sin esa pausa, los mismos errores se repiten.',
      n: [null, 'El caso no menciona cambios pedidos por el cliente.', 'No se dice que dejen de entregar: el problema es que no revisan cómo trabajan.', 'El caso es sobre la forma de trabajo interna, no sobre el vínculo con el negocio.'],
      src: 'Clase Terreni, diap. 7' },
    { id: 'agi-41', l: 'agi2', dif: 3, t: 'par',
      q: 'Uní cada síntoma de un proyecto con el principio ágil que se está incumpliendo.',
      o: [
        ['Se agregan funciones «por las dudas» que nadie pidió', 'Es esencial la simplicidad'],
        ['El gerente dicta cada tarea y cada decisión de diseño', 'Equipos con organización propia'],
        ['Se deja el código desprolijo y cada cambio cuesta más', 'Excelencia técnica y buen diseño'],
        ['El cliente ve el sistema recién después de un año', 'Entrega frecuente de software que funciona']
      ],
      w: 'Cada síntoma contradice un principio: hacer de más va contra la simplicidad; imponer todo desde afuera, contra la autoorganización; descuidar el código, contra la excelencia técnica; y entregar una vez al año, contra las entregas de dos semanas a un par de meses.',
      src: 'Clase Terreni, diap. 5-7' },
    { id: 'agi-42', l: 'agi2', dif: 2, t: 'vf',
      q: 'Según los principios ágiles, conviene entregarle al cliente una única versión completa al final, para no mostrarle software a medio hacer.',
      o: ['Falso: se entrega con frecuencia software que funcione', 'Verdadero: así el cliente evalúa el producto ya terminado', 'Verdadero: las entregas parciales generan cambios innecesarios'],
      w: 'Los principios piden satisfacer al cliente con la entrega pronta y continua de software valioso, y entregar software que funcione de dos semanas a un par de meses.',
      n: [null, 'Esperar al final impide recibir comentarios a tiempo, que es la base de lo ágil.', 'Los cambios no se evitan: son bienvenidos aun en etapas avanzadas.'],
      src: 'Clase Terreni, diap. 5' },
    { id: 'agi-43', l: 'agi2', dif: 2, t: 's',
      q: 'El apunte habla de «prototipos o sprints» como si fueran lo mismo. ¿Por qué es impreciso?',
      o: ['Porque el sprint es un ciclo de trabajo; el prototipo, una versión a validar', 'Porque el prototipo dura 30 días y el sprint dura apenas una jornada de trabajo', 'Porque el sprint es propio de XP y el prototipo es propio de Scrum', 'Porque el prototipo se entrega al final y el sprint se hace al inicio'],
      w: 'Un sprint es un ciclo de trabajo (en el diagrama de Scrum, de 30 días) que termina con funcionalidad nueva; un prototipo es una versión preliminar para validar con el cliente.',
      n: [null, 'Es al revés: el sprint dura 30 días en el diagrama; lo diario es el ciclo de 24 horas.', 'El sprint es de Scrum; los prototipos («soluciones en punta») aparecen en el diseño de XP.', 'Ninguno de los dos se define por ir al principio o al final del proyecto.'],
      src: 'Apunte de metodologías ágiles (PDF) · Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },

    /* Aplicación (agregadas) · agi3 */
    { id: 'agi-44', l: 'agi3', dif: 3, t: 'caso',
      q: 'Una distribuidora revisa cómo procesa los pedidos y descubre que cada uno pasa por tres aprobaciones que no cambian nada del resultado. Decide eliminarlas para concentrar el tiempo y la gente en lo que sí aporta. ¿Qué metodología refleja esta decisión?',
      o: ['Lean', 'Kanban', 'Agile Inception', 'Design Sprint'],
      w: 'Lean identifica los procesos que no contribuyen a los objetivos para enfocarse en los que sí, ahorrando recursos.',
      n: [null, 'Kanban organiza las tareas en un tablero por etapas; no se centra en eliminar pasos.', 'Agile Inception busca unificar objetivos en una visión compartida.', 'Design Sprint arma un prototipo para obtener retroalimentación.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-45', l: 'agi3', dif: 3, t: 'caso',
      q: 'Antes de invertir en desarrollar toda una app, un equipo diseña en pocos días una versión preliminar del producto, se la muestra a posibles usuarios y usa sus opiniones para decidir cómo seguir. ¿Qué metodología describe mejor lo que hace?',
      o: ['Design Sprint', 'Agile Inception', 'Kanban', 'Lean'],
      w: 'Design Sprint consiste en diseñar un prototipo del producto para mostrarlo y obtener la retroalimentación necesaria para continuar el proyecto.',
      n: [null, 'Agile Inception unifica los objetivos del equipo; no gira en torno a mostrar un prototipo.', 'Kanban sigue tareas en un tablero por etapas.', 'En el apunte, Lean consiste en identificar y dejar de lado los procesos que no aportan a los objetivos para ahorrar recursos; no habla de mostrar versiones preliminares para recibir opiniones (eso sería el «Lean Startup», que no figura en el material).'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-46', l: 'agi3', dif: 2, t: 'caso',
      q: 'Una empresa que empieza a trabajar con metodologías ágiles busca a alguien que capacite al equipo, lo ayude a organizarse y se asegure de que tenga buenos medios de trabajo. ¿Qué rol está buscando?',
      o: ['Agile Coach', 'Scrum Master', 'Product Owner', 'Project Manager'],
      w: 'El Agile Coach se ocupa de la capacitación y la organización del capital humano, y de que el equipo disponga de buenos medios de trabajo.',
      n: [null, 'El Scrum Master garantiza que se cumpla el esquema planificado y se enfoca en los sprints.', 'El Product Owner se encarga del correcto desarrollo del producto.', 'El Project Manager gestiona el proyecto en ejecución.'],
      src: 'Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-47', l: 'agi3', dif: 2, t: 'vf',
      q: 'XP y Scrum son la misma metodología con distinto nombre, porque las dos son ágiles.',
      o: ['Falso: comparten lo ágil, pero organizan el trabajo de forma distinta', 'Verdadero: «ágil» es el nombre general y XP y Scrum son sinónimos', 'Verdadero: las dos se organizan en sprints con reunión diaria'],
      w: '«Ágil» es el paraguas. XP se organiza en planeación, diseño, codificación y prueba, con prácticas como la programación por parejas; Scrum trabaja en sprints con backlogs y reunión diaria.',
      n: [null, 'Son metodologías distintas dentro del mismo paraguas ágil.', 'Sprints y reunión diaria son de Scrum; XP se organiza en cuatro actividades.'],
      src: 'Pressman, diagramas de XP y Scrum (clase Terreni, diap. 8-9) · Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-48', l: 'agi3', dif: 1, t: 'comp',
      q: 'En el diagrama de Scrum de la clase, cada sprint dura ___.',
      o: ['30 días', '24 horas', '15 minutos', 'seis meses'],
      w: 'El diagrama muestra un sprint de 30 días; dentro hay un ciclo de 24 horas y una reunión diaria de 15 minutos.',
      n: [null, '24 horas es el ciclo diario dentro del sprint.', '15 minutos es lo que dura la reunión diaria.', 'El diagrama no muestra ciclos tan largos: seis meses ni siquiera sería una entrega frecuente.'],
      src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' }
  ],

  /* ───────────────────────── Tarjetas ───────────────────────── */
  tarjetas: [
    ['Metodología ágil', 'Forma de organizar el desarrollo en ciclos cortos que se repiten: en cada uno se entrega software que funciona, el cliente opina y el equipo ajusta. Las decisiones se toman durante la marcha. Ej.: XP, Scrum.', 'agi1'],
    ['Manifiesto ágil: los 4 valores', 'Individuos e interacciones sobre procesos y herramientas · software que funciona sobre documentación exhaustiva · colaboración con el cliente sobre negociación del contrato · responder al cambio sobre seguir un plan.', 'agi1'],
    ['¿Cómo se lee cada valor del manifiesto?', 'Se valora lo de la izquierda <b>más que</b> lo de la derecha. Lo de la derecha sigue teniendo valor: no se elimina.', 'agi1'],
    ['Agile Project Management', 'Nombre formal del conjunto de metodologías ágiles: gestión de proyectos ágil, con decisiones tomadas durante la marcha.', 'agi1'],
    ['Filosofía ágil', 'Satisfacción del cliente, entrega rápida de software incremental, equipos pequeños y motivados, métodos informales, mínima ingeniería, sencillez y comunicación continua con el cliente.', 'agi1'],
    ['Base de las metodologías ágiles', 'La retroalimentación constante y la comunicación con los clientes: lanzar seguido, analizar comentarios y mejorar de forma periódica.', 'agi1', 'Base de las metodologías ágiles (apunte)'],
    ['Medida principal de avance', 'El software que funciona.', 'agi2'],
    ['Frecuencia de entrega (principios)', 'De dos semanas a un par de meses, de preferencia lo antes posible.', 'agi2'],
    ['Cambios de requerimientos (principios)', 'Son bienvenidos aun en una etapa avanzada del desarrollo.', 'agi2'],
    ['Desarrollo sostenible', 'Patrocinadores, desarrolladores y usuarios deben poder mantener un ritmo constante en forma indefinida.', 'agi2'],
    ['¿Vale para el examen la lista de «12 principios» del apunte PDF?', 'No: es una paráfrasis libre que agrega ideas como soporte o coordinación. Vale la versión oficial de la clase.', 'agi2', 'Los «12 principios» del apunte PDF'],
    ['Ciclo ágil (5 pasos)', 'Análisis de requisitos → planificación → reunión del equipo → producción (sprints) → análisis, documentación y lanzamiento. Se repite en forma cíclica.', 'agi2', 'Pasos ágiles según el apunte'],
    ['XP: actividades y prácticas', 'Planeación (historias del usuario), diseño (diseño simple, tarjetas CRC), codificación (programación por parejas, refactorización), prueba (unitaria, integración continua, aceptación).', 'agi3'],
    ['Scrum: sprint y reunión diaria', 'Sprint de 30 días que termina con la demostración de la nueva funcionalidad. Reunión diaria de 15 minutos: qué hice, qué obstáculos tengo, qué haré.', 'agi3'],
    ['Backlog del producto vs. del sprint', 'Producto: todo lo que desea el cliente, priorizado. Sprint: solo las características asignadas a ese sprint.', 'agi3'],
    ['Kanban · Lean · Agile Inception · Design Sprint', 'Tablero con tarjetas por etapa · eliminar lo que no aporta · visión y misión compartidas · prototipo para obtener feedback.', 'agi3'],
    ['Product Owner vs. Scrum Master', 'Product Owner: el correcto desarrollo de un producto específico. Scrum Master: que se cumpla el esquema planificado, con foco en los sprints.', 'agi3']
  ],

  /* ───────────────────────── Desarrollo ───────────────────────── */
  desarrollo: [
    { id: 'agi-d1', l: 'agi1',
      q: 'Explicá cómo hay que leer los valores del Manifiesto ágil y por qué es un error decir que «lo ágil elimina la documentación y los planes». Apoyá tu respuesta con un ejemplo.',
      a: '<p>Cada uno de los cuatro valores compara dos cosas y dice que se valora <b>más</b> la primera que la segunda: individuos e interacciones más que procesos y herramientas; software que funciona más que documentación exhaustiva; colaboración con el cliente más que negociación del contrato; responder al cambio más que seguir un plan. Es una balanza y no una prohibición: lo de la derecha sigue teniendo valor, pero si hay que elegir, pesa más lo de la izquierda.</p><p>Por eso decir que lo ágil «elimina» la documentación o los planes es incorrecto. Por ejemplo, un equipo ágil tiene un plan de trabajo, pero si a mitad del proyecto el cliente necesita un cambio, ajusta el plan en lugar de negarse. Del mismo modo, documenta lo necesario, pero no posterga la entrega de software andando hasta terminar manuales exhaustivos. La clase lo refuerza: lo ágil enfatiza la entrega, aunque el análisis y el diseño no se desalientan.</p>',
      k: ['Enuncia los cuatro pares de valores completos', 'Explica la fórmula «más que»: lo de la derecha sigue teniendo valor', 'Rechaza explícitamente que se eliminen la documentación o los planes', 'Da un ejemplo concreto en el que se prioriza lo de la izquierda sin descartar lo de la derecha'],
      src: 'Clase Terreni, diap. 2-3' },
    { id: 'agi-d2', l: 'agi1',
      q: '¿Por qué se dice que las metodologías ágiles son «la respuesta flexible a la cascada»? Compará cómo maneja cada enfoque los requisitos, las entregas y el cambio.',
      a: '<p>La <b>cascada</b> organiza el desarrollo en etapas en orden: requerimientos, diseño, codificación, pruebas y mantenimiento. Conviene cuando los requisitos son claros y estables, y su debilidad es la poca flexibilidad: lo que se necesita se define al principio y cuesta absorber los cambios a mitad de camino.</p><p>Lo <b>ágil</b> reacciona a esa rigidez. Las decisiones se toman durante la marcha y se trabaja en ciclos cortos que se repiten. Los principios piden entregar software que funcione con frecuencia (de dos semanas a un par de meses) y dar la bienvenida a los cambios de requerimientos aun en etapas avanzadas. El cliente participa todo el tiempo: se lanzan versiones, se analizan sus comentarios y se mejora. En esto lo ágil se parece al espiral y a los prototipos, que también iteran. Ninguno es correcto para todo: se elige según el proyecto.</p>',
      k: ['Describe la cascada como etapas secuenciales con requisitos definidos al inicio', 'Describe lo ágil como ciclos cortos con entregas frecuentes de software que funciona', 'Explica que en lo ágil los cambios son bienvenidos aun en etapas avanzadas', 'Menciona la participación continua del cliente y la retroalimentación', 'Señala que lo ágil comparte la iteración con el espiral y los prototipos'],
      src: 'Resumen general de la materia · Índice del material (conexiones entre temas) · Clase Terreni, diap. 5' },
    { id: 'agi-d3', l: 'agi2',
      q: 'Elegí tres principios ágiles de la versión oficial y, para cada uno, describí una situación de un proyecto que lo incumpla y qué haría en cambio un equipo ágil.',
      a: '<p>Hay muchas respuestas válidas; un ejemplo:</p><p><b>Desarrollo sostenible.</b> Un equipo trabaja 60 horas por semana durante meses para llegar a una fecha y la gente termina agotada. Un equipo ágil planifica para un ritmo constante que patrocinadores, desarrolladores y usuarios puedan mantener en forma indefinida.</p><p><b>Conversación cara a cara.</b> Toda la información circula por correos largos y documentos formales, y hay malentendidos todo el tiempo. Un equipo ágil resuelve las dudas conversando en persona, que es el método más eficiente y eficaz.</p><p><b>El avance es el software que funciona.</b> El jefe informa el avance con horas consumidas y páginas escritas, y el cliente no vio nada andando. Un equipo ágil mide el avance mostrando funcionalidad que funciona.</p>',
      k: ['Elige tres principios de la lista oficial (no de la lista del apunte PDF)', 'Nombra cada principio con precisión', 'Para cada uno describe un síntoma concreto que lo contradice', 'Para cada uno propone una acción coherente con el principio'],
      src: 'Clase Terreni, diap. 5-7' },
    { id: 'agi-d4', l: 'agi2',
      q: 'La cátedra advierte que los «12 principios» del apunte PDF no son los del Manifiesto ágil. Explicá en qué se diferencian las dos listas y dá al menos dos ejemplos concretos.',
      a: '<p>La lista de la <b>clase</b> es la oficial del Manifiesto ágil. La del <b>apunte PDF</b>, aunque se titula «Los 12 principios del Manifiesto Ágil», es una paráfrasis libre con ítems de un solo concepto: cliente como objetivo, flexibilidad, producción de prototipos, integración del equipo, motivación, comunicación, funcionalidad como indicador, soporte, excelencia, sencillez, coordinación y aprendizaje.</p><p>Algunas ideas se parecen a las oficiales: «sencillez» se acerca a «es esencial la simplicidad», «funcionalidad como indicador de progreso» a «la medida principal de avance es el software que funciona» y «aprendizaje» a la reflexión periódica del equipo. Pero otras no están en el manifiesto: el <b>soporte y mantenimiento</b> después de comercializar y la <b>coordinación</b> de tareas interdependientes. Además, el PDF habla de comunicación en general, sin decir que la conversación cara a cara es la más eficaz. Para el examen se usa la versión de la clase.</p>',
      k: ['Identifica la lista de la clase como la oficial y la del PDF como una paráfrasis libre', 'Da al menos un ítem del PDF que no está en el manifiesto (soporte o coordinación)', 'Muestra al menos un ítem del PDF parecido a uno oficial (p. ej., sencillez ↔ simplicidad)', 'Concluye que para el examen vale la versión de la clase'],
      src: 'Apunte de metodologías ágiles (PDF) · Clase Terreni, diap. 5-7' },
    { id: 'agi-d5', l: 'agi3',
      q: 'Compará XP y Scrum: cómo organiza cada una el trabajo y qué elementos o prácticas te permiten reconocerlas.',
      a: '<p><b>XP</b> organiza el trabajo en un ciclo de cuatro actividades: planeación (historias del usuario, criterios de pruebas de aceptación, plan de iteración), diseño (diseño simple, tarjetas CRC, soluciones en punta), codificación (programación por parejas, refactorización) y prueba (prueba unitaria, integración continua, pruebas de aceptación). Cada vuelta termina en un incremento de software. El apunte destaca que busca relaciones duraderas entre el cliente y el equipo.</p><p><b>Scrum</b> trabaja en sprints, que según el diagrama duran 30 días. Parte de un backlog del producto (lo que desea el cliente, priorizado), toma lo asignado al sprint en un backlog del sprint y avanza en ciclos de 24 horas con una reunión diaria de 15 minutos de tres preguntas. Al final se demuestra la nueva funcionalidad.</p><p>Las dos son ágiles e iterativas: repiten ciclos cortos que terminan en software que funciona (el incremento en XP, la funcionalidad demostrada en Scrum). Pistas: programación por parejas o tarjetas CRC indican XP; backlogs, sprint y reunión diaria indican Scrum.</p>',
      k: ['Describe las cuatro actividades de XP con al menos una práctica de cada una', 'Describe el sprint de Scrum con sus dos backlogs, la reunión diaria y la demostración final', 'Señala lo que comparten: ciclos que se repiten y terminan en software funcionando', 'Da pistas para distinguirlas (p. ej., parejas → XP; backlogs y reunión diaria → Scrum)'],
      src: 'Pressman, diagramas de XP y Scrum (clase Terreni, diap. 8-9) · Apunte de metodologías ágiles (PDF)' },
    { id: 'agi-d6', l: 'agi3',
      q: 'Explicá de qué se ocupa cada uno de los cuatro roles ágiles y justificá a cuál le corresponde cada situación: (a) el cliente quiere cambiar qué funcionalidades del producto se hacen primero; (b) el esquema de actividades del sprint no se está cumpliendo; (c) el equipo necesita capacitarse en prácticas ágiles.',
      a: '<p>El <b>Product Owner</b> se encarga del correcto desarrollo de un producto específico; el <b>Scrum Master</b> garantiza que se cumpla el esquema planificado de actividades y objetivos, gestiona la calidad de los procedimientos y se enfoca en los sprints; el <b>Agile Coach</b> se ocupa de la capacitación y organización del capital humano y de que el equipo tenga buenos medios de trabajo; y el <b>Project Manager</b> gestiona el proyecto en ejecución, conociendo cada proceso para responder a lo que se presente.</p><p>(a) Le corresponde al Product Owner, porque decidir qué se hace primero es una cuestión del producto. (b) Le corresponde al Scrum Master, que vela por el esquema planificado y por los sprints. (c) Le corresponde al Agile Coach, porque se trata de capacitar al equipo.</p>',
      k: ['Define al Product Owner como responsable del correcto desarrollo del producto', 'Define al Scrum Master como garante del esquema planificado y de los sprints', 'Define al Agile Coach (capacitación y organización) y al Project Manager (gestión del proyecto en ejecución)', 'Asigna (a) al Product Owner, (b) al Scrum Master y (c) al Agile Coach, y justifica cada caso'],
      src: 'Apunte de metodologías ágiles (PDF)' }
  ],

  /* ───────────────────────── Caso integrador ───────────────────────── */
  casos: [
    { id: 'agi-k1', t: 'Un club que se pasa a Scrum', l: 'agi3',
      esc: '<p>Una pyme desarrolla un sistema de turnos para un club deportivo y decide «pasarse a Scrum». Nombran Scrum Master a Laura y le piden que, además, decida qué funcionalidades necesita el club y en qué orden, porque el presidente del club «no tiene tiempo» de participar.</p><p>Arman una lista con todo lo que pidió el club y la cargan completa como backlog del primer sprint, que fijan en cuatro meses. Cada mañana hacen una «daily» de una hora y media en la que discuten en detalle el diseño de la base de datos. Las últimas semanas trabajan hasta la noche para llegar. Al cierre le mandan al club un informe con las horas trabajadas y el porcentaje del plan cumplido, sin mostrar ninguna pantalla.</p><p>En el módulo de pagos, dos programadores trabajan de a pareja y prueban cada parte apenas la escriben.</p>',
      src: 'Elaboración propia sobre la clase Terreni (diap. 5-9, diagramas de Pressman) y el apunte de metodologías ágiles (PDF)',
      preguntas: [
        { id: 'agi-k1-1', l: 'agi3', dif: 3, t: 's',
          q: '¿Qué error hay en cómo repartieron los roles?',
          o: ['Le dan a la Scrum Master decisiones del producto, que le tocan al Product Owner', 'Le dan el rol de Scrum Master a una persona sola, cuando lo ejerce todo el equipo', 'No nombran un Project Manager, que es el rol que decide las prioridades del club', 'Nombran Scrum Master a alguien de la pyme, cuando ese rol le toca al presidente del club'],
          w: 'Según el apunte, el Product Owner se ocupa del correcto desarrollo del producto, y el Scrum Master de que se cumpla el esquema planificado y de los sprints. El apunte no detalla quién prioriza el backlog, pero decidir qué funcionalidades van y en qué orden es una cuestión de producto, no del esquema de actividades: por eso le corresponde al Product Owner y no a la Scrum Master.',
          n: [null, 'El apunte presenta al Scrum Master como quien garantiza el esquema planificado; nada dice que sea un rol de todo el equipo. El error no es tenerlo, sino cargarle el producto.', 'El Project Manager gestiona el proyecto en ejecución; el apunte no le asigna decidir qué quiere el producto.', 'El Scrum Master vela por el esquema de actividades y los sprints del equipo; el apunte no dice que deba ser el cliente.'],
          src: 'Apunte de metodologías ágiles (PDF)' },
        { id: 'agi-k1-2', l: 'agi3', dif: 3, t: 's',
          q: '¿Qué está mal en cómo armaron el backlog del primer sprint?',
          o: ['Cargaron todo lo pedido, cuando ahí va solo lo asignado a ese sprint', 'Partieron de lo que pidió el club, cuando lo define solo el equipo', 'Armaron la lista al empezar, cuando se arma en la demostración', 'Usaron una lista de pendientes, cuando Scrum usa un tablero'],
          w: 'Confundieron los dos backlogs: el del producto tiene todo lo que desea el cliente, priorizado; el del sprint, solo las características asignadas a ese sprint.',
          n: [null, 'El backlog del producto son justamente las características que desea el cliente.', 'El backlog del sprint se arma al comenzar; al final del sprint se demuestra la funcionalidad.', 'El tablero con tarjetas por etapa es de Kanban; Scrum trabaja con backlogs.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
        { id: 'agi-k1-3', l: 'agi3', dif: 3, t: 'vf',
          q: 'La «daily» del equipo está bien planteada, porque se hace todos los días.',
          o: ['Falso: es una reunión breve, de 15 minutos, con tres preguntas', 'Verdadero: en Scrum lo único que importa es que sea diaria', 'Falso: en Scrum esa reunión se hace una sola vez por sprint'],
          w: 'En el diagrama, la reunión diaria dura 15 minutos y cada miembro responde qué hizo desde la última, qué obstáculos tiene y qué hará antes de la próxima. Discutir el diseño en detalle durante hora y media la desvirtúa.',
          n: [null, 'La duración y el contenido también importan: es corta y se limita a las tres preguntas.', 'Sí es diaria (dentro del ciclo de 24 horas); lo que ocurre una vez por sprint es la demostración.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9)' },
        { id: 'agi-k1-4', l: 'agi2', dif: 3, t: 's',
          q: '¿Qué problema tiene fijar el primer sprint en cuatro meses?',
          o: ['Supera el sprint de 30 días y posterga la entrega frecuente que piden los principios', 'Ninguno: el diagrama solo fija la reunión de 15 minutos, no cuánto dura el sprint', 'Es corto: los principios piden entregas de seis meses a un año para sistemas nuevos', 'Ninguno, siempre que al cierre se le entregue al club todo lo que pidió de una vez'],
          w: 'El diagrama de Scrum muestra sprints de 30 días, y los principios piden entregar software que funcione de dos semanas a un par de meses. Cuatro meses sin entregar nada contradice las dos cosas.',
          n: [null, 'El diagrama también fija el sprint (30 días), no solo la reunión diaria.', 'Los principios hablan de dos semanas a un par de meses: estirarlo empeora el problema.', 'Entregar todo junto al final es lo contrario de la entrega pronta y continua.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9) · Clase Terreni, diap. 5' },
        { id: 'agi-k1-5', l: 'agi2', dif: 3, t: 's',
          q: 'En lugar de mandar el informe de horas, ¿qué tendría que haber pasado al cierre del sprint?',
          o: ['Demostrar al club funcionalidad andando, que es la medida del avance', 'Mandar un informe más detallado, con el porcentaje de cada tarea del plan', 'Firmar con el club un acta de conformidad sobre las horas trabajadas', 'Entregarle al club la documentación completa del sistema para revisar'],
          w: 'En Scrum, al final del sprint se demuestra la nueva funcionalidad, y uno de los principios dice que la medida principal de avance es el software que funciona, no las horas ni el plan cumplido.',
          n: [null, 'Más detalle sobre el plan no cambia el problema: el avance se mide con software que funciona.', 'Un acta sobre horas pone el contrato y el esfuerzo por encima del software que funciona.', 'El manifiesto valora más el software que funciona que la documentación exhaustiva.'],
          src: 'Pressman, diagrama de Scrum (clase Terreni, diap. 9) · Clase Terreni, diap. 6' },
        { id: 'agi-k1-6', l: 'agi2', dif: 3, t: 'm',
          q: 'Marcá todas las decisiones del equipo que son <b>coherentes</b> con lo ágil.',
          o: ['Programar de a pareja en el módulo de pagos', 'Probar cada parte apenas se escribe', 'Discutir el diseño en una daily de hora y media', 'Trabajar hasta la noche las últimas semanas', 'Medir el avance con horas y porcentaje del plan', 'Dejar al club afuera de las decisiones del producto'],
          c: [0, 1],
          w: 'La programación por parejas y la prueba unitaria son prácticas de XP, coherentes con lo ágil. Las otras cuatro chocan con el diagrama de Scrum o con principios ágiles.',
          n: [null, null, 'La reunión diaria dura 15 minutos y se limita a tres preguntas; no es para discutir el diseño en detalle.', 'Choca con el desarrollo sostenible: un ritmo que se pueda mantener en forma indefinida.', 'Choca con el principio de que la medida de avance es el software que funciona.', 'Choca con la colaboración con el cliente y con que negocio y desarrolladores trabajen juntos a diario.'],
          src: 'Clase Terreni, diap. 2-9 · Apunte de metodologías ágiles (PDF)' }
      ] }
  ]
});
