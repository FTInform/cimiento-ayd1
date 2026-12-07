TEMA({
  id: 'mod', n: 2, t: 'Modelos de proceso',
  c: 'Cascada, prototipos, espiral, transformación formal, reutilización',
  pp: 'Un <b>modelo de proceso</b> (o paradigma de desarrollo) es una forma de organizar las etapas del desarrollo de software: en qué orden se hacen y si se repiten. El material presenta cinco (cascada, prototipos, espiral, transformación formal y reutilización) y ninguno sirve para todo: cada uno maneja distinto el riesgo y el cambio.',

  lecciones: [

    /* ───────────── Lección 1 ───────────── */
    { id: 'mod1',
      t: 'Qué es un modelo de proceso y el modelo en cascada',
      min: 6,
      pp: 'Un <b>modelo de proceso</b> es una forma de organizar las etapas del desarrollo de software: análisis, diseño, codificación, pruebas y mantenimiento. La <b>cascada</b> es el modelo clásico: hace esas etapas una detrás de otra y permite volver a la anterior.',
      obj: ['Decir qué es un modelo de proceso y por qué no hay uno que sirva para todo.', 'Describir la cascada: etapas en fila, con vuelta a la anterior.', 'Reconocer sus límites y en qué proyecto conviene.'],
      html: `
${def('<p><b>Un modelo de proceso es</b> una forma de organizar las etapas del desarrollo de software: en qué orden se hacen, si se repiten y cuándo se consulta al cliente. También se lo llama <b>paradigma de desarrollo</b> o <b>modelo de ciclo de vida</b>.</p>')}
<p>Las etapas son casi siempre las mismas: entender qué se necesita (<b>análisis de requerimientos</b>), <b>diseñar</b>, programar (<b>codificación</b>), <b>probar</b> y <b>mantener</b>. Lo que cambia de un modelo a otro es cómo se ordenan.</p>
${ej('Hacer una casa. Podés dibujar todos los planos y después construir todo de una vez. O podés construir una habitación, mostrársela al dueño y seguir según lo que te diga. Las tareas son las mismas, pero el orden y las repeticiones cambian. Eso es elegir un modelo de proceso.')}
<p>Usar un modelo sirve para <b>guiar</b> el desarrollo y <b>controlar</b> el proyecto: todos saben qué viene después.</p>
${clave('No hay un modelo correcto para todo. Cada modelo maneja de forma distinta <b>el riesgo</b> (lo que puede salir mal) y <b>el cambio</b> (requisitos que se modifican). Por eso se elige según el proyecto.')}
${pensa('Si cada modelo maneja distinto el riesgo y el cambio, ¿qué dos preguntas te harías sobre un proyecto antes de elegir uno?', '¿Qué tan claros y estables son los requisitos? ¿Qué tan alto es el riesgo si algo sale mal? Con esas dos respuestas ya podés descartar varios modelos.')}
<p>En este tema vas a ver cinco modelos:</p>
<ul>
<li><b>Cascada:</b> etapas en fila, una detrás de otra.</li>
<li><b>Prototipos:</b> una versión rápida que el cliente ve y corrige.</li>
<li><b>Espiral:</b> vueltas que se repiten, guiadas por el análisis de riesgo.</li>
<li><b>Transformación formal:</b> una especificación matemática que se transforma en programa.</li>
<li><b>Orientado a la reutilización:</b> aprovechar piezas de software que ya existen.</li>
</ul>
<h3>El modelo en cascada</h3>
${def('<p><b>La cascada es</b> el modelo clásico: las etapas se hacen <b>en secuencia</b>, una detrás de otra, y cada una usa lo que produjo la anterior. Se puede <b>volver a la etapa anterior</b>, pero eso es rehacer trabajo.</p>')}
<p>También se la llama <b>lineal secuencial</b> o <b>ciclo de vida clásico</b>. La versión original la presentó <b>Royce en 1970</b>.</p>
${ej('Un trámite con varias ventanillas: pasás por la 1, después por la 2, después por la 3. Si en la 3 te dicen que falta un papel, volvés a la 2. Se puede volver, pero perdés tiempo y repetís pasos.')}
${fig('modelo-a1-cascada.png', 'Diagrama del modelo cascada: seis etapas en escalera con flechas punteadas de retorno', 'Modelo en cascada. Las flechas punteadas indican que se puede volver a etapas anteriores.')}
<p>Las etapas generales, en orden: <b>requerimientos → diseño → codificación → pruebas → mantenimiento</b>. Cada fuente les pone nombres un poco distintos (están en «Para ampliar»), pero el orden es el mismo.</p>
${pensa('Si la cascada permite volver a la etapa anterior, ¿por qué igual se la critica por rígida?', 'Porque volver atrás no está en el plan: es rehacer trabajo de etapas que se daban por terminadas. Cada cambio obliga a repetir etapas (sucesivas iteraciones) hasta llegar a una solución que sirva.')}
<h3>Sus límites y cuándo conviene</h3>
<ul>
<li>Es <b>poco flexible</b>: cada cambio obliga a volver y repetir etapas.</li>
<li>En la práctica, las etapas <b>no van en secuencia estricta</b>: es poco práctico terminar del todo una antes de empezar la siguiente.</li>
<li><b>Integra todo el código de una sola vez</b>, al final, en lugar de ir juntando partes ya probadas.</li>
</ul>
${tabla(['Situación del proyecto', '¿Conviene la cascada?', 'Ejemplo'], [
  ['Requisitos <b>claros y estables</b>', '<b>Sí</b>: se avanza etapa por etapa', 'Calcular las multas de una biblioteca con un reglamento fijo'],
  ['El cliente <b>no sabe bien qué quiere</b>', 'No: habría que volver atrás una y otra vez', 'La web de un gimnasio que el dueño va definiendo sobre la marcha'],
  ['Requisitos que <b>van a cambiar</b> o riesgo alto', 'No: es poco flexible', 'El sistema de una distribuidora de energía que una nueva regulación va a modificar']
])}
${pensa('¿Qué pasaría si usaras la cascada con un cliente que cambia de idea todas las semanas?', 'Cada cambio obligaría a volver a etapas ya cerradas (requisitos, diseño) y a rehacer todo lo que dependía de ellas. El proyecto se llenaría de iteraciones no previstas: la debilidad típica de la cascada.')}
${ojo('«Lineal» <b>no</b> quiere decir que nunca se pueda volver atrás: la cascada permite volver a la etapa anterior. Lo que la hace rígida es que volver cuesta caro.')}
<p>Las <b>metodologías ágiles</b> (tema 3) aparecen justamente como respuesta a la rigidez de la cascada.</p>
${extra(`<p><b>De dónde sale este tema.</b> El material son capturas de dos sitios web, que llamamos <b>sitio A</b> y <b>sitio B</b>, y el cap. 2 de una tesis (la <b>tesis LEL</b>):</p>
${tabla(['Fuente', 'Modelos que presenta'], [
  ['Sitio A («Paradigmas de desarrollo de Software»)', 'Cascada, espiral, prototipos (3). Los presenta según cómo administran el riesgo.'],
  ['Sitio B («5 paradigmas para desarrollo de software»)', 'Cascada, construcción de prototipo, espiral, transformación formal, orientado a la reutilización (5)'],
  ['Tesis LEL, cap. 2', 'Cascada, espiral de Boehm, prototipado evolutivo (3)']
])}
<p>La lista más completa para estudiar es la del sitio B (cinco modelos).</p>
<p><b>Nombres de la cascada:</b> el sitio B la llama <em>modelo clásico</em> o <em>lineal secuencial</em>; la tesis LEL, <em>ciclo de vida clásico</em>.</p>
<p><b>Autores:</b> después de Royce (1970) se conocieron refinamientos de <b>Boehm (1981)</b> y <b>Sommerville (1985)</b>, entre otros. Son mejoras, no la versión original.</p>
<p><b>Etapas según cada fuente</b> (si te piden ordenarlas, fijate de qué fuente sale la lista):</p>
${tabla(['Sitio A (diagrama)', 'Sitio B (diagrama)', 'Tesis LEL'], [
  ['Ingeniería y análisis del sistema', 'Requerimientos del sistema', 'Análisis de requerimientos del sistema'],
  ['Análisis de requisitos', 'Requerimientos del software', 'Análisis de requerimientos del software'],
  ['Diseño', 'Diseño preliminar y detallado', 'Diseño preliminar · Diseño detallado'],
  ['Codificación', 'Codificación y depuración', 'Codificación y pruebas'],
  ['Pruebas', 'Test y pruebas previas a la operación', '—'],
  ['Mantenimiento', 'Operación y mantenimiento', 'Explotación (u operación) y mantenimiento']
])}
<p><b>Quién marca cada límite:</b> la poca flexibilidad y las sucesivas iteraciones las dice el sitio A; que las etapas no van en secuencia estricta, el sitio B; lo de integrar todo el código de una vez lo dice el sitio B al describir el espiral. Que la cascada conviene con requisitos claros y estables sale del resumen de cátedra.</p>
<p>La tesis LEL agrega que estos modelos se crearon para <b>guiar y agilizar</b> el desarrollo, y que usar uno apropiado ayuda mucho a controlar el proyecto.</p>`)}
`,
      mem: ['Modelo de proceso = forma de organizar las etapas del desarrollo.', 'No hay modelo correcto para todo: cada uno maneja distinto el riesgo y el cambio.', 'Cascada = clásico = lineal secuencial = ciclo de vida clásico (Royce, 1970).', 'Cascada: etapas en fila; se puede volver a la anterior, pero es poco flexible.', 'Cascada conviene con requisitos claros y estables.'],
      src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2 (pág. 14-15); Resumen de cátedra',
      chk: [
        { id: 'mod1-c1', t: 's', q: '¿Qué otro nombre le da el material al modelo en cascada?',
          o: ['Lineal secuencial', 'Prototipado evolutivo', 'Ciclo dirigido por riesgo', 'Desarrollo por reutilización'],
          w: 'A la cascada también se la llama modelo clásico, lineal secuencial o ciclo de vida clásico.',
          n: [null, 'Es una variante del modelo de prototipos.', 'Describe al espiral, que pone el riesgo en el centro.', 'Es otro modelo: el orientado a la reutilización.'],
          src: 'Capturas de clase, sitio B' },
        { id: 'mod1-c2', t: 'vf', q: 'En el modelo en cascada nunca se puede volver a una etapa anterior.',
          o: ['Falso: el modelo permite volver a la etapa anterior', 'Verdadero: cada etapa se cierra antes de empezar la siguiente', 'Verdadero: por eso se lo llama lineal secuencial'],
          w: 'Las fases van en línea, pero se permite volver a la anterior; el diagrama lo marca con flechas punteadas de retorno.',
          n: [null, 'Se puede volver a la etapa anterior; y en la práctica las etapas ni siquiera van en secuencia estricta.','«Lineal secuencial» describe el orden de las fases; no impide volver atrás.'],
          src: 'Tesis LEL, cap. 2 (pág. 14); Capturas de clase, sitio A' },
        { id: 'mod1-c3', t: 's', q: '¿Quién presentó la versión original del modelo en cascada y en qué año?',
          o: ['Royce, en 1970', 'Boehm, en 1988', 'Sommerville, en 1985', 'Boehm, en 1981'],
          w: 'La versión original es de Royce (1970); Boehm (1981) y Sommerville (1985) hicieron refinamientos posteriores.',
          n: [null, 'En 1988 Boehm propuso el modelo espiral.', 'Sommerville hizo un refinamiento, no la versión original.', 'Es un refinamiento posterior, no el original.'],
          src: 'Tesis LEL, cap. 2 (pág. 14)' }
      ] },

    /* ───────────── Lección 2 ───────────── */
    { id: 'mod2',
      t: 'Modelos iterativos: prototipos y espiral',
      min: 8,
      pp: 'Un <b>modelo iterativo</b> es el que repite el ciclo de desarrollo varias veces y corrige sobre la marcha. En <b>prototipos</b> se arma rápido una versión para que el cliente la vea y opine; en el <b>espiral</b> (Boehm, 1988) cada vuelta se planifica con el análisis de riesgo.',
      obj: ['Explicar qué es un prototipo y cuándo conviene.', 'Describir el espiral: sus cuatro cuadrantes, el análisis de riesgo y sus dimensiones.', 'Comparar prototipos y espiral según qué guía cada vuelta.'],
      html: `
${def('<p><b>Un modelo iterativo es</b> el que repite el ciclo (analizar, diseñar, construir, probar) varias veces, en lugar de hacerlo una sola vez como la cascada. En cada vuelta se corrige lo que hizo falta.</p>')}
<p>La cascada funciona bien cuando los requisitos están claros desde el principio. Cuando no, conviene iterar. Acá vas a ver dos modelos iterativos: <b>prototipos</b> y <b>espiral</b>.</p>
<h3>Modelo de prototipos</h3>
${def('<p><b>Un prototipo es</b> una versión rápida y simplificada del sistema, hecha para que el cliente la vea y opine.</p><p><b>El modelo de prototipos</b> parte de los objetivos generales, arma ese prototipo y lo va corrigiendo con los comentarios del cliente (la <b>retroalimentación</b>) hasta que los requisitos quedan claros.</p>')}
${ej('Una modista te hace probar el vestido hilvanado antes de coserlo. Ves cómo queda, decís «acá más corto, acá más suelto», y recién después lo termina. El vestido hilvanado es el prototipo.')}
<p>Conviene en dos situaciones:</p>
<ul>
<li>El cliente tiene <b>objetivos generales</b>, pero no sabe los detalles: qué datos entran, qué se hace con ellos y qué sale (<b>entrada, proceso y salida</b>).</li>
<li>El equipo tiene una <b>duda técnica</b>: si un algoritmo va a ser eficaz, si el sistema operativo se adapta o cómo tiene que ser el trato entre el usuario y la pantalla (la <b>interacción hombre-máquina</b>).</li>
</ul>
${fig('modelo-b2-construccion-de-prototipo.png', 'Ciclo del modelo de construcción de prototipo con cinco etapas unidas por flechas en círculo', 'Ciclo del modelo de construcción de prototipo.')}
<p>El ciclo es: <b>comunicación → plan rápido → modelado o diseño rápido → construcción del prototipo → desarrollo, entrega y retroalimentación</b>, y de ahí vuelve a la comunicación con el cliente.</p>
${clave('Prototipos = <b>el cliente no sabe bien qué quiere</b> (o hay dudas técnicas). Reduce el riesgo de cambios en las etapas avanzadas. Su riesgo propio: que el cliente <b>no quiera involucrarse</b>, porque sin sus comentarios el prototipo no avanza.')}
${pensa('¿Por qué un prototipo reduce el riesgo de cambios en las etapas avanzadas?', 'Porque el cliente ve algo concreto al principio y corrige ahí lo que no le sirve. Los malentendidos aparecen cuando cambiar todavía es barato, y no cuando el sistema ya está construido.')}
<p><b>Prototipado evolutivo:</b> es una variante en la que el prototipo no se tira. Arranca con poca funcionalidad y <b>crece con refinamientos sucesivos</b> hasta convertirse en el <b>sistema final</b>. También sirve cuando se duda de si la solución es viable.</p>
<h3>Modelo espiral</h3>
${def('<p><b>El espiral es</b> un modelo que repite el desarrollo en vueltas. En cada vuelta se fija un <b>objetivo</b>, se analiza el <b>riesgo</b> de las alternativas para lograrlo y recién después se desarrolla. Lo propuso <b>Boehm en 1988</b> para superar los límites de la cascada.</p>')}
<p><b>Analizar el riesgo</b> es preguntarse, antes de elegir un camino, qué puede salir mal con cada alternativa y cuánto costaría.</p>
${ej('Un viaje largo por tramos. Antes de cada tramo decidís a dónde ir, pensás qué puede fallar con cada opción (un paro de micros, la lluvia), elegís, viajás y planificás el tramo siguiente.')}
${fig('modelo-a2-espiral.png', 'Diagrama de cuatro cuadrantes con una espiral que crece desde el centro', 'Modelo espiral.')}
<p>Cada vuelta recorre <b>cuatro cuadrantes</b>, en este orden (en el diagrama, siguiendo las agujas del reloj desde arriba a la izquierda):</p>
${tabla(['Cuadrante', 'Qué se hace'], [
  ['1. <b>Determinar objetivos</b>', 'Se fijan los objetivos, las alternativas y las restricciones.'],
  ['2. <b>Análisis del riesgo</b>', 'Se evalúa qué puede salir mal con cada alternativa.'],
  ['3. <b>Desarrollar y probar</b>', 'Se construye y se prueba lo elegido.'],
  ['4. <b>Planificación</b>', 'Se planifica la vuelta siguiente.']
])}
<p>¿Por qué pasar varias veces por análisis, diseño, implementación y pruebas? Por tres razones:</p>
<ol>
<li>Para <b>eliminar riesgos</b>.</li>
<li>Para tener una <b>versión parcial</b> que mostrarle al cliente y recibir su <b>retroalimentación</b>.</li>
<li>Para <b>no integrar todo el código de una sola vez</b>, como hace la cascada.</li>
</ol>
<p>Así el espiral puede responder a <b>cambios en los requisitos en cualquier etapa</b>. Y como el riesgo manda en las decisiones, mantiene acotados los <b>costos y la duración</b>.</p>
${pensa('¿En qué se diferencia una vuelta del espiral de «volver a la etapa anterior» en la cascada?', 'En la cascada, volver atrás es una corrección que no estaba prevista. En el espiral, repetir es el plan: cada vuelta se planifica con un objetivo y con el análisis de riesgo de las alternativas antes de desarrollar.')}
<p>El dibujo del espiral también se lee por sus <b>dimensiones</b>:</p>
${tabla(['Dimensión', 'Qué representa'], [
  ['<b>Radial</b> (qué tan lejos del centro)', 'Los <b>costos acumulados</b>'],
  ['<b>Angular</b> (cuánto gira)', 'El <b>progreso</b> de cada etapa'],
  ['<b>Ciclos internos</b>', 'Análisis y prototipado'],
  ['<b>Ciclos externos</b>', 'El modelo clásico (cascada)']
])}
${ojo('Radial = <b>costo</b>; angular = <b>progreso</b>: es fácil darlos vuelta. Y no alcanza con decir que el espiral «repite la cascada»: lo que lo distingue es que cada vuelta se planifica con el <b>análisis de riesgo</b>.')}
<p>Algo en común: la cascada, el espiral y el prototipado evolutivo incluyen todos una <b>fase de análisis de los requerimientos del sistema</b>.</p>
<h3>Prototipos vs. espiral</h3>
${tabla(['', 'Prototipos', 'Espiral'], [
  ['Qué guía cada vuelta', 'Los comentarios del cliente', 'El análisis de riesgo'],
  ['Cuándo conviene', 'El cliente no sabe bien qué quiere, o hay dudas técnicas', 'Riesgo alto o requisitos que van a cambiar'],
  ['Riesgo o límite', 'Que el cliente no quiera involucrarse', 'El material no le marca uno'],
  ['Ejemplo', 'Un club que quiere una app para los socios y no sabe qué pantallas necesita', 'El sistema de una distribuidora de energía que una nueva regulación va a modificar']
])}
${pensa('Dá un ejemplo de proyecto en el que elegirías espiral y no prototipos.', 'Uno en el que el cliente sabe bien qué quiere, pero el proyecto es grande y un error sería caro. Además, se sabe que los requisitos van a cambiar (por ejemplo, por una norma nueva). Ahí hay que administrar el riesgo, no descubrir los requisitos.')}
${fuera('Suele decirse que el espiral es más complejo de gestionar que la cascada; eso no aparece en el material.')}
${extra(`<p><b>Nombres:</b> el sitio B llama a este modelo <em>construcción de prototipo</em>, y el ciclo de cinco pasos de arriba es el suyo. La tesis LEL describe la variante <em>prototipado evolutivo</em>.</p>
<p><b>Etapas del prototipado evolutivo</b> (tesis LEL): análisis de requerimientos del sistema → análisis de requerimientos del software → diseño, desarrollo e implementación del prototipo → prueba del prototipo → refinamiento iterativo → refinamiento de las especificaciones → diseño e implementación del sistema final → operación y mantenimiento.</p>
<p><b>Quién dice qué sobre el espiral:</b> que cada ciclo se planifica según un objetivo y el análisis de riesgo, que responde a cambios en cualquier etapa y que acota costos y duración lo dice el sitio A. Las tres razones para repetir el ciclo son del sitio B. El año 1988, las dimensiones (radial, angular, ciclos internos y externos) y el detalle de cómo empieza cada ciclo (objetivos, alternativas y restricciones) son de la tesis LEL, igual que la observación de que todos los ciclos de vida incluyen una fase de análisis de requerimientos.</p>
<p><b>Orden de los cuadrantes:</b> los diagramas no tienen flechas; el orden lo da el resumen de cátedra. En los dos diagramas los cuadrantes aparecen en ese orden siguiendo las agujas del reloj.</p>`)}
`,
      mem: ['Iterativo = repetir el ciclo y corregir sobre la marcha.', 'Prototipos = el cliente no sabe qué quiere (o hay dudas técnicas). Riesgo: que no se involucre.', 'Ciclo de prototipo: comunicación → plan rápido → diseño rápido → construcción → entrega y retroalimentación.', 'Espiral = Boehm 1988 = el riesgo manda. Objetivos → riesgo → desarrollar y probar → planificación.', 'Radial = costo acumulado · angular = progreso · internos = análisis y prototipado · externos = clásico.'],
      src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2 (pág. 14-15); Resumen de cátedra',
      chk: [
        { id: 'mod2-c1', t: 's', q: '¿Qué tiene un rol central en las decisiones del modelo espiral?',
          o: ['El análisis de riesgo', 'La reutilización de componentes', 'La especificación matemática', 'El cierre total de cada etapa'],
          w: 'El espiral planifica cada ciclo según un objetivo y el análisis de riesgo de las alternativas; el riesgo guía las decisiones.',
          n: [null, 'Es la idea del modelo orientado a la reutilización.', 'Es la base de la transformación formal.', 'Eso se asocia a la cascada, y ni siquiera ella lo cumple en la práctica.'],
          src: 'Capturas de clase, sitio A' },
        { id: 'mod2-c2', t: 'ord', q: 'Ordená los cuadrantes que recorre cada vuelta del modelo espiral.',
          o: ['Determinar objetivos', 'Análisis del riesgo', 'Desarrollar y probar', 'Planificación'],
          w: 'Cada vuelta va de determinar objetivos al análisis del riesgo, después a desarrollar y probar, y por último a la planificación. En los diagramas es el sentido de las agujas del reloj, desde arriba a la izquierda.',
          src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
        { id: 'mod2-c3', t: 'caso', q: 'Una dietética quiere «algo para vender por internet», pero no sabe qué pantallas ni qué datos necesita. Dice que cuando vea algo concreto va a saber si le sirve. ¿Qué modelo conviene?',
          o: ['Prototipos', 'Cascada', 'Transformación formal', 'Orientado a la reutilización'],
          w: 'El cliente tiene objetivos generales pero no los detalles: un prototipo rápido permite refinar los requisitos con su retroalimentación.',
          n: [null, 'La cascada necesita requisitos claros desde el comienzo, y acá no los hay.', 'Requiere una especificación formal precisa, justo lo que el cliente no puede dar.', 'Nada indica que haya componentes existentes para aprovechar.'],
          src: 'Capturas de clase (sitios A y B); Resumen de cátedra' }
      ] },

    /* ───────────── Lección 3 ───────────── */
    { id: 'mod3',
      t: 'Transformación formal, reutilización y cómo elegir un modelo',
      min: 6,
      pp: 'La <b>transformación formal</b> es un modelo que describe el sistema con una especificación matemática y la transforma, paso a paso, en el programa; el modelo <b>orientado a la reutilización</b> organiza el desarrollo alrededor de las piezas de software que se pueden volver a usar. Para elegir entre todos los modelos, se mira qué rasgo tiene el proyecto.',
      obj: ['Explicar la idea central de la transformación formal y de la reutilización.', 'Reconocer las partes de sus diagramas: transformaciones, registro formal, repositorio.', 'Elegir un modelo a partir de los rasgos de un proyecto y justificarlo.'],
      html: `
<h3>Transformación formal</h3>
${def('<p><b>La transformación formal es</b> un modelo que parte de una <b>especificación formal</b> del sistema y le aplica una serie de <b>transformaciones</b> hasta obtener el programa.</p><p>Una <b>especificación formal</b> es una descripción de lo que tiene que hacer el sistema escrita con <b>notación matemática</b>: precisa, sin lugar a dobles lecturas.</p>')}
${ej('El software que maneja las barreras de un paso a nivel. Ahí un error no se tolera: se escribe con precisión matemática qué tiene que hacer (bajar las barreras antes de que pase el tren) y el programa se deriva de esa especificación paso a paso, dejando registro de cada paso.')}
${fig('modelo-b4-transformacion-formal.png', 'Diagrama de transformación formal: requisitos, especificación formal, transformaciones numeradas, prueba y sistema entregado', 'Modelo de transformación formal. El diagrama original está en inglés.')}
<p>El diagrama se lee así:</p>
<ol>
<li>Se parte de los <b>requisitos del sistema</b>, que a veces son informales o incompletos.</li>
<li>Se escribe la <b>especificación formal</b>; se compara con los requisitos y se corrige si hace falta.</li>
<li>Se aplican <b>transformaciones</b> sucesivas (1, 2… N).</li>
<li>El resultado se <b>prueba</b> (test) y se obtiene el <b>sistema entregado</b>.</li>
</ol>
<p>Arriba hay un <b>registro formal de desarrollo</b> (<em>formal development record</em>): guarda la secuencia de transformaciones <b>y su justificación</b>, es decir, por qué se hizo cada una.</p>
${pensa('¿Por qué la transformación formal no sirve para un cliente que todavía no sabe qué quiere?', 'Porque arranca de una especificación matemática, y para escribirla hay que saber qué tiene que hacer el sistema. Los requisitos de partida pueden ser informales o incompletos, pero no inexistentes. Si el cliente no sabe qué quiere, no hay nada que especificar: ahí conviene un prototipo.')}
<h3>Orientado a la reutilización</h3>
${def('<p><b>El modelo orientado a la reutilización es</b> el que organiza el desarrollo alrededor de lo <b>reutilizable</b>: define qué <b>roles</b> participan en identificar qué partes del software se pueden volver a usar. Cada rol define esas partes según las <b>actividades</b> que hace en el proceso.</p>')}
${ej('Un estudio que ya hizo varios sistemas de inscripción para colegios tiene el registro de alumnos y el cobro de cuotas probados. Para el colegio siguiente no empieza de cero: toma esas piezas de su repositorio y construye solo lo nuevo.')}
${fig('modelo-b5-orientado-a-reutilizacion.png', 'Diagrama del modelo orientado a la reutilización con un repositorio central y métodos de reuso a los costados', 'Modelo orientado a la reutilización.')}
<p>Lo que muestra el diagrama:</p>
<ul>
<li><b>En el centro, un repositorio:</b> una base de datos con un <b>catálogo</b> de lo reutilizable y los métodos para acceder a él y administrarlo.</li>
<li><b>A los costados:</b> los <b>métodos para reuso</b> de lo que ya existe y los <b>métodos para nuevo reuso</b>, cada uno conectado al repositorio con herramientas, métodos y tecnologías.</li>
<li><b>Abajo, las medidas de reuso:</b> preguntas de quienes usan la metodología: ¿hay componentes existentes?, ¿hay una arquitectura similar?, ¿la funcionalidad es compatible?, ¿existe el reuso?</li>
</ul>
${pensa('¿Para qué sirve hacerse esas «medidas de reuso» antes de empezar un sistema nuevo?', 'Para ver si hay algo que aprovechar: si ya existen componentes, una arquitectura parecida o funcionalidad compatible, se toma del repositorio en lugar de construir todo de cero.')}
${fuera('En el diagrama se habla de «ventajas existentes» y «nuevas ventajas»: muy probablemente es una mala traducción del inglés <em>assets</em> (activos, piezas reutilizables).')}
<h3>Cómo elegir un modelo</h3>
<p>Como no hay un modelo correcto para todo, lo que se evalúa es saber <b>leer el proyecto</b>: encontrar el rasgo que decide y elegir el modelo que lo resuelve.</p>
${tabla(['Si el proyecto…', 'Conviene', 'Por qué', 'Ejemplo'], [
  ['Tiene requisitos claros y estables', '<b>Cascada</b>', 'Se puede avanzar etapa por etapa', 'Las multas de una biblioteca con un reglamento fijo'],
  ['Tiene un cliente que no sabe bien qué quiere, o dudas técnicas', '<b>Prototipos</b>', 'El prototipo ayuda a descubrir los requisitos', 'Un club que quiere una app para los socios y no sabe qué pantallas necesita'],
  ['Tiene riesgo alto o requisitos que van a cambiar', '<b>Espiral</b>', 'Cada vuelta analiza el riesgo y admite cambios', 'Una distribuidora de energía con una regulación nueva en camino'],
  ['Necesita precisión formal', '<b>Transformación formal</b>', 'El programa sale de transformar la especificación', 'Las barreras de un paso a nivel'],
  ['Tiene piezas existentes para aprovechar', '<b>Orientado a la reutilización</b>', 'Se apoya en un repositorio de lo reutilizable', 'Otro sistema de inscripción para colegios']
])}
${parcial('Nombrá el rasgo del caso que decide («el cliente no sabe qué quiere», «el riesgo es alto»), después el modelo, y cerrá con el porqué. Ejemplo: «Como los requisitos cambian y el riesgo es alto, conviene el espiral, porque en cada vuelta analiza el riesgo de las alternativas antes de desarrollar».')}
${pensa('Un proyecto tiene riesgo alto y, además, el cliente no sabe bien qué quiere. ¿Cómo argumentarías la elección?', 'Nombrando los dos rasgos y mostrando qué modelo cubre ambos: el espiral analiza el riesgo en cada vuelta y sus ciclos internos son de análisis y prototipado, así que también deja mostrarle versiones parciales al cliente. Lo que se evalúa es la justificación desde los rasgos del caso.')}
${ojo('Prototipos y espiral son <b>iterativos</b>, como los ágiles. Los ágiles aparecen como respuesta a la rigidez de la <b>cascada</b>, no de los modelos iterativos.')}
${extra(`<p><b>De qué fuente salen:</b> transformación formal y reutilización aparecen <b>solo en el sitio B</b>, que presenta los cinco modelos, y con poca explicación. El sitio A presenta solo tres: cascada, espiral y prototipos. Por eso del material no sale mucho más que la idea central de estos dos.</p>
<p>La nota del registro formal de desarrollo dice, en inglés: <em>sequence of transformations plus rationale for them</em> (la secuencia de transformaciones más su justificación).</p>`)}
`,
      mem: ['Transformación formal = especificación matemática → transformaciones → prueba → programa.', 'Registro formal de desarrollo = secuencia de transformaciones + su justificación.', 'Reutilización = roles que identifican lo reutilizable + repositorio con catálogo.', 'Claros y estables → cascada · no sabe qué quiere → prototipos · riesgo y cambio → espiral · precisión → formal · piezas existentes → reutilización.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra',
      chk: [
        { id: 'mod3-c1', t: 's', q: '¿En qué se basa el modelo de transformación formal?',
          o: ['En una especificación matemática que se convierte, paso a paso, en programa','En roles que identifican los elementos reutilizables', 'En ciclos que se planifican según el análisis de riesgo', 'En un prototipo rápido que se refina con el cliente'],
          w: 'Parte de una especificación formal con notación matemática y la transforma en una serie de pasos hasta obtener el programa.',
          n: [null, 'Es el modelo orientado a la reutilización.', 'Es el modelo espiral.', 'Es el modelo de prototipos.'],
          src: 'Capturas de clase, sitio B' },
        { id: 'mod3-c2', t: 's', q: 'En el diagrama del modelo orientado a la reutilización, ¿qué concentra los elementos reutilizables?',
          o: ['Un repositorio con catálogo y base de datos', 'Un registro formal de las transformaciones', 'Un prototipo que crece hasta ser el sistema', 'El cuadrante de análisis del riesgo'],
          w: 'En el centro del diagrama está el repositorio: base de datos con catálogo y métodos para acceder a él y administrarlo.',
          n: [null, 'Pertenece al diagrama de transformación formal.', 'Es el prototipado evolutivo.', 'Es un cuadrante del espiral.'],
          src: 'Capturas de clase, sitio B' },
        { id: 'mod3-c3', t: 'vf', q: 'La transformación formal sirve para un cliente que todavía no sabe qué quiere.',
          o: ['Falso: para escribir la especificación formal hay que saber qué hace el sistema', 'Verdadero: la especificación formal se va corrigiendo con el cliente', 'Falso: la transformación formal no parte de los requisitos'],
          w: 'La transformación formal arranca de una especificación matemática, y para escribirla hay que saber qué tiene que hacer el sistema. Si el cliente no sabe qué quiere, conviene un prototipo.',
          n: [null, 'La especificación se compara con los requisitos y se corrige, pero no sirve para descubrirlos: si el cliente no sabe qué quiere, no hay nada que especificar.', 'Sí parte de los requisitos del sistema, aunque a veces sean informales o incompletos. El problema es que acá no hay requisitos.'],
          src: 'Capturas de clase, sitio B; Resumen de cátedra' }
      ] }
  ],

  preguntas: [
    /* ── mod1 ── */
    { id: 'mod-01', l: 'mod1', t: 's', dif: 1, q: '¿Qué es un modelo de proceso (o paradigma de desarrollo) de software?',
      o: ['Una forma de organizar las etapas del desarrollo', 'Un lenguaje para escribir la especificación', 'Una técnica para relevar requisitos del cliente', 'Un diagrama de cómo fluyen los datos'],
      w: 'Los modelos de proceso organizan las etapas del desarrollo (análisis, diseño, codificación, pruebas, mantenimiento) desde distintos enfoques.',
      n: [null, 'La notación matemática es parte de un modelo puntual (transformación formal), no lo que define a todos.', 'Relevar requisitos es una actividad de la ingeniería de requerimientos.', 'Eso es un DFD (tema 5).'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-02', l: 'mod1', t: 'vf', dif: 2, q: 'Hay un modelo de proceso que es el correcto para todos los proyectos.',
      o: ['Falso: no hay uno correcto para todo; se elige según el proyecto', 'Verdadero: el espiral, porque supera los límites de la cascada', 'Verdadero: la cascada, porque es el modelo clásico y probado'],
      w: 'No hay un modelo correcto para todos los propósitos, aunque usar uno apropiado ayuda a controlar el proyecto. Cada modelo maneja distinto el riesgo y el cambio.',
      n: [null, 'El espiral se propuso para superar a la cascada, pero no se presenta como universal.', 'Que sea el clásico no lo hace adecuado para todo; el material marca que es poco flexible.'],
      src: 'Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-03', l: 'mod1', t: 'caso', dif: 2, q: 'Un equipo trabaja en cascada y, ya en la codificación, descubre que un requisito estaba mal entendido. ¿Qué debilidad del modelo queda en evidencia?',
      o: ['Es poco flexible: corregir obliga a volver e iterar etapas ya hechas', 'Depende de que el cliente quiera involucrarse en cada iteración', 'Exige escribir antes una especificación con notación matemática', 'Necesita un repositorio de componentes para poder corregir'],
      w: 'El material dice que la cascada es poco flexible y que eso obliga a hacer sucesivas iteraciones para llegar a una solución satisfactoria: un error de requisitos detectado tarde obliga a rehacer lo que dependía de él.',
      n: [null, 'Es el riesgo que el material marca para el modelo de prototipos.', 'Es la base de la transformación formal, no un rasgo de la cascada.', 'El repositorio es parte del modelo orientado a la reutilización.'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-04', l: 'mod1', t: 'ord', dif: 1, q: 'Ordená las etapas generales del modelo en cascada, de la primera a la última.',
      o: ['Requerimientos', 'Diseño', 'Codificación', 'Pruebas', 'Mantenimiento'],
      w: 'Es la secuencia general que resume la cátedra. Cada fuente le pone nombres y cortes un poco distintos (por ejemplo, separa requerimientos del sistema y del software), pero el orden es el mismo.',
      src: 'Resumen de cátedra; Capturas de clase (sitios A y B)' },
    { id: 'mod-05', l: 'mod1', t: 'caso', dif: 3, q: 'Un municipio necesita un sistema para liquidar una tasa cuyo cálculo está fijado por ordenanza. Los requisitos están claros desde el principio y no se espera que cambien. ¿Qué modelo se ajusta mejor?',
      o: ['Cascada', 'Prototipos', 'Espiral', 'Orientado a la reutilización'],
      w: 'Con requisitos claros y estables se puede avanzar etapa por etapa, que es lo que propone la cascada.',
      n: [null, 'Los prototipos sirven cuando el cliente no sabe bien qué quiere; acá sí lo sabe.', 'El espiral apunta a riesgo alto o requisitos cambiantes, que no es el caso.', 'Nada indica que haya componentes existentes para aprovechar.'],
      src: 'Resumen de cátedra' },
    { id: 'mod-06', l: 'mod1', t: 'vf', dif: 2, q: 'En la práctica, las etapas de la cascada se ejecutan en una secuencia estricta: cada una termina del todo antes de que empiece la siguiente.',
      o: ['Falso: suele ser poco práctico terminar una etapa antes de iniciar otra', 'Verdadero: si no fuera así, el modelo dejaría de ser lineal secuencial', 'Verdadero: por eso el modelo no permite volver a una etapa anterior'],
      w: 'El material aclara que en la realidad las etapas no se ejecutan en secuencia estricta, porque suele ser poco práctico completar una antes de comenzar la otra. La cascada «pura» casi no existe.',
      n: [null, '«Lineal secuencial» describe el orden de las fases, no obliga a cerrarlas del todo.', 'La cascada sí permite volver a la etapa anterior.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-07', l: 'mod1', t: 'img', dif: 2, img: 'modelo-a1-cascada.png',
      alt: 'Captura de un sitio web: texto introductorio y un diagrama de seis etapas encadenadas en escalera, con flechas punteadas en la parte inferior',
      q: 'En el diagrama de esta captura, ¿qué indican las flechas punteadas que vuelven desde las etapas de abajo?',
      o: ['Que se puede volver a etapas anteriores', 'Que cada etapa repite un análisis de riesgo', 'Que el prototipo se le entrega al cliente', 'Que todas las etapas corren en paralelo'],
      w: 'Es el modelo en cascada: las flechas de retorno muestran que se puede volver a etapas anteriores.',
      n: [null, 'El análisis de riesgo en cada vuelta es propio del espiral.', 'La entrega del prototipo es parte del modelo de prototipos.', 'Las etapas están encadenadas una tras otra, no en paralelo.'],
      src: 'Capturas de clase, sitio A; Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-08', l: 'mod1', t: 'img', dif: 1, img: 'modelo-b1-cascada.png',
      alt: 'Captura de un sitio con fondo negro: texto introductorio y un diagrama colorido de etapas que bajan en escalones',
      q: 'Según el texto de esta captura, ¿qué otro nombre recibe el modelo que muestra? ¿Y en qué tipo de proyecto conviene?',
      o: ['Lineal secuencial; requisitos claros y estables', 'Lineal secuencial; requisitos que van a cambiar', 'Prototipado evolutivo; requisitos claros y estables', 'Ciclo iterativo; proyectos de riesgo alto'],
      w: 'Es el modelo clásico (cascada), también llamado lineal secuencial. Conviene cuando los requisitos son claros y estables.',
      n: [null, 'El nombre es correcto, pero con requisitos cambiantes la cascada es poco flexible: ahí conviene el espiral.', 'El prototipado evolutivo es una variante de prototipos, no otro nombre de la cascada.', 'El texto no le da ese nombre, y para riesgo alto conviene el espiral.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-09', l: 'mod2', t: 's', dif: 1, q: '¿Qué tienen en común la cascada, el espiral y el prototipado evolutivo?',
      o: ['Todos incluyen una fase de análisis de requerimientos', 'Todos fueron propuestos por Boehm entre 1981 y 1988', 'Todos se basan en el análisis de riesgo de alternativas', 'Todos parten de un prototipo de funcionalidad reducida'],
      w: 'La cascada, el espiral y el prototipado evolutivo incluyen todos una fase de análisis de los requerimientos del sistema.',
      n: [null, 'La cascada original es de Royce (1970); Boehm la refinó y propuso el espiral.', 'El análisis de riesgo es el rasgo propio del espiral.', 'Partir de un prototipo es propio del prototipado evolutivo.'],
      src: 'Tesis LEL, cap. 2 (pág. 15)' },
    { id: 'mod-33', l: 'mod1', t: 'caso', dif: 3, q: 'Un equipo elige la cascada para la app de una rotisería. El dueño avisa: «Todavía no sé bien cómo quiero que funcione, lo vamos viendo». ¿Qué es lo más probable que pase?',
      o: ['Habrá que volver muchas veces a etapas ya cerradas', 'El proyecto saldrá más barato por planificarse al inicio', 'El dueño verá versiones del sistema desde el primer mes', 'Los cambios no costarán nada, porque se puede volver atrás'],
      w: 'La cascada necesita requisitos claros al empezar. Si el cliente los va descubriendo, cada cambio obliga a volver a etapas cerradas: es la poca flexibilidad que le marca el material. Ahí convenía un prototipo.',
      n: [null, 'Planificar al inicio sirve si los requisitos se conocen; acá no, y los cambios encarecen.', 'Mostrar versiones parciales es propio de prototipos o espiral, no de la cascada.', 'Volver atrás es posible, pero cada vuelta obliga a rehacer etapas: por eso el material la llama poco flexible.'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-41', l: 'mod1', t: 's', dif: 2, q: '¿Por qué no hay un modelo de proceso correcto para todo?',
      o: ['Porque cada modelo maneja distinto el riesgo y el cambio', 'Porque todavía no se probó cuál de ellos es el mejor', 'Porque depende del tamaño del equipo de desarrollo', 'Porque el modelo lo elige siempre el cliente del sistema'],
      w: 'Cada modelo organiza las etapas de otra forma y administra distinto el riesgo y el cambio; como los proyectos difieren en eso, el modelo se elige según el proyecto.',
      n: [null, 'El material no plantea que falte probarlo: dice que la elección depende del proyecto.', 'El material no relaciona la elección con el tamaño del equipo, sino con el riesgo y el cambio.', 'El material no dice quién elige; dice que se elige según el proyecto.'],
      src: 'Tesis LEL, cap. 2 (pág. 14); Resumen de cátedra' },
    { id: 'mod-43', l: 'mod1', t: 'm', dif: 2, q: 'Marcá todas las debilidades del modelo en cascada.',
      o: ['Es poco flexible y obliga a sucesivas iteraciones', 'En la práctica sus etapas no van en secuencia estricta', 'Pide integrar una base de código grande toda a la vez', 'Depende de que el cliente quiera involucrarse', 'Exige especificar el sistema en notación matemática'],
      c: [0, 1, 2],
      w: 'Las tres son límites de la cascada: es poco flexible, en la práctica sus etapas no van en secuencia estricta e integra todo el código de una vez (algo que el espiral evita al pasar varias veces por las etapas).',
      n: [null, null, null, 'Es el riesgo del modelo de prototipos.', 'Es la base de la transformación formal.'],
      src: 'Capturas de clase (sitios A y B)' },

    /* ── mod2 ── */
    { id: 'mod-10', l: 'mod2', t: 's', dif: 2, q: '¿En qué se diferencia la forma de planificar del espiral respecto de la cascada?',
      o: ['El espiral planifica cada ciclo según un objetivo y el riesgo', 'El espiral fija todas las etapas al inicio y no las revisa', 'El espiral planifica según los componentes del repositorio', 'El espiral planifica transformando una especificación formal'],
      w: 'A diferencia de la cascada, que sigue una secuencia de etapas, el espiral planifica cada ciclo en función de un objetivo específico y del análisis de riesgo de las alternativas para alcanzarlo.',
      n: [null, 'Eso se parece más a la cascada; el espiral se presenta justamente al contrario.', 'El repositorio es parte del modelo orientado a la reutilización.', 'Es la base de la transformación formal.'],
      src: 'Capturas de clase, sitio A' },
    { id: 'mod-11', l: 'mod2', t: 's', dif: 1, q: 'En el modelo espiral, ¿qué representa la dimensión radial (cuánto se aleja la curva del centro)?',
      o: ['Los costos acumulados', 'El progreso de cada etapa', 'Los riesgos ya eliminados', 'La cantidad de prototipos'],
      w: 'La dimensión radial son los costos acumulados; la angular, el progreso realizado.',
      n: [null, 'Eso lo representa la dimensión angular.', 'Ninguna dimensión del espiral representa los riesgos eliminados.', 'No es una dimensión del espiral.'],
      src: 'Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-12', l: 'mod2', t: 'vf', dif: 1, q: 'En el modelo espiral, los ciclos internos corresponden al modelo clásico y los externos, al análisis y prototipado.',
      o: ['Falso: es al revés; los internos son análisis y prototipado', 'Verdadero: se empieza por la cascada y se termina prototipando', 'Falso: todos los ciclos son iguales y repiten la cascada'],
      w: 'Los ciclos internos representan análisis y prototipado, y los externos, el modelo clásico.',
      n: [null, 'Invierte los dos tipos de ciclo.', 'Los ciclos internos y los externos tienen contenidos distintos.'],
      src: 'Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-13', l: 'mod2', t: 'caso', dif: 3, q: 'Una empresa de logística sabe bien qué sistema necesita, pero el proyecto es grande y un error sería muy costoso. Además, se sabe que los requisitos van a cambiar a mitad del proyecto por nuevas normas. ¿Qué modelo conviene?',
      o: ['Espiral', 'Cascada', 'Prototipos', 'Transformación formal'],
      w: 'Riesgo alto y requisitos cambiantes: el espiral planifica cada ciclo con el análisis de riesgo de las alternativas y responde a cambios en cualquier etapa, acotando costos y duración.',
      n: [null, 'Es poco flexible frente a requisitos que cambian.', 'El cliente sabe qué necesita y no hay dudas técnicas que despejar: lo central es el riesgo y el cambio.', 'No hay una especificación matemática; el foco está en el riesgo y el cambio.'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-14', l: 'mod2', t: 'caso', dif: 3, q: 'El cliente tiene claro el objetivo general de su sistema de turnos, pero el equipo no está seguro de que el algoritmo de asignación vaya a ser eficaz. ¿Qué modelo conviene para despejar esa duda?',
      o: ['Construcción de prototipo', 'Cascada', 'Transformación formal', 'Orientado a la reutilización'],
      w: 'El material indica el prototipo también cuando el responsable del desarrollo duda de la eficacia de un algoritmo: se construye rápido una versión para probarlo antes de comprometer todo el desarrollo.',
      n: [null, 'La cascada no da una forma de despejar la duda antes de construir todo.', 'Exige especificar todo en notación matemática; no sirve para probar rápido si el algoritmo funciona.', 'Nada indica que haya componentes previos para reutilizar.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-15', l: 'mod2', t: 'caso', dif: 3, q: 'Se arma un prototipo para un estudio contable, pero los socios no tienen tiempo de revisarlo ni de dar opiniones. ¿Qué problema aparece?',
      o: ['Falta la retroalimentación que el modelo necesita', 'Se pierde el análisis de riesgo que guía cada ciclo', 'Falta la especificación formal para transformarla', 'No hay componentes en el repositorio para reutilizar'],
      w: 'El modelo de prototipos itera según la retroalimentación del cliente; el material marca como riesgo justamente que el cliente no quiera involucrarse.',
      n: [null, 'El análisis de riesgo es el eje del espiral, no del prototipo.', 'La especificación formal es del modelo de transformación formal.', 'El repositorio es del modelo orientado a la reutilización.'],
      src: 'Capturas de clase, sitio A' },
    { id: 'mod-16', l: 'mod2', t: 'm', dif: 2, q: 'Marcá todas las razones por las que el modelo espiral pasa más de una vez por análisis, diseño, implementación y pruebas.',
      o: ['Eliminar los riesgos', 'Mostrarle al cliente una versión parcial y recibir retroalimentación', 'No integrar una base de código grande toda a la vez', 'Obtener el programa por transformaciones matemáticas', 'Reutilizar elementos guardados en un catálogo'],
      c: [0, 1, 2],
      w: 'El material nombra tres razones: eliminar riesgos, mostrar una versión parcial para obtener retroalimentación y evitar la integración de todo el código de una vez, como pide la cascada.',
      n: [null, null, null, 'Es la idea de la transformación formal.', 'Es la idea del modelo orientado a la reutilización.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-17', l: 'mod2', t: 'ord', dif: 1, q: 'Ordená el ciclo del modelo de construcción de prototipo, empezando por la comunicación con el cliente.',
      o: ['Comunicación', 'Plan rápido', 'Modelado / diseño rápido', 'Construcción del prototipo', 'Desarrollo, entrega y retroalimentación'],
      w: 'Después de la entrega y la retroalimentación, el ciclo vuelve a la comunicación con el cliente.',
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-18', l: 'mod2', t: 'vf', dif: 2, q: 'El modelo de prototipos elimina el riesgo del proyecto, porque el cliente ve algo concreto antes de que se construya el sistema.',
      o: ['Falso: reduce el riesgo de cambios tardíos, pero tiene uno propio', 'Verdadero: con el prototipo ya no pueden aparecer cambios', 'Falso: el prototipo no reduce ningún riesgo del proyecto'],
      w: 'El prototipo reduce el riesgo de cambios en las etapas avanzadas, pero el material marca un riesgo propio: que el cliente no quiera involucrarse y no dé la retroalimentación que el modelo necesita.',
      n: [null, 'Los cambios siguen apareciendo: el modelo itera justamente para incorporarlos.', 'Sí reduce uno: el de cambios en etapas avanzadas, porque los malentendidos aparecen temprano.'],
      src: 'Capturas de clase, sitio A' },
    { id: 'mod-19', l: 'mod2', t: 's', dif: 2, q: 'En el prototipado evolutivo, ¿qué pasa con el prototipo?',
      o: ['Crece por refinamientos hasta llegar al sistema final', 'Se construye una sola vez y ya no se modifica', 'Se transforma en programa con notación matemática', 'Se guarda en el repositorio para otros proyectos'],
      w: 'Es una versión temprana con funcionalidad reducida que se va ampliando por refinamientos sucesivos de las especificaciones hasta ser el sistema final.',
      n: [null, 'El prototipo pasa por refinamientos sucesivos: evoluciona, no queda fijo.', 'Eso describe la transformación formal.', 'Eso describe el modelo orientado a la reutilización.'],
      src: 'Tesis LEL, cap. 2 (pág. 15)' },
    { id: 'mod-20', l: 'mod2', t: 'img', dif: 1, img: 'modelo-a2-espiral.png',
      alt: 'Captura de un sitio web: un diagrama dividido en cuatro cuadrantes rotulados, con una línea curva que se abre desde el centro',
      q: 'En el modelo de esta captura, ¿qué cuadrante viene después de «Análisis del riesgo» en cada vuelta?',
      o: ['Desarrollar y probar', 'Planificación', 'Determinar objetivos', 'Integrar el sistema'],
      w: 'Es el espiral: cada vuelta va de determinar objetivos a análisis del riesgo, luego desarrollar y probar, y por último planificación (en el diagrama, siguiendo las agujas del reloj).',
      n: [null, 'Planificación cierra la vuelta, después de desarrollar y probar.', 'Determinar objetivos abre la vuelta, antes del análisis del riesgo.', 'No es uno de los cuatro cuadrantes del diagrama.'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-21', l: 'mod2', t: 'img', dif: 2, img: 'modelo-a3-prototipos.png',
      alt: 'Captura de un sitio web: texto y un boceto dibujado a mano de una pantalla de reproductor, con notas al costado',
      q: 'La figura de esta captura es un boceto a mano de una pantalla. Según el texto que la acompaña, ¿para qué se usa algo así en este modelo?',
      o: ['Para refinar los requisitos con la opinión del cliente', 'Para registrar la secuencia formal de transformaciones', 'Para catalogar componentes que se van a reutilizar', 'Para medir el costo acumulado de cada vuelta'],
      w: 'Es el modelo de prototipos: se crea un prototipo rápido y se itera sobre él según la retroalimentación del cliente.',
      n: [null, 'Es el registro formal de desarrollo de la transformación formal.', 'Es propio del modelo orientado a la reutilización.', 'El costo acumulado es la dimensión radial del espiral.'],
      src: 'Capturas de clase, sitio A' },
    { id: 'mod-22', l: 'mod2', t: 'img', dif: 2, img: 'modelo-b3-espiral.png',
      alt: 'Captura de un sitio con fondo negro: texto y un diagrama de cuatro cuadrantes de colores atravesados por una línea curva',
      q: 'Según el texto de esta captura, ¿qué evita el modelo mostrado, a diferencia de la cascada?',
      o: ['Integrar una gran base de código toda a la vez', 'Mostrarle al cliente una versión parcial', 'Pasar más de una vez por análisis y diseño', 'Analizar los riesgos al empezar cada ciclo'],
      w: 'Es el espiral: una de sus razones para repetir el ciclo es evitar integrar una gran base de código de una vez, como pide la cascada.',
      n: [null, 'Mostrar una versión parcial es algo que el espiral busca hacer, no evitar.', 'Repetir el ciclo es justamente lo que propone.', 'Eliminar riesgos es otra de sus razones, no algo que evite.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-32', l: 'mod2', t: 'img', dif: 2, img: 'modelo-b2-construccion-de-prototipo.png',
      alt: 'Captura de un sitio con fondo negro: un párrafo de texto y un diagrama de cinco cajas unidas por flechas que forman un círculo',
      q: 'Según el texto de esta captura, ¿en qué situación aparece la necesidad del modelo que muestra?',
      o: ['El cliente da objetivos generales, pero no los requisitos detallados', 'Los requisitos están claros desde el inicio y no van a cambiar', 'Ya existen componentes probados que se pueden aprovechar', 'Se exige derivar el programa de una especificación matemática'],
      w: 'Es la construcción de prototipo: el cliente define objetivos generales pero no los requisitos detallados de entrada, proceso o salida (o el desarrollador tiene dudas técnicas).',
      n: [null, 'Esa situación favorece a la cascada.', 'Eso apunta al modelo orientado a la reutilización.', 'Eso describe la transformación formal.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-34', l: 'mod2', t: 'vf', dif: 3, q: 'Para un proyecto de riesgo alto cuyos requisitos van a cambiar, la cascada alcanza, porque permite volver a la etapa anterior.',
      o: ['Falso: volver atrás no reemplaza analizar el riesgo en cada ciclo', 'Verdadero: volver a la etapa anterior absorbe cualquier cambio', 'Falso: la cascada no permite volver a la etapa anterior'],
      w: 'Volver atrás en la cascada es una corrección costosa, y el modelo es poco flexible. Para riesgo alto y requisitos cambiantes el material recomienda el espiral, que planifica cada vuelta con el análisis de riesgo y responde a cambios en cualquier etapa.',
      n: [null, 'Cada vuelta atrás obliga a rehacer etapas: por eso el material la llama poco flexible.', 'La cascada sí permite volver a la anterior; el problema es que hacerlo es costoso y no analiza el riesgo.'],
      src: 'Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-36', l: 'mod2', t: 'caso', dif: 3, q: 'Un proyecto lleva un año en cascada. Recién al final se junta todo el código y aparecen muchos errores a la vez, difíciles de rastrear. ¿Qué modelo habría evitado mejor este problema?',
      o: ['Espiral, porque construye y prueba versiones parciales', 'Transformación formal, porque no hace falta integrar nada', 'Prototipos, porque el cliente revisa pantallas al principio', 'Reutilización, porque los módulos ya vienen integrados'],
      w: 'Una de las razones que da el material para el espiral es no integrar una base de código grande toda a la vez, como pide la cascada: cada vuelta desarrolla y prueba una versión parcial.',
      n: [null, 'También termina en una etapa de prueba del sistema; el material no dice que evite integrar.', 'El prototipo apunta a descubrir requisitos con el cliente, no al problema de integración.', 'El material no dice que los componentes reutilizados eviten integrar.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-37', l: 'mod2', t: 'caso', dif: 3, q: 'En una vuelta del espiral, el equipo tiene que resolver los pagos en línea y ve dos alternativas: un servicio externo o desarrollarlo desde cero. ¿Qué corresponde hacer antes de desarrollar?',
      o: ['Analizar el riesgo de cada alternativa frente al objetivo', 'Construir las dos y que el cliente elija la que prefiera', 'Escribir la especificación de pagos en notación formal', 'Cerrar el diseño de todo el sistema antes de seguir'],
      w: 'Cada vuelta del espiral empieza por los objetivos, las alternativas y las restricciones, y sigue con el análisis del riesgo de esas alternativas; recién después se desarrolla y se prueba.',
      n: [null, 'Construir las dos antes de evaluarlas es justo lo que el análisis de riesgo busca evitar.', 'Eso es propio de la transformación formal.', 'Cerrar todo el diseño de entrada es la lógica de la cascada.'],
      src: 'Capturas de clase, sitio A; Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-38', l: 'mod2', t: 'caso', dif: 3, q: 'El dueño de una veterinaria prueba el prototipo y pide cambiar el formulario de turnos y sumar un recordatorio. Según el ciclo del modelo de prototipos, ¿qué sigue?',
      o: ['Volver a la comunicación y planificar otra vuelta', 'Pasar directo a codificar el sistema definitivo', 'Analizar el riesgo de las alternativas de diseño', 'Descartar el prototipo y empezar en cascada'],
      w: 'El ciclo es comunicación → plan rápido → diseño rápido → construcción → entrega y retroalimentación, y de ahí vuelve a la comunicación: los pedidos del cliente alimentan la siguiente vuelta.',
      n: [null, 'Todavía hay cambios: el prototipo se sigue refinando con el cliente.', 'El análisis de riesgo es el eje del espiral, no del ciclo de prototipos.', 'El modelo itera sobre el prototipo; el material no dice que haya que cambiar a cascada.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-39', l: 'mod2', t: 's', dif: 2, q: '¿En qué se diferencian prototipos y espiral en lo que guía cada iteración?',
      o: ['Prototipos: la opinión del cliente; espiral: el riesgo', 'Prototipos: el riesgo; espiral: la opinión del cliente', 'En los dos guía una secuencia fijada desde el inicio', 'Prototipos: la especificación; espiral: el repositorio'],
      w: 'Los prototipos se refinan con la retroalimentación del cliente; el espiral planifica cada vuelta con el análisis de riesgo de las alternativas.',
      n: [null, 'Invierte los ejes de los dos modelos.', 'Los dos son iterativos; la secuencia fija es la idea de la cascada.', 'La especificación formal y el repositorio son de otros modelos.'],
      src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
    { id: 'mod-40', l: 'mod2', t: 'vf', dif: 2, q: 'El espiral no tiene nada que ver con la cascada: reemplaza por completo las etapas clásicas.',
      o: ['Falso: repite análisis, diseño, implementación y pruebas en cada vuelta', 'Verdadero: el espiral solo tiene análisis de riesgo, sin etapas clásicas', 'Falso: el espiral es la misma cascada, solo que con otro nombre'],
      w: 'El espiral pasa varias veces por las etapas clásicas: sus ciclos externos corresponden al modelo clásico. Lo nuevo es que cada vuelta se planifica con el análisis de riesgo.',
      n: [null, 'Cada vuelta también tiene el cuadrante de desarrollar y probar.', 'No es la misma: Boehm lo propuso para superar la cascada, y cada vuelta se planifica con el análisis de riesgo.'],
      src: 'Capturas de clase, sitio B; Tesis LEL, cap. 2 (pág. 14)' },

    /* ── mod3 ── */
    { id: 'mod-23', l: 'mod3', t: 'par', dif: 1, q: 'Uní cada modelo con su idea central.',
      o: [['Cascada', 'Etapas en secuencia lineal'], ['Prototipos', 'Versión rápida refinada con el cliente'], ['Espiral', 'Ciclos guiados por el análisis de riesgo'], ['Transformación formal', 'Especificación matemática que se transforma en programa'], ['Orientado a la reutilización', 'Roles que identifican elementos reutilizables']],
      w: 'Cada modelo organiza las etapas con un eje distinto: la secuencia, el cliente, el riesgo, la especificación formal o lo reutilizable.',
      src: 'Capturas de clase (sitios A y B)' },
    { id: 'mod-24', l: 'mod3', t: 's', dif: 1, q: 'En el diagrama de la transformación formal, ¿qué guarda el «registro formal de desarrollo» (<em>formal development record</em>)?',
      o: ['La secuencia de transformaciones y su justificación', 'El catálogo de componentes guardados en el repositorio', 'La opinión del cliente sobre cada prototipo entregado', 'El costo acumulado en cada vuelta del proyecto'],
      w: 'El registro conserva la secuencia de transformaciones aplicadas junto con su justificación («sequence of transformations plus rationale for them»).',
      n: [null, 'El catálogo es parte del modelo orientado a la reutilización.', 'La retroalimentación del cliente es central en prototipos.', 'El costo acumulado es la dimensión radial del espiral.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-25', l: 'mod3', t: 'img', dif: 1, img: 'modelo-b4-transformacion-formal.png',
      alt: 'Captura de un sitio con fondo negro: texto breve y un diagrama de cajas en inglés que termina en un sistema entregado',
      q: 'En el diagrama de esta captura, ¿qué hay entre la especificación del sistema y la etapa de prueba (test)?',
      o: ['Una serie de transformaciones numeradas', 'Un prototipo rápido revisado por el cliente', 'Un análisis de riesgo de las alternativas', 'Un repositorio de componentes existentes'],
      w: 'Es la transformación formal: la especificación pasa por las transformaciones 1, 2… N antes de probarse y entregarse.',
      n: [null, 'Es parte del modelo de prototipos.', 'Es parte del espiral.', 'Es parte del modelo orientado a la reutilización.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-26', l: 'mod3', t: 'img', dif: 1, img: 'modelo-b5-orientado-a-reutilizacion.png',
      alt: 'Captura de un sitio con fondo negro: texto sobre roles y un diagrama con bloques laterales, un bloque central y un grupo de personas abajo',
      q: '¿Qué ocupa el centro del diagrama de esta captura?',
      o: ['Un repositorio con catálogo y base de datos', 'Una especificación escrita con notación formal', 'Cuatro cuadrantes atravesados por una espiral', 'Una escalera de etapas con flechas de retorno'],
      w: 'Es el modelo orientado a la reutilización: el repositorio central (base de datos, catálogo, métodos de acceso y administración) conecta el reuso de lo existente con el nuevo reuso.',
      n: [null, 'Es el punto de partida de la transformación formal.', 'Es el diagrama del espiral.', 'Es el diagrama de la cascada.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-27', l: 'mod3', t: 'vf', dif: 1, q: 'En el modelo orientado a la reutilización, cada rol define los elementos reutilizables según las actividades que realiza.',
      o: ['Verdadero: cada rol aporta según su actividad en el proceso', 'Falso: un único administrador define todos los elementos', 'Falso: los define el cliente cuando revisa el prototipo'],
      w: 'Cada rol que participa en la reutilización define los elementos reutilizables en función de sus actividades.',
      n: [null, 'El material habla de varios roles, no de uno solo.', 'La revisión del prototipo por el cliente es del modelo de prototipos.'],
      src: 'Capturas de clase, sitio B' },
    { id: 'mod-28', l: 'mod3', t: 'caso', dif: 3, q: 'Una empresa ya desarrolló varios sistemas de turnos para clínicas y tiene módulos probados (agenda, pacientes, facturación). Le piden otro sistema parecido. ¿Qué modelo aprovecha mejor esta situación?',
      o: ['Orientado a la reutilización', 'Cascada', 'Espiral', 'Construcción de prototipo'],
      w: 'Hay componentes existentes aprovechables: el modelo orientado a la reutilización se apoya en identificarlos y gestionarlos desde un repositorio.',
      n: [null, 'No pone el foco en aprovechar los módulos que ya están hechos.', 'No se plantea un riesgo alto ni requisitos inestables.', 'Nada indica que el cliente no sepa qué quiere, y el prototipo no aprovecha los módulos existentes.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-29', l: 'mod3', t: 'caso', dif: 3, q: 'Para el software de control de un equipo médico, la especificación se escribe en notación matemática y se exige que el programa se derive de ella paso a paso. ¿Qué modelo encaja?',
      o: ['Transformación formal', 'Espiral', 'Prototipos', 'Cascada'],
      w: 'La transformación formal parte de una especificación matemática y la transforma en una serie de pasos hasta obtener el programa.',
      n: [null, 'El espiral se centra en el riesgo, no en derivar el programa de una especificación.', 'El prototipo sirve para descubrir requisitos, y acá ya están especificados.', 'La cascada no trabaja con transformaciones de una especificación formal.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-30', l: 'mod3', t: 's', dif: 2, q: '¿Qué diferencia de fondo hay entre la transformación formal y los prototipos respecto de los requisitos?',
      o: ['La primera los fija en una especificación formal; los prototipos ayudan a descubrirlos', 'La primera ayuda a descubrirlos; los prototipos los fijan en una especificación formal', 'Las dos necesitan requisitos estables y cerrados desde el principio', 'Las dos prescinden de requisitos y parten de componentes existentes'],
      w: 'La transformación formal vuelca los requisitos (que pueden llegar informales o incompletos) en una especificación con notación matemática, la contrasta con ellos y la transforma en programa. Los prototipos sirven justamente cuando el cliente tiene objetivos generales pero no los detalles.',
      n: [null, 'Invierte los dos modelos.', 'Los prototipos aparecen cuando los requisitos no están claros.', 'Las dos trabajan con requisitos; partir de componentes es la idea del modelo orientado a la reutilización.'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' },
    { id: 'mod-31', l: 'mod3', t: 'comp', dif: 2, q: 'Las metodologías ágiles aparecen como respuesta a ___.',
      o: ['la rigidez del modelo en cascada', 'la falta de iteración del espiral', 'la complejidad de la transformación formal', 'el exceso de prototipos rápidos'],
      w: 'Los ágiles reaccionan a la rigidez de la cascada; espiral y prototipos, en cambio, ya son iterativos como ellos.',
      n: [null, 'El espiral sí itera: repite ciclos.', 'El material no vincula a los ágiles con la transformación formal.', 'El material no critica a los prototipos por excesivos.'],
      src: 'Resumen de cátedra' },
    { id: 'mod-35', l: 'mod3', t: 'm', dif: 3, q: 'Marcá todas las situaciones en las que conviene un modelo iterativo (prototipos o espiral) antes que la cascada.',
      o: ['El cliente solo puede describir objetivos generales', 'Se sabe que los requisitos van a cambiar a mitad del proyecto', 'El equipo duda de si un algoritmo va a ser eficaz', 'Las reglas del sistema están fijadas por ley y no cambian', 'Ya hay módulos probados que se pueden aprovechar'],
      c: [0, 1, 2],
      w: 'Cliente sin requisitos detallados y dudas técnicas → prototipos; requisitos cambiantes → espiral. Con reglas fijas conviene la cascada, y con módulos existentes, el modelo orientado a la reutilización.',
      n: [null, null, null, 'Requisitos claros y estables: es el caso típico de la cascada.', 'Eso apunta al modelo orientado a la reutilización, no a uno iterativo.'],
      src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
    { id: 'mod-42', l: 'mod3', t: 'comp', dif: 2, q: 'Prototipos y espiral se parecen a las metodologías ágiles en que los dos son modelos ___.',
      o: ['iterativos', 'secuenciales', 'formales', 'de reutilización'],
      w: 'Prototipos y espiral repiten el ciclo y dejan corregir sobre la marcha, como los ágiles; la que se critica por rígida es la cascada.',
      n: [null, 'Secuencial es la cascada, a la que los ágiles responden.', 'Lo formal (notación matemática) es de la transformación formal.', 'Es otro modelo del material, no un rasgo de prototipos ni del espiral.'],
      src: 'Resumen de cátedra' }
  ],

  tarjetas: [
    ['Modelo de proceso', 'Forma de organizar las etapas del desarrollo de software (análisis, diseño, codificación, pruebas, mantenimiento). Cada uno maneja distinto el riesgo y el cambio; no hay uno correcto para todo.', 'mod1'],
    ['Modelo en cascada', 'Modelo clásico o lineal secuencial: etapas en secuencia que permiten volver a la anterior. Original de Royce (1970). Poco flexible; conviene con requisitos claros y estables.', 'mod1'],
    ['Límites de la cascada', 'Es poco flexible y obliga a iterar; en la práctica las etapas no se ejecutan en secuencia estricta; integra todo el código de una sola vez, al final.', 'mod1'],
    ['Modelo de prototipos', 'Se definen objetivos generales, se arma un prototipo rápido y se refinan los requisitos con la retroalimentación del cliente. Conviene cuando el cliente no sabe qué quiere o hay dudas técnicas.', 'mod2'],
    ['Ciclo del modelo de prototipos', 'Comunicación → plan rápido → modelado / diseño rápido → construcción del prototipo → desarrollo, entrega y retroalimentación → vuelve a comunicación.', 'mod2', 'Ciclo de construcción de prototipo (sitio B)'],
    ['Riesgo del modelo de prototipos', 'Que el cliente no quiera involucrarse: sin sus comentarios, el prototipo no avanza.', 'mod2'],
    ['Prototipado evolutivo', 'Versión temprana con funcionalidad reducida que crece por refinamientos sucesivos de las especificaciones hasta llegar al sistema final.', 'mod2'],
    ['Modelo espiral', 'Propuesto por Boehm en 1988 para superar la cascada. Ciclos que se repiten; cada uno se planifica según un objetivo y el análisis de riesgo de las alternativas.', 'mod2'],
    ['Cuadrantes del espiral', 'Determinar objetivos → análisis del riesgo → desarrollar y probar → planificación.', 'mod2'],
    ['Dimensiones del espiral', 'Radial = costos acumulados. Angular = progreso. Ciclos internos = análisis y prototipado; externos = modelo clásico.', 'mod2'],
    ['Transformación formal', 'Especificación formal con notación matemática que se transforma en una serie de pasos hasta obtener el programa; un registro formal guarda las transformaciones y su justificación.', 'mod3'],
    ['Orientado a la reutilización', 'Modelo que organiza el desarrollo alrededor de las piezas de software que se pueden volver a usar. Define roles que las identifican y las guarda en un repositorio con catálogo. Ej.: reusar el cobro de cuotas en otro sistema de colegio.', 'mod3']
  ],

  desarrollo: [
    { id: 'mod-d1', l: 'mod1',
      q: 'Explicá por qué se dice que no hay un modelo de proceso correcto para todos los proyectos. Dá un ejemplo de proyecto en el que la cascada conviene y otro en el que no, y justificá cada uno.',
      a: '<p>Un modelo de proceso es una forma de organizar las etapas del desarrollo (análisis, diseño, codificación, pruebas, mantenimiento). Cada modelo maneja de forma distinta <b>el riesgo y el cambio</b>, y los proyectos difieren justamente en eso; por eso no hay un modelo correcto para todos los propósitos, aunque elegir uno apropiado ayuda a controlar el proyecto.</p><p>La cascada conviene, por ejemplo, en un sistema que liquida una tasa con reglas fijadas por ordenanza: los requisitos son claros y estables, así que se puede avanzar etapa por etapa. No conviene en una app para un comercio cuyo dueño «no sabe bien qué quiere»: como la cascada es poco flexible, cada cambio obligaría a volver a etapas ya hechas. Ahí es mejor un prototipo, que ayuda a descubrir los requisitos con la retroalimentación del cliente.</p>',
      k: ['Define modelo de proceso como forma de organizar las etapas del desarrollo', 'Dice que cada modelo maneja distinto el riesgo y el cambio', 'Da un ejemplo con requisitos claros y estables para la cascada', 'Da un ejemplo con requisitos inciertos o cambiantes donde la cascada no conviene', 'Justifica con la poca flexibilidad de la cascada y propone una alternativa'],
      src: 'Tesis LEL, cap. 2 (pág. 14); Capturas de clase, sitio A; Resumen de cátedra' },
    { id: 'mod-d2', l: 'mod1',
      q: 'Un compañero dice: «La cascada es lineal, así que nunca se puede volver atrás». Discutí la afirmación con lo que dice el material y explicá por qué, aun así, se la considera un modelo rígido.',
      a: '<p>La afirmación es incorrecta. La cascada (modelo clásico o lineal secuencial, original de Royce, 1970) ordena las fases en forma lineal, pero <b>permite volver a la etapa anterior</b>, y el diagrama lo muestra con flechas de retorno. Además, en la práctica las etapas no se ejecutan en secuencia estricta, porque es poco práctico terminar del todo una antes de empezar la siguiente.</p><p>Aun así se la considera rígida: volver atrás no está planificado, sino que es una corrección que obliga a rehacer trabajo de etapas que se daban por cerradas. Por eso es poco flexible y obliga a sucesivas iteraciones para llegar a una solución satisfactoria. Además, integra toda la base de código de una sola vez. Las metodologías ágiles aparecen como respuesta a esa rigidez.</p>',
      k: ['Dice que la afirmación es falsa: la cascada permite volver a la etapa anterior', 'Menciona que en la práctica las etapas no van en secuencia estricta', 'Explica que volver atrás implica rehacer trabajo no previsto', 'Nombra la poca flexibilidad y las sucesivas iteraciones como debilidad', 'Relaciona la rigidez con la aparición de los ágiles o con la integración de todo el código de una vez'],
      src: 'Tesis LEL, cap. 2 (pág. 14); Capturas de clase (sitios A y B); Resumen de cátedra' },
    { id: 'mod-d3', l: 'mod2',
      q: 'Compará el modelo de prototipos y el modelo espiral: qué guía cada iteración, en qué tipo de proyecto conviene cada uno y qué riesgo o límite marca el material.',
      a: '<p>Los dos son modelos <b>iterativos</b>: repiten el ciclo y permiten corregir sobre la marcha, a diferencia de la cascada. Lo que cambia es qué guía cada vuelta.</p><p>En <b>prototipos</b>, se definen objetivos generales, se arma rápido un prototipo y se refinan los requisitos con la <b>retroalimentación del cliente</b>. Conviene cuando el cliente no sabe bien qué quiere (no puede detallar entradas, procesos ni salidas) o cuando el equipo duda de un algoritmo, del sistema operativo o de la interacción hombre-máquina. Su riesgo es que el cliente no quiera involucrarse.</p><p>En el <b>espiral</b> (Boehm, 1988), cada vuelta se planifica según un objetivo y el <b>análisis de riesgo</b> de las alternativas: objetivos, riesgo, desarrollar y probar, planificación. Conviene con riesgo alto o requisitos que cambian, porque responde a cambios en cualquier etapa y acota costos y duración. El material no le marca una debilidad propia.</p>',
      k: ['Dice que ambos son iterativos', 'Prototipos: lo guía la retroalimentación del cliente', 'Espiral: lo guía el análisis de riesgo de las alternativas', 'Prototipos conviene si el cliente no sabe qué quiere o hay dudas técnicas', 'Espiral conviene con riesgo alto o requisitos cambiantes', 'Riesgo de prototipos: que el cliente no quiera involucrarse'],
      src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2 (pág. 14); Resumen de cátedra' },
    { id: 'mod-d4', l: 'mod2',
      q: 'Explicá por qué el modelo espiral pasa varias veces por análisis, diseño, implementación y pruebas, y en qué se diferencia esa repetición de volver a la etapa anterior en la cascada.',
      a: '<p>El material da tres razones para repetir el ciclo en el espiral: <b>eliminar riesgos</b>, construir una <b>versión parcial</b> que se le pueda mostrar al cliente para obtener retroalimentación, y <b>no integrar toda una base de código grande de una sola vez</b>, como pide la cascada.</p><p>La diferencia con la cascada es que en el espiral la repetición es el plan. Cada vuelta empieza identificando objetivos, alternativas y restricciones, analiza el riesgo de esas alternativas y recién después desarrolla y prueba; al final se planifica la vuelta siguiente. En la cascada, en cambio, volver atrás es una corrección no prevista que obliga a rehacer trabajo. Por eso el espiral responde a cambios en los requisitos en cualquier etapa y, como el riesgo es central en las decisiones, mantiene acotados los costos y la duración.</p>',
      k: ['Nombra eliminar riesgos', 'Nombra mostrar una versión parcial al cliente para obtener retroalimentación', 'Nombra evitar integrar todo el código de una vez', 'Explica que cada vuelta se planifica con el análisis de riesgo', 'Contrasta con la cascada: allí volver atrás es una corrección no prevista'],
      src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2 (pág. 14)' },
    { id: 'mod-d5', l: 'mod3',
      q: 'Un cliente te dice: «No sé bien qué necesito, pero cuando lo vea te digo». Elegí un modelo de proceso, justificá la elección y explicá por qué descartás la cascada y la transformación formal.',
      a: '<p>El rasgo que decide es que el cliente tiene, como mucho, objetivos generales y no puede detallar los requisitos. Por eso elijo el <b>modelo de prototipos</b>: se arma rápido una versión, el cliente la ve y, con su retroalimentación, se refinan los requisitos en cada vuelta (comunicación, plan rápido, diseño rápido, construcción, entrega y retroalimentación). Así los malentendidos aparecen temprano y se reduce el riesgo de cambios en etapas avanzadas.</p><p>Descarto la <b>cascada</b> porque necesita requisitos claros y estables al empezar; con este cliente habría que volver una y otra vez a etapas cerradas, y el modelo es poco flexible. Descarto la <b>transformación formal</b> porque parte de una especificación en notación matemática, imposible de escribir si no se sabe qué hay que hacer. Como cuidado, hay que asegurar que el cliente se involucre, porque sin su retroalimentación el prototipo no avanza.</p>',
      k: ['Identifica el rasgo decisivo: el cliente no sabe qué quiere', 'Elige prototipos y explica que se refina con la retroalimentación del cliente', 'Descarta la cascada porque necesita requisitos claros y estables', 'Descarta la transformación formal porque necesita una especificación precisa', 'Menciona el riesgo de que el cliente no se involucre'],
      src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
    { id: 'mod-d6', l: 'mod3',
      q: 'Explicá la idea central de la transformación formal y del modelo orientado a la reutilización, y describí una situación en la que convenga cada uno.',
      a: '<p>La <b>transformación formal</b> parte de una especificación formal del sistema escrita con notación matemática y le aplica una serie de transformaciones hasta obtener el programa, que después se prueba y se entrega. Un registro formal de desarrollo guarda la secuencia de transformaciones y su justificación. Conviene cuando el sistema necesita precisión formal, por ejemplo el control de un equipo médico en el que se exige derivar el programa de la especificación.</p><p>El modelo <b>orientado a la reutilización</b> define los roles que identifican qué elementos del software son reutilizables, cada uno según sus actividades. En el centro hay un repositorio con catálogo, y las medidas de reuso preguntan si hay componentes existentes, arquitectura similar o funcionalidad compatible. Conviene cuando hay componentes aprovechables, por ejemplo una empresa que ya hizo varios sistemas de turnos y tiene módulos probados. El material describe estos dos modelos solo en su idea central.</p>',
      k: ['Transformación formal: especificación matemática transformada en pasos hasta el programa', 'Menciona el registro formal de desarrollo o las transformaciones sucesivas', 'Reutilización: roles que identifican elementos reutilizables y repositorio con catálogo', 'Da una situación que requiere precisión formal', 'Da una situación con componentes existentes aprovechables'],
      src: 'Capturas de clase, sitio B; Resumen de cátedra' }
  ],

  casos: [
    { id: 'mod-k1', t: 'Tres pedidos para una cooperativa de software', l: 'mod3',
      esc: '<p>Una cooperativa de software de seis personas recibe tres pedidos al mismo tiempo:</p><ul><li><b>Pedido A.</b> La mutual de un sindicato necesita calcular los aportes de sus afiliados. Las reglas están en un convenio vigente por tres años, documentado y sin cambios previstos.</li><li><b>Pedido B.</b> Una marca de ropa quiere «una app para vender». La dueña no sabe qué pantallas ni qué datos necesita: «Cuando lo vea, te digo». Trabaja sola y tiene poco tiempo libre.</li><li><b>Pedido C.</b> Un hospital provincial quiere integrar turnos, guardia y farmacia. El proyecto es grande, un error sería muy costoso y una ley de salud que se aprueba el año próximo va a cambiar parte de los requisitos.</li></ul><p>La coordinadora propone usar la cascada en los tres «porque es lo que mejor conocemos y permite volver atrás».</p>',
      src: 'Elaboración propia sobre las capturas de clase (sitios A y B), la Tesis LEL (cap. 2) y el Resumen de cátedra',
      preguntas: [
        { id: 'mod-k1-1', l: 'mod1', t: 'caso', dif: 3, q: '¿Qué modelo conviene para el pedido A?',
          o: ['Cascada', 'Prototipos', 'Espiral', 'Transformación formal'],
          w: 'Las reglas están documentadas y no van a cambiar: con requisitos claros y estables se puede avanzar etapa por etapa, que es lo que propone la cascada.',
          n: [null, 'La mutual sabe exactamente qué necesita; no hay requisitos que descubrir.', 'No hay riesgo alto ni requisitos cambiantes que justifiquen ciclos guiados por el riesgo.', 'Nada pide derivar el programa de una especificación matemática.'],
          src: 'Resumen de cátedra' },
        { id: 'mod-k1-2', l: 'mod2', t: 'caso', dif: 3, q: '¿Qué modelo conviene para el pedido B y por qué?',
          o: ['Prototipos: la dueña descubre lo que quiere al ver algo', 'Cascada: hay que fijar todos los requisitos antes de empezar', 'Espiral: el proyecto es grande y un error sería muy costoso', 'Reutilización: ya existen apps de venta para aprovechar'],
          w: 'La dueña tiene un objetivo general («vender») pero no los requisitos detallados. Un prototipo rápido le muestra algo concreto y sus comentarios refinan los requisitos.',
          n: [null, 'Justamente no puede fijarlos: la cascada obligaría a volver atrás una y otra vez.', 'Eso describe al pedido C, no al B.', 'El escenario no dice que la cooperativa tenga componentes para reutilizar.'],
          src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
        { id: 'mod-k1-3', l: 'mod2', t: 'caso', dif: 3, q: 'Si en el pedido B se trabaja con prototipos, ¿qué dato del escenario es el que más hay que vigilar?',
          o: ['Que la dueña tiene poco tiempo para revisar', 'Que la dueña no sabe qué pantallas necesita', 'Que la cooperativa solo tiene seis personas', 'Que la ley de salud va a cambiar el año próximo'],
          w: 'El material marca como riesgo de los prototipos que el cliente no quiera o no pueda involucrarse: sin su retroalimentación, el prototipo no se puede refinar.',
          n: [null, 'Ese dato es el que justifica usar prototipos: el modelo está pensado para eso, no es un riesgo que vigilar.', 'El tamaño del equipo no es el riesgo que el material asocia a los prototipos.', 'Es un dato del pedido C, no del B.'],
          src: 'Capturas de clase, sitio A' },
        { id: 'mod-k1-4', l: 'mod2', t: 'caso', dif: 3, q: '¿Qué modelo conviene para el pedido C?',
          o: ['Espiral', 'Cascada', 'Prototipos', 'Orientado a la reutilización'],
          w: 'Riesgo alto y requisitos que van a cambiar: el espiral planifica cada vuelta con el análisis de riesgo de las alternativas, responde a cambios en cualquier etapa y evita integrar todo el código de una vez.',
          n: [null, 'Es poco flexible frente a una ley que va a cambiar requisitos a mitad del proyecto.', 'El hospital sabe qué quiere; lo central es el riesgo y el cambio, no descubrir requisitos.', 'El escenario no menciona componentes existentes para aprovechar.'],
          src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2 (pág. 14); Resumen de cátedra' },
        { id: 'mod-k1-5', l: 'mod2', t: 'm', dif: 3, q: 'Marcá todos los rasgos del pedido C que justifican elegir el espiral.',
          o: ['Un error en el proyecto sería muy costoso', 'Una ley nueva va a cambiar parte de los requisitos', 'La cooperativa ya conoce bien la cascada', 'El hospital tiene módulos probados para reusar', 'Las reglas están fijadas en un convenio vigente'],
          c: [0, 1],
          w: 'Riesgo alto (un error sería muy costoso) y requisitos que van a cambiar: son los dos rasgos por los que el material recomienda el espiral.',
          n: [null, null, 'Es el argumento de la coordinadora para usar la cascada, no un rasgo que justifique el espiral.', 'El escenario no lo dice; además, eso apuntaría al modelo orientado a la reutilización.', 'Es un rasgo del pedido A, que apunta a la cascada.'],
          src: 'Capturas de clase (sitios A y B); Resumen de cátedra' },
        { id: 'mod-k1-6', l: 'mod3', t: 'vf', dif: 3, q: 'La propuesta de la coordinadora es razonable: como la cascada permite volver atrás, sirve para los tres pedidos.',
          o: ['Falso: sirve para A, pero en B y C la rigidez la vuelve costosa', 'Verdadero: volver a la etapa anterior absorbe cualquier cambio', 'Falso: la cascada no sirve para ninguno de los tres pedidos'],
          w: 'No hay un modelo correcto para todo. La cascada encaja en A (requisitos estables), pero en B los requisitos no se conocen y en C cambian y el riesgo es alto: ahí su poca flexibilidad obligaría a sucesivas iteraciones.',
          n: [null, 'Volver atrás es posible, pero obliga a rehacer etapas: por eso el material la llama poco flexible.', 'En el pedido A, con requisitos claros y estables, la cascada sí es adecuada.'],
          src: 'Tesis LEL, cap. 2 (pág. 14); Capturas de clase, sitio A; Resumen de cátedra' }
      ] }
  ]
});
