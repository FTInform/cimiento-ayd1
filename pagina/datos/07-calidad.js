/* Tema 7 · Gestión de calidad y auditoría
   Fuentes: resumen de cátedra «Gestión de Calidad y Auditorías» (Sedes Sapientiae, AyD 1),
   Nextech: ¿Qué es CMMI y para qué sirve?, Testing IT: Auditoría de software,
   y el resumen general de la materia (sección 7 y conexiones).
   Nota: el resumen de cátedra salta de la sección 9 a la 11 (error de numeración, no falta contenido). */
TEMA({
  id: 'cal', n: 7, t: 'Gestión de calidad y auditoría',
  c: 'QA vs. QC, normas ISO, CMMI, pruebas, auditoría y certificación',
  pp: 'La <b>gestión de calidad</b> es el conjunto de actividades para que el software cumpla sus requisitos, lo que espera el cliente y los estándares. Tiene tres partes —<b>planificar</b> la calidad, <b>asegurarla</b> en el proceso (QA) y <b>controlarla</b> en el producto (QC)— y se apoya en normas ISO, CMMI, pruebas y auditorías.',

  lecciones: [
    /* ───────────────────────── Lección 1 ───────────────────────── */
    { id: 'cal1',
      t: 'Qué es la gestión de calidad: planificación, QA y QC',
      min: 6,
      pp: 'La <b>gestión de calidad</b> es el conjunto de actividades que buscan que un producto cumpla sus requisitos, lo que espera el cliente y los estándares. Tiene tres partes: <b>planificar</b> la calidad, <b>asegurarla</b> en el proceso (QA, que previene) y <b>controlarla</b> en el producto (QC, que detecta).',
      obj: ['Decir qué es la gestión de calidad y nombrar sus tres partes.', 'Distinguir QA de QC: sobre qué actúa cada uno y qué enfoque tiene.', 'Clasificar una actividad concreta como planificación, QA o QC.'],
      html: `
${def('<p><b>La gestión de calidad es</b> el conjunto de actividades que buscan que un producto o servicio cumpla tres cosas: los <b>requisitos</b> establecidos, las <b>expectativas del cliente</b> y los <b>estándares</b> definidos.</p>')}
<p>En software, eso quiere decir: <b>prevenir</b> errores, <b>detectar</b> los problemas temprano y entregar un producto <b>confiable</b>, fácil de mantener y adecuado para lo que se pensó.</p>
${ej('Un restaurante. Antes de abrir, decide el menú, las recetas y las reglas de higiene: eso es <b>planificar</b>. Durante el servicio, el encargado mira que los cocineros sigan las recetas y las reglas: eso es <b>asegurar</b> el proceso (QA). Antes de que salga cada plato, alguien lo prueba: eso es <b>controlar</b> el producto (QC).')}
<h3>Las tres partes</h3>
${tabla(['Parte', 'Sobre qué actúa · enfoque', 'Pregunta que responde', 'Para qué sirve / ejemplo'], [
  ['<b>Planificación</b>', 'Los objetivos de calidad · <b>antes y al inicio</b> del proyecto', '¿Qué calidad queremos y cómo la vamos a lograr?', 'Fijar el rumbo. Ej.: elegir normas, fijar métricas, decidir qué pruebas se harán.'],
  ['<b>Aseguramiento (QA)</b>', 'El <b>proceso</b> · <b>preventivo</b>', '¿Estamos usando bien los procesos definidos?', 'Evitar que aparezcan defectos. Ej.: revisar procesos, auditorías, capacitación.'],
  ['<b>Control (QC)</b>', 'El <b>producto</b> · <b>detectivo</b>', '¿El producto cumple los requisitos y estándares?', 'Encontrar los defectos. Ej.: ejecutar pruebas, inspeccionar, registrar defectos.']
])}
${clave('<b>QA = proceso = prevenir.</b> <b>QC = producto = detectar.</b> Si la actividad revisa <em>cómo se trabaja</em>, es QA; si revisa <em>lo que se construyó</em>, es QC.')}
${pensa('Clasificá estas tres tareas: (a) decidir al inicio qué pruebas se van a hacer; (b) revisar si los equipos cumplen el procedimiento de revisión de código; (c) ejecutar los casos de prueba de la versión nueva.', '(a) <b>Planificación</b>: todavía no verifica nada, fija de antemano cómo se va a lograr la calidad. (b) <b>QA</b>: mira si se sigue el proceso. (c) <b>QC</b>: revisa el producto para encontrar defectos.')}
<h3>Planificación de la calidad</h3>
<p><b>Planificar la calidad es</b> decidir <b>qué</b> requisitos y estándares de calidad hay que cumplir y <b>cómo</b> se van a alcanzar. Se hace antes y en las primeras etapas del proyecto: si se decide tarde, ya se estuvo construyendo sin ese criterio.</p>
<h3>Aseguramiento de la calidad (QA)</h3>
<p><b>QA es</b> verificar que los <b>procesos</b> con que se hace el software sean adecuados y se <b>sigan</b> bien. Es <b>preventivo</b>: si se trabaja bien, es menos probable que aparezcan defectos.</p>
${ej('La empresa tiene una regla: todo código se revisa antes de sumarlo al proyecto. Revisar el código es tarea del equipo. <b>Verificar que los equipos cumplan esa regla</b> es QA.')}
${pensa('¿Por qué decimos que QA es preventivo si no revisa el producto?', 'Porque actúa antes de que aparezcan los defectos: si los procesos son adecuados y se respetan, es menos probable que el producto salga con errores. QA no busca defectos en el producto; cuida que la forma de trabajar no los genere.')}
<h3>Control de calidad (QC)</h3>
<p><b>QC es</b> revisar el <b>producto</b> ya hecho para encontrar errores, defectos o incumplimientos de los requisitos. Es <b>detectivo</b>: encuentra los problemas que ya están.</p>
${ojo('Las <b>auditorías</b> son de <b>QA</b>, no de QC: verifican que se trabaje según lo establecido. La <b>capacitación</b> también es QA, aunque no revise nada. Las <b>pruebas</b> son de <b>QC</b>. Y con las métricas: <b>fijarlas</b> es planificación; <b>analizarlas</b> para mejorar el proceso es QA.')}
${pensa('Si una empresa hiciera solo QC y nada de QA, ¿qué le pasaría?', 'Encontraría defectos, pero siempre después de construir, y probablemente los mismos una y otra vez: nadie revisaría si la forma de trabajar los está provocando. Corregiría el producto sin atacar la causa en el proceso.')}
${parcial('Si te piden diferenciar QA y QC, compará en tres ejes: <b>sobre qué</b> actúa (proceso / producto), <b>enfoque</b> (preventivo / detectivo) y <b>un ejemplo</b> de actividad de cada uno (auditoría / ejecución de pruebas).')}
${extra(`<p><b>Las actividades de cada parte, completas:</b></p>
${tabla(['Parte', 'Actividades'], [
  ['Planificación', 'Identificar los requisitos de calidad · definir las normas o estándares a usar · establecer métricas e indicadores · definir procedimientos y responsables · decidir qué pruebas se harán · armar los planes de calidad · identificar los riesgos de calidad.'],
  ['Aseguramiento (QA)', 'Revisar procesos y documentación · hacer auditorías · definir estándares y seguir su cumplimiento · evaluar procesos · capacitar · analizar métricas · mejora continua.'],
  ['Control (QC)', 'Ejecutar pruebas · inspeccionar el software · revisar resultados · detectar y registrar defectos · corregir errores · verificar los resultados.']
])}`)}
`,
      mem: ['Gestión de calidad = planificar + asegurar (QA) + controlar (QC).', 'Planificación = antes y al inicio = qué normas, métricas, pruebas y riesgos.', 'QA = proceso = prevenir. ¿Usamos bien los procesos?', 'QC = producto = detectar. ¿El producto cumple?', 'Auditoría y capacitación → QA · pruebas e inspección → QC.'],
      src: 'Resumen de cátedra (Calidad), secciones 1 a 4; resumen general, tema 7',
      chk: [
        { id: 'cal1-c1', t: 's', q: '¿Sobre qué actúa el aseguramiento de la calidad (QA)?',
          o: ['Sobre los procesos con que se desarrolla el software', 'Sobre el producto terminado, para buscar sus defectos', 'Sobre el contrato firmado con el cliente del proyecto'],
          w: 'QA verifica que los procesos sean adecuados y se sigan correctamente; por eso es preventivo.',
          n: [null, 'Eso es el control de calidad (QC), que es detectivo.', 'El material no define QA en relación con contratos.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal1-c2', t: 'vf', q: 'Ejecutar casos de prueba y registrar los defectos encontrados es una actividad de control de calidad.',
          o: ['Verdadero: QC verifica el producto para detectar defectos', 'Falso: es QA, porque busca prevenir futuros errores', 'Falso: es parte de la planificación de la calidad'],
          w: 'La ejecución de pruebas y el registro de defectos son actividades de QC, que tiene un enfoque detectivo sobre el producto.',
          n: [null, 'QA revisa el proceso; probar el producto es detectar, no prevenir.', 'La planificación decide qué pruebas se harán, pero ejecutarlas es QC.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal1-c3', t: 'comp', q: 'El control de calidad (QC) tiene un enfoque principalmente ___.',
          o: ['detectivo', 'preventivo', 'cuantitativo'],
          w: 'QC busca detectar errores y defectos en el producto obtenido.',
          n: [null, 'Preventivo es el enfoque de QA.', 'El material no usa ese término para QC; «cuantitativo» aparece en el nivel 4 de CMMI.'],
          src: 'Resumen de cátedra (Calidad)' }
      ] },

    /* ───────────────────────── Lección 2 ───────────────────────── */
    { id: 'cal2',
      t: 'Normas ISO para la calidad',
      min: 6,
      pp: 'Una <b>norma ISO</b> es un estándar internacional que fija criterios y buenas prácticas. Para la calidad del software importan cuatro: <b>ISO 9000</b> (el vocabulario), <b>ISO 9001</b> (la que se certifica), <b>ISO/IEC 12207</b> (los procesos del ciclo de vida) e <b>ISO/IEC 25010</b> (la calidad del producto).',
      obj: ['Decir para qué sirve cada norma: 9000, 9001, 12207 y 25010.', 'Explicar por qué se certifica la ISO 9001 y no la ISO 9000.', 'Elegir la norma adecuada para una necesidad y relacionar la 25010 con los requisitos no funcionales.'],
      html: `
${def('<p><b>Una norma ISO es</b> un estándar internacional: un documento que fija criterios y buenas prácticas para un área. Las publica la ISO (<em>International Organization for Standardization</em>).</p>')}
<p>Sirven para que todos midan con la misma vara. En calidad, la familia más importante es la <b>ISO 9000</b>. Para el software se suman dos normas <b>ISO/IEC</b>.</p>
${ej('Es como el reglamento del fútbol: como vale en todo el mundo, un partido en Rosario y uno en Tokio se juegan igual. Con una norma pasa lo mismo: una empresa de acá y una de afuera se evalúan con los mismos criterios.')}
<h3>Las cuatro normas que tenés que saber</h3>
${tabla(['Norma', 'Qué es', 'Para qué sirve / ejemplo'], [
  ['<b>ISO 9000</b>', 'Los <b>fundamentos</b> de la gestión de calidad: principios, conceptos y vocabulario.', 'Que todos usen las mismas palabras. <b>No se certifica.</b>'],
  ['<b>ISO 9001</b>', 'Los <b>requisitos</b> que tiene que cumplir un sistema de gestión de calidad.', '<b>Certificar</b> a la organización. Ej.: una consultora muestra a sus clientes que está certificada ISO 9001.'],
  ['<b>ISO/IEC 12207</b>', 'Un marco de los <b>procesos del ciclo de vida</b> del software: adquisición, desarrollo, operación, mantenimiento, gestión y soporte.', 'Ordenar cómo se compra, se hace, se usa y se mantiene el software. Ej.: que todas las áreas de una empresa sigan el mismo esquema.'],
  ['<b>ISO/IEC 25010</b>', 'Un modelo de <b>calidad del producto</b> de software, con ocho características.', 'Evaluar un programa concreto. Ej.: ver si una app es fácil de usar, no falla y se puede pasar a otro servidor.']
])}
${clave('<b>9000</b> = el vocabulario · <b>9001</b> = el certificado · <b>12207</b> = los procesos del ciclo de vida · <b>25010</b> = el producto.')}
${pensa('¿Por qué no tiene sentido decir que una empresa «se certificó en ISO 9000»?', 'Porque la ISO 9000 da fundamentos y vocabulario: no fija requisitos contra los que se pueda auditar. Los requisitos para certificar están en la <b>ISO 9001</b>, que es de esa misma familia.')}
<h3>ISO 9001: la que se certifica</h3>
<p>Es la norma más importante de la familia para la <b>certificación</b>. Pide que la organización tenga un <b>sistema de gestión de calidad</b> capaz de:</p>
<ul>
<li>cumplir los requisitos del <b>cliente</b> y los requisitos <b>legales</b>;</li>
<li>gestionar sus <b>procesos</b>;</li>
<li>evaluar <b>riesgos y oportunidades</b>;</li>
<li><b>medir</b> resultados y <b>mejorar</b> continuamente.</li>
</ul>
<p>Cómo se consigue el certificado se ve en la lección de auditoría y certificación.</p>
<h3>ISO/IEC 25010: la calidad del producto</h3>
<p>Sus ocho características son <b>atributos de calidad</b> del producto:</p>
${tabla(['Característica', 'En palabras simples', 'Ejemplo (app de reservas de un club)'], [
  ['Adecuación funcional', 'Hace las funciones que se necesitan, y bien.', 'Permite reservar, cambiar y cancelar una cancha.'],
  ['Eficiencia del desempeño', 'Responde rápido y usa bien los recursos.', 'Muestra las canchas libres en un par de segundos, aunque haya muchos socios conectados.'],
  ['Compatibilidad', 'Convive e intercambia datos con otros sistemas.', 'Se conecta con el sistema de cobro de cuotas.'],
  ['Usabilidad', 'Es fácil de usar.', 'Un socio nuevo reserva sin pedir ayuda.'],
  ['Fiabilidad', 'Funciona sin fallas cuando se la necesita.', 'No se cae el sábado a la mañana, cuando más se usa.'],
  ['Seguridad', 'Protege la información de accesos no autorizados.', 'Un socio no puede ver los datos de pago de otro.'],
  ['Mantenibilidad', 'Es fácil de modificar y corregir.', 'Sumar un deporte nuevo no obliga a rehacer la app.'],
  ['Portabilidad', 'Se puede llevar a otro entorno.', 'Se puede pasar a otro servidor sin reescribirla.']
])}
<p>Por eso la 25010 se conecta con <b>requerimientos</b>: casi todas sus características (todas menos la adecuación funcional) son lo que piden los <b>requisitos no funcionales</b>. La sección 3.5 de la ERS (IEEE 830, atributos del sistema) nombra fiabilidad, mantenibilidad, portabilidad y seguridad, que también están en la 25010.</p>
${pensa('Un requisito dice «el sistema debe poder instalarse tanto en Windows como en Linux». ¿Con qué característica de la 25010 se relaciona y qué tipo de requisito es?', 'Con la <b>portabilidad</b>. Es un requisito <b>no funcional</b>: no describe una función del sistema, sino un atributo de calidad del producto.')}
<h3>Las que se confunden</h3>
${tabla(['Se confunden', 'Diferencia', 'Ejemplo'], [
  ['ISO 9000 vs. ISO 9001', 'La 9000 da el vocabulario; la 9001 fija los requisitos y es la que se certifica.', 'Se dice «certificado ISO 9001», no «certificado ISO 9000».'],
  ['ISO/IEC 12207 vs. ISO/IEC 25010', 'La 12207 mira los <b>procesos</b> (cómo se adquiere, desarrolla, opera y mantiene el software); la 25010 mira el <b>producto</b> (qué tan usable, fiable o portable es).', 'Ordenar cómo se mantiene el software → 12207. Medir si una app es usable → 25010.'],
  ['ISO 9001 vs. ISO/IEC 25010', 'La 9001 evalúa a la <b>organización</b> (su sistema de gestión); la 25010, a un <b>producto</b>.', 'Certificar a la empresa → 9001. Evaluar su app de turnos → 25010.']
])}
${pensa('Si una empresa tiene certificado ISO 9001, ¿eso garantiza que cada uno de sus programas sea usable y fiable?', 'No necesariamente. La 9001 certifica el <b>sistema de gestión de calidad</b> de la organización (procesos, riesgos, medición, mejora). La calidad de un producto concreto se evalúa con un modelo de producto como la <b>25010</b>.')}
${extra(`<p><b>Otras normas que se nombran</b> junto a la auditoría de software. Solo se nombran; el material no las desarrolla:</p>
<ul>
<li><b>ISO/IEC 27001:</b> seguridad de la información.</li>
<li><b>IEEE 730:</b> aseguramiento de calidad del software.</li>
<li><b>GDPR</b> y leyes locales: protección de datos personales.</li>
<li><b>ISTQB:</b> certificación en pruebas de software.</li>
</ul>
<p>En esa misma lista aparece la <b>ISO/IEC 25010</b>, como referencia de calidad del producto.</p>`)}
`,
      mem: ['ISO 9000 = fundamentos y vocabulario (no se certifica).', 'ISO 9001 = requisitos para certificar el sistema de gestión de calidad.', 'ISO/IEC 12207 = procesos del ciclo de vida del software.', 'ISO/IEC 25010 = calidad del producto (8 características) ↔ requisitos no funcionales.', 'ISO/IEC 27001 = seguridad de la información.'],
      src: 'Resumen de cátedra (Calidad), sección 5; Testing IT: Auditoría de software; resumen general (conexiones)',
      chk: [
        { id: 'cal2-c1', t: 's', q: '¿Qué norma de la familia ISO 9000 se usa para certificar un sistema de gestión de calidad?',
          o: ['ISO 9001', 'ISO 9000', 'ISO/IEC 12207'],
          w: 'ISO 9001 es la norma de la familia que establece los requisitos para la certificación del sistema de gestión de calidad.',
          n: [null, 'ISO 9000 da los fundamentos y la terminología, no los requisitos para certificar.', 'La 12207 trata los procesos del ciclo de vida del software.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal2-c2', t: 'vf', q: 'ISO/IEC 25010 se usa para evaluar la calidad de productos de software.',
          o: ['Verdadero: incluye usabilidad, fiabilidad y portabilidad', 'Falso: organiza los procesos del ciclo de vida del software', 'Falso: establece los requisitos para certificar la organización'],
          w: 'La 25010 es el modelo de calidad de producto: adecuación funcional, eficiencia, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad.',
          n: [null, 'Eso es la ISO/IEC 12207.', 'Eso es la ISO 9001.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal2-c3', t: 'comp', q: 'La norma ISO/IEC ___ trata la seguridad de la información.',
          o: ['27001', '25010', '12207'],
          w: 'La ISO/IEC 27001 es la norma de seguridad de la información; se nombra junto a la auditoría de software.',
          n: [null, 'La 25010 incluye la seguridad como característica del producto, pero es el modelo de calidad de producto.', 'La 12207 trata los procesos del ciclo de vida.'],
          src: 'Testing IT: Auditoría de software' }
      ] },

    /* ───────────────────────── Lección 3 ───────────────────────── */
    { id: 'cal3',
      t: 'CMMI: qué tan maduros son los procesos',
      min: 7,
      pp: '<b>CMMI</b> es un modelo de buenas prácticas que sirve para medir qué tan maduros son los procesos de una organización y orientar cómo mejorarlos. Tiene cinco niveles: Inicial, Gestionado, Definido, Gestionado cuantitativamente y Optimizado.',
      obj: ['Decir qué es CMMI y por qué es un modelo y no un proceso.', 'Ordenar los cinco niveles y decir qué agrega cada uno.', 'Ubicar a una organización en un nivel a partir de una descripción.'],
      html: `
${def('<p><b>CMMI es</b> un conjunto de buenas prácticas para <b>evaluar y mejorar la madurez</b> de los procesos de una organización, y así obtener mejores productos. Muestra qué tan <b>definidos, gestionados y optimizados</b> están sus procesos.</p><p>La sigla viene del inglés <em>Capability Maturity Model Integration</em> (integración de modelos de madurez de capacidades).</p>')}
<p>La <b>madurez</b> de una organización es su capacidad de <b>administrar riesgos</b>. Cuanto más madura, más probable es que cumpla lo que promete y entregue calidad.</p>
<p>Se nota bajo presión. Ante un plazo que se acorta, una organización <b>madura</b> responde con calma, se adapta y sigue. Una <b>inmadura</b> entra en pánico, sigue los procedimientos sin criterio o los abandona.</p>
${ej('Dos parrillas. En una, todo depende de que venga el parrillero estrella: si falta, sale cualquier cosa. En la otra hay recetas escritas, todos las siguen, se mide cuánto tarda cada pedido y se corrige lo que falla. La segunda es más <b>madura</b>: sus resultados no dependen de una sola persona.')}
<p>Lo creó el <b>SEI</b> (<em>Software Engineering Institute</em>) junto con especialistas de la industria y del gobierno. Hoy lo opera el <b>CMMI Institute</b>. No es una norma ISO.</p>
${pensa('¿Por qué la madurez de una organización se nota más cuando hay presión (un plazo que se acorta, un problema grave)?', 'Porque ahí se pone a prueba su capacidad de <b>administrar riesgos</b>: la organización madura sostiene sus procesos y se adapta; la inmadura entra en pánico, los abandona o los sigue sin criterio.')}
<h3>Un modelo no es un proceso</h3>
<p><b>Un modelo es</b> una representación simplificada de la realidad. No se ejecuta paso a paso: se usa como un <b>mapa</b>. Comparás tus procesos reales con el modelo y ves qué les falta (los <b>vacíos</b>).</p>
${tabla(['', 'Modelo (CMMI)', 'Proceso de la organización'], [
  ['Qué es', 'Buenas prácticas generales: una abstracción', 'La forma concreta en que la empresa trabaja'],
  ['Cómo se usa', 'Como mapa, para encontrar lo que falta', 'Se sigue paso a paso'],
  ['Analogía', 'La maqueta de una casa', 'La casa donde vivís']
])}
${ojo('El error típico es seguir CMMI <b>al pie de la letra</b>, como si fuera un proceso. Nadie se muda a la maqueta de una casa.')}
${pensa('Una empresa «implementa CMMI» copiando el modelo tal cual y tirando sus procesos anteriores. ¿Qué error comete?', 'Lo trata como un proceso a ejecutar. CMMI es una abstracción: sirve para comparar los procesos reales con las buenas prácticas y ver qué les falta, no para reemplazarlos.')}
<h3>Área de proceso</h3>
<p><b>Un área de proceso es</b> el bloque básico del modelo: un tema con sus <b>objetivos</b> y sus <b>actividades típicas</b>. Ej.: <em>aseguramiento de calidad de procesos y productos</em>, <em>administración de configuración</em>.</p>
${ojo('Un área de proceso <b>no es un proceso</b>, y no van de a uno: un proceso de la empresa puede cubrir varias áreas, y un área puede abarcar varios procesos.')}
<h3>Los cinco niveles de madurez</h3>
${tabla(['Nivel', 'Qué lo caracteriza', 'Cómo se ve en una empresa'], [
  ['1 · <b>Inicial</b>', 'Procesos impredecibles y reactivos, poco definidos. El éxito depende de las personas y de esfuerzos individuales; los resultados varían.', 'Se trabaja apagando incendios; los proyectos salen gracias a dos o tres personas.'],
  ['2 · <b>Gestionado</b>', 'Cada <b>proyecto</b> se planifica y se controla: planificación, seguimiento, gestión de requisitos y de configuración.', 'Cada proyecto tiene plan y seguimiento, pero cada líder lo hace a su manera.'],
  ['3 · <b>Definido</b>', 'Procesos documentados, estandarizados e integrados en toda la <b>organización</b>; cada proyecto los adapta.', 'Hay un proceso común de la empresa que todos los proyectos usan y adaptan.'],
  ['4 · <b>Gestionado cuantitativamente</b>', 'Los procesos se gestionan con <b>datos y métricas</b>; se usa estadística para controlarlos y predecir su comportamiento.', 'Con indicadores, predicen plazos y cantidad de defectos.'],
  ['5 · <b>Optimizado</b>', '<b>Mejora continua</b>: se buscan las causas de los problemas para ganar eficiencia y prevenir defectos.', 'Cuando algo falla, buscan la causa y cambian el proceso para que no se repita.']
])}
${clave('Cada nivel suma algo: <b>plan por proyecto</b> (2) → <b>estándar de toda la organización</b> (3) → <b>números</b> (4) → <b>mejora continua</b> (5).')}
${tabla(['Se confunden', 'Qué los diferencia'], [
  ['2 Gestionado vs. 3 Definido', 'El <b>alcance</b>: en el 2 se gestiona cada proyecto por separado; en el 3 hay procesos estándar para toda la organización.'],
  ['2 Gestionado vs. 4 Gestionado cuantitativamente', 'Los <b>números</b>: aunque los dos digan «gestionado», lo que define al 4 son las métricas y la estadística.'],
  ['4 Gestionado cuantitativamente vs. 5 Optimizado', 'El 5 agrega la <b>mejora continua</b> sobre las causas de los problemas.']
])}
${pensa('Una empresa ya tiene procesos documentados y estándar en toda la organización. ¿Qué le falta para pasar del nivel 3 al 4?', 'Gestionar esos procesos con <b>datos y métricas</b>, usando estadística para controlarlos y predecir su comportamiento. Los procesos estándar ya los tiene; lo nuevo es medirlos.')}
${extra(`<p><b>Origen:</b> CMMI lo desarrollaron especialistas de la industria, del gobierno y del SEI. Después el SEI transfirió los derechos al <b>CMMI Institute</b>, que hoy lo opera y lo comercializa.</p>
<p><b>Por qué usar un modelo</b> en vez de inventar todo de cero: da un <b>marco y un lenguaje comunes</b>; condensa <b>años de experiencia</b>; ayuda a <b>no perder la visión global</b> mientras se mejora algo puntual; tiene respaldo de <b>instructores y consultores</b>; y sirve como <b>estándar para resolver diferencias</b>.</p>`)}
`,
      mem: ['CMMI = modelo de buenas prácticas para medir y mejorar la madurez de los procesos. Lo creó el SEI; hoy lo opera el CMMI Institute.', 'Modelo ≠ proceso: es una maqueta, un mapa de vacíos.', 'Área de proceso = bloque con objetivos y actividades ≠ proceso.', 'Niveles: 1 Inicial · 2 Gestionado (proyectos) · 3 Definido (organización) · 4 Gestionado cuantitativamente (métricas) · 5 Optimizado (mejora continua).', 'Madurez = capacidad de administrar riesgos.'],
      src: 'Resumen de cátedra (Calidad), sección 6; Nextech: ¿Qué es CMMI y para qué sirve?',
      chk: [
        { id: 'cal3-c1', t: 's', q: '¿Qué nivel de CMMI se caracteriza por procesos impredecibles y por depender del esfuerzo individual?',
          o: ['Nivel 1, Inicial', 'Nivel 2, Gestionado', 'Nivel 3, Definido'],
          w: 'En el nivel Inicial los procesos son impredecibles y reactivos, y el éxito depende de las personas.',
          n: [null, 'En el nivel 2 los proyectos ya se planifican y controlan.', 'En el nivel 3 los procesos están documentados y estandarizados.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal3-c2', t: 'vf', q: 'CMMI debe seguirse al pie de la letra, como un proceso.',
          o: ['Falso: es un modelo, un mapa que muestra vacíos en los procesos', 'Verdadero: es el proceso que reemplaza a los de la empresa', 'Verdadero: cada área de proceso es un proceso a ejecutar'],
          w: 'Seguirlo al pie de la letra es el error típico: un modelo es una abstracción (como una maqueta) y se usa como mapa.',
          n: [null, 'CMMI no reemplaza los procesos; sirve de base para mejorarlos.', 'Un área de proceso no equivale a un proceso.'],
          src: 'Nextech: ¿Qué es CMMI?' },
        { id: 'cal3-c3', t: 'comp', q: 'En el nivel 5 de CMMI, llamado ___, la organización busca la mejora continua.',
          o: ['Optimizado', 'Definido', 'Gestionado'],
          w: 'El nivel 5 es Optimizado: se identifican las causas de los problemas y se mejora para prevenir defectos.',
          n: [null, 'Definido es el nivel 3.', 'Gestionado es el nivel 2.'],
          src: 'Resumen de cátedra (Calidad)' }
      ] },

    /* ───────────────────────── Lección 4 ───────────────────────── */
    { id: 'cal4',
      t: 'Pruebas de software',
      min: 7,
      pp: 'Una <b>prueba de software</b> es una actividad para evaluar un sistema: encontrar defectos, verificar que cumpla los requisitos y ver cómo se comporta. Su objetivo es encontrar problemas, no demostrar que no los hay.',
      obj: ['Explicar para qué se prueba y por qué pasar las pruebas no garantiza que no haya errores.', 'Elegir el tipo de prueba adecuado para una situación (nivel, carga, estrés, regresión…).', 'Diferenciar una prueba de caja negra de una de caja blanca.'],
      html: `
${def('<p><b>Una prueba de software es</b> una actividad para <b>evaluar</b> un sistema: detectar defectos, verificar que cumpla los requisitos y obtener información sobre su calidad. Ejecutar pruebas es parte del <b>control de calidad (QC)</b>.</p>')}
${clave('Probar <b>no demuestra que no haya errores</b>. El objetivo es <b>encontrar problemas</b> y dar <b>evidencia</b> de cómo se comporta el sistema.')}
${ej('Probás un auto dando una vuelta a la manzana. Si no falló, sabés que anduvo bien <em>en esa vuelta</em>, no que nunca va a fallar en la ruta. Con el software pasa igual: cada prueba muestra cómo se comportó en los casos probados.')}
${pensa('Si todas las pruebas de una versión pasan, ¿podés afirmar que no tiene errores? ¿Por qué?', 'No. Las pruebas muestran cómo se comportó el sistema en los casos que se probaron: aportan evidencia, pero un error puede estar en un caso que nadie probó.')}
<p>Las pruebas se clasifican de tres maneras: por <b>nivel</b> (qué tan grande es lo que se prueba), por <b>lo que evalúan</b> (funciones o calidad) y por <b>cómo se mira</b> el sistema (caja negra o blanca). Además hay tipos con un fin puntual, como regresión, carga y estrés.</p>
<h3>Por nivel: de lo más chico a lo más grande</h3>
${tabla(['Nivel', 'Qué evalúa', 'Ejemplo (sistema de inscripciones)'], [
  ['1 · <b>Unitarias</b>', 'Una pieza chica: una función, un método o una clase. Generalmente las hacen los desarrolladores.', 'Probar sola la función que calcula el promedio.'],
  ['2 · <b>Integración</b>', 'Que varios módulos o componentes funcionen bien <b>juntos</b>.', 'Ver que el módulo de inscripción le pase bien los datos al de pagos.'],
  ['3 · <b>Sistema</b>', 'El sistema <b>completo</b>, contra los requisitos especificados.', 'Recorrer todo (inscribirse, pagar, recibir el comprobante) y compararlo con lo especificado.'],
  ['4 · <b>Aceptación</b>', 'Si satisface al <b>cliente</b> o usuario y está listo para que lo acepte.', 'La facultad lo usa y decide si lo acepta.']
])}
<h3>Por lo que evalúan</h3>
${tabla(['', 'Funcionales', 'No funcionales'], [
  ['Qué evalúan', 'Que el sistema haga bien las <b>funciones</b> especificadas', '<b>Características de calidad</b> que no son una función concreta: rendimiento, seguridad, usabilidad, disponibilidad, escalabilidad'],
  ['Ejemplo', 'Que un usuario pueda iniciar sesión', 'Que la página responda rápido con mucha gente conectada']
])}
<h3>Otros tipos que hay que conocer</h3>
${tabla(['Prueba', 'Para qué sirve', 'Ejemplo (sistema de inscripciones)'], [
  ['<b>Regresión</b>', 'Comprobar que un <b>cambio</b> no rompió lo que antes andaba.', 'Después de corregir un error en pagos, volver a probar la inscripción.'],
  ['<b>Rendimiento</b>', 'Medir tiempos de respuesta, capacidad y comportamiento bajo ciertas cargas.', 'Medir cuánto tarda en emitir el comprobante.'],
  ['<b>Carga</b>', 'Ver cómo se comporta con una <b>cantidad determinada</b> de usuarios o solicitudes (por ejemplo, la esperada).', 'Simular los 2000 alumnos que se esperan el primer día.'],
  ['<b>Estrés</b>', 'Ver cómo responde si se lo lleva <b>más allá</b> de sus condiciones normales.', 'Simular muchos más alumnos de los que podrían entrar, para ver cómo reacciona.'],
  ['<b>Seguridad</b>', 'Buscar vulnerabilidades y revisar cómo se protege la información.', 'Intentar ver las notas de otro alumno sin permiso.'],
  ['<b>Usabilidad</b>', 'Ver qué tan fácil es de usar.', 'Ver si un alumno nuevo se inscribe sin pedir ayuda.']
])}
${ojo('<b>Carga</b> = la cantidad prevista. <b>Estrés</b> = pasarse del límite a propósito. <b>Regresión</b> no tiene nada que ver con la cantidad de usuarios: es volver a probar después de un cambio.')}
${pensa('Una prueba de carga y una de estrés pueden simular muchísimos usuarios. Entonces, ¿en qué se diferencian?', 'En el objetivo. La de <b>carga</b> usa una cantidad determinada (por ejemplo, la prevista) para ver cómo se comporta el sistema. La de <b>estrés</b> se pasa a propósito de las condiciones normales para ver cómo responde ante una situación extrema.')}
<h3>Caja negra y caja blanca</h3>
<p><b>Caja negra es</b> probar <b>sin mirar el código</b>: das una entrada y comparás la salida con la esperada. <b>Caja blanca es</b> probar <b>mirando el código</b>: se revisan condiciones, bucles, caminos de ejecución y <b>cobertura</b> (qué parte del código llegaron a ejecutar las pruebas).</p>
${tabla(['', 'Caja negra', 'Caja blanca'], [
  ['¿Se conoce el código?', 'No: se ignora la estructura interna', 'Sí: se conoce la estructura interna'],
  ['En qué se fija', 'Entrada → sistema → salida: si la salida es la esperada', 'Código, condiciones, bucles, caminos de ejecución y cobertura'],
  ['Ejemplo', 'Cargar las notas 7 y 8 y ver que el promedio dé 7,5', 'Revisar que las pruebas pasen por las dos ramas del «if» que decide si el alumno aprueba']
])}
${pensa('¿Podría una tester hacer una prueba de caja blanca si no tiene acceso al código fuente?', 'No: la caja blanca analiza condiciones, bucles y caminos de ejecución, y para eso hay que conocer la estructura interna. Sin el código solo puede comparar entradas con salidas esperadas: eso es caja negra.')}
${extra(`<p><b>Conexiones con otros temas.</b> La idea de <b>caja negra</b> ya apareció en la TGS (un elemento del que importa qué hace, no cómo está hecho) y en los casos de uso (el sistema visto desde afuera). Y un requisito <b>verificable</b> (testeable) de la ERS es uno cuyo cumplimiento se puede comprobar con un proceso finito y no costoso, como una prueba.</p>`)}
`,
      mem: ['Probar = encontrar defectos, no demostrar que no hay.', 'Niveles: unitaria → integración → sistema → aceptación.', 'Funcional = hace lo que debe · no funcional = rendimiento, seguridad, usabilidad, disponibilidad, escalabilidad.', 'Carga = cantidad prevista · estrés = más allá del límite · regresión = después de un cambio.', 'Caja negra = entrada/salida sin ver el código · caja blanca = código, caminos y cobertura.'],
      src: 'Resumen de cátedra (Calidad), secciones 7 y 8; resumen general (conexiones)',
      chk: [
        { id: 'cal4-c1', t: 's', q: '¿Qué nivel de prueba verifica que distintos módulos funcionen bien cuando se combinan?',
          o: ['Integración', 'Unitaria', 'Aceptación'],
          w: 'Las pruebas de integración verifican que módulos o componentes funcionen correctamente al combinarse.',
          n: [null, 'La unitaria evalúa una sola función, método o clase.', 'La de aceptación decide si el cliente acepta el software.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal4-c2', t: 'vf', q: 'En una prueba de caja negra, el tester analiza los bucles y los caminos de ejecución del código.',
          o: ['Falso: en caja negra no se conoce el código; eso es caja blanca', 'Verdadero: caja negra significa revisar el código por dentro', 'Verdadero: ambas cajas analizan el código de la misma forma'],
          w: 'En caja negra solo se mira entrada y salida, sin conocer la estructura interna; los bucles, condiciones y caminos se analizan en caja blanca.',
          n: [null, 'Es al revés: «negra» porque no se ve el interior.', 'Se diferencian justamente en si se conoce o no el código.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal4-c3', t: 'comp', q: 'Las pruebas de ___ comprueban que los cambios no hayan roto funcionalidades que antes andaban.',
          o: ['regresión', 'estrés', 'aceptación'],
          w: 'La prueba de regresión se hace después de un cambio para verificar que lo que ya funcionaba siga funcionando.',
          n: [null, 'Estrés lleva el sistema más allá de sus condiciones normales.', 'Aceptación determina si el cliente acepta el software.'],
          src: 'Resumen de cátedra (Calidad)' }
      ] },

    /* ───────────────────────── Lección 5 ───────────────────────── */
    { id: 'cal5',
      t: 'Auditoría y certificación',
      min: 8,
      pp: 'Una <b>auditoría</b> es una evaluación sistemática, independiente y documentada que busca evidencia de que se cumplen normas o procedimientos. La <b>certificación</b> es cuando un organismo independiente audita a una organización y, si cumple una norma (por ejemplo, la ISO 9001), le da un certificado.',
      obj: ['Definir auditoría y explicar por qué es una actividad de QA.', 'Reconocer el tipo de auditoría según quién audita a quién.', 'Ordenar las etapas de la certificación y distinguir una auditoría de software de las pruebas.'],
      html: `
${def('<p><b>Una auditoría es</b> una evaluación <b>sistemática</b> (sigue un método), <b>independiente</b> (quien audita no evalúa su propio trabajo) y <b>documentada</b> (todo queda por escrito), que busca <b>evidencias</b> para saber si se cumplen ciertos criterios, requisitos, normas o procedimientos.</p>')}
<p>En calidad, una auditoría responde una pregunta: ¿la organización <b>trabaja como dijo que iba a trabajar</b>? Por eso es una actividad de <b>QA</b>.</p>
${ej('Una inspección de bromatología en un restaurante: el inspector sigue una lista, revisa si se cumplen las normas de higiene, mira los registros y deja un acta por escrito. No cocina ni prueba los platos: controla cómo se trabaja.')}
<p>Sus <b>objetivos</b>: detectar incumplimientos, verificar que se cumplan las normas, encontrar oportunidades de mejora, comprobar que los procesos funcionen y obtener <b>evidencia objetiva</b>.</p>
${pensa('Una auditoría también encuentra problemas. Entonces, ¿por qué es una actividad de QA y no de QC?', 'Porque lo que examina es si la organización trabaja como dijo que iba a trabajar: el cumplimiento de procesos, normas y procedimientos. QC, en cambio, verifica el <b>producto</b>, por ejemplo ejecutando pruebas o inspeccionando el software.')}
<h3>Tipos de auditoría</h3>
${tabla(['Tipo', 'Quién audita a quién', 'Para qué sirve / ejemplo'], [
  ['<b>Interna</b>', 'La propia organización (o gente que trabaja para ella).', 'Evaluarse y detectar problemas <b>antes</b> de una auditoría externa. Ej.: el área de calidad revisa cada trimestre cómo se gestionan los requisitos.'],
  ['<b>Externa</b>', 'Una organización o un auditor independiente.', 'Evaluar desde afuera. Ej.: revisar si se cumple una norma para certificar.'],
  ['<b>1.ª parte</b>', 'La organización a sí misma.', 'Autoevaluación. Ej.: una software factory revisa sus propios procesos.'],
  ['<b>2.ª parte</b>', 'Una organización a otra con la que tiene relación.', 'Que un <b>cliente</b> controle a su <b>proveedor</b>. Ej.: un supermercado revisa cómo trabaja la empresa que le hace el sistema de cajas.'],
  ['<b>3.ª parte</b>', 'Un organismo <b>independiente</b>.', 'Evaluar la conformidad para una <b>certificación</b>. Ej.: un organismo certificador evalúa si una empresa cumple la ISO 9001.']
])}
${clave('Para ubicar la «parte», preguntate <b>quién audita a quién</b>: yo a mí (1.ª), mi cliente a mí (2.ª), un tercero independiente que certifica (3.ª).')}
${ojo('Son dos formas de clasificar. <b>Interna/externa</b> mira si quien audita es de adentro o de afuera. <b>1.ª/2.ª/3.ª parte</b> mira la relación entre quien audita y quien es auditado. La interna es de 1.ª parte; las de 2.ª y 3.ª parte son externas.')}
<h3>Auditoría de software</h3>
<p><b>Una auditoría de software es</b> una evaluación sistemática de los programas, procesos y prácticas tecnológicas de una organización. Verifica <b>calidad</b>, <b>seguridad</b> y <b>cumplimiento normativo</b> (licencias, contratos, protección de datos). Busca riesgos, vulnerabilidades, código inseguro y deuda técnica (atajos en el código que después cuestan trabajo) antes de que los problemas crezcan.</p>
${tabla(['', 'Pruebas', 'Auditoría de software'], [
  ['Qué revisan', 'Que el sistema <b>funcione</b>, durante el desarrollo', 'Calidad técnica, seguridad, <b>normativa</b>, licencias y <b>procesos</b> de la organización'],
  ['Alcance', 'Más acotado', 'Más amplio: incluye a las pruebas y suma lo demás'],
  ['Ejemplo', 'Ver que el cálculo de un descuento dé bien', 'Ver que las licencias estén en regla y que se respete la protección de datos']
])}
<p>Lo que encuentra la auditoría (los <b>hallazgos</b>) se documenta con sus riesgos y se clasifica por <b>severidad</b>: crítico, alto, medio o bajo. Después se prioriza: primero se corrige lo más grave.</p>
${pensa('Todas las pruebas de un sistema pasaron. ¿Puede igual una auditoría de software encontrar problemas?', 'Sí. La auditoría es más amplia: además de la calidad técnica revisa licencias, protección de datos, inventario y procesos de la organización, cosas que las pruebas del sistema no miran.')}
<h3>Certificación</h3>
${def('<p><b>La certificación es</b> el proceso en que un <b>organismo independiente</b> evalúa si una organización (o un producto, servicio o sistema) cumple los requisitos de una norma. Si cumple, le da un certificado. Es una auditoría de <b>3.ª parte</b>.</p>')}
<p>El ejemplo típico es certificar el sistema de gestión de calidad con la <b>ISO 9001</b>. El camino tiene ocho etapas:</p>
${tabla(['Etapa', 'Qué se hace', 'Quién'], [
  ['1 · <b>Preparación</b>', 'Analizar los requisitos de la norma y ver qué hay que implementar o mejorar.', 'La empresa'],
  ['2 · <b>Implementación</b>', 'Desarrollar y documentar los procesos: procedimientos, registros, indicadores, controles.', 'La empresa'],
  ['3 · <b>Auditoría interna</b>', 'Buscar incumplimientos <b>antes</b> de la evaluación externa.', 'La empresa'],
  ['4 · <b>Revisión y corrección</b>', 'Corregir las no conformidades (lo que no cumple) y aplicar acciones correctivas.', 'La empresa'],
  ['5 · <b>Auditoría de certificación</b>', 'Se hace en dos etapas. <b>Etapa 1:</b> revisa la documentación, la preparación y las condiciones del sistema. <b>Etapa 2:</b> evalúa la implementación y la eficacia en la práctica.', 'El organismo certificador'],
  ['6 · <b>Decisión de certificación</b>', 'Si se cumplen los requisitos, se otorga el certificado.', 'El organismo certificador'],
  ['7 · <b>Auditorías de seguimiento</b>', 'Auditorías periódicas mientras el certificado está vigente.', 'El organismo certificador'],
  ['8 · <b>Recertificación</b>', 'Al terminar el período, una nueva evaluación para renovarlo.', 'El organismo certificador']
])}
${ojo('El certificado <b>no es para siempre</b>: hay seguimiento mientras está vigente y recertificación al final. Y la auditoría interna va <b>antes</b> de la de certificación. Etapa 1 = <b>papeles</b>; etapa 2 = <b>práctica</b>.')}
${pensa('¿Qué sentido tiene que la empresa se audite a sí misma antes de que venga el organismo certificador?', 'Detectar los incumplimientos a tiempo y corregirlos en la etapa de revisión y corrección, antes de que los encuentre el certificador. Así llega preparada a la evaluación externa.')}
${extra(`<p><b>Los nueve pasos de una auditoría de software:</b></p>
<ol><li>Definir el alcance y los objetivos (qué se revisa y con qué criterio).</li><li>Recopilar la documentación.</li><li>Inventariar los activos de software: qué aplicaciones, versiones y dependencias hay.</li><li>Analizar el código fuente y la arquitectura.</li><li>Hacer pruebas de funcionamiento y de seguridad.</li><li>Verificar el cumplimiento normativo.</li><li>Documentar los hallazgos y los riesgos.</li><li>Priorizar y ejecutar las acciones correctivas.</li><li>Validar las correcciones y cerrar.</li></ol>
<p>El primer paso es fijar el alcance porque una auditoría compara lo que encuentra contra ciertos criterios: sin criterio definido, no hay contra qué comparar.</p>
<p><b>Antes de auditar</b> se recomiendan dos análisis: <b>SAST</b> (estático: revisa el código sin ejecutarlo) y <b>DAST</b> (dinámico: prueba el sistema funcionando).</p>
<p><b>«Externa» en el artículo de auditoría de software:</b> además del auditor independiente, incluye al <b>proveedor de software</b> (Microsoft, Oracle, Adobe) que controla que se respeten sus licencias. Para el examen, usá las definiciones de la tabla de tipos: el artículo es de una empresa de testing.</p>`)}
`,
      mem: ['Auditoría = sistemática + independiente + documentada → busca evidencia. Es QA.', '1.ª parte = me audito yo · 2.ª = el cliente al proveedor · 3.ª = organismo independiente (certificación).', 'Auditoría de software > pruebas: suma normativa, licencias y procesos. Hallazgos: crítico, alto, medio, bajo.', 'Certificación: preparación → implementación → auditoría interna → corrección → auditoría de certificación → decisión → seguimiento → recertificación.', 'Auditoría de certificación: etapa 1 = documentación · etapa 2 = práctica.'],
      src: 'Resumen de cátedra (Calidad), secciones 9 y 11; Testing IT: Auditoría de software',
      chk: [
        { id: 'cal5-c1', t: 's', q: 'Una empresa automotriz audita los procesos de la fábrica que le provee los tableros electrónicos. ¿Qué tipo de auditoría es?',
          o: ['De segunda parte', 'De primera parte', 'De tercera parte'],
          w: 'La de segunda parte la hace una organización sobre otra con la que tiene relación, como un cliente sobre su proveedor.',
          n: [null, 'La de primera parte es la organización sobre sus propios procesos.', 'La de tercera parte la hace un organismo independiente, para certificar.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal5-c2', t: 'vf', q: 'Una vez otorgado el certificado ISO 9001, no se vuelve a auditar a la organización hasta que pide otro distinto.',
          o: ['Falso: hay auditorías de seguimiento y luego recertificación', 'Verdadero: el certificado es permanente una vez otorgado', 'Verdadero: solo se audita de nuevo si la organización cambia de norma'],
          w: 'Durante la vigencia se hacen auditorías periódicas de seguimiento y, al terminar el período, una recertificación.',
          n: [null, 'El certificado tiene un período de vigencia y se renueva con la recertificación.', 'El seguimiento es periódico y no depende de cambiar de norma.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal5-c3', t: 'comp', q: 'Una auditoría es una evaluación sistemática, independiente y ___ destinada a obtener evidencias.',
          o: ['documentada', 'automatizada', 'confidencial'],
          w: 'La definición tiene tres adjetivos: sistemática, independiente y documentada.',
          n: [null, 'El material no exige que sea automatizada.', 'La definición no habla de confidencialidad.'],
          src: 'Resumen de cátedra (Calidad)' }
      ] }
  ],

  preguntas: [
    /* ── cal1: gestión de calidad, planificación, QA y QC ── */
    { id: 'cal-01', l: 'cal1', t: 's', dif: 1,
      q: '¿Qué enfoque tiene el aseguramiento de la calidad (QA)?',
      o: ['Preventivo: cuida que los procesos sean adecuados y se cumplan', 'Detectivo: revisa el producto obtenido para encontrar defectos', 'Correctivo: arregla los errores que reporta el cliente final', 'Contractual: controla que se cumplan los plazos del contrato'],
      w: 'QA actúa sobre el proceso y es preventivo: si los procesos son adecuados y se siguen, se evitan defectos.',
      n: [null, 'Ese es el enfoque de QC.', 'El material no define QA como corrección de errores reportados.', 'El material no vincula QA con plazos contractuales.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-02', l: 'cal1', t: 's', dif: 1,
      q: '¿Qué pregunta busca responder el control de calidad (QC)?',
      o: ['¿El producto cumple los requisitos y estándares?', '¿Estamos usando correctamente los procesos definidos?', '¿Qué estándares de calidad vamos a cumplir y cómo?'],
      w: 'QC verifica el producto obtenido para detectar errores, defectos o incumplimientos de los requisitos.',
      n: [null, 'Esa es la pregunta de QA, que mira el proceso.', 'Esa es la pregunta de la planificación de la calidad.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-03', l: 'cal1', t: 'caso', dif: 3,
      q: 'En una software factory, la regla es que todo código pase por una revisión antes de incorporarse al proyecto. Una analista revisa periódicamente si los equipos realmente cumplen esa regla. ¿Qué está haciendo?',
      o: ['Aseguramiento de la calidad (QA)', 'Control de calidad (QC)', 'Planificación de la calidad', 'Pruebas de aceptación'],
      w: 'Verificar que un procedimiento definido se esté cumpliendo es QA: mira el proceso, no el producto.',
      n: [null, 'QC revisaría el producto (el código o el sistema) en busca de defectos, no el cumplimiento de la regla.', 'La planificación define la regla; acá ya está definida y se controla su cumplimiento.', 'La aceptación evalúa si el cliente acepta el software.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-04', l: 'cal1', t: 'caso', dif: 3,
      q: 'Un tester ejecuta los casos de prueba del módulo de facturación, anota en el sistema de tickets cada defecto que encuentra y, cuando el equipo lo corrige, verifica el resultado. ¿A qué parte de la gestión de calidad pertenece su trabajo?',
      o: ['Control de calidad (QC)', 'Aseguramiento de la calidad (QA)', 'Planificación de la calidad', 'Auditoría de tercera parte'],
      w: 'Ejecutar pruebas, detectar y registrar defectos y verificar las correcciones son actividades de QC, con enfoque detectivo sobre el producto.',
      n: [null, 'QA revisa si los procesos se siguen; acá se revisa el producto.', 'La planificación decide qué pruebas se harán, no las ejecuta.', 'Una auditoría de tercera parte la hace un organismo independiente.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-05', l: 'cal1', t: 'par', dif: 1,
      q: 'Uní cada parte de la gestión de calidad con la pregunta que busca responder.',
      o: [['Planificación de la calidad', '¿Qué calidad queremos y cómo la vamos a lograr?'], ['Aseguramiento (QA)', '¿Estamos usando bien los procesos definidos?'], ['Control (QC)', '¿El producto cumple los requisitos y estándares?']],
      w: 'La planificación fija objetivos y medios, QA revisa el proceso y QC revisa el producto.',
      src: 'Resumen de cátedra (Calidad); resumen general, tema 7' },
    { id: 'cal-06', l: 'cal1', t: 'm', dif: 2,
      q: 'La responsable de calidad de una software factory arma su agenda del mes. Marcá todas las tareas que son de aseguramiento de la calidad (QA).',
      o: ['Revisar si los equipos cumplen el procedimiento de revisión de código', 'Dictar un curso interno sobre el estándar de codificación de la empresa', 'Auditar cómo se gestionan los requisitos en los proyectos', 'Analizar las métricas del proceso para proponer mejoras', 'Ejecutar los casos de prueba de la versión que sale el viernes', 'Registrar en el gestor los defectos hallados en la última versión'],
      c: [0, 1, 2, 3],
      w: 'QA mira el proceso con enfoque preventivo: revisiones de procesos, capacitación, auditorías, análisis de métricas y mejora continua. Ojo: establecer las métricas es planificación; analizarlas para mejorar el proceso es QA. Probar la versión y registrar sus defectos es trabajar sobre el producto (QC).',
      n: [null, null, null, null, 'Ejecutar pruebas sobre el producto es una actividad de QC.', 'Detectar y registrar defectos del producto es una actividad de QC.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-07', l: 'cal1', t: 'vf', dif: 2,
      q: 'Las auditorías son una actividad de control de calidad (QC), porque detectan incumplimientos.',
      o: ['Falso: son de QA, porque verifican que se trabaje según lo establecido', 'Verdadero: QC incluye toda actividad que detecte algún problema', 'Verdadero: las auditorías consisten en ejecutar pruebas sobre el producto'],
      w: 'Las auditorías son actividades de QA: revisan si los procesos se siguen. QC es la verificación del producto.',
      n: [null, 'QC se define por actuar sobre el producto, no por «detectar» cualquier cosa.', 'Las pruebas son QC; la auditoría evalúa el cumplimiento de criterios y procedimientos.'],
      src: 'Resumen de cátedra (Calidad); resumen general, tema 7 (Ojo)' },
    { id: 'cal-08', l: 'cal1', t: 'comp', dif: 1,
      q: 'La planificación de la calidad se realiza principalmente ___ del proyecto.',
      o: ['antes y durante las primeras etapas', 'al final, una vez terminadas las pruebas', 'durante la etapa de mantenimiento'],
      w: 'Planificar es definir de antemano qué requisitos y estándares cumplir y cómo; por eso se hace antes y al inicio.',
      n: [null, 'Al final ya no se puede decidir cómo alcanzar la calidad.', 'El material no la ubica en el mantenimiento.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-09', l: 'cal1', t: 's', dif: 2,
      q: 'Un líder de proyecto dice: «Nuestra gestión de calidad es buena: al final de cada proyecto probamos todo». ¿Qué le falta a ese enfoque?',
      o: ['Prevenir errores y detectarlos temprano, no solo encontrarlos al final', 'Nada: probar todo al final cubre lo que pide la gestión de calidad', 'Repetir las mismas pruebas una segunda vez antes de cada entrega', 'Reemplazar las pruebas finales por una certificación ISO 9001'],
      w: 'La gestión de calidad busca prevenir errores, detectar problemas tempranamente y lograr un producto confiable. Probar solo al final es únicamente control (QC) tardío: falta planificar y asegurar el proceso.',
      n: [null, 'Probar al final es solo QC; faltan la planificación y el aseguramiento del proceso.', 'Repetir pruebas sigue siendo detectar al final, no prevenir.', 'La ISO 9001 certifica el sistema de gestión; no reemplaza las pruebas del producto.'],
      src: 'Resumen de cátedra (Calidad)' },

    /* ── cal2: normas ISO ── */
    { id: 'cal-10', l: 'cal2', t: 's', dif: 1,
      q: '¿Qué norma establece los requisitos para que una organización certifique su sistema de gestión de calidad?',
      o: ['ISO 9001', 'ISO 9000', 'ISO/IEC 12207', 'ISO/IEC 25010'],
      w: 'ISO 9001 es la norma más importante de la familia ISO 9000 para la certificación de sistemas de gestión de calidad.',
      n: [null, 'ISO 9000 presenta fundamentos y terminología.', 'La 12207 organiza los procesos del ciclo de vida del software.', 'La 25010 evalúa la calidad del producto de software.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-11', l: 'cal2', t: 'par', dif: 1,
      q: 'Uní cada norma con su tema.',
      o: [['ISO 9000', 'Fundamentos y vocabulario de la gestión de calidad'], ['ISO 9001', 'Requisitos para certificar un sistema de gestión de calidad'], ['ISO/IEC 12207', 'Procesos del ciclo de vida del software'], ['ISO/IEC 25010', 'Calidad del producto de software'], ['ISO/IEC 27001', 'Seguridad de la información']],
      w: '9000: fundamentos y vocabulario; 9001: certificación; 12207: ciclo de vida; 25010: calidad del producto; 27001: seguridad de la información.',
      src: 'Resumen de cátedra (Calidad); Testing IT: Auditoría de software' },
    { id: 'cal-12', l: 'cal2', t: 'caso', dif: 3,
      q: 'Un equipo quiere un marco para evaluar su aplicación móvil en usabilidad, fiabilidad, mantenibilidad y portabilidad. ¿Qué norma le sirve?',
      o: ['ISO/IEC 25010', 'ISO/IEC 12207', 'ISO 9001', 'ISO 9000'],
      w: 'La 25010 se usa para evaluar la calidad de productos de software, e incluye exactamente esas características.',
      n: [null, 'La 12207 organiza procesos del ciclo de vida, no evalúa el producto.', 'La 9001 certifica el sistema de gestión de calidad de la organización.', 'La 9000 da fundamentos y vocabulario.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-13', l: 'cal2', t: 'm', dif: 1,
      q: 'Marcá todas las características de calidad que incluye la ISO/IEC 25010.',
      o: ['Usabilidad', 'Fiabilidad', 'Portabilidad', 'Mantenibilidad', 'Rentabilidad', 'Trazabilidad'],
      c: [0, 1, 2, 3],
      w: 'Son ocho: adecuación funcional, eficiencia del desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad.',
      n: [null, null, null, null, 'No figura entre las características de la 25010.', 'No figura entre las características de la 25010.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-14', l: 'cal2', t: 'vf', dif: 2,
      q: 'ISO 9000 es la norma con la que una organización certifica su sistema de gestión de calidad.',
      o: ['Falso: la 9000 da fundamentos y terminología; se certifica con la 9001', 'Verdadero: es la norma principal de la familia y la única certificable', 'Verdadero: la 9001 es solo una versión anterior de la ISO 9000'],
      w: 'La familia se llama ISO 9000, pero la norma ISO 9000 presenta fundamentos y vocabulario. La de certificación es la ISO 9001.',
      n: [null, 'La certificable es la 9001, la más importante de la familia para certificar.', 'Son normas distintas de la misma familia, no versiones.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-15', l: 'cal2', t: 'comp', dif: 1,
      q: 'La norma ___ define un marco para los procesos del ciclo de vida del software: adquisición, desarrollo, operación, mantenimiento, gestión y soporte.',
      o: ['ISO/IEC 12207', 'ISO/IEC 25010', 'ISO 9001', 'ISO/IEC 27001'],
      w: 'La 12207 está relacionada con los procesos del ciclo de vida del software.',
      n: [null, 'La 25010 evalúa la calidad del producto.', 'La 9001 trata la certificación del sistema de gestión de calidad.', 'La 27001 trata la seguridad de la información.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-16', l: 'cal2', t: 'caso', dif: 3,
      q: 'Una consultora de sistemas quiere un certificado que demuestre a sus clientes que gestiona sus procesos, cumple requisitos del cliente y legales, evalúa riesgos, mide resultados y mejora continuamente. ¿Bajo qué norma debería certificarse?',
      o: ['ISO 9001', 'ISO/IEC 25010', 'ISO/IEC 12207', 'CMMI nivel 1'],
      w: 'Esos son, punto por punto, los requisitos que la ISO 9001 pide a un sistema de gestión de calidad certificable.',
      n: [null, 'La 25010 evalúa productos de software, no el sistema de gestión de la empresa.', 'La 12207 da un marco de procesos del ciclo de vida; el material no la presenta como norma de certificación.', 'CMMI no es una norma ISO, y el nivel 1 es el de procesos impredecibles.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-17', l: 'cal2', t: 's', dif: 2,
      q: '¿Cuál es la diferencia entre ISO/IEC 12207 e ISO/IEC 25010?',
      o: ['La 12207 organiza los procesos del ciclo de vida; la 25010 evalúa el producto', 'La 12207 evalúa el producto; la 25010 organiza los procesos del ciclo de vida', 'La 12207 da el vocabulario; la 25010 fija los requisitos para certificar', 'La 12207 trata la seguridad; la 25010 trata la gestión de calidad'],
      w: 'La 12207 mira los procesos (adquisición, desarrollo, operación, mantenimiento); la 25010, la calidad del producto de software.',
      n: [null, 'Está invertido.', 'Eso describe a la ISO 9000 y la ISO 9001.', 'La seguridad de la información es la 27001.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-18', l: 'cal2', t: 's', dif: 2,
      q: '¿Con qué parte del tema de requerimientos se conecta la ISO/IEC 25010?',
      o: ['Con los requisitos no funcionales y los atributos de calidad de la ERS', 'Con las técnicas de elicitación, como entrevistas y cuestionarios', 'Con los casos de uso que describen las funciones del sistema', 'Con el estudio de factibilidad económica del proyecto'],
      w: 'Las características de la 25010 (usabilidad, fiabilidad, seguridad…) son atributos de calidad, como los que piden los requisitos no funcionales y la sección 3.5 (atributos del sistema) de la ERS.',
      n: [null, 'La elicitación es cómo se obtienen los requisitos, no qué calidad debe tener el producto.', 'Los casos de uso describen funciones; la 25010 trata atributos de calidad.', 'El material no conecta la 25010 con la factibilidad.'],
      src: 'Resumen general de la materia (conexiones)' },

    /* ── cal3: CMMI ── */
    { id: 'cal-19', l: 'cal3', t: 'ord', dif: 1,
      q: 'Ordená los niveles de madurez de CMMI, del 1 al 5.',
      o: ['Inicial', 'Gestionado', 'Definido', 'Gestionado cuantitativamente', 'Optimizado'],
      w: 'Nivel 1 Inicial, 2 Gestionado, 3 Definido, 4 Gestionado cuantitativamente y 5 Optimizado.',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-20', l: 'cal3', t: 'par', dif: 1,
      q: 'Uní cada nivel de CMMI con su característica principal.',
      o: [['Inicial', 'Procesos impredecibles; depende de las personas'], ['Gestionado', 'Proyectos planificados y controlados'], ['Definido', 'Procesos estandarizados en toda la organización'], ['Gestionado cuantitativamente', 'Uso de métricas y estadísticas'], ['Optimizado', 'Mejora continua y prevención de defectos']],
      w: 'Cada nivel suma algo: plan por proyecto (2), estándar de toda la organización (3), métricas (4) y mejora continua (5).',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-21', l: 'cal3', t: 's', dif: 2,
      q: 'Una empresa recibe el resultado de una evaluación con CMMI (<em>Capability Maturity Model Integration</em>). ¿Sobre qué le informa ese resultado?',
      o: ['Sobre qué tan definidos, gestionados y optimizados están sus procesos', 'Sobre la usabilidad y la fiabilidad de un producto de software concreto', 'Sobre si su sistema de gestión cumple los requisitos de la ISO 9001', 'Sobre cuántos defectos encontraron las pruebas de la última versión'],
      w: 'CMMI es un modelo de madurez de procesos: permite conocer qué tan definidos, gestionados y optimizados están los procesos de la organización.',
      n: [null, 'Evaluar un producto concreto es lo que hace un modelo como la ISO/IEC 25010.', 'Eso lo determina una auditoría de certificación ISO 9001, no CMMI.', 'Contar defectos del producto es control de calidad (QC).'],
      src: 'Nextech: ¿Qué es CMMI?; Resumen de cátedra (Calidad)' },
    { id: 'cal-22', l: 'cal3', t: 'caso', dif: 3,
      q: 'En una empresa, cada proyecto sale adelante gracias a dos o tres programadores «héroes». No hay procesos claros, los resultados varían mucho de un proyecto a otro y se trabaja apagando incendios. ¿En qué nivel de CMMI está?',
      o: ['Nivel 1, Inicial', 'Nivel 2, Gestionado', 'Nivel 3, Definido', 'Nivel 5, Optimizado'],
      w: 'Procesos poco definidos, resultados variables, reacción ante problemas y dependencia de esfuerzos individuales describen el nivel Inicial.',
      n: [null, 'En el nivel 2 los proyectos ya se planifican, se siguen y se controlan.', 'En el nivel 3 hay procesos documentados y estandarizados.', 'En el nivel 5 hay mejora continua y prevención de defectos.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-23', l: 'cal3', t: 'caso', dif: 3,
      q: 'Una organización tiene sus procesos documentados y estandarizados a nivel de toda la empresa; cada proyecto parte de esos procesos comunes y los adapta. Todavía no gestiona con métricas ni estadísticas. ¿Qué nivel de CMMI alcanzó?',
      o: ['Nivel 3, Definido', 'Nivel 2, Gestionado', 'Nivel 4, Gestionado cuantitativamente', 'Nivel 5, Optimizado'],
      w: 'Procesos documentados, estandarizados e integrados a nivel organizacional, que los proyectos adaptan, es la definición del nivel 3.',
      n: [null, 'El nivel 2 gestiona cada proyecto, pero sin estándar común de la organización.', 'El caso dice que todavía no usa métricas ni estadísticas, que son lo propio del nivel 4.', 'El nivel 5 exige además mejora continua, por encima del 4.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-24', l: 'cal3', t: 'vf', dif: 2,
      q: 'En el nivel 4 de CMMI los procesos se gestionan con datos y métricas, y se usan estadísticas para controlar y predecir su comportamiento.',
      o: ['Verdadero: es el nivel Gestionado cuantitativamente', 'Falso: eso describe al nivel 2, llamado Gestionado', 'Falso: eso describe al nivel 5, llamado Optimizado'],
      w: 'El nivel 4, Gestionado cuantitativamente, se define por el uso de métricas y estadísticas.',
      n: [null, 'El nivel 2 planifica y controla proyectos, pero sin gestión cuantitativa.', 'El nivel 5 se define por la mejora continua y el ataque a las causas de los problemas.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-25', l: 'cal3', t: 'vf', dif: 2,
      q: 'En CMMI, un área de proceso equivale a un proceso de la organización.',
      o: ['Falso: un proceso puede cubrir varias áreas, y un área varios procesos', 'Verdadero: cada área de proceso se implementa como un único proceso propio', 'Verdadero: el área de proceso es el proceso que manda el modelo'],
      w: 'El área de proceso es el bloque básico del modelo (objetivos y actividades típicas) y no es un proceso: la relación entre áreas y procesos no es uno a uno.',
      n: [null, 'La relación no es uno a uno.', 'El modelo no manda procesos: es una abstracción, un mapa.'],
      src: 'Nextech: ¿Qué es CMMI?' },
    { id: 'cal-26', l: 'cal3', t: 'caso', dif: 3,
      q: 'El gerente de una software factory propone: «Descarguemos CMMI y ejecutemos cada área de proceso, paso por paso, en lugar de nuestros procedimientos actuales». ¿Qué le responderías?',
      o: ['Que CMMI es un modelo: conviene usarlo como mapa de lo que les falta a los procesos actuales', 'Que está bien, porque cada área de proceso equivale a un proceso que la empresa debe ejecutar', 'Que antes hay que certificar ISO 9001, porque CMMI es una parte de esa norma', 'Que está bien, siempre que empiecen directamente por las prácticas del nivel 5'],
      w: 'Un modelo es una abstracción, como una maqueta: nadie se muda a ella. Seguir CMMI al pie de la letra como si fuera un proceso es el error típico; se usa como mapa para ver vacíos en los procesos que ya existen.',
      n: [null, 'Un área de proceso no equivale a un proceso: un proceso puede cubrir varias áreas y viceversa.', 'CMMI no es una norma ISO: lo desarrollaron la industria, el gobierno y el SEI.', 'El problema no es por qué nivel empezar, sino tratar el modelo como un proceso a ejecutar.'],
      src: 'Nextech: ¿Qué es CMMI?' },
    { id: 'cal-27', l: 'cal3', t: 'caso', dif: 3,
      q: 'Para cubrir el área de proceso «administración de configuración» de CMMI, una empresa usa dos procedimientos propios: uno de control de versiones y otro de manejo de pedidos de cambio. ¿Es correcto que un área quede cubierta por dos procesos?',
      o: ['Sí: un área de proceso puede abarcar varios procesos de la organización', 'No: cada área de proceso tiene que implementarse como un único proceso', 'No: primero tiene que unir los dos procedimientos en uno solo por área', 'Sí, pero solo si la empresa ya alcanzó el nivel 5, Optimizado'],
      w: 'El área de proceso es un bloque del modelo con objetivos y actividades típicas, y no es un proceso: un proceso puede cubrir varias áreas y un área puede abarcar varios procesos.',
      n: [null, 'La relación entre áreas y procesos no es uno a uno.', 'No hace falta: el modelo no exige un proceso por área.', 'El material no ata la relación área-proceso a ningún nivel de madurez.'],
      src: 'Nextech: ¿Qué es CMMI?' },
    { id: 'cal-28', l: 'cal3', t: 's', dif: 2,
      q: 'Dos empresas sufren el mismo recorte de plazo. En A el equipo entra en pánico y abandona sus procesos; en B se adapta con calma y sigue trabajando. ¿Qué muestra esa diferencia sobre la madurez de cada una?',
      o: ['Que B es más madura: tiene más capacidad de administrar riesgos', 'Que A es más madura, porque reacciona rápido ante el problema', 'Que B tiene programadores más talentosos, sin importar los procesos', 'Que A necesita hacer más pruebas de estrés sobre su producto'],
      w: 'La madurez indica la capacidad de administrar riesgos. Bajo presión, la organización madura se adapta y sigue; la inmadura entra en pánico o abandona los procesos.',
      n: [null, 'Reaccionar con pánico y abandonar los procesos es la conducta inmadura.', 'Depender del talento individual es lo propio del nivel 1; la madurez es de la organización.', 'La prueba de estrés evalúa el producto, no cómo reacciona la organización.'],
      src: 'Nextech: ¿Qué es CMMI?' },

    /* ── cal4: pruebas de software ── */
    { id: 'cal-29', l: 'cal4', t: 'ord', dif: 1,
      q: 'Ordená los niveles de prueba, de la unidad más pequeña al sistema que acepta el cliente.',
      o: ['Unitarias', 'Integración', 'Sistema', 'Aceptación'],
      w: 'Unitarias (una función o clase) → integración (módulos combinados) → sistema (todo contra los requisitos) → aceptación (el cliente decide si lo acepta).',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-30', l: 'cal4', t: 'caso', dif: 3,
      q: 'El equipo corrigió un error en el módulo de pagos. Antes de publicar la versión, vuelve a probar el inicio de sesión y los reportes, que ya funcionaban, para asegurarse de que el cambio no los afectó. ¿Qué prueba hace?',
      o: ['De regresión', 'De estrés', 'De aceptación', 'De carga'],
      w: 'La regresión comprueba que un cambio no haya provocado errores en funcionalidades que antes andaban.',
      n: [null, 'Estrés lleva el sistema más allá de sus condiciones normales.', 'Aceptación decide si el cliente acepta el software; no se enfoca en el efecto de un cambio.', 'Carga mide el comportamiento con una cantidad de usuarios o solicitudes.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-31', l: 'cal4', t: 'caso', dif: 3,
      q: 'Para un sitio de venta de entradas, el equipo simula muchísimos más usuarios de los que el sistema podría recibir en condiciones normales, para ver cómo responde en una situación extrema. ¿Qué prueba hace?',
      o: ['De estrés', 'De carga', 'De regresión', 'De usabilidad'],
      w: 'La prueba de estrés lleva el sistema más allá de sus condiciones normales para ver cómo responde ante situaciones extremas.',
      n: [null, 'La de carga usa una cantidad determinada de usuarios, no busca pasarse del límite normal.', 'Regresión se hace después de un cambio.', 'Usabilidad evalúa la facilidad de uso.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-32', l: 'cal4', t: 'vf', dif: 2,
      q: 'El objetivo de las pruebas de software es demostrar que el sistema no tiene errores.',
      o: ['Falso: buscan encontrar problemas y aportar evidencia sobre el comportamiento', 'Verdadero: si todas las pruebas pasan, el sistema queda libre de errores', 'Verdadero: ese es el objetivo de las pruebas de aceptación del cliente'],
      w: 'El objetivo no es demostrar que no hay errores, sino encontrar problemas y dar evidencia del comportamiento.',
      n: [null, 'Que las pruebas pasen no garantiza la ausencia de errores.', 'La aceptación determina si el software satisface al cliente, no prueba que no tenga errores.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-33', l: 'cal4', t: 's', dif: 1,
      q: '¿Qué analiza el evaluador en una prueba de caja blanca?',
      o: ['Código, condiciones, bucles, caminos de ejecución y cobertura', 'Solo las entradas y las salidas, sin mirar el código fuente', 'La facilidad con la que el usuario final usa la interfaz', 'El cumplimiento de licencias y contratos del software'],
      w: 'En caja blanca se conoce la estructura interna y se analizan código, condiciones, bucles, caminos y cobertura.',
      n: [null, 'Eso es caja negra.', 'Eso es una prueba de usabilidad.', 'Eso lo revisa una auditoría de software.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-34', l: 'cal4', t: 'caso', dif: 3,
      q: 'Una tester no tiene acceso al código del sistema de sueldos. Carga los datos de un empleado, ejecuta la liquidación y compara el recibo con el que calculó a mano. ¿Qué tipo de prueba hace?',
      o: ['De caja negra', 'De caja blanca', 'Unitaria del desarrollador', 'De estrés'],
      w: 'Sin conocer la estructura interna, se concentra en entrada → sistema → salida y verifica si la salida es la esperada: caja negra.',
      n: [null, 'La caja blanca requiere conocer el código.', 'Las unitarias las suele hacer el desarrollador sobre una función o clase.', 'No se busca llevar el sistema más allá de su límite.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-35', l: 'cal4', t: 'm', dif: 2,
      q: 'Marcá todas las pruebas que evalúan características no funcionales.',
      o: ['Medir los tiempos de respuesta', 'Buscar vulnerabilidades de seguridad', 'Evaluar qué tan fácil es de usar', 'Verificar la disponibilidad del servicio', 'Verificar que un usuario pueda iniciar sesión', 'Comprobar que la factura sume bien el total'],
      c: [0, 1, 2, 3],
      w: 'Las no funcionales evalúan características de calidad como rendimiento, seguridad, usabilidad, disponibilidad y escalabilidad.',
      n: [null, null, null, null, 'Es el ejemplo típico de prueba funcional.', 'Comprobar un cálculo es verificar una función especificada: es funcional.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-36', l: 'cal4', t: 'par', dif: 1,
      q: 'Uní cada nivel de prueba con lo que evalúa.',
      o: [['Unitaria', 'Una función, un método o una clase'], ['Integración', 'Módulos o componentes combinados'], ['Sistema', 'El sistema completo contra los requisitos'], ['Aceptación', 'Si satisface al cliente y puede aceptarse']],
      w: 'Unitaria: una pieza sola; integración: módulos juntos; sistema: todo contra los requisitos; aceptación: el cliente decide si lo acepta.',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-37', l: 'cal4', t: 'comp', dif: 2,
      q: 'Un programador prueba por separado la función que calcula el IVA de una factura, antes de combinarla con el resto del sistema. Hace una prueba ___.',
      o: ['unitaria', 'de integración', 'de sistema'],
      w: 'La prueba unitaria evalúa una unidad pequeña (una función, un método o una clase) y generalmente la hacen los desarrolladores.',
      n: [null, 'La de integración prueba módulos combinados; acá la función se prueba sola.', 'La de sistema evalúa el sistema completo contra los requisitos.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-38', l: 'cal4', t: 'vf', dif: 2,
      q: 'Las pruebas de sistema determinan si el software satisface las necesidades del cliente y si está listo para ser aceptado.',
      o: ['Falso: eso es aceptación; sistema evalúa contra los requisitos', 'Verdadero: sistema y aceptación son dos nombres de la misma prueba', 'Verdadero: es el último nivel y lo hace el cliente en su oficina'],
      w: 'Las de sistema evalúan el sistema completo contra los requisitos especificados; las de aceptación, si satisface al cliente y puede aceptarse.',
      n: [null, 'Son dos niveles distintos y sucesivos.', 'El último nivel es aceptación, no sistema.'],
      src: 'Resumen de cátedra (Calidad)' },

    /* ── cal5: auditoría y certificación ── */
    { id: 'cal-39', l: 'cal5', t: 's', dif: 1,
      q: '¿Qué es una auditoría?',
      o: ['Evaluación sistemática, independiente y documentada para obtener evidencias', 'Ejecución de pruebas sobre el producto para encontrar y registrar defectos', 'Plan que fija estándares, métricas y pruebas antes de iniciar el proyecto', 'Modelo de cinco niveles para medir la madurez de los procesos'],
      w: 'La auditoría busca evidencias para determinar si se cumplen criterios, requisitos, normas o procedimientos.',
      n: [null, 'Eso es control de calidad (pruebas).', 'Eso es la planificación de la calidad.', 'Eso es CMMI.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-40', l: 'cal5', t: 'par', dif: 1,
      q: 'Uní cada tipo de auditoría con quién la realiza.',
      o: [['Primera parte', 'La propia organización sobre sus procesos'], ['Segunda parte', 'Un cliente sobre su proveedor'], ['Tercera parte', 'Un organismo independiente, para certificar']],
      w: 'Primera parte: autoevaluación. Segunda: una organización con relación sobre otra. Tercera: organismo independiente.',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-41', l: 'cal5', t: 'caso', dif: 3,
      q: 'Un banco contrata a una empresa para que le desarrolle el home banking. Antes de renovar el contrato, el banco envía a su equipo a revisar los procesos de esa empresa. ¿Qué tipo de auditoría es?',
      o: ['De segunda parte', 'De primera parte', 'De tercera parte', 'Interna'],
      w: 'Es una organización (el banco, cliente) que audita a otra con la que tiene relación (su proveedor).',
      n: [null, 'En la de primera parte la organización se audita a sí misma.', 'La de tercera parte la hace un organismo independiente, normalmente para certificar.', 'La interna la hace la organización sobre su propio sistema; acá el banco revisa a otra empresa.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-42', l: 'cal5', t: 'ord', dif: 1,
      q: 'Ordená estas etapas del proceso de certificación, de la primera a la última.',
      o: ['Preparación', 'Implementación', 'Auditoría interna', 'Revisión y corrección', 'Auditoría de certificación', 'Decisión de certificación'],
      w: 'Primero se analiza la norma y se implementa; luego una auditoría interna, se corrigen las no conformidades, audita el organismo certificador y decide. Después siguen el seguimiento y la recertificación.',
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-43', l: 'cal5', t: 'vf', dif: 2,
      q: 'En la auditoría de certificación, la etapa 1 evalúa la implementación y la eficacia del sistema en la práctica.',
      o: ['Falso: la etapa 1 revisa documentación; la práctica es la etapa 2', 'Verdadero: la etapa 1 es la evaluación en el lugar de trabajo real', 'Verdadero: la etapa 1 es la auditoría interna previa a la externa'],
      w: 'Etapa 1: documentación, preparación y condiciones del sistema. Etapa 2: implementación y eficacia en la práctica.',
      n: [null, 'Está invertido: eso corresponde a la etapa 2.', 'La auditoría interna es una etapa anterior del proceso, no la etapa 1 de la de certificación.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-44', l: 'cal5', t: 's', dif: 1,
      q: 'En el proceso de certificación, ¿qué son las auditorías de seguimiento?',
      o: ['Auditorías periódicas durante la vigencia del certificado', 'La nueva evaluación al terminar el período, para renovarlo', 'La auditoría propia para detectar problemas antes de la externa', 'La revisión documental del certificador en la etapa 1'],
      w: 'Mientras el certificado está vigente, se audita periódicamente para verificar que el sistema siga cumpliendo.',
      n: [null, 'Eso es la recertificación.', 'Eso es la auditoría interna.', 'Eso es la etapa 1 de la auditoría de certificación.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-45', l: 'cal5', t: 'caso', dif: 3,
      q: 'Una empresa que busca certificarse en ISO 9001 hizo su auditoría interna y encontró varias no conformidades. ¿Qué etapa del proceso corresponde ahora?',
      o: ['Revisión y corrección', 'Decisión de certificación', 'Auditoría de seguimiento', 'Recertificación'],
      w: 'Después de la auditoría interna se corrigen las no conformidades y se aplican acciones correctivas, antes de la auditoría de certificación.',
      n: [null, 'La decisión viene después de la auditoría del organismo certificador.', 'El seguimiento ocurre cuando ya se tiene el certificado.', 'La recertificación es al final del período del certificado.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-46', l: 'cal5', t: 'ord', dif: 2,
      q: 'Ordená estos pasos del proceso de auditoría de software (faltan algunos intermedios). Pensá la lógica: primero se delimita qué se audita y se releva qué hay; después se examina lo técnico (el código) y recién entonces el cumplimiento de normas y licencias; no se puede documentar un hallazgo sin haber analizado, ni validar una corrección sin haber documentado el problema.',
      o: ['Definir alcance y objetivos', 'Inventariar los activos de software', 'Analizar código fuente y arquitectura', 'Verificar el cumplimiento normativo', 'Documentar hallazgos y riesgos', 'Validar las correcciones y cerrar'],
      w: 'El proceso arranca por el alcance, inventaría, analiza código y cumplimiento, documenta hallazgos y cierra validando las correcciones (entre medio hay más pasos).',
      src: 'Testing IT: Auditoría de software' },
    { id: 'cal-47', l: 'cal5', t: 's', dif: 1,
      q: 'Antes de una auditoría de software se recomiendan análisis SAST y DAST. ¿Qué son?',
      o: ['Análisis estático del código y análisis dinámico', 'Auditoría interna y auditoría externa de licencias', 'Pruebas de carga y pruebas de estrés del sistema', 'Niveles de severidad crítico y alto de un hallazgo'],
      w: 'Antes de auditar se recomiendan SAST (análisis estático de código) y DAST (análisis dinámico).',
      n: [null, 'Interna y externa son tipos de auditoría, no estos análisis.', 'Son tipos de prueba, no estos análisis.', 'La severidad se clasifica en crítico, alto, medio y bajo.'],
      src: 'Testing IT: Auditoría de software' },
    { id: 'cal-48', l: 'cal5', t: 'm', dif: 1,
      q: 'Marcá todos los objetivos de una auditoría.',
      o: ['Detectar incumplimientos', 'Verificar el cumplimiento de normas', 'Identificar oportunidades de mejora', 'Obtener evidencia objetiva', 'Ejecutar las pruebas unitarias', 'Redactar los requisitos del sistema'],
      c: [0, 1, 2, 3],
      w: 'Los objetivos son detectar incumplimientos, verificar normas, identificar mejoras, comprobar que los procesos funcionen y obtener evidencia objetiva.',
      n: [null, null, null, null, 'Las pruebas unitarias las hacen los desarrolladores; son QC.', 'Redactar requisitos es parte de la ingeniería de requerimientos.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-49', l: 'cal5', t: 'vf', dif: 2,
      q: 'Una auditoría de software tiene el mismo alcance que las pruebas: verificar que el sistema funcione.',
      o: ['Falso: es más amplia; suma normativa, licencias y procesos', 'Verdadero: auditoría y pruebas son lo mismo con distinto nombre', 'Verdadero: la auditoría solo revisa que no haya errores de código'],
      w: 'Se distinguen por el alcance: las pruebas verifican el funcionamiento durante el desarrollo; la auditoría evalúa además normativa, licencias, procesos y calidad técnica.',
      n: [null, 'Se diferencian justamente por su alcance.', 'También revisa licencias, seguridad, protección de datos y procesos.'],
      src: 'Testing IT: Auditoría de software' },
    { id: 'cal-50', l: 'cal5', t: 'caso', dif: 3,
      q: 'Dentro de dos meses llega el organismo certificador. Mientras tanto, el equipo de calidad de la propia empresa revisa los procesos para encontrar incumplimientos. ¿Qué está haciendo y con qué fin?',
      o: ['Una auditoría interna, para detectar problemas antes de la externa', 'Una auditoría de tercera parte, para otorgarse el certificado', 'Una auditoría de segunda parte, para evaluar a un proveedor', 'Una auditoría de seguimiento, para mantener el certificado vigente'],
      w: 'La auditoría interna la hace la propia organización para evaluarse y detectar problemas antes de una auditoría externa; en la certificación va antes de la revisión y corrección.',
      n: [null, 'La de tercera parte la hace un organismo independiente; la empresa no puede otorgarse el certificado.', 'La de segunda parte la hace una organización sobre otra, como un cliente sobre su proveedor.', 'El seguimiento lo hace el certificador cuando el certificado ya fue otorgado.'],
      src: 'Resumen de cátedra (Calidad)' },

    /* ── Preguntas de comprensión y aplicación agregadas ── */
    { id: 'cal-51', l: 'cal1', t: 'vf', dif: 2,
      q: 'Capacitar al equipo en el estándar de codificación no forma parte de la gestión de calidad, porque no revisa ni el proceso ni el producto.',
      o: ['Falso: la capacitación es una actividad de QA, de enfoque preventivo', 'Verdadero: solo cuentan las actividades que revisan algo ya hecho', 'Verdadero: la capacitación pertenece a la planificación del proyecto'],
      w: 'La capacitación es una actividad de QA: prepara a la gente para seguir bien los procesos y así previene defectos.',
      n: [null, 'QA es preventivo: no hace falta revisar algo ya hecho para que una actividad sea de calidad.', 'La planificación define estándares, métricas y pruebas; la capacitación figura en QA.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-52', l: 'cal1', t: 'caso', dif: 3,
      q: 'Al arrancar un proyecto, la líder decide que se usará la ISO/IEC 25010 como referencia, que el tiempo de respuesta se medirá en cada versión y qué pruebas se harán antes de cada entrega. ¿Qué está haciendo?',
      o: ['Planificación de la calidad', 'Aseguramiento de la calidad (QA)', 'Control de calidad (QC)', 'Una auditoría interna'],
      w: 'Definir al inicio qué normas usar, qué métricas establecer y qué pruebas hacer son actividades de planificación de la calidad.',
      n: [null, 'QA verifica que los procesos ya definidos se sigan; acá recién se están definiendo.', 'QC ejecuta las pruebas sobre el producto; acá solo se decide cuáles se harán.', 'Una auditoría busca evidencia de cumplimiento; todavía no hay nada que auditar.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-53', l: 'cal1', t: 'm', dif: 2,
      q: 'Marcá todas las afirmaciones correctas sobre QA y QC.',
      o: ['QA actúa sobre el proceso y QC sobre el producto', 'QA es preventivo y QC es detectivo', 'Una auditoría de procesos es una actividad de QA', 'QC se ocupa de capacitar al equipo en los estándares', 'QA consiste en ejecutar las pruebas antes de entregar', 'QC define qué métricas y normas va a usar el proyecto'],
      c: [0, 1, 2],
      w: 'QA mira el proceso con enfoque preventivo (revisiones, auditorías, capacitación); QC mira el producto con enfoque detectivo (pruebas, inspección, registro de defectos).',
      n: [null, null, null, 'La capacitación es una actividad de QA.', 'Ejecutar pruebas es QC, no QA.', 'Definir métricas y normas es parte de la planificación.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-54', l: 'cal1', t: 'caso', dif: 3,
      q: 'En una empresa, cada versión sale con el mismo tipo de defectos. El gerente propone contratar más testers para encontrarlos antes de entregar. Una analista dice que eso ataca solo la mitad del problema. ¿Qué está señalando?',
      o: ['Que más testers refuerza QC, pero falta QA sobre el proceso que genera los defectos', 'Que más testers refuerza QA, pero falta más control sobre el producto terminado', 'Que el problema se resuelve evaluando el producto con la ISO/IEC 25010', 'Que hay que dejar de probar y reemplazar las pruebas por auditorías'],
      w: 'Sumar testers mejora la detección (QC), pero si los defectos se repiten la causa está en cómo se trabaja: hace falta aseguramiento (QA), que es preventivo y revisa el proceso.',
      n: [null, 'Está invertido: probar es QC; lo que falta es mirar el proceso.', 'La 25010 evalúa el producto: ayudaría a detectar, no a atacar la causa en el proceso.', 'Las auditorías no reemplazan a las pruebas: QA y QC se complementan.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-55', l: 'cal1', t: 's', dif: 2,
      q: '¿Por qué la planificación de la calidad se hace antes y durante las primeras etapas del proyecto?',
      o: ['Porque fija de antemano qué estándares cumplir y cómo se los va a alcanzar', 'Porque en esas etapas se ejecutan las pruebas sobre el producto terminado', 'Porque al inicio todavía no hay procesos ni personas que QA deba revisar', 'Porque al inicio es cuando se corrigen los defectos que encontró QC'],
      w: 'Planificar es determinar qué requisitos y estándares de calidad se deben cumplir y cómo se van a alcanzar; si se decide tarde, ya se estuvo construyendo sin ese criterio.',
      n: [null, 'Las pruebas sobre el producto son QC y requieren que haya algo construido.', 'QA acompaña todo el proyecto; no es por eso que se planifica al inicio.', 'Al inicio todavía no hay producto que controlar: detectar y corregir defectos es QC y viene después.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-56', l: 'cal2', t: 'caso', dif: 3,
      q: 'En una empresa, cada área compra, desarrolla, opera y mantiene sus sistemas a su manera, sin un esquema común de actividades desde que se adquiere un software hasta que se lo mantiene. ¿Qué norma le da un marco para organizar eso?',
      o: ['ISO/IEC 12207', 'ISO/IEC 25010', 'ISO 9000', 'ISO/IEC 27001'],
      w: 'La 12207 define un marco para organizar los procesos del ciclo de vida del software: adquisición, desarrollo, operación, mantenimiento, gestión y soporte.',
      n: [null, 'La 25010 evalúa la calidad del producto, no organiza los procesos del ciclo de vida.', 'La 9000 da fundamentos y vocabulario de la gestión de calidad.', 'La 27001 trata la seguridad de la información.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-57', l: 'cal2', t: 'vf', dif: 2,
      q: 'Si una aplicación cumple bien las características de la ISO/IEC 25010, la empresa que la desarrolló tiene certificado su sistema de gestión de calidad.',
      o: ['Falso: la 25010 evalúa el producto; la gestión se certifica con la 9001', 'Verdadero: la 25010 es la norma de certificación de las empresas de software', 'Verdadero: la 25010 y la 9001 evalúan lo mismo con distinto alcance'],
      w: 'Son normas con objetos distintos: la 25010 es un modelo de calidad del producto de software; la 9001 fija los requisitos para certificar el sistema de gestión de calidad de la organización.',
      n: [null, 'El material presenta la 9001, no la 25010, como norma de certificación.', 'Una mira el producto y la otra la organización: no son equivalentes.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-58', l: 'cal2', t: 'm', dif: 2,
      q: 'Un analista escribe requisitos para un sistema de turnos. Marcá todos los que expresan una característica de calidad del producto de las que incluye la ISO/IEC 25010.',
      o: ['Un paciente nuevo debe poder sacar un turno sin ayuda', 'Debe funcionar sin fallas durante el horario de atención', 'Debe poder instalarse en otro servidor sin reescribirlo', 'Solo el personal autorizado puede ver las historias clínicas', 'El proyecto no debe superar el presupuesto aprobado', 'El equipo debe trabajar en iteraciones de dos semanas'],
      c: [0, 1, 2, 3],
      w: 'Son, en orden, usabilidad, fiabilidad, portabilidad y seguridad: atributos de calidad del producto, como los requisitos no funcionales de la ERS.',
      n: [null, null, null, null, 'El presupuesto es una condición del proyecto, no una característica del producto.', 'Es una forma de organizar el trabajo (proceso), no un atributo del producto.'],
      src: 'Resumen de cátedra (Calidad); resumen general (conexiones)' },
    { id: 'cal-59', l: 'cal3', t: 'caso', dif: 3,
      q: 'En una software factory cada proyecto se planifica y se sigue, se gestionan los requisitos y la configuración, pero cada líder usa su propio método: no hay un proceso común de la empresa. ¿En qué nivel de CMMI está?',
      o: ['Nivel 2, Gestionado', 'Nivel 1, Inicial', 'Nivel 3, Definido', 'Nivel 4, Gestionado cuantitativamente'],
      w: 'Planificación, seguimiento, gestión de requisitos y de configuración por proyecto son lo propio del nivel 2. Falta el estándar común de la organización, que es el nivel 3.',
      n: [null, 'En el nivel 1 los proyectos no se planifican ni se controlan; acá sí.', 'El nivel 3 exige procesos estandarizados para toda la organización.', 'El nivel 4 supone procesos estándar gestionados con métricas y estadística.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-60', l: 'cal3', t: 'caso', dif: 3,
      q: 'Una empresa con procesos estandarizados mide cada uno con indicadores y usa estadísticas para predecir plazos y defectos. Todavía no tiene un programa para buscar las causas de los problemas y mejorar de forma continua. ¿Qué nivel de CMMI alcanzó?',
      o: ['Nivel 4, Gestionado cuantitativamente', 'Nivel 3, Definido', 'Nivel 5, Optimizado', 'Nivel 2, Gestionado'],
      w: 'Gestionar los procesos con datos, métricas y estadísticas para controlarlos y predecirlos define el nivel 4. La mejora continua sobre las causas de los problemas sería el 5.',
      n: [null, 'El 3 tiene procesos estándar, pero no los gestiona cuantitativamente.', 'El caso dice que falta la mejora continua, que es lo propio del 5.', 'El 2 gestiona proyectos sin estándar común ni estadística.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-61', l: 'cal3', t: 'vf', dif: 2,
      q: 'Pasar del nivel 2 al nivel 3 de CMMI consiste en empezar a gestionar los procesos con métricas y estadísticas.',
      o: ['Falso: el salto del 2 al 3 es tener procesos estándar en toda la organización', 'Verdadero: el nivel 3 se define por gestionar con datos cuantitativos', 'Verdadero: en el nivel 2 todavía no se planifican ni se siguen los proyectos'],
      w: 'En el nivel 2 se gestionan los proyectos; en el 3 los procesos están documentados y estandarizados a nivel organizacional. Las métricas y la estadística son lo que define al nivel 4.',
      n: [null, 'La gestión cuantitativa es el nivel 4, no el 3.', 'En el nivel 2 los proyectos ya se planifican y se siguen.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-62', l: 'cal3', t: 'm', dif: 1,
      q: 'Marcá todas las razones para usar un modelo como CMMI.',
      o: ['Da un marco y un lenguaje comunes', 'Condensa años de experiencia acumulada', 'Ayuda a no perder la visión global', 'Sirve como estándar para resolver diferencias', 'Garantiza que el software salga sin defectos', 'Evita tener que definir procesos propios'],
      c: [0, 1, 2, 3],
      w: 'Las razones son: marco y lenguaje comunes, años de experiencia, visión global al mejorar algo puntual, respaldo de instructores y consultores, y estándar para resolver diferencias.',
      n: [null, null, null, null, 'Ningún modelo ni prueba garantiza la ausencia de defectos.', 'CMMI es la base para mejorar los procesos propios, no un reemplazo.'],
      src: 'Nextech: ¿Qué es CMMI?' },
    { id: 'cal-63', l: 'cal3', t: 'vf', dif: 2,
      q: 'Una empresa en el nivel 1 de CMMI no puede tener proyectos exitosos.',
      o: ['Falso: puede tenerlos, pero dependen del esfuerzo individual y varían', 'Verdadero: en el nivel 1 todos los proyectos fracasan por falta de procesos', 'Verdadero: el éxito recién aparece en el nivel 2, cuando se planifica'],
      w: 'En el nivel Inicial el éxito depende principalmente de las personas y de esfuerzos individuales: hay éxitos, pero los resultados son variables e impredecibles.',
      n: [null, 'El material habla de resultados variables, no de fracaso seguro.', 'El nivel 2 agrega disciplina y planificación, no «el éxito» en sí.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-64', l: 'cal4', t: 'caso', dif: 3,
      q: 'Un banco espera que unos 5000 clientes entren a la vez el día de cobro de sueldos. Antes de ese día, el equipo simula exactamente esa cantidad de usuarios y mide los tiempos de respuesta. ¿Qué prueba hace?',
      o: ['De carga', 'De estrés', 'De regresión', 'De aceptación'],
      w: 'La prueba de carga analiza cómo se comporta el sistema con una cantidad determinada de usuarios o solicitudes, como la prevista para ese día.',
      n: [null, 'El estrés lleva el sistema más allá de sus condiciones normales; acá se usa la cantidad esperada.', 'La regresión se hace después de un cambio, para ver que no se rompió lo que andaba.', 'La aceptación decide si el cliente acepta el software.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-65', l: 'cal4', t: 'caso', dif: 3,
      q: 'El módulo de stock y el de facturación pasaron sus pruebas por separado, pero al usarlos juntos la factura toma un precio desactualizado. ¿Qué nivel de prueba tendría que haber detectado el problema?',
      o: ['De integración', 'Unitaria', 'De aceptación', 'De usabilidad'],
      w: 'Las pruebas de integración verifican que módulos o componentes funcionen correctamente cuando se combinan: el defecto aparece justamente en la combinación.',
      n: [null, 'Las unitarias prueban cada unidad sola; ya pasaron y no ven la combinación.', 'La aceptación evalúa si satisface al cliente; el defecto debió atraparse antes.', 'La usabilidad evalúa la facilidad de uso, no el intercambio de datos.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-66', l: 'cal4', t: 'vf', dif: 2,
      q: 'Verificar que un usuario pueda iniciar sesión correctamente es una prueba no funcional de seguridad.',
      o: ['Falso: comprobar que el sistema haga una función especificada es funcional', 'Verdadero: todo lo que tenga que ver con el acceso es prueba de seguridad', 'Verdadero: iniciar sesión es un atributo de calidad y no una función'],
      w: 'Es el ejemplo típico de prueba funcional: las funcionales comprueban que el sistema realice bien las funciones especificadas. Una prueba de seguridad buscaría vulnerabilidades.',
      n: [null, 'La prueba de seguridad busca vulnerabilidades y revisa mecanismos de protección, no que la función ande.', 'Iniciar sesión es una función del sistema.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-67', l: 'cal4', t: 's', dif: 2,
      q: '¿Por qué la cobertura se analiza en las pruebas de caja blanca y no en las de caja negra?',
      o: ['Porque solo conociendo el código se ve qué caminos y condiciones se ejecutaron', 'Porque la caja negra se hace al final y ya no importa qué partes se ejecutaron', 'Porque la caja negra solo se usa para pruebas no funcionales del sistema', 'Porque la cobertura mide la satisfacción del cliente con el sistema final'],
      w: 'En caja blanca se conoce la estructura interna y se analizan código, condiciones, bucles, caminos y cobertura. En caja negra solo se mira entrada y salida.',
      n: [null, 'La caja negra no se define por el momento en que se hace, sino por no conocer el código.', 'Con caja negra también se prueban funciones: entrada → salida esperada.', 'La cobertura se refiere al código ejecutado, no a la satisfacción del cliente.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-68', l: 'cal5', t: 'caso', dif: 3,
      q: 'Un organismo certificador visita una empresa y revisa sus procedimientos documentados, registros e indicadores para ver si el sistema está en condiciones de ser evaluado. Todavía no observa cómo se trabaja en la práctica. ¿En qué momento del proceso están?',
      o: ['Etapa 1 de la auditoría de certificación', 'Etapa 2 de la auditoría de certificación', 'Auditoría interna de la empresa', 'Auditoría de seguimiento'],
      w: 'La etapa 1 revisa la documentación, la preparación y las condiciones del sistema; la etapa 2 evalúa la implementación y la eficacia en la práctica.',
      n: [null, 'La etapa 2 es la que evalúa cómo funciona el sistema en la práctica.', 'La interna la hace la propia empresa, no el organismo certificador.', 'El seguimiento se hace cuando el certificado ya fue otorgado.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-69', l: 'cal5', t: 's', dif: 2,
      q: '¿Por qué la certificación ISO 9001 la otorga un organismo independiente y no la propia empresa?',
      o: ['Porque certificar es evaluar la conformidad desde afuera: es de tercera parte', 'Porque la empresa no puede hacer ningún tipo de auditoría sobre sí misma', 'Porque la auditoría interna no queda documentada y no sirve de evidencia', 'Porque antes de certificar el cliente tiene que auditar a su proveedor'],
      w: 'La certificación es un proceso en el que un organismo independiente evalúa si se cumplen los requisitos de una norma: corresponde a la auditoría de tercera parte.',
      n: [null, 'La empresa sí puede auditarse: es la auditoría interna o de primera parte.', 'La interna también es documentada y aporta evidencia; la diferencia es quién evalúa: para certificar tiene que ser un organismo independiente.', 'La auditoría de segunda parte no es un requisito de la certificación.'],
      src: 'Resumen de cátedra (Calidad)' },
    { id: 'cal-70', l: 'cal5', t: 'm', dif: 2,
      q: 'Marcá todo lo que revisa una auditoría de software y que las pruebas del sistema, por sí solas, no cubren.',
      o: ['Que las licencias del software estén en regla', 'El cumplimiento de normas de protección de datos', 'Los procesos organizativos de la empresa', 'El inventario de aplicaciones, versiones y dependencias', 'Que el inicio de sesión funcione en la versión nueva', 'Que la función de cálculo de descuentos dé bien'],
      c: [0, 1, 2, 3],
      w: 'La auditoría de software es más amplia que las pruebas: suma cumplimiento normativo (licencias, protección de datos), inventario y procesos organizativos, además de la calidad técnica.',
      n: [null, null, null, null, 'Verificar una función es justamente lo que hacen las pruebas.', 'Comprobar un cálculo es una prueba funcional del sistema.'],
      src: 'Testing IT: Auditoría de software' },
    { id: 'cal-71', l: 'cal5', t: 'caso', dif: 3,
      q: 'Una auditoría de software encontró una vulnerabilidad que deja ver datos de clientes sin iniciar sesión y, además, comentarios desactualizados en el código. ¿Cómo se manejan según el proceso de auditoría de software?',
      o: ['Se documentan por severidad y se prioriza corregir la vulnerabilidad', 'Se corrigen en el orden en que aparecieron, sin clasificar ninguno', 'Se registran los dos con la misma severidad, porque ambos son hallazgos', 'Se corrigen primero los comentarios, que es lo más rápido de resolver'],
      w: 'Los hallazgos se documentan junto con sus riesgos y se clasifican por severidad (crítico, alto, medio, bajo); después se priorizan y ejecutan las acciones correctivas y se validan.',
      n: [null, 'El proceso pide clasificar y priorizar, no corregir por orden de llegada.', 'Exponer datos de clientes es un riesgo mucho mayor que un comentario viejo: la severidad se asigna según el riesgo.', 'Se prioriza por severidad y riesgo, no por lo que sea más rápido de corregir.'],
      src: 'Testing IT: Auditoría de software' },
    { id: 'cal-72', l: 'cal5', t: 's', dif: 2,
      q: '¿Qué distingue a una auditoría de segunda parte de una de tercera parte?',
      o: ['Quién audita: una organización relacionada o un organismo independiente', 'El objeto: la de segunda revisa productos y la de tercera revisa procesos', 'El momento: la de segunda va antes de certificar y la de tercera después', 'El registro: solo la de tercera parte queda documentada por escrito'],
      w: 'La de segunda parte la hace una organización sobre otra con la que tiene relación (cliente sobre proveedor); la de tercera, un organismo independiente, normalmente para certificar.',
      n: [null, 'El material no las distingue por el objeto que revisan.', 'La de segunda parte no es una etapa previa de la certificación.', 'Toda auditoría es documentada: es parte de su definición.'],
      src: 'Resumen de cátedra (Calidad)' },

    /* ── Recuperadas de la versión anterior (sigla y origen de CMMI) ── */
    { id: 'cal-73', l: 'cal3', t: 's', dif: 1,
      q: '¿Qué significa la sigla CMMI?',
      o: ['Capability Maturity Model Integration', 'Capability Management Model for Information', 'Certified Maturity Model for ISO', 'Control and Measurement Model Integration'],
      w: 'CMMI es Capability Maturity Model Integration: integración de modelos de madurez de capacidades.',
      n: [null, 'La primera M es Maturity (madurez), no Management, y la I es Integration.', 'CMMI no es un modelo de ISO.', 'La C es Capability (capacidad).'],
      src: 'Nextech: ¿Qué es CMMI?; Resumen de cátedra (Calidad)' },
    { id: 'cal-74', l: 'cal3', t: 's', dif: 1,
      q: '¿Quién desarrolló CMMI y quién lo opera hoy?',
      o: ['Lo desarrolló el SEI; hoy lo opera el CMMI Institute', 'Lo desarrolló la ISO; hoy lo opera el SEI', 'Lo desarrolló el CMMI Institute; hoy lo opera la ISO', 'Lo desarrolló el IEEE; hoy lo opera el SEI'],
      w: 'Lo crearon especialistas de la industria, el gobierno y el SEI (Software Engineering Institute); el SEI transfirió los derechos al CMMI Institute, que hoy lo opera y comercializa.',
      n: [null, 'La ISO no participó en el origen de CMMI según el material.', 'Está invertido y además involucra a la ISO, que no aparece.', 'El IEEE no aparece en el origen de CMMI.'],
      src: 'Nextech: ¿Qué es CMMI?' }
  ],

  tarjetas: [
    ['Gestión de calidad', 'Actividades para que un producto cumpla requisitos, expectativas del cliente y estándares. Se divide en planificación, aseguramiento (QA) y control (QC).', 'cal1'],
    ['Planificación de la calidad', 'Definir qué requisitos y estándares de calidad cumplir y cómo: normas, métricas, pruebas, responsables, riesgos. Se hace antes y al inicio del proyecto.', 'cal1'],
    ['QA (aseguramiento de la calidad)', 'Verifica que los procesos sean adecuados y se sigan. Preventivo. Ej.: auditorías, revisiones de procesos, capacitación, mejora continua.', 'cal1'],
    ['QC (control de calidad)', 'Verifica el producto para detectar defectos o incumplimientos. Detectivo. Ej.: ejecutar pruebas, inspeccionar, registrar y corregir defectos.', 'cal1'],
    ['QA vs. QC en una línea', 'QA = proceso = prevenir. QC = producto = detectar.', 'cal1'],
    ['ISO 9000', 'Fundamentos, principios y terminología de los sistemas de gestión de calidad.', 'cal2'],
    ['ISO 9001', 'Requisitos para certificar un sistema de gestión de calidad: cliente, requisitos legales, procesos, riesgos, medición y mejora continua.', 'cal2'],
    ['ISO/IEC 12207', 'Marco de procesos del ciclo de vida del software: adquisición, desarrollo, operación, mantenimiento, gestión y soporte.', 'cal2'],
    ['ISO/IEC 25010', 'Calidad del producto de software: adecuación funcional, eficiencia, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad, portabilidad.', 'cal2'],
    ['ISO/IEC 27001 e IEEE 730', '27001: seguridad de la información. IEEE 730: aseguramiento de calidad del software. Se nombran junto a la auditoría de software.', 'cal2'],
    ['CMMI', 'Capability Maturity Model Integration: modelo de mejores prácticas para evaluar y mejorar la madurez de los procesos. Lo creó el SEI; hoy lo opera el CMMI Institute.', 'cal3'],
    ['Modelo vs. proceso (CMMI)', 'Un modelo es una abstracción, como una maqueta: no se sigue al pie de la letra, se usa como mapa para ver vacíos en los procesos.', 'cal3'],
    ['Área de proceso', 'Bloque básico de CMMI con objetivos y actividades típicas. No es un proceso: un proceso puede cubrir varias áreas y viceversa.', 'cal3'],
    ['Niveles de CMMI', '1 Inicial · 2 Gestionado · 3 Definido · 4 Gestionado cuantitativamente · 5 Optimizado.', 'cal3'],
    ['CMMI nivel 2 vs. nivel 3', 'Nivel 2: cada proyecto se planifica y controla. Nivel 3: procesos documentados y estandarizados para toda la organización, que los proyectos adaptan.', 'cal3'],
    ['Madurez de una organización', 'Su capacidad de administrar riesgos: cuanto más madura, más probable que cumpla lo que promete y entregue calidad. CMMI sirve para evaluarla y mejorarla.', 'cal3', 'Propósito de CMMI según el SEI'],
    ['Objetivo de las pruebas', 'Encontrar problemas y aportar evidencia del comportamiento del sistema. No demuestran que no haya errores.', 'cal4'],
    ['Niveles de prueba', 'Unitarias (función o clase) → integración (módulos combinados) → sistema (todo contra los requisitos) → aceptación (el cliente decide).', 'cal4'],
    ['Funcionales vs. no funcionales', 'Funcionales: el sistema hace lo especificado (ej.: iniciar sesión). No funcionales: rendimiento, seguridad, usabilidad, disponibilidad, escalabilidad.', 'cal4'],
    ['Regresión, carga y estrés', 'Regresión: un cambio no rompió lo que andaba. Carga: cantidad determinada de usuarios. Estrés: más allá de las condiciones normales.', 'cal4'],
    ['Caja negra vs. caja blanca', 'Negra: sin conocer el código, entrada → salida. Blanca: conociendo el código; condiciones, bucles, caminos y cobertura.', 'cal4'],
    ['Auditoría', 'Evaluación sistemática, independiente y documentada para obtener evidencia de que se cumplen criterios, normas o procedimientos. Es actividad de QA.', 'cal5'],
    ['Auditoría de 1.ª, 2.ª y 3.ª parte', '1.ª: la organización sobre sí misma. 2.ª: una organización sobre otra relacionada (cliente → proveedor). 3.ª: organismo independiente, para certificar.', 'cal5'],
    ['Auditoría interna vs. externa', 'Interna: la hace la propia organización, para detectar problemas antes de una externa. Externa: auditor u organización independiente (ej.: certificación).', 'cal5'],
    ['Certificación', 'Proceso en que un organismo independiente evalúa si una organización (o un producto) cumple una norma y, si cumple, le da un certificado. Es una auditoría de 3.ª parte. Ej.: ISO 9001.', 'cal5'],
    ['Etapas de la certificación','Preparación → implementación → auditoría interna → revisión y corrección → auditoría de certificación → decisión → seguimiento → recertificación.', 'cal5'],
    ['Etapa 1 vs. etapa 2 de la auditoría de certificación', 'Etapa 1: documentación, preparación y condiciones del sistema. Etapa 2: implementación y eficacia en la práctica.', 'cal5'],
    ['SAST y DAST', 'Análisis recomendados antes de una auditoría de software: SAST, estático sobre el código; DAST, dinámico.', 'cal5'],
    ['Severidad de hallazgos', 'En una auditoría de software los hallazgos se clasifican en crítico, alto, medio y bajo. Se corrige primero lo más grave.', 'cal5']
  ],

  desarrollo: [
    { id: 'cal-d1', l: 'cal1',
      q: 'Explicá la diferencia entre aseguramiento de la calidad (QA) y control de calidad (QC). Dá un ejemplo de actividad de cada uno y justificá por qué una auditoría pertenece a QA.',
      a: '<p>La gestión de calidad se divide en planificación, aseguramiento y control. El <b>aseguramiento (QA)</b> actúa sobre el <b>proceso</b>: verifica que los procesos con que se desarrolla el software sean adecuados y se sigan correctamente. Su enfoque es <b>preventivo</b>: si se trabaja bien, es menos probable que aparezcan defectos. Ejemplo: verificar que todos los equipos cumplan la regla de revisar el código antes de incorporarlo, o capacitar al equipo en los estándares.</p><p>El <b>control (QC)</b> actúa sobre el <b>producto</b> obtenido: lo verifica para detectar errores, defectos o incumplimientos de los requisitos. Su enfoque es <b>detectivo</b>. Ejemplo: ejecutar casos de prueba y registrar los defectos encontrados.</p><p>Una <b>auditoría</b> es de QA porque es una evaluación sistemática, independiente y documentada que busca evidencia de que la organización trabaja como dijo que iba a trabajar: examina el cumplimiento de procesos y normas, no prueba el producto.</p>',
      k: ['QA actúa sobre el proceso y QC sobre el producto', 'QA es preventivo y QC es detectivo', 'Da un ejemplo correcto de actividad de QA (revisión de procesos, auditoría, capacitación, mejora continua)', 'Da un ejemplo correcto de actividad de QC (ejecutar pruebas, inspeccionar, registrar defectos)', 'Justifica que la auditoría es QA porque verifica que se trabaje según lo establecido'],
      src: 'Resumen de cátedra (Calidad), secciones 1 a 4 y 9' },
    { id: 'cal-d2', l: 'cal2',
      q: 'Una empresa de software dice que quiere «certificar su calidad». Explicá qué norma usaría para certificarse, en qué se diferencia de la ISO 9000 y para qué le serviría, en cambio, la ISO/IEC 25010.',
      a: '<p>Para certificarse usaría la <b>ISO 9001</b>, la norma más importante de la familia ISO 9000 para la certificación. Establece los requisitos para demostrar que la organización tiene un <b>sistema de gestión de calidad</b> capaz de cumplir los requisitos del cliente y los legales, gestionar sus procesos, evaluar riesgos y oportunidades, medir resultados y mejorar continuamente. La certificación la otorga un organismo independiente.</p><p>La <b>ISO 9000</b>, en cambio, no se certifica: presenta los fundamentos, los principios y la terminología de los sistemas de gestión de calidad.</p><p>La <b>ISO/IEC 25010</b> tiene otro objeto: no evalúa a la organización sino la <b>calidad del producto</b> de software, con características como usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad. Le serviría para definir y evaluar los atributos de calidad de lo que desarrolla, que se conectan con los requisitos no funcionales.</p>',
      k: ['Identifica la ISO 9001 como la norma para certificar el sistema de gestión de calidad', 'Menciona al menos dos requisitos que pide la 9001 (cliente, legales, procesos, riesgos, medición, mejora)', 'Aclara que la ISO 9000 da fundamentos y vocabulario y no es la que se certifica', 'Explica que la 25010 evalúa el producto, no la organización', 'Nombra características de la 25010 o las relaciona con los requisitos no funcionales'],
      src: 'Resumen de cátedra (Calidad), sección 5; resumen general (conexiones)' },
    { id: 'cal-d3', l: 'cal3',
      q: 'Explicá por qué CMMI es un modelo y no un proceso, y cómo debería usarlo una empresa que quiere mejorar. Incluí qué es un área de proceso y qué indica la madurez.',
      a: '<p>CMMI es un conjunto de modelos de buenas prácticas para evaluar y mejorar la madurez de los procesos de una organización. Un <b>modelo es una abstracción de la realidad</b>, no un proceso: la analogía es la <b>maqueta</b>, nadie se muda a la maqueta de una casa. Por eso el error típico es seguirlo al pie de la letra.</p><p>Una empresa debería usarlo como un <b>mapa</b>: comparar sus procesos reales con el modelo para ver qué <b>vacíos</b> tienen y orientar la mejora. El bloque básico del modelo es el <b>área de proceso</b>, que define objetivos y actividades típicas para un tema (por ejemplo, administración de configuración). Un área no equivale a un proceso: un proceso puede cubrir varias áreas y un área varios procesos.</p><p>La madurez indica la <b>capacidad de administrar riesgos</b> y, con eso, la probabilidad de cumplir compromisos y entregar calidad.</p>',
      k: ['Explica que un modelo es una abstracción y no un proceso (analogía de la maqueta)', 'Dice que se usa como mapa para detectar vacíos en los procesos existentes, no al pie de la letra', 'Define área de proceso como bloque con objetivos y actividades típicas', 'Aclara que un área de proceso no equivale a un proceso', 'Relaciona madurez con capacidad de administrar riesgos'],
      src: 'Nextech: ¿Qué es CMMI y para qué sirve?; Resumen de cátedra (Calidad), sección 6' },
    { id: 'cal-d4', l: 'cal3',
      q: 'Compará los niveles 2, 3 y 4 de CMMI: qué agrega cada uno y qué evidencia buscarías en una empresa para ubicarla en uno u otro.',
      a: '<p>En el <b>nivel 2, Gestionado</b>, los <b>proyectos</b> tienen procesos planificados y controlados: hay planificación, seguimiento, gestión de requisitos, gestión de configuración y control de proyectos. Pero cada proyecto puede hacerlo a su manera. Evidencia: planes y seguimiento por proyecto.</p><p>El <b>nivel 3, Definido</b>, agrega el alcance de <b>toda la organización</b>: los procesos están documentados, estandarizados e integrados, y cada proyecto adapta esos procesos comunes. Evidencia: un proceso estándar de la empresa que todos los proyectos usan.</p><p>El <b>nivel 4, Gestionado cuantitativamente</b>, agrega los <b>números</b>: los procesos se gestionan con datos y métricas, y se usan estadísticas para controlarlos y predecir su comportamiento. Evidencia: indicadores de proceso y predicciones basadas en datos. Lo que distingue al 4 del 2, aunque los dos digan «gestionado», es justamente la gestión cuantitativa.</p>',
      k: ['Nivel 2: proyectos planificados, seguidos y controlados', 'Nivel 3: procesos estándar documentados para toda la organización, que los proyectos adaptan', 'Nivel 4: gestión con métricas y estadísticas para controlar y predecir', 'Señala qué agrega cada nivel respecto del anterior (alcance organizacional, luego datos)', 'Propone evidencia concreta para reconocer cada nivel'],
      src: 'Resumen de cátedra (Calidad), sección 6' },
    { id: 'cal-d5', l: 'cal4',
      q: 'Justificá por qué el objetivo de las pruebas es encontrar defectos y no demostrar que no los hay. Después, elegí y justificá tres tipos de prueba que harías antes de lanzar un sistema de venta de entradas para un recital muy esperado.',
      a: '<p>Las pruebas evalúan el sistema para detectar defectos, verificar requisitos y obtener información sobre su calidad. Solo muestran cómo se comportó en los casos probados: que pasen no garantiza que no haya errores, porque puede haberlos en casos que nadie probó. Por eso su objetivo es <b>encontrar problemas y aportar evidencia</b>.</p><p>Para la venta de entradas haría: una prueba de <b>carga</b>, simulando la cantidad de usuarios que se espera al abrir la venta, para medir tiempos de respuesta; una de <b>estrés</b>, llevando el sistema más allá de esa cantidad para ver cómo responde en una situación extrema; y pruebas <b>funcionales</b> de compra y pago, para verificar que el sistema haga lo especificado. Si en el camino se corrige un error, sumaría una prueba de <b>regresión</b> para confirmar que no se rompió lo que ya andaba.</p>',
      k: ['Explica que las pruebas aportan evidencia y que pasar no garantiza la ausencia de errores', 'Elige carga y la justifica con la cantidad esperada de usuarios', 'Distingue estrés (más allá del límite normal) de carga', 'Incluye pruebas funcionales del proceso de compra o regresión tras un cambio, con su justificación', 'Cada prueba elegida está justificada por la situación, no solo nombrada'],
      src: 'Resumen de cátedra (Calidad), sección 7' },
    { id: 'cal-d6', l: 'cal5',
      q: 'Explicá el recorrido de una empresa que quiere certificar ISO 9001, desde la preparación hasta la recertificación, indicando qué tipo de auditoría interviene en cada momento.',
      a: '<p>Primero, en la <b>preparación</b>, la empresa analiza los requisitos de la norma y decide qué implementar o mejorar. En la <b>implementación</b> desarrolla y documenta sus procesos: procedimientos, registros, indicadores y controles. Después hace una <b>auditoría interna</b> (la realiza la propia organización) para detectar incumplimientos antes de la evaluación externa, y en la etapa de <b>revisión y corrección</b> corrige las no conformidades.</p><p>Luego llega la <b>auditoría de certificación</b>, de <b>tercera parte</b>, que hace un organismo independiente en dos etapas: la 1 revisa documentación y preparación; la 2 evalúa la implementación y la eficacia en la práctica. Si se cumplen los requisitos, el organismo toma la <b>decisión</b> de otorgar el certificado. Durante su vigencia hay <b>auditorías de seguimiento</b> periódicas y, al terminar el período, una <b>recertificación</b>.</p>',
      k: ['Ordena correctamente las ocho etapas', 'Ubica la auditoría interna antes de la de certificación y explica para qué sirve', 'Identifica la auditoría de certificación como de tercera parte (organismo independiente)', 'Distingue la etapa 1 (documentación) de la etapa 2 (práctica)', 'Aclara que el certificado tiene seguimiento y recertificación: no es permanente'],
      src: 'Resumen de cátedra (Calidad), secciones 9 y 11' }
  ],

  casos: [
    { id: 'cal-k1', t: 'Los reclamos de TurnoSalud', l: 'cal1',
      esc: '<p><b>TurnoSalud</b> es una empresa de 40 personas que desarrolla un sistema de turnos e historias clínicas para clínicas. En las últimas versiones se acumularon reclamos: los lunes a la mañana, cuando todas las sedes cargan turnos a la vez (unos 300 usuarios, la cantidad habitual), el sistema se pone muy lento; una corrección en facturación rompió la agenda, que antes funcionaba; y los médicos dicen que la pantalla de turnos es confusa.</p><p>Hay una regla escrita: todo código se revisa antes de incorporarse, pero algunos equipos la cumplen y otros no, y nadie lo controla. Los proyectos no se planifican ni se siguen formalmente: las entregas salen gracias al esfuerzo de dos o tres programadores. El único control es un tester que prueba todo al final.</p><p>La clínica más grande, su principal cliente, avisó que antes de renovar el contrato mandará a su equipo a revisar cómo trabaja TurnoSalud. La dirección, además, quiere certificar ISO 9001.</p>',
      src: 'Elaboración propia sobre el resumen de cátedra (Calidad)',
      preguntas: [
        { id: 'cal-k1-1', l: 'cal1', t: 'caso', dif: 3,
          q: 'La dirección propone contratar dos testers más para que prueben todo al final. ¿Qué parte del problema queda sin atender?',
          o: ['El aseguramiento (QA): nadie verifica que se cumpla la regla de revisar el código', 'El control (QC): hacen falta todavía más pruebas sobre el producto terminado', 'La planificación: falta escribir una regla que obligue a revisar el código'],
          w: 'Más testers refuerza el control del producto (QC). Pero la regla de revisión existe y no se cumple: verificar que los procesos se sigan es aseguramiento (QA), preventivo.',
          n: [null, 'Eso es justamente lo que agrega la propuesta; lo que falta es mirar el proceso.', 'El escenario dice que la regla ya existe por escrito: el problema es que no se cumple, y eso lo verifica QA.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal-k1-2', l: 'cal4', t: 'caso', dif: 3,
          q: 'Tomá el reclamo de lentitud de los lunes a la mañana. ¿Qué prueba debió hacerse antes de la entrega para anticiparlo?',
          o: ['Una prueba de carga', 'Una prueba de estrés', 'Una prueba de regresión', 'Una prueba unitaria'],
          w: 'La prueba de carga analiza cómo se comporta el sistema con una cantidad determinada de usuarios o solicitudes; acá esa cantidad es la habitual y conocida.',
          n: [null, 'El estrés va más allá de las condiciones normales; 300 usuarios es la carga habitual.', 'La regresión se hace después de un cambio, para ver que no se rompió lo que andaba.', 'Una unitaria prueba una función o clase aislada, no muchos usuarios a la vez.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal-k1-3', l: 'cal4', t: 'caso', dif: 3,
          q: 'Uno de los reclamos apareció justo después de una corrección. ¿Qué práctica de pruebas lo habría atrapado antes de que llegara a los clientes?',
          o: ['Repetir pruebas de regresión después de cada cambio', 'Hacer una prueba de estrés sobre el módulo de agenda', 'Pedir una prueba de aceptación sobre facturación', 'Hacer pruebas de caja blanca solo de facturación'],
          w: 'La regresión comprueba que los cambios no hayan provocado errores en funcionalidades que antes funcionaban: exactamente lo que pasó con la agenda.',
          n: [null, 'El estrés evalúa condiciones extremas, no el efecto de un cambio en otro módulo.', 'La aceptación decide si el cliente acepta el software; además el problema apareció en la agenda.', 'Mirar solo el código de facturación no muestra que se rompió la agenda.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal-k1-4', l: 'cal2', t: 'caso', dif: 3,
          q: 'Dos de los reclamos no son una función que dejó de andar, sino atributos de calidad del producto. ¿Qué norma sirve para especificarlos y evaluarlos, y qué características están en juego?',
          o: ['ISO/IEC 25010: eficiencia del desempeño y usabilidad', 'ISO/IEC 25010: fiabilidad y compatibilidad', 'ISO 9001: requisitos del sistema de gestión de calidad', 'ISO/IEC 12207: procesos del ciclo de vida del software'],
          w: 'La 25010 se usa para evaluar la calidad del producto de software; la lentitud remite a la eficiencia del desempeño y la pantalla confusa a la usabilidad, que serían requisitos no funcionales.',
          n: [null, 'Son características de la 25010, pero no las de estos reclamos: la lentitud es eficiencia del desempeño y la pantalla confusa, usabilidad.', 'La 9001 certifica el sistema de gestión de la organización, no atributos del producto.', 'La 12207 organiza procesos del ciclo de vida, no evalúa el producto.'],
          src: 'Resumen de cátedra (Calidad); resumen general (conexiones)' },
        { id: 'cal-k1-5', l: 'cal5', t: 'caso', dif: 3,
          q: 'Antes de renovar el contrato, el equipo de la clínica va a revisar cómo trabaja TurnoSalud. Teniendo en cuenta quién la hace, ¿qué tipo de auditoría es y qué va a buscar?',
          o: ['De segunda parte: evidencia objetiva de que la empresa trabaja de acuerdo con lo establecido', 'De tercera parte: comprobar si corresponde otorgarle el certificado ISO 9001', 'De primera parte: los defectos del sistema de turnos, para corregirlos', 'Interna: las no conformidades antes de una auditoría de certificación'],
          w: 'Un cliente que audita a su proveedor hace una auditoría de segunda parte. Como toda auditoría, busca evidencia objetiva de que se cumplen los procesos y criterios establecidos.',
          n: [null, 'La de tercera parte la hace un organismo independiente, no un cliente.', 'La de primera parte la hace la propia organización; además, buscar defectos en el producto es QC.', 'La interna la hace la propia TurnoSalud, no la clínica.'],
          src: 'Resumen de cátedra (Calidad)' },
        { id: 'cal-k1-6', l: 'cal3', t: 'caso', dif: 3,
          q: 'Con lo que describe el escenario, ¿en qué nivel de CMMI se ubicaría hoy TurnoSalud?',
          o: ['Nivel 1, Inicial', 'Nivel 2, Gestionado', 'Nivel 3, Definido', 'Nivel 4, Gestionado cuantitativamente'],
          w: 'Los proyectos no se planifican ni se siguen, las entregas dependen del esfuerzo de unas pocas personas y se reacciona ante los problemas: son las características del nivel Inicial.',
          n: [null, 'El nivel 2 exige proyectos planificados y seguidos, que acá no hay.', 'El nivel 3 exige procesos estándar que se cumplan en toda la organización; la regla escrita no se cumple.', 'No hay ninguna gestión con métricas ni estadísticas.'],
          src: 'Resumen de cátedra (Calidad)' }
      ] }
  ]
});
