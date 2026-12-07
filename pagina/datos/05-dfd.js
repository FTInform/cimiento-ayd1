/* Tema 5 · Análisis estructurado: Diagramas de flujo de datos (DFD)
   Fuente principal: IBM, «¿Qué es un diagrama de flujo de datos (DFD)?» (texto y apunte web)
   y la sección 5 de 00_RESUMEN_GENERAL.md. Los SVG son propios (no se usan las imágenes de IBM). */
(function () {

  /* Flecha para los flujos (cada SVG define la suya para no compartir ids) */
  function flecha(id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">' +
      '<path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  }

  /* Símbolos de las dos notaciones */
  var svgNotaciones =
    '<svg viewBox="0 0 340 250" role="img" aria-label="Tabla de símbolos de DFD: entidad externa, proceso, almacén y flujo en las notaciones Yourdon y Coad y Gane y Sarson" font-size="11">' +
    flecha('mkDfd1') +
    '<text class="s-texto" fill="currentColor" x="175" y="18" text-anchor="middle" font-weight="bold">Yourdon y Coad</text>' +
    '<text class="s-texto" fill="currentColor" x="285" y="18" text-anchor="middle" font-weight="bold">Gane y Sarson</text>' +
    '<text class="s-texto" fill="currentColor" x="8" y="58">Entidad externa</text>' +
    '<text class="s-texto" fill="currentColor" x="8" y="114">Proceso</text>' +
    '<text class="s-texto" fill="currentColor" x="8" y="169">Almacén</text>' +
    '<text class="s-texto" fill="currentColor" x="8" y="226">Flujo</text>' +
    /* entidad externa: igual en las dos */
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="135" y="38" width="80" height="32"/>' +
    '<text class="s-texto" fill="currentColor" x="175" y="58" text-anchor="middle">Cliente</text>' +
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="245" y="38" width="80" height="32"/>' +
    '<text class="s-texto" fill="currentColor" x="285" y="58" text-anchor="middle">Cliente</text>' +
    /* proceso: cambia */
    '<circle class="s-relleno s-acento" fill="none" stroke="currentColor" cx="175" cy="110" r="27"/>' +
    '<text class="s-texto" fill="currentColor" x="175" y="107" text-anchor="middle">Validar</text>' +
    '<text class="s-texto" fill="currentColor" x="175" y="121" text-anchor="middle">pago</text>' +
    '<rect class="s-relleno s-acento" fill="none" stroke="currentColor" x="245" y="88" width="80" height="44" rx="9"/>' +
    '<text class="s-texto" fill="currentColor" x="285" y="107" text-anchor="middle">Validar</text>' +
    '<text class="s-texto" fill="currentColor" x="285" y="121" text-anchor="middle">pago</text>' +
    /* almacén: cambia */
    '<line class="s-acento" stroke="currentColor" x1="135" y1="153" x2="215" y2="153"/>' +
    '<line class="s-acento" stroke="currentColor" x1="135" y1="177" x2="215" y2="177"/>' +
    '<text class="s-texto" fill="currentColor" x="175" y="169" text-anchor="middle">Clientes</text>' +
    '<line class="s-acento" stroke="currentColor" x1="245" y1="153" x2="325" y2="153"/>' +
    '<line class="s-acento" stroke="currentColor" x1="245" y1="153" x2="245" y2="177"/>' +
    '<line class="s-acento" stroke="currentColor" x1="245" y1="177" x2="325" y2="177"/>' +
    '<text class="s-texto" fill="currentColor" x="285" y="169" text-anchor="middle">Clientes</text>' +
    /* flujo: igual en las dos */
    '<line class="s-linea" stroke="currentColor" x1="135" y1="222" x2="213" y2="222" marker-end="url(#mkDfd1)"/>' +
    '<text class="s-texto" fill="currentColor" x="175" y="214" text-anchor="middle" font-size="10">pedido</text>' +
    '<line class="s-linea" stroke="currentColor" x1="245" y1="222" x2="323" y2="222" marker-end="url(#mkDfd1)"/>' +
    '<text class="s-texto" fill="currentColor" x="285" y="214" text-anchor="middle" font-size="10">pedido</text>' +
    '</svg>';

  /* Nivel 0: diagrama de contexto (ejemplo propio) */
  var svgContexto =
    '<svg viewBox="0 0 360 130" role="img" aria-label="Diagrama de contexto de un sistema de turnos médicos: un único proceso central con dos entidades externas, Paciente y Médico" font-size="11">' +
    flecha('mkDfd2') +
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="5" y="48" width="78" height="34"/>' +
    '<text class="s-texto" fill="currentColor" x="44" y="69" text-anchor="middle">Paciente</text>' +
    '<circle class="s-relleno s-acento" fill="none" stroke="currentColor" cx="190" cy="65" r="40"/>' +
    '<text class="s-texto" fill="currentColor" x="190" y="62" text-anchor="middle">Sistema de</text>' +
    '<text class="s-texto" fill="currentColor" x="190" y="76" text-anchor="middle">turnos</text>' +
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="282" y="48" width="73" height="34"/>' +
    '<text class="s-texto" fill="currentColor" x="318" y="69" text-anchor="middle">Médico</text>' +
    '<line class="s-linea" stroke="currentColor" x1="83" y1="57" x2="149" y2="57" marker-end="url(#mkDfd2)"/>' +
    '<text class="s-texto" fill="currentColor" x="116" y="49" text-anchor="middle" font-size="9">pedido</text>' +
    '<line class="s-linea" stroke="currentColor" x1="151" y1="75" x2="85" y2="75" marker-end="url(#mkDfd2)"/>' +
    '<text class="s-texto" fill="currentColor" x="108" y="99" text-anchor="middle" font-size="9">turno asignado</text>' +
    '<line class="s-linea" stroke="currentColor" x1="230" y1="65" x2="280" y2="65" marker-end="url(#mkDfd2)"/>' +
    '<text class="s-texto" fill="currentColor" x="255" y="57" text-anchor="middle" font-size="9">agenda</text>' +
    '</svg>';

  /* Nivel 1 del mismo sistema (ejemplo propio) */
  var svgNivel1 =
    '<svg viewBox="0 0 445 225" role="img" aria-label="DFD de nivel 1 del sistema de turnos: tres procesos, un almacén y las dos entidades externas" font-size="11">' +
    flecha('mkDfd3') +
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="5" y="60" width="72" height="32"/>' +
    '<text class="s-texto" fill="currentColor" x="41" y="80" text-anchor="middle">Paciente</text>' +
    '<circle class="s-relleno s-acento" fill="none" stroke="currentColor" cx="165" cy="76" r="30"/>' +
    '<text class="s-texto" fill="currentColor" x="165" y="73" text-anchor="middle">Registrar</text>' +
    '<text class="s-texto" fill="currentColor" x="165" y="87" text-anchor="middle">pedido</text>' +
    '<circle class="s-relleno s-acento" fill="none" stroke="currentColor" cx="320" cy="76" r="30"/>' +
    '<text class="s-texto" fill="currentColor" x="320" y="73" text-anchor="middle">Asignar</text>' +
    '<text class="s-texto" fill="currentColor" x="320" y="87" text-anchor="middle">turno</text>' +
    '<line class="s-linea" stroke="currentColor" x1="130" y1="170" x2="210" y2="170"/>' +
    '<line class="s-linea" stroke="currentColor" x1="130" y1="192" x2="210" y2="192"/>' +
    '<text class="s-texto" fill="currentColor" x="170" y="186" text-anchor="middle">Turnos</text>' +
    '<circle class="s-relleno s-acento" fill="none" stroke="currentColor" cx="285" cy="181" r="26"/>' +
    '<text class="s-texto" fill="currentColor" x="285" y="178" text-anchor="middle">Emitir</text>' +
    '<text class="s-texto" fill="currentColor" x="285" y="192" text-anchor="middle">agenda</text>' +
    '<rect class="s-relleno s-linea" fill="none" stroke="currentColor" x="367" y="165" width="72" height="32"/>' +
    '<text class="s-texto" fill="currentColor" x="403" y="185" text-anchor="middle">Médico</text>' +
    '<line class="s-linea" stroke="currentColor" x1="77" y1="76" x2="133" y2="76" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="103" y="66" text-anchor="middle" font-size="9">pedido</text>' +
    '<line class="s-linea" stroke="currentColor" x1="195" y1="76" x2="288" y2="76" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="241" y="66" text-anchor="middle" font-size="9">pedido válido</text>' +
    '<path class="s-linea" fill="none" stroke="currentColor" d="M320,46 Q182,-5 45,58" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="182" y="13" text-anchor="middle" font-size="9">turno asignado</text>' +
    '<line class="s-linea" stroke="currentColor" x1="297" y1="95" x2="208" y2="165" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="262" y="140" font-size="9">turno</text>' +
    '<line class="s-linea" stroke="currentColor" x1="212" y1="181" x2="257" y2="181" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="234" y="207" text-anchor="middle" font-size="9">turnos</text>' +
    '<line class="s-linea" stroke="currentColor" x1="311" y1="181" x2="365" y2="181" marker-end="url(#mkDfd3)"/>' +
    '<text class="s-texto" fill="currentColor" x="338" y="172" text-anchor="middle" font-size="9">agenda</text>' +
    '</svg>';

  var IBM = 'IBM: ¿Qué es un DFD?';
  var RES = 'Resumen de cátedra';

  TEMA({
    id: 'dfd', n: 5, t: 'Diagramas de flujo de datos',
    c: 'Componentes, notaciones, reglas, lógico y físico, niveles',
    pp: 'El DFD es una herramienta gráfica del análisis estructurado: muestra cómo se mueven los datos por un sistema, con cuatro componentes, dos notaciones, siete reglas, dos tipos (lógico y físico) y varios niveles de detalle.',

    lecciones: [
      /* ───────────── Lección 1 ───────────── */
      {
        id: 'dfd1', t: 'Qué es un DFD, para qué sirve y de dónde viene', min: 6,
        pp: 'Un DFD es una representación visual de cómo se mueven los datos por un sistema o proceso. Lo presentaron Constantine y Yourdon en los 70 y hoy se usa para dar una visión de alto nivel del sistema.',
        obj: [
          'Definir qué es un DFD y qué pregunta responde sobre un sistema',
          'Explicar con un ejemplo para qué le sirve un DFD a un analista',
          'Distinguir quiénes introdujeron los DFD y quiénes estandarizaron su notación'
        ],
        html: `
<p>Un <b>diagrama de flujo de datos (DFD)</b> es una representación visual del recorrido de los datos a través de un <b>sistema de información</b> o de un <b>proceso de negocio</b>. Con pocos símbolos gráficos muestra tres cosas: las <b>rutas</b> que siguen los datos, los <b>procesos</b> que los transforman y los <b>almacenes</b> donde quedan guardados, desde el momento en que entran al sistema hasta que salen.</p>
<p>La pregunta que contesta un DFD no es «¿qué pasos ejecuta el programa?» sino «¿qué pasa con los datos?»: de dónde vienen, quién los modifica, dónde se guardan y a quién le llegan. Se usa en ingeniería de software, análisis de sistemas, mejora de procesos, gestión empresarial y también en el desarrollo ágil.</p>
${clave('El DFD mira el <b>movimiento de los datos</b>, no los procedimientos del software. Esa fue justamente la idea con la que nació.')}
${pensa('Si un DFD no te dice «qué pasos ejecuta el programa», ¿qué información esperás encontrar en él? Probalo con la venta de un kiosco.', 'De dónde vienen los datos, quién los transforma, dónde se guardan y a quién llegan. En el kiosco: el cliente pide un producto (los datos entran), se registra la venta (se transforman), queda anotada en el registro de ventas (se guardan) y el cliente recibe el ticket (salen).')}
${ej('<p>Un reclamo a una aseguradora: lo <b>envía</b> el cliente, la compañía lo <b>tramita y evalúa</b>, un tasador lo <b>revisa o investiga</b> y al final se <b>rechaza o se paga</b>. Dibujado como DFD, el analista puede ver dónde se traba el trámite (cuellos de botella), en qué tramo es más probable el fraude y qué conviene rediseñar, y además los interesados entienden el proceso de un vistazo.</p>', 'Ejemplo del material')}
<h3>Para qué sirve</h3>
<p>El material le atribuye siete beneficios. Conviene recordarlos agrupados:</p>
<ul>
<li><b>Entender:</b> da <b>claridad</b> (símbolos y etiquetas simples explican mejor que párrafos de texto) y permite <b>analizar</b> las relaciones e interacciones entre las partes del sistema.</li>
<li><b>Mejorar:</b> ayuda a <b>identificar problemas</b> (cuellos de botella, inconsistencias, redundancias) y a <b>mejorar procesos</b> optimizando los flujos de datos.</li>
<li><b>Comunicar:</b> impulsa la <b>colaboración</b>, porque es un punto de referencia común para todos los interesados, y sirve de <b>documentación</b> (secuencia, requisitos y procesos del flujo).</li>
<li><b>Proteger:</b> muestra por dónde <b>entra y sale la información confidencial</b>, lo que ayuda a atacar riesgos de seguridad de los datos.</li>
</ul>
${pensa('¿Por qué un dibujo con pocos símbolos puede servir más que un texto largo para que el área de ventas y los programadores se pongan de acuerdo sobre un proceso?', 'Porque todos miran lo mismo y lo entienden de un vistazo, sin interpretar párrafos: el DFD funciona como punto de referencia común. Es lo que el material llama ganar claridad e impulsar la colaboración.')}
<h3>Un poco de historia</h3>
${tabla(['Momento', 'Qué pasó'], [
  ['Década de 1970', '<b>Larry Constantine</b> y <b>Ed Yourdon</b> presentan los DFD en el libro <em>Structured Design</em>, centrados en cómo se mueven los datos y no en los procedimientos.'],
  ['Después', '<b>Tom DeMarco</b>, <b>Chris Gane</b> y <b>Trish Sarson</b> los popularizan con <b>símbolos y notaciones estandarizados</b> que se siguen usando.'],
  ['Con el tiempo', 'Nacidos en la ingeniería de software, los adoptan también los <b>profesionales de negocios</b> para entender y mejorar procesos.'],
  ['Hoy', 'Desde los años 90 conviven con otras herramientas de modelado (UML), y se usan sobre todo para dar una <b>visión general de alto nivel</b> del sistema.']
])}
${ojo('No mezcles roles: Constantine y Yourdon los <b>introducen</b>; DeMarco, Gane y Sarson <b>estandarizan los símbolos</b>.')}
${pensa('¿Qué aportó cada grupo a los DFD: Constantine y Yourdon, por un lado, y DeMarco, Gane y Sarson, por el otro?', 'Constantine y Yourdon aportaron la idea: modelar cómo se mueven los datos en lugar de los procedimientos. DeMarco, Gane y Sarson la difundieron con símbolos y notaciones estandarizados, que son los que se siguen usando.')}
<h3>Conexiones con otros temas</h3>
<p>El DFD es la herramienta típica del <b>análisis estructurado</b>, y por eso aparece en otros temas: la plantilla <b>IEEE 830</b> (tema 4) cuenta que en 1983 el estándar pedía expresar las funciones de la ERS como una jerarquía funcional <em>en paralelo con los DFD</em> del análisis estructurado. Y las <b>entradas y salidas</b> de la Teoría General de Sistemas reaparecen acá como los flujos que entran y salen por las entidades externas.</p>
${fuera('<p>En la bibliografía es habitual aclarar que un DFD <b>no es un diagrama de flujo</b> (flowchart): no representa decisiones ni el orden de ejecución de los pasos. El resumen de cátedra lo menciona, pero esa distinción no está en la fuente del tema. Y ojo: IBM sí dice que el DFD ayuda a documentar «la secuencia» de un flujo de datos. Si te preguntan por el orden, aclará de qué fuente hablás.</p>')}
`,
        mem: [
          'DFD = representación visual del flujo de datos en un sistema o proceso de negocio',
          'Constantine y Yourdon (1970s, <em>Structured Design</em>) los introducen',
          'DeMarco, Gane y Sarson estandarizan los símbolos',
          'Para qué sirve: entender, mejorar, comunicar y proteger los datos'
        ],
        src: 'IBM: ¿Qué es un DFD? · Resumen de cátedra · IEEE 830',
        chk: [
          { id: 'dfd1-c1', t: 's', q: '¿Qué representa un DFD?',
            o: ['Cómo se mueven los datos a través de un sistema o proceso', 'El orden de ejecución de las instrucciones de un programa', 'La estructura de clases y objetos de un sistema', 'El cronograma de tareas de un proyecto de software'],
            n: [null, 'El DFD se centra en los datos, no en los procedimientos ni en el orden de los pasos.', 'Eso es propio del modelado orientado a objetos, no del DFD.', 'Un DFD no modela la planificación del proyecto.'],
            w: 'Un DFD es una representación visual del flujo de datos a través de un sistema de información o proceso de negocio.', src: IBM },
          { id: 'dfd1-c2', t: 's', q: '¿Quiénes introdujeron los DFD en el libro <em>Structured Design</em>?',
            o: ['Larry Constantine y Ed Yourdon', 'Chris Gane y Trish Sarson', 'Tom DeMarco y Ed Yourdon', 'Peter Coad y Trish Sarson'],
            n: [null, 'Gane y Sarson ayudaron a estandarizar los símbolos, después.', 'DeMarco participó en la estandarización, no en la introducción.', 'Coad da nombre a una notación, pero no introdujo los DFD.'],
            w: 'En los años 70, Constantine y Yourdon presentaron los DFD en <em>Structured Design</em>.', src: IBM },
          { id: 'dfd1-c3', t: 's', q: 'Un analista quiere mejorar el circuito de compras de una empresa. ¿Para qué le sirve dibujar su DFD?',
            o: ['Para ver dónde hay cuellos de botella, inconsistencias o redundancias', 'Para calcular cuánto va a costar y cuánto va a durar el proyecto', 'Para definir en qué lenguaje de programación conviene hacerlo', 'Para reemplazar la especificación de requisitos del sistema'],
            n: [null, 'El DFD no estima costos ni plazos.', 'El DFD muestra el recorrido de los datos, no decisiones de programación.', 'Ayuda a documentar, pero no reemplaza la ERS.'],
            w: 'Entre los beneficios del DFD está identificar problemas de diseño (cuellos de botella, inconsistencias, redundancias) y mejorar los procesos optimizando los flujos de datos.', src: IBM }
        ]
      },

      /* ───────────── Lección 2 ───────────── */
      {
        id: 'dfd2', t: 'Componentes, símbolos y reglas', min: 8,
        pp: 'Todo DFD se arma con cuatro piezas: entidades externas, procesos, almacenes y flujos. Hay dos notaciones, que solo difieren en procesos y almacenes, y siete reglas para etiquetar y conectar.',
        obj: [
          'Identificar entidades externas, procesos, almacenes y flujos en la descripción de un sistema',
          'Reconocer el símbolo de cada componente en las notaciones de Yourdon y Coad y de Gane y Sarson',
          'Detectar en un DFD las violaciones a las reglas de etiquetado y de conexión, y proponer la corrección'
        ],
        html: `
<p>Por más grande que sea el sistema, un DFD siempre se arma con las mismas <b>cuatro piezas</b>:</p>
${tabla(['Componente', 'Qué es', 'Ejemplo del material'], [
  ['<b>Entidad externa</b>', 'Punto de <b>inicio o final</b> de los datos. Va en los <b>bordes</b> del diagrama y puede ser una persona, una organización o un sistema.', 'El cliente que hace una compra y recibe el recibo.'],
  ['<b>Proceso</b>', 'Actividad que <b>cambia o transforma</b> los datos: calcular, clasificar, validar, redirigir…', 'Verificar un pago con tarjeta de crédito.'],
  ['<b>Almacén de datos</b>', 'Lugar donde los datos quedan <b>guardados para usarlos después</b>: base de datos, documento, archivo o cualquier repositorio.', 'Base de direcciones de clientes, inventario, planilla con el calendario de entregas.'],
  ['<b>Flujo de datos</b>', '<b>Ruta</b> que sigue la información entre entidades externas, procesos y almacenes.', 'Las credenciales que el usuario envía a la pasarela de autenticación.']
])}
<p>La entidad externa tiene varios nombres: <b>terminador</b>, <b>actor</b>, <b>fuente</b> (si origina datos) o <b>sumidero</b> (si los recibe). Lo que la define es que está <b>fuera</b> del sistema: es el origen o el destino de los datos.</p>
${ojo('Para no confundirte: si <b>transforma</b> datos es un proceso; si solo los <b>guarda</b> es un almacén; si está <b>afuera</b> y los envía o recibe es una entidad externa; y si es el <b>camino</b> por el que viajan es un flujo.')}
${pensa('En un sistema de turnos aparecen «Paciente», «Asignar turno», «Turnos» y «turno asignado». ¿Qué componente es cada uno y cómo te diste cuenta?', '«Paciente» es una entidad externa: está afuera y manda o recibe datos. «Asignar turno» es un proceso: transforma datos (y por eso tiene nombre de acción). «Turnos» es un almacén: guarda datos para después. «turno asignado» es un flujo: son los datos que viajan.')}
<h3>Dos notaciones</h3>
<p>Hay dos juegos de símbolos muy usados, que llevan el nombre de quienes los crearon: <b>Yourdon y Coad</b> y <b>Gane y Sarson</b>. Son iguales salvo en dos componentes: el <b>proceso</b> y el <b>almacén</b>.</p>
${tabla(['Componente', 'Yourdon y Coad', 'Gane y Sarson'], [
  ['Entidad externa', 'Rectángulo', 'Rectángulo'],
  ['Proceso', '<b>Círculo</b>', '<b>Rectángulo con esquinas redondeadas</b>'],
  ['Almacén de datos', '<b>Dos líneas paralelas</b>', '<b>Rectángulo abierto</b>'],
  ['Flujo de datos', 'Línea con flecha', 'Línea con flecha']
])}
${figsvg(svgNotaciones, 'Los mismos cuatro componentes en cada notación. Resaltados, los dos símbolos que cambian: proceso y almacén. Dibujo propio.')}
${pensa('Te pasan dos DFD del mismo sistema: uno dibuja los procesos con círculos y el otro con rectángulos redondeados. ¿Modelan cosas distintas?', 'No necesariamente. Son las dos notaciones del mismo componente, el proceso: Yourdon y Coad usan el círculo y Gane y Sarson el rectángulo redondeado. Cambia el dibujo, no el concepto.')}
<h3>Las siete reglas</h3>
<p>La mayoría de los DFD respetan las mismas reglas básicas. Se entienden mejor en tres grupos:</p>
<p><b>Etiquetas</b></p>
<ol>
<li>Cada <b>flujo</b> lleva un texto breve que dice <b>qué datos</b> viajan (por ejemplo, «pedido»).</li>
<li>Cada <b>proceso</b> lleva una <b>frase verbal</b> que describe la transformación («Validar pago»).</li>
<li>Cada <b>almacén</b> lleva un <b>sustantivo</b> o frase nominal que describe los datos y el tipo de almacenamiento («Clientes»).</li>
</ol>
<p><b>Conexiones</b></p>
<ol start="4">
<li>Todo <b>proceso</b> y todo <b>almacén</b> tiene <b>al menos una entrada y una salida</b>.</li>
<li>Un <b>almacén</b> no se conecta <b>directamente</b> con una entidad externa.</li>
<li>Una entidad externa puede mandar datos a un <b>proceso</b>, pero nunca directo a un almacén.</li>
</ol>
<p><b>Prolijidad</b></p>
<ol start="7">
<li>Para que se lea bien, los flujos <b>no se cruzan</b> entre sí.</li>
</ol>
${clave('Entre una entidad externa y un almacén <b>siempre hay un proceso</b>. Y nada queda «colgado»: todo proceso y todo almacén recibe algo y entrega algo.')}
${pensa('¿Qué tiene de raro un proceso que recibe datos pero no entrega nada? ¿Y uno que entrega datos sin haber recibido ninguno?', 'Los dos violan la regla 4: todo proceso tiene al menos una entrada y una salida. El primero se «traga» los datos sin que sirvan para nada; el segundo produce datos de la nada, sin tener de dónde sacarlos.')}
${ojo('<ul><li>Un proceso llamado «Pagos» está mal etiquetado: es un sustantivo. Debería ser una acción, como «Registrar pago».</li><li>Un almacén que solo recibe datos y nunca los entrega viola la regla 4.</li><li>Una flecha de «Cliente» directo a «Pedidos» (almacén) viola las reglas 5 y 6: falta un proceso en el medio.</li></ul>', 'Errores típicos')}
${parcial('<p>Si te preguntan por qué un almacén no se conecta directo con una entidad externa: el material enuncia la regla pero no la justifica. Enunciala con precisión («la entidad manda datos a un proceso, y es el proceso el que lee o escribe en el almacén»). Si querés justificarla, aclará que es un razonamiento tuyo y no del material: como los procesos son lo único que cambia o transforma los datos, lo que entra desde afuera pasa por un proceso antes de guardarse, y lo que sale del almacén pasa por un proceso antes de llegar a una entidad.</p>')}
${fuera('<p>En la bibliografía clásica del análisis estructurado se suele llamar <b>agujero negro</b> al proceso que tiene entradas pero ninguna salida, y <b>milagro</b> al que tiene salidas sin ninguna entrada (los dos violan la regla 4 del material). También se suele marcar como error un flujo que une <b>dos entidades externas</b> (ese intercambio pasa fuera del sistema) o <b>dos almacenes</b> sin un proceso en el medio (los datos no se mueven ni se transforman solos). Ni esos nombres ni esas dos últimas reglas están en el material: si los usás, aclaralo.</p>')}
`,
        mem: [
          '4 componentes: entidad externa · proceso · almacén · flujo',
          'Yourdon y Coad: proceso = círculo; almacén = dos líneas paralelas',
          'Gane y Sarson: proceso = rectángulo redondeado; almacén = rectángulo abierto',
          'Proceso → frase verbal · almacén → sustantivo · flujo → los datos que viajan',
          'Entidad y almacén nunca se tocan: siempre hay un proceso en el medio'
        ],
        src: 'IBM: ¿Qué es un DFD? · Resumen de cátedra',
        chk: [
          { id: 'dfd2-c1', t: 's', q: 'En la notación de Gane y Sarson, ¿cómo se dibuja un proceso?',
            o: ['Rectángulo con esquinas redondeadas', 'Círculo', 'Rectángulo abierto de un lado', 'Dos líneas paralelas'],
            n: [null, 'El círculo es el proceso en Yourdon y Coad.', 'Es el almacén en Gane y Sarson.', 'Es el almacén en Yourdon y Coad.'],
            w: 'Gane y Sarson usan el rectángulo con esquinas redondeadas para los procesos; Yourdon y Coad, el círculo.', src: IBM },
          { id: 'dfd2-c2', t: 'vf', q: 'Un cliente (entidad externa) puede enviar sus datos directamente a un almacén de datos.',
            o: ['Falso: una entidad externa solo puede mandar datos a un proceso', 'Verdadero: las entidades externas pueden escribir en cualquier almacén', 'Falso: las entidades externas solo reciben datos, nunca los envían'],
            n: [null, 'Las reglas prohíben conectar directamente entidades externas y almacenes.', 'Las entidades externas son puntos de inicio y de final: también envían datos.'],
            w: 'Las entidades externas pueden transmitir datos a un proceso, pero no directamente a un almacén.', src: IBM },
          { id: 'dfd2-c3', t: 's', q: '¿Cómo se etiqueta un proceso en un DFD?',
            o: ['Con una frase verbal breve que describe la transformación', 'Con un sustantivo que describe los datos guardados', 'Con el nombre de la persona o área que lo ejecuta', 'Con un texto que dice qué datos viajan por la línea'],
            n: [null, 'Así se etiqueta un almacén.', 'El material no pide nombrar responsables, sino la transformación.', 'Así se etiqueta un flujo de datos.'],
            w: 'Cada proceso se etiqueta con una breve frase verbal que describe la transformación de datos que realiza.', src: IBM }
        ]
      },

      /* ───────────── Lección 3 ───────────── */
      {
        id: 'dfd3', t: 'DFD lógico y físico; niveles', min: 7,
        pp: 'Un DFD puede ser lógico (qué datos se necesitan y cómo se mueven) o físico (cómo se implementa). Además se dibuja por niveles: el nivel 0 o diagrama de contexto muestra todo el sistema como un solo proceso, y cada nivel siguiente lo descompone.',
        obj: [
          'Diferenciar un DFD lógico de uno físico y decidir cuál conviene según el público y el propósito',
          'Explicar qué muestra cada nivel de DFD y cómo se relaciona con el siguiente',
          'Armar el diagrama de contexto (nivel 0) de un caso simple a partir de su descripción'
        ],
        html: `
<h3>Dos tipos: lógico y físico</h3>
<p>Un mismo sistema se puede mirar desde dos perspectivas. El <b>DFD lógico</b> se queda en el <b>qué</b>: qué datos hacen falta y cómo se mueven para cumplir el objetivo del negocio, sin detalles técnicos ni de implementación. El <b>DFD físico</b> baja al <b>cómo</b>: muestra la implementación, con el software, el hardware, los archivos y los procedimientos concretos.</p>
${tabla(['', 'DFD lógico', 'DFD físico'], [
  ['Pregunta que responde', '<b>Qué</b> datos se necesitan y cómo circulan', '<b>Cómo</b> se implementa el sistema o proceso'],
  ['Detalle técnico', 'Ninguno: deja afuera la tecnología', 'Software, hardware, archivos y procedimientos'],
  ['Foco', 'Los datos necesarios para cumplir el objetivo de negocio','Tecnologías, procedimientos y operaciones subyacentes'],
  ['Ejemplos del material', 'Cumplir pedidos en un depósito, una compra en línea, la admisión de un paciente', 'El software de cadena de suministro que mantiene el inventario; las historias clínicas electrónicas que circulan de forma segura en un hospital']
])}
${ej('<p>En el DFD <b>lógico</b> de una compra en línea aparecen cosas como «Cliente», «Registrar pedido» o «Pedidos». En el DFD <b>físico</b> del mismo proceso aparecen, además, los programas, los equipos y los archivos concretos que hacen que eso funcione.</p>')}
${pensa('En un DFD aparece un proceso llamado «Servidor web recibe el formulario». ¿Es un DFD lógico o físico? ¿Cómo lo nombrarías en el otro tipo?', 'Es físico, porque nombra la tecnología que lo implementa. En el lógico sería algo como «Registrar pedido»: qué se hace con los datos, sin decir con qué equipo o programa.')}
<h3>Niveles: de lo general a lo particular</h3>
<p>Los DFD se suelen dibujar en <b>capas</b>: se arranca con una vista simple y cada nivel siguiente muestra más detalle sobre los procesos y subprocesos.</p>
${tabla(['Nivel', 'Qué muestra'], [
  ['<b>Nivel 0 · diagrama de contexto</b>', 'Todo el sistema como <b>un solo proceso</b>, con sus entidades externas. Es el más simple: tiene que entenderlo cualquiera, sin importar su formación técnica o su puesto.'],
  ['<b>Nivel 1</b>', 'Ese proceso único se <b>divide en subprocesos</b>, que muestran mejor las funciones y los caminos de los datos.'],
  ['<b>Nivel 2</b>', 'Más detalle todavía: nuevos subprocesos y sus relaciones con flujos y almacenes. Ya es una vista muy compleja del interior del sistema.'],
  ['<b>Nivel 3</b>', '<b>Poco usual.</b> Como los DFD buscan ser accesibles, rara vez se pasa del nivel 2; el 3 queda para sistemas muy complejos.']
])}
${pensa('¿Por qué conviene arrancar por el nivel 0 y no directamente por el nivel 2?', 'Porque el nivel 0 muestra el sistema entero y su relación con el entorno de un vistazo, y lo entiende cualquiera. Cada nivel siguiente abre los procesos del anterior; si empezás por el detalle, perdés de vista el conjunto y los límites del sistema.')}
${figsvg(svgContexto, 'Nivel 0 (diagrama de contexto) de un sistema de turnos médicos: el sistema entero es un único proceso rodeado por sus entidades externas. Ejemplo propio, notación Yourdon y Coad.')}
${figsvg(svgNivel1, 'Nivel 1 del mismo sistema: el proceso único se divide en subprocesos y aparece el almacén Turnos. Fijate que el paciente nunca toca el almacén y que todo proceso recibe y entrega datos. Ejemplo propio.')}
${clave('Nivel 0 = <b>diagrama de contexto</b> = todo el sistema como <b>un solo proceso</b>. Es la misma idea de la Teoría General de Sistemas: primero mirás el sistema entero con su entorno y después vas abriendo sus subsistemas.')}
${ojo('Las dos clasificaciones son independientes. <b>Lógico / físico</b> es el <em>tipo</em> de mirada (qué vs. cómo); <b>0, 1, 2, 3</b> es el <em>nivel</em> de detalle. Que el DFD lógico y el nivel 0 sean «de alto nivel» no los vuelve lo mismo.')}
${pensa('¿Puede existir un DFD lógico de nivel 2?', 'Sí. Lógico o físico dice si se muestra la tecnología; el nivel dice cuánto se descompone el sistema. Un DFD lógico de nivel 2 tiene mucho detalle de subprocesos, flujos y almacenes, pero sigue sin nombrar software ni hardware.')}
${parcial('<p>Para armar el diagrama de contexto de un caso (biblioteca, kiosco, turnos):</p><ol><li>Dibujá <b>un único proceso</b> con el nombre del sistema.</li><li>Alrededor, las <b>entidades externas</b>: personas, organizaciones u otros sistemas que le mandan o le piden datos.</li><li>Uní cada entidad con el proceso mediante <b>flujos</b> con el nombre de los datos que viajan.</li><li>Repasá las reglas: etiquetas correctas y flujos que no se cruzan.</li></ol>')}
${fuera('<p>En la bibliografía clásica del análisis estructurado, los flujos que entran y salen de un proceso tienen que coincidir con los de su descomposición en el nivel siguiente (<b>balanceo</b>), y cada dato se define en un <b>diccionario de datos</b>. Ninguna de las dos cosas está en el material de la materia.</p>')}
`,
        mem: [
          'Lógico = qué (sin tecnología) · Físico = cómo (software, hardware, archivos)',
          'Nivel 0 = diagrama de contexto = todo el sistema como un solo proceso',
          'Nivel 1: el proceso único se divide en subprocesos; nivel 2: más detalle',
          'Nivel 3: inusual, solo para sistemas muy complejos'
        ],
        src: 'IBM: ¿Qué es un DFD? · Resumen de cátedra',
        chk: [
          { id: 'dfd3-c1', t: 's', q: '¿Qué otro nombre recibe el DFD de nivel 0?',
            o: ['Diagrama de contexto', 'DFD físico', 'Diagrama de detalle', 'Diagrama de subprocesos'],
            n: [null, 'Físico es un tipo de DFD, no un nivel.', 'El nivel 0 es el de menor detalle.', 'Los subprocesos aparecen recién en el nivel 1.'],
            w: 'El DFD de nivel 0 también se llama diagrama de contexto: muestra todo el sistema como un solo proceso.', src: IBM },
          { id: 'dfd3-c2', t: 's', q: '¿Qué distingue a un DFD físico de uno lógico?',
            o: ['Muestra la implementación: software, hardware y archivos', 'Muestra todo el sistema como un único proceso', 'Usa la notación de Gane y Sarson en vez de la de Yourdon y Coad', 'Omite los almacenes de datos y deja solo los procesos'],
            n: [null, 'Eso describe el nivel 0, no el tipo físico.', 'La notación no define el tipo de DFD.', 'Nada en el material indica que el físico omita almacenes.'],
            w: 'El DFD físico visualiza la implementación (software, hardware, archivos); el lógico se queda en qué datos se necesitan.', src: IBM },
          { id: 'dfd3-c3', t: 'vf', q: 'Lo habitual es descomponer un DFD hasta el nivel 3 o más.',
            o: ['Falso: es inusual pasar del nivel 2; el 3 queda para sistemas muy complejos', 'Verdadero: cuantos más niveles tenga, más fácil de entender resulta', 'Falso: los DFD tienen un único nivel, el diagrama de contexto'],
            n: [null, 'Al contrario: más niveles agregan complejidad, y los DFD buscan ser accesibles.', 'Hay varios niveles: 0, 1, 2 y, a veces, 3.'],
            w: 'Como los DFD buscan ser accesibles, rara vez se va más allá del nivel 2.', src: IBM }
        ]
      }
    ],

    preguntas: [
      /* ── dfd1 ── */
      { id: 'dfd-01', l: 'dfd1', t: 's', dif: 2, q: 'Un analista describe un sistema de facturación enumerando, en orden, las instrucciones que ejecuta el programa. Otro dibuja de dónde vienen los datos, quién los transforma, dónde se guardan y a quién llegan. ¿Cuál trabaja con la idea con la que nacieron los DFD?',
        o: ['El segundo, porque mira cómo se mueven los datos y no los procedimientos', 'El primero, porque describe con precisión lo que hace el software', 'Los dos por igual, porque ambos describen el mismo sistema de facturación'],
        n: [null, 'Describir los procedimientos del software es justo lo que los DFD dejaron de lado.', 'Describen el mismo sistema, pero desde enfoques distintos: solo el segundo es el del DFD.'],
        w: 'Constantine y Yourdon basaron los DFD en la forma en que se mueven los datos dentro del sistema, en lugar de centrarse en los procedimientos del software.', src: IBM },
      { id: 'dfd-02', l: 'dfd1', t: 'par', dif: 1, q: 'Uní cada protagonista o ámbito de la historia de los DFD con su papel.',
        o: [['Larry Constantine y Ed Yourdon', 'Introducen los DFD en <em>Structured Design</em> (años 70)'],
            ['Tom DeMarco, Chris Gane y Trish Sarson', 'Los popularizan con símbolos y notaciones estandarizados'],
            ['Profesionales de negocios', 'Los adoptan después para entender y mejorar procesos'],
            ['Ingeniería de software', 'Ámbito en el que se usaron primero los DFD']],
        w: 'Constantine y Yourdon los introducen; DeMarco, Gane y Sarson estandarizan la notación. Al principio se usaban sobre todo en la ingeniería de software; después los adoptan los profesionales de negocios.', src: IBM },
      { id: 'dfd-03', l: 'dfd1', t: 'm', dif: 2, q: 'Una empresa va a dibujar el DFD de su circuito de compras. Marcá todo lo que puede esperar de ese diagrama.',
        o: ['Detectar cuellos de botella, inconsistencias y redundancias', 'Ver por dónde entra y sale la información confidencial', 'Tener un punto de referencia común para todas las áreas', 'Saber cuánto va a costar y cuánto va a durar el proyecto', 'Dejar de escribir la especificación de requisitos (ERS)'],
        c: [0, 1, 2],
        n: [null, null, null, 'El DFD no estima costos ni plazos.', 'El DFD ayuda a documentar, pero no reemplaza la ERS.'],
        w: 'Entre los beneficios del DFD están identificar problemas, proteger los datos e impulsar la colaboración. No estima proyectos ni reemplaza la ERS.', src: IBM },
      { id: 'dfd-04', l: 'dfd1', t: 'caso', dif: 3, q: 'Una aseguradora tarda demasiado en pagar los reclamos y sospecha que en algún tramo hay fraudes. Le pide al analista algo que muestre por dónde pasan los datos del reclamo, desde que el cliente lo envía hasta que se paga o se rechaza. ¿Qué le conviene usar?',
        o: ['Un DFD del trámite de reclamos', 'Un cronograma con los plazos de cada etapa del trámite', 'Una descripción en párrafos de cada paso del trámite', 'Un DFD de nivel 3, porque es el único que muestra datos'],
        n: [null, 'Un cronograma muestra fechas y plazos, no por dónde pasan los datos ni dónde se guardan.', 'El material destaca que los símbolos del DFD dan más claridad que los párrafos de texto.', 'Cualquier DFD muestra el recorrido de los datos; el nivel 3 es inusual y solo se justifica en sistemas muy complejos.'],
        w: 'Es el ejemplo del material: el DFD del reclamo muestra el recorrido de los datos y permite detectar cuellos de botella y zonas de fraude probable.', src: IBM },
      { id: 'dfd-05', l: 'dfd1', t: 'vf', dif: 1, q: 'Los DFD nacieron para modelar procesos de negocio y después se aplicaron a la ingeniería de software.',
        o: ['Falso: nacieron en la ingeniería de software y luego se usaron en los negocios', 'Verdadero: los crearon profesionales de negocios para mejorar flujos de trabajo', 'Falso: siempre se usaron solo en software, nunca en procesos de negocio'],
        n: [null, 'Los crearon ingenieros de software (Constantine y Yourdon).', 'El material dice que los profesionales de negocios los adoptaron después.'],
        w: 'Al principio se usaban sobre todo en ingeniería de software; al ver su valor, los adoptaron los profesionales de negocios.', src: IBM },
      { id: 'dfd-07', l: 'dfd1', t: 's', dif: 2, q: 'La plantilla IEEE 830 (tema 4) cuenta que en 1983 las funciones de la ERS se expresaban como una jerarquía funcional en paralelo con los DFD. ¿Qué muestra ese dato sobre el DFD?',
        o: ['Que era una herramienta del análisis estructurado usada junto a la ERS','Que el DFD reemplazaba a la ERS cuando el sistema era muy complejo', 'Que la IEEE 830 fue la norma que creó y estandarizó los símbolos del DFD', 'Que el DFD se usaba solo para documentar el hardware del sistema'],
        n: [null, 'Iba en paralelo con la ERS, no en su lugar.', 'Los símbolos los estandarizaron DeMarco, Gane y Sarson, no la IEEE 830.', 'El DFD modela el flujo de datos; el hardware solo aparece en el DFD físico.'],
        w: 'El DFD es la herramienta típica del análisis estructurado: por eso la IEEE 830 cuenta que las funciones de la ERS se expresaban en paralelo con los DFD.', src: 'IEEE 830 (plantilla ERS) · ' + IBM },

      /* ── dfd2 ── */
      { id: 'dfd-08', l: 'dfd2', t: 's', dif: 1, q: '¿Cuáles son los cuatro componentes de un DFD?',
        o: ['Entidades externas, procesos, almacenes y flujos de datos', 'Objetos, clases, atributos y mensajes entre objetos', 'Entradas, decisiones, procesos y salidas del programa', 'Entidades, atributos, relaciones y claves primarias'],
        n: [null, 'Son conceptos de la orientación a objetos (tema 6), no componentes del DFD.', 'Las «decisiones» no son un componente del DFD; el material nombra entidades, procesos, almacenes y flujos.', 'Suenan a modelado de datos, pero no son los cuatro componentes que nombra el material.'],
        w: 'Un DFD tiene cuatro componentes: entidades externas, procesos, almacenes de datos y flujos de datos.', src: IBM },
      { id: 'dfd-09', l: 'dfd2', t: 'par', dif: 1, q: 'Uní cada componente del DFD con su definición.',
        o: [['Entidad externa', 'Origen o destino de los datos, en los bordes del diagrama'],
            ['Proceso', 'Actividad que cambia o transforma los datos'],
            ['Almacén de datos', 'Lugar donde los datos se guardan para usarlos después'],
            ['Flujo de datos', 'Ruta que sigue la información entre los demás componentes']],
        w: 'Entidad: inicio o fin, en el borde. Proceso: transforma. Almacén: guarda. Flujo: el camino de los datos.', src: IBM },
      { id: 'dfd-10', l: 'dfd2', t: 'par', dif: 1, q: 'Uní cada símbolo con lo que representa.',
        o: [['Círculo', 'Proceso en Yourdon y Coad'],
            ['Rectángulo con esquinas redondeadas', 'Proceso en Gane y Sarson'],
            ['Dos líneas paralelas', 'Almacén en Yourdon y Coad'],
            ['Rectángulo abierto', 'Almacén en Gane y Sarson'],
            ['Rectángulo', 'Entidad externa en las dos notaciones']],
        w: 'Las notaciones solo difieren en procesos (círculo / rectángulo redondeado) y almacenes (líneas paralelas / rectángulo abierto). La entidad externa es un rectángulo en ambas.', src: IBM },
      { id: 'dfd-11', l: 'dfd2', t: 'vf', dif: 2, q: 'Las notaciones de Yourdon y Coad y de Gane y Sarson usan símbolos distintos para los cuatro componentes.',
        o: ['Falso: solo cambian los símbolos de procesos y almacenes; el resto es igual', 'Verdadero: cada notación tiene un símbolo propio para cada componente', 'Falso: solo cambia el símbolo de la entidad externa, que en una es un óvalo'],
        n: [null, 'Entidades externas y flujos se dibujan igual en las dos.', 'La entidad externa es un rectángulo en ambas notaciones.'],
        w: 'Las dos metodologías difieren en los símbolos de procesos y almacenes de datos; por lo demás son iguales.', src: IBM },
      { id: 'dfd-12', l: 'dfd2', t: 'caso', dif: 3, q: 'En el DFD de una tienda online, los pagos con tarjeta los autoriza el sistema del banco emisor, que no pertenece a la tienda: le llegan los datos del pago y devuelve la autorización. ¿Cómo se representa el banco?',
        o: ['Como entidad externa: es un sistema ajeno que envía y recibe datos', 'Como proceso: autoriza el pago, y autorizar es transformar datos', 'Como almacén: guarda los datos de las tarjetas de los clientes', 'Como flujo de datos: es lo que conecta la tienda con el pago'],
        n: [null, 'El proceso sería, dentro de la tienda, algo como «Verificar pago»; el banco está fuera del sistema.', 'Lo que pase dentro del banco no forma parte del sistema modelado.', 'El flujo es el camino de los datos (por ejemplo, «autorización»), no el banco.'],
        w: 'Una entidad externa puede ser una persona, una organización o un sistema que está fuera del sistema modelado y le envía o recibe datos.', src: IBM },
      { id: 'dfd-13', l: 'dfd2', t: 's', dif: 2, q: 'En el DFD de un sistema de sueldos, la AFIP solo <em>recibe</em> del sistema la declaración mensual: nunca le manda datos. ¿Qué es la AFIP en ese DFD?',
        o: ['Una entidad externa que actúa como sumidero: es donde terminan los datos', 'Una entidad externa que actúa como fuente: es donde se originan los datos', 'Un almacén de datos, porque se queda guardando las declaraciones', 'Un proceso, porque recibe la declaración y la procesa por su cuenta'],
        n: [null, 'Una fuente origina datos; esta entidad solo los recibe.', 'Lo que haga la AFIP con las declaraciones queda fuera del sistema: sigue siendo una entidad externa.', 'No es un proceso del sistema: está afuera y lo que haga adentro suyo no se modela.'],
        w: 'Las entidades externas son los puntos de inicio y de final de los datos, y también se llaman terminadores, actores, fuentes y sumideros. La que solo recibe datos es un punto de final: un sumidero (el material lista los nombres; la lectura fuente = origen, sumidero = destino es la habitual).', src: IBM },
      { id: 'dfd-14', l: 'dfd2', t: 's', dif: 2, q: 'En el DFD de una tienda online, el usuario ingresa sus credenciales y estas le llegan a la pasarela de autenticación. ¿Qué componente representa lo que va del usuario a la pasarela?',
        o: ['Un flujo de datos', 'Un proceso', 'Un almacén de datos', 'Una entidad externa'],
        n: [null, 'El proceso transforma datos; lo que va del usuario a la pasarela es el recorrido de las credenciales.', 'Nada se guarda en ese tramo.', 'El usuario es la entidad; el recorrido de sus datos es otra cosa.'],
        w: 'Es el ejemplo del material: la ruta que conecta al usuario que ingresa sus credenciales con la pasarela de autenticación es un flujo de datos.', src: IBM },
      { id: 'dfd-15', l: 'dfd2', t: 'vf', dif: 1, q: 'Un proceso de un DFD es una actividad que cambia o transforma datos, como calcular, clasificar o validar.',
        o: ['Verdadero: así lo define el material, con esos ejemplos de transformación', 'Falso: un proceso solo traslada los datos de un lugar a otro sin cambiarlos', 'Falso: los procesos son las personas que operan el sistema por dentro'],
        n: [null, 'Trasladar datos es lo que hace un flujo.', 'Las personas que intercambian datos con el sistema son entidades externas.'],
        w: 'Los procesos son actividades que cambian o transforman datos: calcular, clasificar, validar, redirigir, etc.', src: IBM },
      { id: 'dfd-16', l: 'dfd2', t: 'm', dif: 1, q: 'Marcá todas las reglas de construcción de DFD que plantea el material.',
        o: ['Todo proceso tiene al menos una entrada y una salida', 'Los flujos de datos no se cruzan entre sí', 'Un almacén no se conecta directamente con una entidad externa', 'Todo DFD tiene exactamente un almacén de datos', 'Las entidades externas van en el centro del diagrama'],
        c: [0, 1, 2],
        n: [null, null, null, 'No hay un número fijo de almacenes.', 'Las entidades externas se ubican en los bordes.'],
        w: 'Entre las siete reglas están: entrada y salida en todo proceso y almacén, almacén nunca conectado directo con una entidad, y flujos que no se cruzan.', src: IBM },
      { id: 'dfd-17', l: 'dfd2', t: 'caso', dif: 3, q: 'Revisás el DFD de una biblioteca y encontrás una flecha que va directo de la entidad «Socio» al almacén «Préstamos». ¿Qué corresponde hacer?',
        o: ['Poner un proceso, como «Registrar préstamo», entre el socio y el almacén', 'Dejarla así: las entidades externas pueden escribir en los almacenes', 'Convertir el almacén «Préstamos» en una entidad externa más', 'Invertir la flecha para que el almacén le mande datos al socio'],
        n: [null, 'Las reglas prohíben que una entidad mande datos directo a un almacén.', '«Préstamos» guarda datos: es un almacén, no algo externo al sistema.', 'Sigue habiendo una conexión directa entre almacén y entidad externa.'],
        w: 'Una entidad externa solo manda datos a un proceso; el proceso es el que escribe en el almacén.', src: IBM },
      { id: 'dfd-18', l: 'dfd2', t: 'caso', dif: 3, q: 'En un DFD de inventario, un compañero etiquetó un proceso como «Stock» y un almacén como «Actualizar stock». ¿Qué está mal?',
        o: ['Están invertidas: el proceso lleva frase verbal y el almacén, sustantivo', 'Nada: las etiquetas de procesos y almacenes se eligen libremente', 'El proceso debería llevar el nombre del empleado que lo realiza', 'Solo los flujos llevan etiqueta; procesos y almacenes, no'],
        n: [null, 'Las reglas fijan qué tipo de frase lleva cada componente.', 'La etiqueta describe la transformación, no a quién la hace.', 'Flujos, procesos y almacenes llevan etiqueta.'],
        w: 'Los procesos se etiquetan con una frase verbal («Actualizar stock») y los almacenes con un sustantivo («Stock»).', src: IBM },
      { id: 'dfd-19', l: 'dfd2', t: 'vf', dif: 2, q: 'Un almacén de datos que solo recibe datos y nunca los entrega cumple las reglas del DFD.',
        o: ['Falso: todo almacén debe tener al menos una entrada y una salida', 'Verdadero: un almacén existe para guardar, así que alcanza con que reciba', 'Falso: un almacén solo puede tener salidas, nunca entradas'],
        n: [null, 'La regla exige al menos una entrada y una salida.', 'También necesita entradas: si no, no tendría qué guardar.'],
        w: 'Cada proceso y cada almacén tiene como mínimo una entrada y una salida.', src: IBM },
      { id: 'dfd-20', l: 'dfd2', t: 'comp', dif: 1, q: 'Cada almacén de datos se etiqueta con un ___ que describe los datos y el tipo de almacenamiento.',
        o: ['sustantivo o frase nominal', 'verbo o frase verbal', 'número de nivel', 'nombre de responsable'],
        n: [null, 'La frase verbal es para los procesos.', 'Las reglas no hablan de numerar almacenes.', 'Las reglas no piden nombrar responsables.'],
        w: 'Los almacenes llevan un sustantivo o frase nominal; los procesos, una frase verbal.', src: IBM },
      { id: 'dfd-21', l: 'dfd2', t: 'ord', dif: 2, q: 'Ordená el recorrido de un pedido en un DFD que respeta las reglas, desde que sale del cliente hasta que queda guardado.',
        o: ['Entidad externa «Cliente»', 'Flujo «pedido»', 'Proceso «Registrar pedido»', 'Flujo «pedido registrado»', 'Almacén «Pedidos»'],
        w: 'La entidad manda un flujo a un proceso, y el proceso escribe en el almacén por otro flujo: entre entidad y almacén siempre hay un proceso.', src: IBM },

      /* ── dfd3 ── */
      { id: 'dfd-22', l: 'dfd3', t: 's', dif: 1, q: '¿Qué muestra el DFD de nivel 0?',
        o: ['Todo el sistema como un único proceso', 'Los subprocesos del sistema y los almacenes que usan', 'Cada aspecto del sistema hasta el máximo detalle', 'El hardware y el software que implementan el sistema'],
        n: [null, 'Eso aparece a partir del nivel 1.', 'Eso es el nivel 3, poco usual.', 'Eso es un DFD físico, que es un tipo, no un nivel.'],
        w: 'El nivel 0 o diagrama de contexto visualiza todo el sistema como un único proceso; es el nivel más simple. El resumen de cátedra agrega que se dibuja con sus entidades externas.', src: IBM + ' · ' + RES },
      { id: 'dfd-23', l: 'dfd3', t: 'ord', dif: 2, q: 'Ordená estas vistas de un DFD de menor a mayor nivel de detalle.',
        o: ['Todo el sistema como un único proceso', 'El proceso único dividido en subprocesos', 'Nuevos subprocesos con sus flujos y almacenes', 'Cada aspecto del sistema mapeado (poco usual)'],
        w: 'Nivel 0 (contexto) → nivel 1 (subprocesos) → nivel 2 (más subprocesos y relaciones) → nivel 3 (solo sistemas muy complejos).', src: IBM },
      { id: 'dfd-24', l: 'dfd3', t: 'caso', dif: 3, q: 'Para mostrarles a los directivos de una clínica cómo se admite a un paciente, el analista quiere un diagrama con los datos que se necesitan y cómo circulan, sin hablar de servidores ni programas. ¿Qué tipo de DFD corresponde?',
        o: ['Un DFD lógico', 'Un DFD físico', 'Un DFD de nivel 3', 'Un DFD de implementación'],
        n: [null, 'El físico muestra justamente software, hardware y archivos.', 'El nivel indica detalle, no el tipo; y el 3 es demasiado complejo para directivos.', 'Mostrar la implementación es lo que hace el DFD físico.'],
        w: 'El DFD lógico muestra qué datos se necesitan y cómo se mueven, sin detalles técnicos; la admisión de un paciente es uno de los ejemplos del material.', src: IBM },
      { id: 'dfd-25', l: 'dfd3', t: 'caso', dif: 3, q: 'El área de sistemas de un hospital tiene que documentar cómo viajan las historias clínicas electrónicas, de forma segura, entre servidores, aplicaciones y archivos. ¿Qué DFD conviene?',
        o: ['Un DFD físico, porque muestra la implementación concreta', 'Un DFD lógico, porque evita los detalles técnicos', 'Un diagrama de contexto, porque es el más fácil de leer', 'Un DFD lógico de nivel 0, porque abarca todo el sistema'],
        n: [null, 'Acá los detalles técnicos son justamente lo que hay que mostrar.', 'Un único proceso no muestra servidores ni archivos.', 'Ni el tipo ni el nivel sirven para ver la implementación.'],
        w: 'El DFD físico se centra en tecnologías, procedimientos y operaciones; el material pone como ejemplo las historias clínicas en un hospital.', src: IBM },
      { id: 'dfd-26', l: 'dfd3', t: 'vf', dif: 2, q: 'Un DFD lógico y un DFD de nivel 0 son lo mismo, porque los dos dan una visión de alto nivel.',
        o: ['Falso: lógico/físico es el tipo de mirada y el nivel indica cuánto detalle hay', 'Verdadero: los dos son la vista más simple del sistema, sin ningún detalle', 'Falso: el DFD lógico siempre es de nivel 3 y el físico, de nivel 0'],
        n: [null, 'Un DFD lógico puede tener varios niveles; el nivel 0 no dice nada sobre la tecnología.', 'Tipo y nivel son clasificaciones independientes.'],
        w: 'Tipo (lógico o físico) y nivel (0 a 3) son clasificaciones distintas: una dice qué vs. cómo; la otra, cuánto detalle.', src: IBM },
      { id: 'dfd-27', l: 'dfd3', t: 'm', dif: 2, q: 'Marcá todo lo que caracteriza a un DFD físico.',
        o: ['Incluye el software, el hardware y los archivos necesarios', 'Se centra en tecnologías, procedimientos y operaciones', 'Sirve para flujos complejos, como un inventario automatizado', 'Evita cualquier detalle técnico o de implementación', 'Muestra siempre el sistema como un único proceso'],
        c: [0, 1, 2],
        n: [null, null, null, 'Eso es el DFD lógico.', 'Eso es el nivel 0, no el tipo físico.'],
        w: 'El DFD físico visualiza la implementación (software, hardware, archivos) y se usa en flujos complejos como el inventario de una cadena de suministro.', src: IBM },
      { id: 'dfd-28', l: 'dfd3', t: 'comp', dif: 1, q: 'En el DFD de nivel 1, lo que en el diagrama de contexto era un único proceso se divide en ___.',
        o: ['subprocesos', 'entidades externas', 'almacenes de datos', 'diagramas físicos'],
        n: [null, 'Las entidades están fuera del sistema; no salen de dividir el proceso.', 'Pueden aparecer almacenes, pero el proceso se divide en subprocesos.', 'El nivel no cambia el tipo de DFD.'],
        w: 'En el nivel 1, el proceso único del nivel 0 se descompone en subprocesos.', src: IBM },
      { id: 'dfd-29', l: 'dfd3', t: 's', dif: 2, q: '¿Por qué es inusual dibujar DFD más allá del nivel 2?',
        o: ['Porque los DFD buscan ser accesibles y fáciles de entender', 'Porque las notaciones solo tienen símbolos hasta el nivel 2', 'Porque a partir del nivel 3 se pasa al DFD físico', 'Porque el nivel 3 solo admite entidades externas'],
        n: [null, 'Los símbolos son los mismos en todos los niveles.', 'Nivel y tipo son independientes.', 'El nivel 3 mapea cada aspecto del sistema, no solo entidades.'],
        w: 'Como los DFD están pensados para ser accesibles, rara vez se pasa del nivel 2; el 3 queda para sistemas muy complejos.', src: IBM },
      { id: 'dfd-30', l: 'dfd3', t: 'caso', dif: 3, q: 'Te piden el diagrama de contexto del sistema de préstamos de una biblioteca. ¿Cuál de estos borradores es el correcto?',
        o: ['Un solo proceso «Sistema de préstamos», con Socio y Bibliotecario alrededor', 'Tres procesos: «Registrar socio», «Prestar libro» y «Devolver libro»', 'Los almacenes Socios, Libros y Préstamos, cada uno con su proceso', 'Las entidades Socio y Bibliotecario unidas entre sí por un flujo'],
        n: [null, 'Eso ya es una descomposición: corresponde al nivel 1.', 'El contexto muestra todo el sistema como un único proceso.', 'Falta el sistema, que en el contexto es el único proceso.'],
        w: 'El diagrama de contexto (nivel 0) muestra el sistema entero como un único proceso, rodeado por sus entidades externas.', src: IBM + ' · ' + RES },
      { id: 'dfd-31', l: 'dfd3', t: 'caso', dif: 3, q: 'En la primera reunión del proyecto de un sistema de stock van a estar el dueño del comercio, el contador y los empleados del depósito, ninguno con formación técnica. ¿Qué diagrama conviene mostrar primero?',
        o: ['El diagrama de contexto, con el sistema como un único proceso', 'El DFD de nivel 2, para que vean todos los subprocesos juntos', 'El DFD físico, para que vean el software y los equipos a usar', 'El DFD de nivel 3, para que no quede ningún detalle afuera'],
        n: [null, 'El nivel 2 ya es una vista muy compleja del interior del sistema.', 'El público no es técnico: el detalle de implementación no le sirve para empezar.', 'El nivel 3 es inusual y solo se justifica en sistemas muy complejos.'],
        w: 'El nivel 0 o diagrama de contexto es el más simple: tiene que entenderlo cualquiera, sin importar su formación técnica o su puesto. Es el punto de partida natural.', src: IBM },

      /* ── nuevas: aplicación y comprensión ── */
      { id: 'dfd-32', l: 'dfd2', t: 'caso', dif: 3, q: 'En el DFD de un mayorista, el proceso «Calcular descuento» recibe el flujo «pedido» y lee «lista de precios» del almacén Precios, pero de él no sale ninguna flecha. ¿Qué error tiene este DFD?',
        o: ['El proceso no tiene salida, y todo proceso necesita al menos una', 'El proceso no puede leer un almacén: solo puede recibir de entidades', 'El nombre del proceso es incorrecto, porque no es un sustantivo', 'Ninguno: un proceso de cálculo puede quedarse con su resultado'],
        n: [null, 'Los procesos sí leen y escriben almacenes: lo prohibido es la conexión directa entre almacén y entidad externa.', 'Al revés: los procesos llevan frase verbal, y «Calcular descuento» lo es.', 'Si el resultado no sale hacia ningún lado, el cálculo no le sirve a nadie: viola la regla 4.'],
        w: 'Todo proceso y todo almacén tiene como mínimo una entrada y una salida. En la bibliografía clásica a este error se lo llama «agujero negro» (término fuera del material).', src: IBM },
      { id: 'dfd-33', l: 'dfd2', t: 'caso', dif: 3, q: 'En el DFD de un comercio, el proceso «Emitir factura» le manda el flujo «factura» al Cliente, pero no le llega ninguna flecha de entrada. ¿Qué error tiene este DFD?',
        o: ['El proceso produce datos sin recibir ninguno: le falta una entrada', 'El proceso no puede mandar datos a una entidad externa directamente', 'El flujo «factura» tendría que ir primero a un almacén Facturas', 'La factura es un documento, así que debería dibujarse como almacén'],
        n: [null, 'Un proceso sí puede mandar datos a una entidad externa: lo prohibido es entre almacén y entidad.', 'Nada obliga a guardar un flujo antes de entregarlo; además el problema sigue siendo la falta de entrada.', 'La factura que viaja hacia el cliente es un flujo; un almacén es donde se guardan datos para usarlos después.'],
        w: 'Todo proceso tiene al menos una entrada y una salida: para emitir una factura necesita recibir, por ejemplo, los datos de la venta. En la bibliografía clásica a este error se lo llama «milagro» (término fuera del material).', src: IBM },
      { id: 'dfd-34', l: 'dfd2', t: 'm', dif: 3, q: 'Este es el nivel 1 del DFD de un kiosco: (a) Cliente → proceso «Registrar venta», flujo «compra»; (b) «Registrar venta» → almacén Ventas, flujo «venta»; (c) Proveedor → almacén Stock, flujo «remito»; (d) almacén Ventas → proceso «Caja diaria», flujo «ventas del día»; (e) «Caja diaria» → Dueño, flujo «resumen de caja». Marcá todos los errores.',
        o: ['El proveedor le manda datos directo a un almacén, sin un proceso', 'El almacén Stock recibe datos pero nunca entrega ninguno', 'El proceso «Caja diaria» no está nombrado con una frase verbal', 'El almacén Ventas no puede conectarse con dos procesos distintos', 'La «compra» debería ir del Cliente directo al almacén Ventas'],
        c: [0, 1, 2],
        n: [null, null, null, 'Un almacén puede recibir de un proceso y entregar a otro: así cumple la regla 4.', 'Eso violaría la regla: entre una entidad externa y un almacén siempre hay un proceso.'],
        w: 'La flecha (c) viola que una entidad externa no manda datos directo a un almacén; Stock no tiene salida (regla 4); y «Caja diaria» es una frase nominal, cuando los procesos llevan frase verbal (por ejemplo, «Cerrar caja»).', src: IBM },
      { id: 'dfd-35', l: 'dfd3', t: 'caso', dif: 3, fuera: true, q: 'En el diagrama de contexto de un sistema de turnos, el Paciente manda «pedido» y recibe «turno asignado», y el Médico recibe «agenda». En el nivel 1, un compañero agregó un flujo «reclamo» que sale del Paciente y que no aparecía en el contexto. ¿Qué observación corresponde?',
        o: ['Lo que entra y sale tiene que coincidir en los dos niveles', 'Está bien: el nivel 1 siempre agrega entidades y flujos nuevos', 'El error está en el contexto, que no debería mostrar flujos', 'El flujo «reclamo» tiene que ir directo del Paciente al Médico'],
        n: [null, 'El nivel 1 divide el proceso en subprocesos, pero el sistema y su entorno son los mismos.', 'El diagrama de contexto sí muestra los flujos entre el sistema y sus entidades externas.', 'Unir dos entidades externas no pasa por el sistema; además no resuelve la diferencia entre niveles.'],
        w: 'El nivel 1 descompone el mismo proceso del contexto, así que lo que entra y sale de él tendría que ser lo mismo. A esta conservación se la llama «balanceo» en la bibliografía clásica; no está en el material: si lo usás, aclaralo.', src: 'Fuera del material (balanceo entre niveles)' },
      { id: 'dfd-36', l: 'dfd2', t: 'caso', dif: 3, fuera: true, q: 'En el DFD de un consultorio aparece una flecha «receta» que va del Médico (entidad externa) directo al Paciente (entidad externa), sin pasar por ningún proceso. ¿Qué observación corresponde?',
        o: ['No va: ese intercambio pasa fuera del sistema que se modela', 'Está bien: un flujo puede unir dos componentes de cualquier tipo', 'Hay que poner un almacén «Recetas» entre el médico y el paciente', 'Hay que convertir al Paciente en un proceso que reciba la receta'],
        n: [null, 'Las entidades externas son el origen o el destino de los datos del sistema; un flujo entre ellas no lo toca.', 'Eso violaría las reglas del material: una entidad externa no se conecta directo con un almacén.', 'El paciente está fuera del sistema y no transforma datos dentro de él: es una entidad externa.'],
        w: 'Las entidades externas representan la entrada y la salida de la información del sistema; un flujo entre dos de ellas no entra ni sale del sistema. La regla explícita «no unir dos entidades externas» es de la bibliografía clásica, no del material.', src: 'Fuera del material · ' + IBM },
      { id: 'dfd-37', l: 'dfd3', t: 'caso', dif: 3, q: 'Un DFD tiene los procesos «Servidor web recibe formulario» y «Script PHP graba en MySQL», y el almacén «Tabla pedidos (MySQL)». ¿De qué tipo es y cómo se vería el otro tipo?',
        o: ['Es físico; en el lógico serían «Registrar pedido» y el almacén «Pedidos»', 'Es lógico; en el físico desaparecerían los almacenes y quedarían procesos', 'Es físico; en el lógico serían «Servidor web» y el almacén «Base de datos»', 'Es lógico; en el físico se dibujaría con la notación de Gane y Sarson'],
        n: [null, 'Nombrar el servidor, el script y la base de datos es mostrar la implementación: eso es físico.', 'Sigue nombrando la tecnología: un DFD lógico no tiene detalles técnicos.', 'La notación no define el tipo de DFD, y este ya nombra tecnología.'],
        w: 'El DFD físico muestra la implementación (software, hardware, archivos). El lógico se queda en qué datos se necesitan y cómo se mueven, sin tecnología.', src: IBM },
      { id: 'dfd-38', l: 'dfd2', t: 'vf', dif: 2, q: 'Si un dato entra al sistema desde una entidad externa y después queda guardado, el DFD tiene que mostrar al menos un proceso entre la entidad y el almacén.',
        o: ['Verdadero: la entidad solo manda datos a un proceso, no a un almacén', 'Falso: alcanza con un flujo directo de la entidad al almacén donde se guarda', 'Falso: los datos de una entidad externa nunca se guardan en un almacén'],
        n: [null, 'Las reglas prohíben conectar directamente una entidad externa con un almacén.', 'Sí se guardan, pero pasando por un proceso que los escribe en el almacén.'],
        w: 'Las entidades externas pueden transmitir datos a un proceso, pero no directamente a un almacén; es el proceso el que escribe en el almacén.', src: IBM },
      { id: 'dfd-39', l: 'dfd2', t: 's', dif: 2, q: '¿En qué se diferencia un almacén de datos de un flujo de datos?',
        o: ['El almacén guarda los datos; el flujo es el camino por donde viajan', 'El almacén transforma datos; el flujo solo los copia de un lugar a otro', 'El almacén está fuera del sistema; el flujo está siempre dentro de él', 'El almacén lleva una frase verbal; el flujo lleva el nombre de un sistema'],
        n: [null, 'Transformar datos es lo que hace un proceso, no un almacén.', 'Lo que está fuera del sistema es la entidad externa; el almacén es parte del sistema.', 'La frase verbal es de los procesos; el almacén lleva sustantivo y el flujo, los datos que viajan.'],
        w: 'El almacén es donde los datos quedan guardados para usarlos después; el flujo es la ruta que sigue la información entre entidades, procesos y almacenes.', src: IBM },
      { id: 'dfd-40', l: 'dfd3', t: 's', dif: 2, q: '¿Qué relación hay entre el único proceso del diagrama de contexto y los procesos del nivel 1?',
        o: ['Son ese mismo proceso dividido en partes, con más detalle', 'Son procesos nuevos que se agregan por fuera del sistema', 'Son la versión física de ese mismo proceso lógico', 'Son los que reemplazan a las entidades externas'],
        n: [null, 'No están fuera del sistema: salen de abrir el proceso que lo representa.', 'Pasar de nivel cambia el detalle, no el tipo (lógico o físico).', 'Las entidades siguen siendo externas; lo que se divide es el proceso.'],
        w: 'En el nivel 1, lo que era un proceso único en el diagrama de contexto se divide en subprocesos que muestran mejor las funciones y los caminos de los datos.', src: IBM },
      { id: 'dfd-41', l: 'dfd1', t: 'vf', dif: 2, q: 'Un DFD sirve para modelar un sistema de software, pero no un proceso de negocio como el trámite de un reclamo.',
        o: ['Falso: modela sistemas de información y también procesos de negocio', 'Verdadero: para un proceso de negocio hace falta un diagrama distinto del DFD', 'Falso: al revés, solo sirve para procesos de negocio y no para software'],
        n: [null, 'El material lo define para los dos casos, y pone justamente el reclamo de seguro como ejemplo.', 'Nació en la ingeniería de software y se sigue usando ahí.'],
        w: 'Un DFD representa el flujo de datos a través de un sistema de información o de un proceso de negocio; por eso lo adoptaron también los profesionales de negocios.', src: IBM }
    ],

    tarjetas: [
      ['DFD', 'Representación visual del flujo de datos a través de un sistema de información o proceso de negocio: por dónde entran, qué los transforma, dónde se guardan y por dónde salen.', 'dfd1'],
      ['¿Quiénes introdujeron los DFD?', 'Larry Constantine y Ed Yourdon, en los años 70, en el libro <em>Structured Design</em>.', 'dfd1'],
      ['¿Quiénes estandarizaron la notación?', 'Tom DeMarco, Chris Gane y Trish Sarson, con símbolos que todavía se usan.', 'dfd1'],
      ['Para qué sirve un DFD', 'Entender (claridad, análisis), mejorar (detectar cuellos de botella y redundancias, optimizar flujos), comunicar (colaboración, documentación) y proteger (ver por dónde entra y sale la información confidencial).', 'dfd1'],
      ['Entidad externa', 'Origen o destino de los datos, en los bordes del DFD: persona, organización o sistema. También: terminador, actor, fuente, sumidero.', 'dfd2'],
      ['Proceso', 'Actividad que cambia o transforma datos (calcular, clasificar, validar, redirigir). Se etiqueta con una frase verbal.', 'dfd2'],
      ['Almacén de datos', 'Lugar donde se guardan datos para usarlos después (base de datos, documento, archivo). Se etiqueta con un sustantivo o frase nominal.', 'dfd2'],
      ['Flujo de datos', 'Ruta que sigue la información entre entidades, procesos y almacenes. Se etiqueta con los datos que transporta.', 'dfd2'],
      ['Yourdon y Coad vs. Gane y Sarson', 'Solo cambian el proceso (círculo / rectángulo redondeado) y el almacén (dos líneas paralelas / rectángulo abierto). Entidad y flujo, iguales.', 'dfd2'],
      ['Reglas de conexión', 'Todo proceso y almacén tiene al menos una entrada y una salida; almacén y entidad externa nunca se conectan directo; los flujos no se cruzan.', 'dfd2'],
      ['Proceso sin salida o sin entrada', 'Viola la regla 4: todo proceso (y todo almacén) tiene al menos una entrada y una salida. Fuera del material se los llama «agujero negro» y «milagro».', 'dfd2'],
      ['DFD lógico vs. físico', 'Lógico: qué datos se necesitan y cómo se mueven, sin tecnología. Físico: cómo se implementa (software, hardware, archivos, procedimientos).', 'dfd3'],
      ['Nivel 0 (diagrama de contexto)', 'Todo el sistema como un solo proceso. Es el nivel más simple: lo tiene que entender cualquiera, sin importar su formación técnica.', 'dfd3'],
      ['Niveles 1, 2 y 3', '1: el proceso único se divide en subprocesos. 2: más subprocesos con sus flujos y almacenes. 3: inusual, solo para sistemas muy complejos.', 'dfd3']
    ],

    desarrollo: [
      { id: 'dfd-d1', l: 'dfd1',
        q: 'Explicá qué es un DFD, qué pregunta responde sobre un sistema y para qué le sirve a un analista. Apoyate en un ejemplo.',
        a: '<p>Un DFD es una representación visual del recorrido de los datos a través de un sistema de información o de un proceso de negocio. Con pocos símbolos muestra las rutas que siguen los datos, los procesos que los transforman y los almacenes donde se guardan, desde que entran hasta que salen. No responde «qué pasos ejecuta el programa», sino «qué pasa con los datos»: esa fue la idea de Constantine y Yourdon. Al analista le sirve para entender el sistema con claridad, detectar problemas como cuellos de botella o redundancias, mejorar los procesos, comunicarse con los interesados y ver por dónde entra y sale la información confidencial. Por ejemplo, en el trámite de un reclamo de seguro (lo envía el cliente, la aseguradora lo evalúa, un tasador lo revisa y se paga o se rechaza), el DFD permite ver dónde se traba el trámite y dónde es más probable el fraude.</p>',
        k: ['Define el DFD como representación visual del flujo de datos en un sistema o proceso de negocio', 'Aclara que el foco está en los datos y no en los procedimientos', 'Nombra al menos dos beneficios concretos (detectar problemas, comunicar, documentar, proteger)', 'Da un ejemplo en el que se vea qué aporta el diagrama'],
        src: IBM },
      { id: 'dfd-d2', l: 'dfd2',
        q: 'Compará los cuatro componentes de un DFD: qué hace cada uno y cómo los reconocés en la descripción de un caso. Dá un ejemplo de cada uno en un mismo sistema.',
        a: '<p>La <b>entidad externa</b> es el origen o el destino de los datos: está fuera del sistema, en los bordes del diagrama, y puede ser una persona, una organización u otro sistema. El <b>proceso</b> es una actividad que cambia o transforma datos (calcular, validar, clasificar) y se nombra con una frase verbal. El <b>almacén</b> es donde los datos quedan guardados para usarlos después y se nombra con un sustantivo. El <b>flujo</b> es el camino por el que viajan los datos entre los otros tres y se etiqueta con lo que transporta. Para reconocerlos en un caso: si está afuera y manda o recibe, es entidad; si transforma, proceso; si guarda, almacén; si es lo que viaja, flujo. En una biblioteca: «Socio» es entidad externa, «Registrar préstamo» es proceso, «Préstamos» es almacén y «pedido de préstamo» es flujo.</p>',
        k: ['Define los cuatro componentes sin confundirlos', 'Da un criterio para distinguirlos (afuera / transforma / guarda / viaja)', 'Menciona cómo se etiqueta al menos el proceso (frase verbal) y el almacén (sustantivo)', 'Da un ejemplo coherente de los cuatro en un mismo sistema'],
        src: IBM },
      { id: 'dfd-d3', l: 'dfd2',
        q: 'Explicá las reglas de conexión de un DFD. ¿Por qué entre una entidad externa y un almacén siempre tiene que haber un proceso? Mostralo con un error y su corrección.',
        a: '<p>El material plantea tres reglas de conexión: todo proceso y todo almacén tiene al menos una entrada y una salida; un almacén no se conecta directamente con una entidad externa; y una entidad externa puede mandar datos a un proceso, pero nunca directo a un almacén. A eso se suma una regla de prolijidad: los flujos no se cruzan. El material enuncia la regla de la entidad y el almacén pero no la justifica; un razonamiento propio es que los procesos son lo único que transforma los datos, así que lo que llega de afuera tiene que pasar por uno (que valida y registra) antes de guardarse, y lo que sale del almacén pasa por un proceso antes de llegar a una entidad. Por ejemplo, una flecha «pedido» de «Cliente» directo al almacén «Pedidos» está mal: se corrige poniendo en el medio el proceso «Registrar pedido».</p>',
        k: ['Enuncia la regla de entrada y salida para procesos y almacenes', 'Enuncia que entidad externa y almacén no se conectan directo', 'Justifica la regla (por ejemplo: solo un proceso transforma los datos antes de guardarlos o entregarlos) aclarando que ese porqué no lo da el material', 'Da un ejemplo de error y su corrección con un proceso en el medio'],
        src: IBM + ' · ' + RES },
      { id: 'dfd-d4', l: 'dfd3',
        q: 'Compará el DFD lógico y el DFD físico. ¿En qué situación usarías cada uno? Dá un ejemplo de cada uno.',
        a: '<p>Los dos son perspectivas distintas del mismo sistema. El <b>DFD lógico</b> responde «qué»: qué datos se necesitan y cómo se mueven para cumplir el objetivo de negocio, sin detalles técnicos ni de implementación. Lo usaría para hablar con los usuarios o la dirección, o para entender un proceso antes de decidir cómo informatizarlo; por ejemplo, una compra en línea o la admisión de un paciente. El <b>DFD físico</b> responde «cómo»: muestra la implementación, con el software, el hardware, los archivos y los procedimientos concretos. Lo usaría para el equipo técnico que tiene que construir o mantener el sistema; por ejemplo, cómo el software de cadena de suministro mantiene el inventario de un depósito o cómo circulan de forma segura las historias clínicas electrónicas en un hospital. El tipo no depende del nivel: puede haber lógicos o físicos con distinto grado de detalle.</p>',
        k: ['Lógico = qué datos y cómo se mueven, sin tecnología', 'Físico = cómo se implementa: software, hardware, archivos, procedimientos', 'Justifica cuándo conviene cada uno según el público o el propósito', 'Da un ejemplo de cada tipo', 'Distingue el tipo (lógico/físico) del nivel de detalle'],
        src: IBM },
      { id: 'dfd-d5', l: 'dfd3',
        q: 'Explicá qué son los niveles de un DFD y describí, en palabras, el diagrama de contexto y un posible nivel 1 del sistema de préstamos de una biblioteca.',
        a: '<p>Los DFD se dibujan en capas: se empieza por una vista simple y cada nivel siguiente muestra más detalle. El <b>nivel 0 o diagrama de contexto</b> muestra todo el sistema como un solo proceso con sus entidades externas, y tiene que entenderlo cualquiera. El <b>nivel 1</b> divide ese proceso en subprocesos; el <b>nivel 2</b> agrega más subprocesos con sus flujos y almacenes; el <b>nivel 3</b> es inusual. En la biblioteca, el contexto tendría un único proceso «Sistema de préstamos», con el Socio (manda «pedido de préstamo» y «devolución», y recibe «comprobante») y el Bibliotecario (carga «libro nuevo» y recibe «préstamos vencidos»). En el nivel 1, ese proceso se abriría en «Registrar libro», «Registrar préstamo», «Registrar devolución» y «Controlar vencimientos», con los almacenes «Libros» y «Préstamos», que solo tocan los procesos. Las entidades siguen siendo las mismas: lo que cambia es el detalle de adentro.</p>',
        k: ['Nivel 0 = diagrama de contexto = todo el sistema como un solo proceso', 'Explica que cada nivel siguiente descompone en subprocesos', 'Menciona que el nivel 3 es inusual', 'El contexto propuesto tiene un único proceso, entidades externas y flujos con nombre', 'El nivel 1 propuesto tiene subprocesos con frase verbal y almacenes sin conexión directa con entidades'],
        src: IBM + ' · ' + RES }
    ],

    casos: [
      { id: 'dfd-k1', t: 'Pedidos de una rotisería', l: 'dfd2',
        esc: '<p>La rotisería «Doña Rosa» quiere ordenar sus pedidos. El sistema a modelar es el de <b>gestión de pedidos</b>: el registro de los pedidos y sus archivos. Las personas y las áreas del local que intervienen no forman parte de él: solo le mandan o le piden datos.</p><p>El circuito es así: el cliente hace su pedido (platos, dirección y forma de pago); el sistema lo registra en el archivo de pedidos y calcula el total con la lista de precios, que también está guardada. Después envía la comanda a la cocina, que avisa cuando el pedido está listo; con ese aviso, el sistema arma la hoja de reparto para el cadete. Al cierre del día, el dueño recibe un resumen de ventas armado con los pedidos registrados, y es él quien carga los precios nuevos cuando cambian.</p><p>Un practicante dibujó un primer DFD de nivel 1 y te pide que lo revises.</p>',
        src: 'Elaboración propia sobre IBM: ¿Qué es un DFD?',
        preguntas: [
          { id: 'dfd-k1-1', l: 'dfd2', t: 'caso', dif: 3, q: '¿Cuáles son las entidades externas de este sistema?',
            o: ['Cliente, Cocina, Cadete y Dueño', 'Cliente, Pedidos, Lista de precios y Dueño', 'Cliente y Dueño; Cocina y Cadete son procesos', 'Cliente, Cadete y el proceso «Calcular total»'],
            n: [null, 'Pedidos y Lista de precios guardan datos: son almacenes, no entidades.', 'El caso aclara que las personas y áreas que intervienen (la cocina y el cadete incluidos) están fuera del sistema y solo mandan o piden datos.', '«Calcular total» transforma datos dentro del sistema: es un proceso.'],
            w: 'Las entidades externas son el origen o el destino de los datos y están fuera del sistema: el cliente, la cocina, el cadete y el dueño.', src: IBM },
          { id: 'dfd-k1-2', l: 'dfd2', t: 'm', dif: 3, q: 'Marcá todos los que son almacenes de datos en este caso.',
            o: ['Pedidos', 'Lista de precios', 'Resumen de ventas', 'Comanda', 'Cocina'],
            c: [0, 1],
            n: [null, null, 'Es lo que viaja hacia el dueño: un flujo.', 'Es lo que viaja hacia la cocina: un flujo.', 'Está fuera del sistema y recibe y manda datos: es una entidad externa.'],
            w: 'Los almacenes son los lugares donde los datos se guardan para usarlos después: el archivo de pedidos y la lista de precios. El resumen y la comanda son flujos.', src: IBM },
          { id: 'dfd-k1-3', l: 'dfd2', t: 'caso', dif: 3, q: 'En el borrador hay una flecha «pedido» que va del Cliente directo al almacén Pedidos. ¿Qué error tiene y cómo se corrige?',
            o: ['Falta un proceso: el pedido va a «Registrar pedido», que lo guarda', 'Ninguno: el cliente es quien origina el pedido, así que puede guardarlo él', 'La flecha está invertida: tiene que ir del almacén Pedidos hacia el Cliente', 'El Cliente tendría que dibujarse como almacén, porque sus datos se guardan'],
            n: [null, 'Una entidad externa nunca manda datos directo a un almacén.', 'Invertida sigue siendo una conexión directa entre almacén y entidad, que también está prohibida.', 'El cliente está fuera del sistema: es una entidad externa aunque sus datos se guarden.'],
            w: 'Las entidades externas pueden mandar datos a un proceso, pero no directamente a un almacén: el proceso es el que escribe en el almacén.', src: IBM },
          { id: 'dfd-k1-4', l: 'dfd2', t: 'caso', dif: 3, q: 'El practicante agregó un proceso «Avisar demora» que recibe «aviso de listo» de la Cocina, pero del que no sale ninguna flecha. ¿Qué error tiene este DFD?',
            o: ['El proceso recibe datos pero no entrega nada: le falta una salida', 'La cocina no puede mandar datos a un proceso, solo puede recibirlos', 'Los avisos no son datos, así que no deberían dibujarse en un DFD', 'El proceso tendría que llamarse «Demora», porque se nombra con sustantivo'],
            n: [null, 'Las entidades externas también son puntos de inicio: pueden mandar datos a un proceso.', 'El aviso es información que viaja entre la cocina y el sistema: es un flujo de datos.', 'Al revés: los procesos llevan frase verbal y los almacenes, sustantivo.'],
            w: 'Todo proceso tiene al menos una entrada y una salida. Además, según el caso, el aviso de listo sirve para armar la hoja de reparto: esa salida falta. Fuera del material, a este error se lo llama «agujero negro».', src: IBM },
          { id: 'dfd-k1-5', l: 'dfd2', t: 'caso', dif: 3, q: 'En el borrador, al almacén Lista de precios no le llega ninguna flecha: solo sale de él «precios» hacia «Calcular total». ¿Qué corrección corresponde según las reglas?',
            o: ['Agregar un proceso «Actualizar precios» que reciba datos del Dueño', 'Ninguna: un almacén que solo se consulta puede no tener entradas', 'Agregar una flecha «precios nuevos» del Dueño directo a la Lista de precios', 'Borrar el almacén y mandar los precios dentro del flujo «pedido»'],
            n: [null, 'La regla 4 pide al menos una entrada y una salida también para los almacenes.', 'El Dueño es entidad externa: no puede conectarse directo con un almacén.', 'Los precios los carga el dueño, no el cliente, y hay que guardarlos para usarlos después.'],
            w: 'Todo almacén tiene al menos una entrada y una salida, y entre una entidad externa y un almacén siempre hay un proceso. El caso dice que el dueño carga los precios: eso entra por un proceso.', src: IBM },
          { id: 'dfd-k1-6', l: 'dfd2', t: 'caso', dif: 3, q: 'El practicante etiquetó los procesos así: «Pedido», «Cálculo», «Comanda» y «Reparto». ¿Qué corrección corresponde?',
            o: ['Usar frases verbales: «Registrar pedido», «Calcular total»…', 'Ninguna: los procesos se nombran con el dato principal que manejan', 'Usar el nombre de quien lo hace: «Cajero», «Cocinero», «Cadete»…', 'Numerarlos: «Proceso 1», «Proceso 2», «Proceso 3», «Proceso 4»'],
            n: [null, 'Nombrar con sustantivos es lo que corresponde a los almacenes, no a los procesos.', 'La etiqueta describe la transformación, no a la persona que la realiza.', 'Un número no describe qué transformación se hace con los datos.'],
            w: 'Cada proceso se etiqueta con una breve frase verbal que describe la transformación de datos que realiza.', src: IBM },
          { id: 'dfd-k1-7', l: 'dfd2', t: 'caso', dif: 3, fuera: true, q: 'En el borrador hay una flecha «aviso de listo» que va de la Cocina directo al Cadete. ¿Qué observación corresponde?',
            o: ['Ese flujo no pasa por el sistema: el aviso entra al proceso del reparto', 'Está bien: así el cadete se entera antes y el reparto se hace más rápido', 'Hay que poner un almacén «Avisos» entre la Cocina y el Cadete', 'Hay que dibujar a la Cocina como un proceso, porque prepara los pedidos'],
            n: [null, 'Puede pasar en la realidad, pero el DFD modela los datos que pasan por el sistema, y el caso dice que el aviso va al sistema.', 'Un almacén conectado directo con entidades externas viola las reglas del material.', 'El caso aclara que las áreas del local están fuera del sistema: cocinar no es transformar datos del sistema.'],
            w: 'Según el caso, la cocina le avisa al sistema y el sistema arma la hoja de reparto para el cadete. Un flujo entre dos entidades externas no entra ni sale del sistema (en la bibliografía clásica es un error explícito; en el material no está enunciado).', src: 'Elaboración propia sobre ' + IBM }
        ] },
      { id: 'dfd-k2', t: 'Inscripciones de un instituto', l: 'dfd3',
        esc: '<p>Un instituto de formación profesional quiere un sistema de inscripciones a sus cursos. Los aspirantes completan una solicitud con sus datos y el curso elegido; el sistema controla que haya cupo consultando el archivo de cursos y, si lo hay, registra la inscripción en el archivo de inscriptos y le devuelve al aspirante una constancia.</p><p>Cada docente recibe la lista de inscriptos de su curso antes de empezar. La secretaría carga los cursos nuevos con su cupo y, una vez por mes, la dirección recibe un informe con la cantidad de inscriptos por curso.</p><p>Hoy todo se hace con formularios en papel y una planilla compartida, pero la idea es pasarlo a una aplicación web con base de datos. Antes de decidir nada, la directora pide «ver cómo circula la información».</p>',
        src: 'Elaboración propia sobre IBM: ¿Qué es un DFD?',
        preguntas: [
          { id: 'dfd-k2-1', l: 'dfd3', t: 'caso', dif: 3, q: '¿Qué tendría que mostrar el diagrama de contexto de este sistema?',
            o: ['Un único proceso con Aspirante, Docente, Secretaría y Dirección alrededor', 'Los procesos «Controlar cupo» y «Registrar inscripción» con sus entidades', 'Un único proceso con los almacenes Cursos e Inscriptos, sin entidades', 'Las cuatro entidades unidas entre sí por flujos, sin ningún proceso'],
            n: [null, 'Dividir el sistema en subprocesos ya es el nivel 1.', 'Los almacenes son internos; lo que rodea al proceso único son las entidades externas.', 'Falta el sistema, que en el contexto es el único proceso.'],
            w: 'El nivel 0 o diagrama de contexto muestra todo el sistema como un solo proceso, con sus entidades externas.', src: IBM + ' · ' + RES },
          { id: 'dfd-k2-2', l: 'dfd3', t: 'm', dif: 3, q: 'Marcá todos los flujos que deberían aparecer en el diagrama de contexto.',
            o: ['«solicitud», del Aspirante al sistema', '«constancia», del sistema al Aspirante', '«lista de inscriptos», del sistema al Docente', '«curso nuevo», de la Secretaría al sistema', '«cupo disponible», del archivo de cursos al control de cupo', '«inscripción», del registro al archivo de inscriptos'],
            c: [0, 1, 2, 3],
            n: [null, null, null, null, 'Es un flujo interno entre un almacén y un subproceso: aparece recién al descomponer el proceso único.', 'Es un flujo interno hacia un almacén: en el contexto queda dentro del proceso único.'],
            w: 'En el contexto el sistema es un solo proceso: solo se ven los flujos que lo conectan con las entidades externas. Los almacenes y los flujos internos aparecen al descomponerlo.', src: IBM + ' · ' + RES },
          { id: 'dfd-k2-3', l: 'dfd3', t: 'caso', dif: 3, q: 'Al pasar del contexto al nivel 1, ¿qué cambia en el diagrama?',
            o: ['El proceso único se divide en subprocesos, como «Controlar cupo»','Se pasa a la notación de Gane y Sarson para poder mostrar más detalle', 'Los procesos se reemplazan por la aplicación web y la base de datos', 'Desaparecen las entidades externas, que ya se mostraron en el contexto'],
            n: [null, 'La notación no cambia con el nivel: las dos sirven para cualquier nivel.', 'Eso sería pasar a un DFD físico, no bajar de nivel.', 'Las entidades siguen en los bordes; lo que se abre es el proceso.'],
            w: 'En el nivel 1 lo que era un proceso único se divide en subprocesos (por ejemplo, «Controlar cupo», «Registrar inscripción», «Emitir lista») que muestran mejor las funciones y los caminos de los datos. Las entidades externas siguen en los bordes.', src: IBM },
          { id: 'dfd-k2-4', l: 'dfd3', t: 'caso', dif: 3, q: 'La directora quiere entender el circuito antes de decidir la aplicación web; el programador quiere ver la base de datos y los formularios web. ¿Qué le das a cada uno?',
            o: ['Un DFD lógico a la directora y uno físico al programador', 'Un DFD físico a la directora y uno lógico al programador', 'El mismo DFD de nivel 2 a los dos, porque es el más completo', 'Solo el diagrama de contexto, porque los dos tienen que entenderlo'],
            n: [null, 'Al revés: la directora no necesita tecnología y el programador sí.', 'El nivel 2 no muestra la implementación y es demasiado complejo para empezar con la directora.', 'El contexto le sirve a la directora, pero no le muestra al programador la base de datos.'],
            w: 'El DFD lógico muestra qué datos se necesitan y cómo circulan, sin detalles técnicos; el físico muestra la implementación (software, hardware, archivos).', src: IBM },
          { id: 'dfd-k2-5', l: 'dfd3', t: 'caso', dif: 3, fuera: true, q: 'En el contexto, la Secretaría manda «curso nuevo» al sistema. En el nivel 1 que dibujó un compañero, la Secretaría no aparece, ningún proceso recibe ese flujo y al almacén Cursos no le llega ninguna flecha (solo sale de él «cupo disponible»). ¿Qué problema hay?',
            o: ['Se perdió un flujo al descomponer, y el almacén Cursos queda sin entrada', 'Ninguno: el nivel 1 puede omitir las entidades que ya estaban en el contexto', 'El problema está en el contexto, que no debería incluir a la Secretaría', 'Falta conectar a la Secretaría directo con el almacén Cursos'],
            n: [null, 'Lo que entra al proceso en el contexto tiene que seguir entrando en su descomposición.', 'La Secretaría origina datos que el sistema necesita: es una entidad externa.', 'Una entidad externa no se conecta directo con un almacén: hace falta un proceso como «Cargar curso».'],
            w: 'Sin «curso nuevo», el almacén Cursos no tiene ninguna entrada, lo que viola la regla 4 del material. Que los flujos de un proceso se conserven al descomponerlo («balanceo») es de la bibliografía clásica, no del material.', src: 'Fuera del material (balanceo) · ' + IBM },
          { id: 'dfd-k2-6', l: 'dfd3', t: 'caso', dif: 3, fuera: true, q: 'En el nivel 1, un compañero dibujó una flecha directa del almacén Inscriptos al almacén Cursos para «descontar el cupo». ¿Qué corrección corresponde?',
            o: ['Poner un proceso, como «Actualizar cupo», entre los dos almacenes', 'Ninguna: dos almacenes pueden pasarse datos sin ningún proceso en el medio', 'Unir los dos almacenes en uno solo, llamado «Cursos e inscriptos»', 'Poner una entidad externa «Base de datos» entre los dos almacenes'],
            n: [null, 'Descontar el cupo es transformar datos, y eso solo lo hace un proceso.', 'Fusionar almacenes no resuelve quién descuenta el cupo.', 'La base de datos no es externa al sistema, y un almacén no se conecta directo con una entidad.'],
            w: 'Los procesos son lo único que cambia o transforma datos: descontar un cupo es una transformación. La regla explícita «no unir dos almacenes» es de la bibliografía clásica, no del material.', src: 'Fuera del material · ' + IBM }
        ] }
    ]
  });
})();
