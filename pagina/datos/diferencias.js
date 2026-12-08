/* «¿En qué se diferencian?»: pares de conceptos que se confunden en los exámenes.
   Salen de las tablas comparativas y de las cajas «Ojo» de las lecciones; cada par dice su lección (l) y su fuente.
   Formato completo en DATOS.md. c: filas [criterio, cómo es A, cómo es B] · clave: la diferencia en una o dos frases. */
DIFERENCIAS([
  /* ===== Teoría General de Sistemas ===== */
  {
    id: 'tgs-analitico-sistemico', tema: 'tgs', l: 'tgs1', a: 'Enfoque analítico-reduccionista', b: 'Enfoque sistémico (TGS)',
    c: [
      ['Cómo estudia', 'Divide y estudia cada parte aislada', 'Estudia el todo y sus relaciones'],
      ['Qué mira', 'Las partes', 'Las relaciones entre las partes'],
      ['Qué obtiene', 'Explicaciones por pedazos', 'Una visión de conjunto'],
    ],
    clave: 'No se excluyen: son complementarios. La TGS no tira el análisis a la basura; le suma las relaciones entre las partes, que el análisis solo no explica.',
    src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
  },
  {
    id: 'tgs-servicio-funcion', tema: 'tgs', l: 'tgs2', a: 'Servicio', b: 'Función (en TGS)',
    c: [
      ['A dónde va la salida', 'A otro sistema parecido, que la usa como entrada', 'Al sistema mayor del que forma parte, para mantenerlo'],
      ['Ejemplo', 'Compras le entrega la mercadería a Depósito', 'La sangre que bombea el corazón mantiene vivo a todo el cuerpo'],
    ],
    clave: 'En TGS, «función» no significa «para qué sirve algo»: es la salida que mantiene al sistema mayor. Si la salida va a otro sistema parecido, es un servicio. (Y si vuelve al mismo sistema, es retroinput.)',
    src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
  },
  {
    id: 'tgs-emergencia-constrenimiento', tema: 'tgs', l: 'tgs3', a: 'Emergencia', b: 'Constreñimiento',
    c: [
      ['Qué pasa', 'Aparecen en el todo cualidades que las partes no tienen', 'Las partes pierden cualidades al integrarse'],
      ['La frase', 'El todo es más que la suma', 'El todo es menos que la suma'],
      ['Ejemplo', 'El agua apaga el fuego; el hidrógeno y el oxígeno, por separado, no', 'Quien entra a trabajar en una empresa ya no maneja sus horarios como quiere'],
    ],
    clave: 'Son las dos caras de integrarse en un sistema: se gana algo (emergencia) y se pierde algo (constreñimiento). Si no pasa ninguna de las dos, es un conglomerado: el todo es igual a la suma.',
    src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)',
  },
  {
    id: 'tgs-abierto-cerrado', tema: 'tgs', l: 'tgs4', a: 'Sistema abierto', b: 'Sistema cerrado',
    c: [
      ['Intercambio con el ambiente', 'Intercambia energía, materia e información', 'No intercambia nada'],
      ['Entropía', 'Puede frenarla importando recursos (negentropía)', 'Está condenado a ella: se desordena hasta igualarse con el medio'],
      ['Ejemplo', 'Un ser vivo, una empresa', 'Un termo bien cerrado'],
    ],
    clave: 'La diferencia es el intercambio con el ambiente, y de ahí sale la otra: solo el sistema abierto puede compensar la entropía.',
    src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
  },
  {
    id: 'tgs-retro-negativa-positiva', tema: 'tgs', l: 'tgs4', a: 'Retroalimentación negativa', b: 'Retroalimentación positiva',
    c: [
      ['Qué hace con el desvío', 'Lo corrige: lo achica', 'Lo agranda: lo refuerza'],
      ['Para qué', 'Mantener estable el sistema (control)', 'Hacer crecer o cambiar el sistema'],
      ['Se asocia con', 'Homeostasis, morfostasis', 'Morfogénesis'],
      ['Ejemplo', 'Un termostato: si hace calor apaga la estufa, si hace frío la prende', 'Un video se comparte mucho, aparece en más pantallas y se comparte todavía más'],
    ],
    clave: '«Negativa» no quiere decir mala: es la que estabiliza. Y la positiva no siempre es buena: si no se frena, el crecimiento puede terminar desarmando el sistema.',
    src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
  },
  {
    id: 'tgs-morfostasis-morfogenesis', tema: 'tgs', l: 'tgs4', a: 'Morfostasis', b: 'Morfogénesis',
    c: [
      ['Qué hace', 'Mantiene la forma u organización del sistema', 'Cambia la forma del sistema para que siga siendo viable: crecer, especializarse, aprender'],
      ['Retroalimentación', 'Negativa', 'Positiva'],
      ['Ejemplo', 'Una empresa que sigue sus procedimientos y corrige desvíos', 'Un diario de papel que pierde lectores y se reorganiza para publicar en internet'],
    ],
    clave: 'Un sistema viable combina las dos: mantiene lo que le funciona (morfostasis) y cambia lo que no (morfogénesis).',
    src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
  },

  /* ===== Modelos de proceso ===== */
  {
    id: 'mod-cascada-espiral', tema: 'mod', l: 'mod2', a: 'Modelo en cascada', b: 'Modelo en espiral',
    c: [
      ['Cómo avanza', 'Etapa por etapa, en línea: se puede volver atrás, pero cuesta caro', 'En vueltas: cada vuelta se planifica con el análisis de riesgo'],
      ['Cuándo conviene', 'Requisitos claros y estables', 'Riesgo alto o requisitos que van a cambiar'],
      ['Ejemplo', 'Las multas de una biblioteca con un reglamento fijo', 'Una distribuidora de energía con una regulación nueva en camino'],
    ],
    clave: 'No alcanza con decir que el espiral «repite la cascada»: lo que lo distingue es que cada vuelta se planifica con el análisis de riesgo.',
    src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2; Resumen de cátedra',
  },
  {
    id: 'mod-prototipos-espiral', tema: 'mod', l: 'mod2', a: 'Modelo de prototipos', b: 'Modelo en espiral',
    c: [
      ['Qué guía cada vuelta', 'Los comentarios del cliente', 'El análisis de riesgo'],
      ['Cuándo conviene', 'El cliente no sabe bien qué quiere, o hay dudas técnicas', 'Riesgo alto o requisitos que van a cambiar'],
      ['Riesgo o límite', 'Que el cliente no quiera involucrarse', 'El material no le marca uno'],
    ],
    clave: 'Los dos son iterativos. Preguntate qué decide la vuelta siguiente: si es lo que dice el cliente, prototipos; si es el riesgo, espiral.',
    src: 'Capturas de clase (sitios A y B); Tesis LEL, cap. 2; Resumen de cátedra',
  },

  /* ===== Metodologías ágiles ===== */
  {
    id: 'agi-cascada-agil', tema: 'agi', l: 'agi1', a: 'Cascada', b: 'Metodologías ágiles',
    c: [
      ['Cuándo se decide', 'Casi todo al principio', 'Durante la marcha'],
      ['Requisitos', 'Se cierran al inicio', 'Cambian, y el cambio se acepta'],
      ['Entregas', 'Una, al final', 'Frecuentes, en ciclos cortos'],
      ['El cliente', 'Participa al principio y al final', 'Participa todo el tiempo'],
    ],
    clave: 'Lo ágil nace como respuesta a la rigidez de la cascada. Pero no elimina el análisis, el diseño ni la documentación: los valora menos que entregar software que funcione.',
    src: 'Clase Terreni (diap. 2-4); Apunte de metodologías ágiles (PDF)',
  },
  {
    id: 'agi-backlogs', tema: 'agi', l: 'agi3', a: 'Backlog del producto', b: 'Backlog del sprint',
    c: [
      ['Qué tiene', 'Todo lo que quiere el cliente', 'Solo lo asignado a este sprint'],
      ['Cómo se trabaja', 'Se ordena por prioridad', 'El equipo lo amplía: lo detalla'],
      ['Ejemplo', 'Reservas, pagos, ranking, avisos… ordenados por importancia', 'Este mes: reservar y cancelar una cancha'],
    ],
    clave: 'El del producto es la lista completa y priorizada; el del sprint, el pedazo que se toma ahora. Y los tiempos: sprint de 30 días, ciclo diario de 24 horas, reunión de 15 minutos.',
    src: 'Clase Terreni (diap. 8-9, diagramas de Pressman)',
  },
  {
    id: 'agi-po-sm', tema: 'agi', l: 'agi3', a: 'Product Owner', b: 'Scrum Master',
    c: [
      ['De qué se ocupa', 'Del correcto desarrollo de un producto específico', 'De que se cumpla el esquema planificado de actividades y objetivos'],
      ['En qué se enfoca', 'En el producto: qué funcionalidades van primero', 'En los procedimientos y los sprints'],
      ['Ejemplo', 'Define con el cliente qué funcionalidades del producto van primero', 'Nota que la reunión diaria se alarga y la vuelve a los 15 minutos'],
    ],
    clave: 'El Product Owner cuida qué se construye (el producto); el Scrum Master, que el trabajo siga el esquema de Scrum (los procedimientos y los sprints).',
    src: 'Apunte de metodologías ágiles (PDF)',
  },
  {
    id: 'agi-sprint-prototipo', tema: 'agi', l: 'agi2', a: 'Sprint', b: 'Prototipo',
    c: [
      ['Qué es', 'Un ciclo de trabajo (de 30 días en el diagrama de Scrum)', 'Una versión preliminar del producto'],
      ['Con qué termina o para qué sirve', 'Termina con funcionalidad nueva', 'Sirve para validar con el cliente'],
    ],
    clave: 'El apunte dice «prototipos o sprints» como si fueran lo mismo, y es impreciso: el sprint es un ciclo de trabajo; el prototipo, una versión preliminar para validar.',
    src: 'Clase Terreni (diap. 5-7); Apunte de metodologías ágiles (PDF)',
  },

  /* ===== Ingeniería de requerimientos ===== */
  {
    id: 'ir-funcional-nofuncional', tema: 'ir', l: 'ir2', a: 'Requisito funcional', b: 'Requisito no funcional',
    c: [
      ['Pregunta que responde', '¿Qué servicio da el sistema y cómo reacciona?', '¿Con qué restricción o propiedad?'],
      ['Ejemplo', 'El sistema permitirá registrar un préstamo', 'La consulta responderá en menos de 2 segundos'],
    ],
    clave: 'Funcional = qué hace; no funcional = cómo tiene que ser (rápido, seguro, fácil de usar). La frontera no siempre es clara: en un examen, aclará con qué criterio clasificás.',
    src: 'Sommerville, cap. 5; Apunte de cátedra',
  },
  {
    id: 'ir-organizacional-externo', tema: 'ir', l: 'ir3', a: 'No funcional organizacional', b: 'No funcional externo',
    c: [
      ['De dónde sale', 'De las políticas y procedimientos de la empresa cliente o de la desarrolladora', 'De afuera del sistema y de su proceso de desarrollo'],
      ['Subtipos', 'Entrega, implementación, estándares', 'Interoperabilidad, éticos, legislativos'],
      ['Ejemplo', '«Por política de la empresa, se usarán solo herramientas de licencia libre»', '«Cumplirá la ley de protección de datos personales»'],
    ],
    clave: 'Preguntate quién lo impone: una política de alguna de las dos empresas, organizacional; algo de afuera (una ley, otro sistema, la ética), externo. Los del producto, en cambio, fijan cómo se comporta el producto.',
    src: 'Sommerville, cap. 5',
  },
  {
    id: 'ir-usuario-sistema', tema: 'ir', l: 'ir4', a: 'Requisitos del usuario', b: 'Requisitos del sistema',
    c: [
      ['Cómo se escriben', 'Lenguaje natural, tablas y diagramas simples, sin diseño', 'Detallados, precisos y numerados'],
      ['Para qué sirven', 'Que el cliente entienda y acuerde qué se va a hacer', 'Contrato entre comprador y desarrollador; punto de partida del diseño'],
      ['Quién los lee', 'Administradores del cliente y del contratista, usuarios finales', 'Usuarios finales, ingenieros clientes, arquitectos y desarrolladores'],
    ],
    clave: 'Son niveles de detalle, no tipos de requisito: un mismo pedido se escribe primero para el usuario y después, en detalle, para el sistema. Muchos problemas de la IR vienen de no separarlos bien.',
    src: 'Sommerville, cap. 5; Apunte de cátedra',
  },
  {
    id: 'ir-abierta-cerrada', tema: 'ir', l: 'ir6', a: 'Pregunta abierta', b: 'Pregunta cerrada',
    c: [
      ['Cómo responde la persona', 'Con sus propias palabras (su propia terminología)', 'Elige una de las respuestas que ya están fijadas'],
      ['Ejemplo', '«¿Qué problemas tenés al cobrar las cuotas?»', '«¿Cobrás en efectivo, con tarjeta o con transferencia?»'],
    ],
    clave: 'La diferencia es quién pone las palabras: en la abierta, el entrevistado (y así aparece su vocabulario, que conviene usar); en la cerrada, el entrevistador.',
    src: 'Tesis LEL, cap. 2; Apunte de cátedra',
  },
  {
    id: 'ir-evento-caso-uso', tema: 'ir', l: 'ir6', a: 'Evento', b: 'Caso de uso',
    c: [
      ['Qué es', 'Algo que pasa afuera del sistema y al que el sistema tiene que responder', 'El diálogo completo entre el actor y el sistema'],
      ['Cuánto dura', 'Atómico: una entrada, un proceso, una salida', 'Toda la interacción; por eso puede agrupar varios eventos'],
      ['En qué se fija', 'En qué hace el sistema y en los datos que entran y salen', 'En el diálogo; el detalle de los datos es secundario'],
    ],
    clave: 'Un caso de uso puede contener varios eventos; un evento no contiene casos de uso.',
    src: 'Tesis LEL, cap. 2; Apunte de cátedra',
  },
  {
    id: 'ir-correcta-verificable', tema: 'ir', l: 'ir8', a: 'ERS correcta', b: 'Requisito verificable',
    c: [
      ['De qué es propiedad', 'Del documento', 'De cada requisito'],
      ['Qué asegura', 'Que cada requisito responda a una necesidad real', 'Que haya una prueba razonable (finita y no costosa) para comprobarlo'],
      ['Falla si…', 'Hay un requisito que nadie necesita', 'Dice «responderá rápido»'],
    ],
    clave: 'Correcta mira si el requisito hace falta; verificable, si se puede comprobar. Y la validación no es una propiedad: es la actividad de revisar el documento con el cliente.',
    src: 'IEEE 830; Apunte de cátedra; Tesis LEL, cap. 2',
  },
  {
    id: 'ir-traza-atras-adelante', tema: 'ir', l: 'ir8', a: 'Trazabilidad hacia atrás', b: 'Trazabilidad hacia adelante',
    c: [
      ['Qué indica', 'De dónde salió el requisito (un documento, una persona)', 'Qué componentes del sistema lo realizan'],
      ['Ejemplo', '«Lo pidió la tesorera en la entrevista del 3 de mayo»', '«Lo resuelven el módulo de cobros y la pantalla de pagos»'],
    ],
    clave: 'Atrás = el origen; adelante = el diseño y el código que lo cumplen. Una ERS trazable permite seguir los dos sentidos.',
    src: 'IEEE 830; Apunte de cátedra',
  },

  /* ===== Diagramas de flujo de datos ===== */
  {
    id: 'dfd-logico-fisico', tema: 'dfd', l: 'dfd3', a: 'DFD lógico', b: 'DFD físico',
    c: [
      ['Responde', 'Qué datos se necesitan y cómo circulan', 'Cómo se implementa el sistema'],
      ['La tecnología', 'No aparece', 'Es el foco: tecnologías, procedimientos y operaciones'],
      ['En el consultorio', '«Asignar turno» guarda el turno en el almacén «Turnos»', '«La app web graba el turno» en «Tabla turnos (base de datos)»'],
      ['Le sirve sobre todo a', 'Usuarios y directivos que quieren entender el negocio', 'El equipo técnico que construye o mantiene el sistema'],
    ],
    clave: 'Lógico = qué; físico = cómo. Y no lo mezcles con el nivel: lógico o físico dice si aparece la tecnología; 0, 1, 2 o 3 dice cuánto detalle hay.',
    src: 'IBM: ¿Qué es un DFD?; Resumen de cátedra',
  },
  {
    id: 'dfd-contexto-nivel1', tema: 'dfd', l: 'dfd3', a: 'Diagrama de contexto (nivel 0)', b: 'DFD de nivel 1',
    c: [
      ['Qué muestra', 'Todo el sistema como un solo proceso, con sus entidades externas alrededor', 'Ese proceso único dividido en subprocesos'],
      ['Detalle', 'El más simple: lo tiene que entender cualquiera, sin importar su formación', 'Muestra mejor las funciones y los caminos de los datos; pueden aparecer almacenes'],
      ['En el consultorio', 'Un círculo «Sistema de turnos», con el Paciente y el Médico', '«Registrar pedido», «Asignar turno», «Emitir agenda» y el almacén Turnos'],
    ],
    clave: 'Es el mismo sistema con más zoom: el nivel 1 abre el único proceso del contexto. Que el contexto sea «de alto nivel» no lo vuelve un DFD lógico: tipo y nivel son clasificaciones distintas.',
    src: 'IBM: ¿Qué es un DFD?; Resumen de cátedra',
  },
  {
    id: 'dfd-entidad-almacen', tema: 'dfd', l: 'dfd2', a: 'Entidad externa', b: 'Almacén de datos',
    c: [
      ['Qué es', 'Algo de afuera del sistema que manda o recibe datos', 'Donde se guardan datos para usarlos después'],
      ['En el consultorio', 'Paciente, Médico', 'Turnos'],
      ['Símbolo (Yourdon)', 'Rectángulo', 'Dos líneas paralelas'],
      ['Regla', 'Le manda datos a un proceso, nunca directo a un almacén', 'No se conecta directo con una entidad externa'],
    ],
    clave: 'Entre una entidad externa y un almacén siempre hay un proceso. Una flecha del Paciente directo a Turnos está mal: falta, por ejemplo, «Registrar pedido».',
    src: 'IBM: ¿Qué es un DFD?; Resumen de cátedra',
  },
  {
    id: 'dfd-yourdon-gane', tema: 'dfd', l: 'dfd2', a: 'Notación de Yourdon y Coad', b: 'Notación de Gane y Sarson',
    c: [
      ['Proceso', 'Círculo', 'Rectángulo con esquinas redondeadas'],
      ['Almacén de datos', 'Dos líneas paralelas', 'Rectángulo abierto de un lado'],
      ['Entidad externa y flujo', 'Rectángulo y línea con flecha', 'Igual: rectángulo y línea con flecha'],
    ],
    clave: 'Solo cambian el proceso y el almacén. Y los nombres: Constantine y Yourdon crean los DFD; DeMarco, Gane y Sarson los popularizan con símbolos estandarizados.',
    src: 'IBM: ¿Qué es un DFD?; Resumen de cátedra',
  },

  /* ===== Orientación a objetos ===== */
  {
    id: 'oo-estructurado-objetos', tema: 'oo', l: 'oo1', a: 'Análisis estructurado (DFD)', b: 'Orientación a objetos',
    c: [
      ['Por dónde arranca', 'Por las funciones del sistema y los datos que fluyen entre procesos', 'Por los objetos del problema'],
      ['Qué identifica primero', 'Procesos, almacenes y flujos de datos', 'Objetos con sus datos y su comportamiento, y las relaciones entre ellos'],
    ],
    clave: 'El estructurado mira qué hace el sistema con los datos; la orientación a objetos mira qué cosas hay en el problema, cada una con sus datos y su comportamiento juntos.',
    src: 'Invid: ¿Qué es el diseño orientado a objetos?; IBM Docs: POO; IBM: ¿Qué es un DFD?',
  },
  {
    id: 'oo-propiedad-relacion', tema: 'oo', l: 'oo1', a: 'Propiedad', b: 'Relación',
    c: [
      ['Qué es', 'Un dato que describe a un objeto', 'Un vínculo entre dos objetos'],
      ['Ejemplo', 'La publicación tiene un título', 'Un usuario crea una publicación'],
    ],
    clave: 'Si describe al objeto, es una propiedad; si lo conecta con otro objeto, es una relación.',
    src: 'Invid: ¿Qué es el diseño orientado a objetos?',
  },
  {
    id: 'oo-atributo-clase-instancia', tema: 'oo', l: 'oo2', a: 'Atributo de clase', b: 'Atributo de instancia',
    c: [
      ['De quién es', 'De todas las instancias: compartido', 'De cada objeto: el suyo'],
      ['Dentro de la clase', '<code>Socio.club</code>', '<code>self.numero</code>'],
      ['Ejemplo', 'El nombre del club', 'El número de socio'],
    ],
    clave: 'Dentro de un método, <code>self.x</code> es un atributo de la instancia y <code>Clase.x</code>, uno de la clase. Confundirlos es el error típico.',
    src: 'IBM Docs: Programación orientada a objetos (Python)',
  },
  {
    id: 'oo-herencia-simple-multiple', tema: 'oo', l: 'oo3', a: 'Herencia simple', b: 'Herencia múltiple',
    c: [
      ['Superclases', 'Una sola', 'Varias'],
      ['Ejemplo', '<code>class Gerente(Empleado)</code>', '<code>class EmpleadoSocio(Empleado, Socio)</code>'],
    ],
    clave: 'Cuentan las superclases de las que hereda directamente. En las dos, la subclase recibe solo lo no oculto: lo que empieza con <code>__</code> lo usa a través de los métodos que hereda.',
    src: 'IBM Docs: Programación orientada a objetos (Python)',
  },

  /* ===== Gestión de calidad ===== */
  {
    id: 'cal-qa-qc', tema: 'cal', l: 'cal1', a: 'Aseguramiento de la calidad (QA)', b: 'Control de la calidad (QC)',
    c: [
      ['Sobre qué actúa', 'El proceso', 'El producto'],
      ['Enfoque', 'Preventivo: evitar que aparezcan defectos', 'Detectivo: encontrar los defectos'],
      ['Pregunta', '¿Estamos usando bien los procesos definidos?', '¿El producto cumple los requisitos y estándares?'],
      ['Ejemplo', 'Auditorías, revisar procesos, capacitar', 'Ejecutar pruebas, inspeccionar, registrar defectos'],
    ],
    clave: 'Las auditorías y la capacitación son QA; las pruebas son QC. Con las métricas: fijarlas es planificación; analizarlas para mejorar el proceso es QA.',
    src: 'Resumen de cátedra (Calidad), secciones 1 a 4',
  },
  {
    id: 'cal-iso9000-9001', tema: 'cal', l: 'cal2', a: 'ISO 9000', b: 'ISO 9001',
    c: [
      ['Qué es', 'Los fundamentos de la gestión de calidad: principios, conceptos y vocabulario', 'Los requisitos que tiene que cumplir un sistema de gestión de calidad'],
      ['¿Se certifica?', 'No', 'Sí: certifica a la organización'],
    ],
    clave: 'La 9000 da el vocabulario; la 9001 fija los requisitos. Se dice «certificado ISO 9001», nunca «ISO 9000».',
    src: 'Resumen de cátedra (Calidad), sección 5',
  },
  {
    id: 'cal-iso12207-25010', tema: 'cal', l: 'cal2', a: 'ISO/IEC 12207', b: 'ISO/IEC 25010',
    c: [
      ['Qué mira', 'Los procesos del ciclo de vida del software', 'El producto de software'],
      ['Qué trae', 'Adquisición, desarrollo, operación, mantenimiento, gestión y soporte', 'Un modelo de calidad con ocho características: usabilidad, fiabilidad, portabilidad…'],
      ['Ejemplo', 'Ordenar cómo se compra, se hace y se mantiene el software', 'Medir si una app es fácil de usar y no falla'],
    ],
    clave: '12207 = procesos; 25010 = producto. Y la ISO 9001 evalúa a la organización entera, no a una app.',
    src: 'Resumen de cátedra (Calidad), sección 5; resumen general (conexiones)',
  },
  {
    id: 'cal-cmmi-2-3', tema: 'cal', l: 'cal3', a: 'CMMI nivel 2 (Gestionado)', b: 'CMMI nivel 3 (Definido)',
    c: [
      ['Alcance', 'Cada proyecto se gestiona por separado', 'Procesos estándar para toda la organización'],
      ['Cómo se ve', 'Cada proyecto tiene plan y seguimiento, pero cada líder lo hace a su manera', 'Hay un proceso común de la empresa que todos los proyectos usan y adaptan'],
    ],
    clave: 'La diferencia es el alcance: el proyecto (2) o la organización (3). Y el 4 no es «más gestionado»: lo que lo define son las métricas y la estadística.',
    src: 'Resumen de cátedra (Calidad), sección 6; Nextech: ¿Qué es CMMI?',
  },
  {
    id: 'cal-carga-estres', tema: 'cal', l: 'cal4', a: 'Prueba de carga', b: 'Prueba de estrés',
    c: [
      ['Qué ve', 'Cómo se comporta con una cantidad determinada de usuarios (por ejemplo, la esperada)', 'Cómo responde si se lo lleva más allá de sus condiciones normales'],
      ['Ejemplo', 'Simular los 2000 alumnos que se esperan el primer día', 'Simular muchos más alumnos de los que podrían entrar'],
    ],
    clave: 'Carga = la cantidad prevista; estrés = pasarse del límite a propósito. Y regresión no tiene que ver con la cantidad: es volver a probar después de un cambio.',
    src: 'Resumen de cátedra (Calidad), secciones 7 y 8',
  },
  {
    id: 'cal-caja-negra-blanca', tema: 'cal', l: 'cal4', a: 'Caja negra', b: 'Caja blanca',
    c: [
      ['¿Se conoce el código?', 'No: se ignora la estructura interna', 'Sí: se conoce la estructura interna'],
      ['En qué se fija', 'Entrada → sistema → salida: si la salida es la esperada', 'Código, condiciones, bucles, caminos de ejecución y cobertura'],
      ['Ejemplo', 'Cargar las notas 7 y 8 y ver que el promedio dé 7,5', 'Que las pruebas pasen por las dos ramas del «if» que decide si el alumno aprueba'],
    ],
    clave: 'La diferencia es si mirás adentro: la caja negra prueba desde afuera; la blanca, recorriendo el código.',
    src: 'Resumen de cátedra (Calidad), secciones 7 y 8',
  },
  {
    id: 'cal-auditoria-2-3-parte', tema: 'cal', l: 'cal5', a: 'Auditoría de 2.ª parte', b: 'Auditoría de 3.ª parte',
    c: [
      ['Quién audita a quién', 'Una organización a otra con la que tiene relación', 'Un organismo independiente'],
      ['Para qué', 'Que un cliente controle a su proveedor', 'Evaluar la conformidad para una certificación'],
      ['Ejemplo', 'Un supermercado revisa cómo trabaja la empresa que le hace el sistema de cajas', 'Un organismo certificador evalúa si una empresa cumple la ISO 9001'],
    ],
    clave: 'Las dos son externas. Interna o externa mira si quien audita es de adentro o de afuera; 1.ª, 2.ª o 3.ª parte mira la relación entre quien audita y quien es auditado.',
    src: 'Resumen de cátedra (Calidad), secciones 9 y 11; Testing IT: Auditoría de software',
  },

  /* ===== Patrones de diseño ===== */
  {
    id: 'pat-arquitectura-diseno', tema: 'pat', l: 'pat2', a: 'Patrón de arquitectura', b: 'Patrón de diseño',
    c: [
      ['Qué abarca', 'Todo el sistema: sus subsistemas y las reglas para relacionarlos', 'Subsistemas y componentes'],
      ['Ejemplos', 'Capas, cliente/servidor, tuberías y filtros, MVC', 'Los 23 del GoF: Singleton, Adapter, Observer…'],
    ],
    clave: 'Cambia cuánto abarcan. MVC es de arquitectura (y por dentro usa Observer); Pavón lo presenta como de diseño, pero si te lo preguntan, decí arquitectura.',
    src: 'EHU, diap. 8-9; Pavón (UCM); video MitoCode',
  },
  {
    id: 'pat-biblioteca-armazon', tema: 'pat', l: 'pat2', a: 'Biblioteca', b: 'Armazón (framework)',
    c: [
      ['Qué es', 'Clases listas para usar', 'Una aplicación medio acabada de un dominio'],
      ['Quién llama a quién', 'Tu programa llama a la biblioteca', 'El armazón llama a tu código: invierte el control'],
      ['Qué se reutiliza', 'Código', 'Diseño y código'],
    ],
    clave: 'La clave es el control: a la biblioteca la llamás vos; el armazón te llama a vos. Y un patrón no es código: reutiliza solo diseño.',
    src: 'Pavón (UCM), diap. 9-18',
  },
  {
    id: 'pat-herencia-composicion', tema: 'pat', l: 'pat3', a: 'Herencia', b: 'Composición y delegación',
    c: [
      ['Cómo reutiliza', 'La subclase recibe métodos y atributos de la superclase', 'El objeto guarda una referencia a otro y le pasa los pedidos'],
      ['Cuándo se fija', 'Al compilar: la relación no cambia', 'En ejecución: se puede cambiar el objeto al que se delega'],
      ['Qué se expone', 'Todo lo visible de la superclase', 'Solo lo que el objeto decide ofrecer'],
      ['Ejemplo', 'El restaurante «es» una pastelería', 'El restaurante le encarga los postres a una pastelería'],
    ],
    clave: '«Es un» contra «usa». Por eso los patrones de clase se apoyan en la herencia (Factory Method, Template Method) y los de objeto, en la composición (Strategy, Decorator).',
    src: 'EHU, diap. 10-22; Pavón (UCM), diap. 21',
  },
  {
    id: 'pat-singleton-global', tema: 'pat', l: 'pat4', a: 'Singleton', b: 'Variable global',
    c: [
      ['Acceso al objeto', 'Global, con <code>getInstance()</code>', 'Global'],
      ['¿Garantiza una sola instancia?', 'Sí: el constructor es privado (o protegido) y la clase controla cuándo se crea', 'No: nadie impide crear otro objeto'],
    ],
    clave: 'Una variable global da acceso, pero no controla cuántos objetos hay. Singleton controla las dos cosas.',
    src: 'EHU, diap. 24-28; Pavón (UCM), diap. 46-52',
  },
  {
    id: 'pat-factory-abstract', tema: 'pat', l: 'pat5', a: 'Factory Method', b: 'Abstract Factory',
    c: [
      ['Para qué', 'Decidir qué clase concreta crear, sin que el cliente haga <code>new</code>', 'Crear familias de objetos que van juntos'],
      ['Cómo trabaja', 'Herencia: una subclase por producto', 'Composición: un objeto fábrica'],
      ['Ámbito en el GoF', 'De clase', 'De objeto'],
    ],
    clave: 'Factory Method decide una clase por vez y usa herencia; Abstract Factory crea familias completas con un objeto fábrica.',
    src: 'EHU, diap. 29-34; Pavón (UCM), diap. 24-45',
  },
  {
    id: 'pat-builder-abstract', tema: 'pat', l: 'pat5', a: 'Builder', b: 'Abstract Factory',
    c: [
      ['En qué pone el acento', 'En armar un objeto complejo paso a paso', 'En crear familias de objetos que van juntos'],
      ['Cómo trabaja', 'Un director guía a un builder, parte por parte', 'Un objeto fábrica crea cada producto de la familia'],
    ],
    clave: 'Con los dos se pueden armar objetos complejos; Builder pone el acento en el paso a paso y Abstract Factory, en las familias.',
    src: 'EHU, diap. 29-34; Pavón (UCM), diap. 24-45',
  },
  {
    id: 'pat-adapter-facade', tema: 'pat', l: 'pat6', a: 'Adapter', b: 'Facade',
    c: [
      ['Para qué', 'Hacer encajar una clase existente que tiene otra interfaz', 'Simplificar el acceso a un subsistema entero'],
      ['Interfaz que ve el cliente', 'Otra que ya existe: la que el cliente espera', 'Una nueva y más simple'],
      ['A qué envuelve', 'A una clase', 'A muchas clases (un subsistema)'],
    ],
    clave: 'Adapter traduce a una interfaz que ya se espera; Facade crea una nueva, más simple, para muchas clases. Y la fachada no prohíbe usar directo las clases del subsistema.',
    src: 'EHU, diap. 36-43; Pavón (UCM), diap. 54-61 y 68-74',
  },
  {
    id: 'pat-proxy-decorator', tema: 'pat', l: 'pat6', a: 'Proxy', b: 'Decorator',
    c: [
      ['Estructura', 'Envuelve un objeto con su misma interfaz', 'Igual: envuelve un objeto con su misma interfaz'],
      ['Para qué', 'Controlar el acceso: postergarlo, protegerlo, ubicarlo', 'Agregarle responsabilidades en ejecución'],
      ['Ejemplo', 'Un proxy virtual que posterga cargar las imágenes de un documento', 'El café con agregados'],
    ],
    clave: 'Se programan igual; cambia la intención: el proxy controla el acceso y el decorador agrega responsabilidades.',
    src: 'EHU, diap. 44-56; Pavón (UCM), diap. 75-92',
  },
  {
    id: 'pat-adapter-bridge', tema: 'pat', l: 'pat7', a: 'Adapter', b: 'Bridge',
    c: [
      ['En qué se parecen', 'Reenvía pedidos a un objeto con otra interfaz', 'Igual: reenvía pedidos a un objeto con otra interfaz'],
      ['Cuándo se usa', 'Para arreglar incompatibilidades de clases que ya existen', 'Se planifica al empezar el diseño'],
      ['Para qué', 'Hacer encajar una clase existente', 'Separar abstracción e implementación para que crezcan por separado'],
    ],
    clave: 'Adapter es un arreglo de después (las clases ya existen); Bridge es una decisión de antes (se diseña así desde el principio).',
    src: 'EHU, diap. 44-51; Pavón (UCM), diap. 93-94',
  },
  {
    id: 'pat-composite-decorator', tema: 'pat', l: 'pat7', a: 'Composite', b: 'Decorator',
    c: [
      ['En qué se parecen', 'Composición recursiva: objetos dentro de objetos', 'Igual: composición recursiva'],
      ['Para qué', 'Tratar igual a una pieza simple y a un grupo, en un árbol todo-parte', 'Agregarle responsabilidades a un objeto, envolviéndolo'],
      ['Ejemplo', 'Cajas dentro de cajas', 'El café con agregados'],
    ],
    clave: 'Composite trata a muchos como uno; Decorator le agrega responsabilidades a uno. No compiten: son complementarios y se usan juntos.',
    src: 'EHU, diap. 44-51; Pavón (UCM), diap. 62-67 y 75-86',
  },
  {
    id: 'pat-template-strategy', tema: 'pat', l: 'pat9', a: 'Template Method', b: 'Strategy',
    c: [
      ['Mecanismo', 'Herencia: la subclase completa pasos', 'Delegación: el contexto usa un objeto estrategia'],
      ['Qué varía', 'Una parte del algoritmo', 'Todo el algoritmo'],
      ['Cuándo se decide', 'Al elegir la subclase (al compilar)', 'Al darle la estrategia al contexto; se puede cambiar en ejecución'],
      ['Ejemplo', 'La receta de torta con pasos fijos', 'Elegir colectivo, bici o auto'],
    ],
    clave: 'Los dos permiten variar un algoritmo: Template Method, con herencia, cambia una parte; Strategy, con delegación, lo cambia entero.',
    src: 'EHU, diap. 75-79; Pavón (UCM), diap. 99-106',
  },
  {
    id: 'pat-prototype-memento', tema: 'pat', l: 'pat8', a: 'Prototype', b: 'Memento',
    c: [
      ['Qué copia', 'Un modelo ya armado', 'El estado de un objeto que ya existe'],
      ['Para qué', 'Crear objetos nuevos', 'Restaurar ese estado después: volver atrás'],
      ['Familia', 'De creación', 'De comportamiento'],
    ],
    clave: 'Los dos «copian», pero Prototype copia para crear y Memento guarda para deshacer.',
    src: 'EHU; Pavón (UCM); Memento ampliado con el GoF',
    fuera: true,
  },
  {
    id: 'pat-acoplamiento-cohesion', tema: 'pat', l: 'pat10', a: 'Acoplamiento', b: 'Cohesión',
    c: [
      ['Qué mide', 'Cuánto depende un módulo de los demás', 'Qué tan enfocado está un módulo en una sola cosa'],
      ['Lo que se busca', 'Bajo: tocar un módulo no rompe otros', 'Alta: el módulo hace una sola cosa'],
      ['Ejemplo de lo malo', 'Todas las pantallas llaman directo a la misma clase', 'Una clase que da turnos, factura y manda correos'],
    ],
    clave: 'Se busca bajo acoplamiento y alta cohesión: el acoplamiento mira hacia afuera del módulo (sus dependencias); la cohesión, hacia adentro (qué mezcla).',
    src: 'Video MitoCode; definiciones estándar (Pressman, GoF)',
    fuera: true,
  },
]);
