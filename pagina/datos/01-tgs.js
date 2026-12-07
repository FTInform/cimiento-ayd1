/* Tema 1 · Teoría General de Sistemas
   Fuentes: Arnold y Osorio (1998), Flórez y Thomas (1993), Resumen de cátedra (00_RESUMEN_GENERAL.md). */
TEMA({
  id: 'tgs', n: 1, t: 'Teoría General de Sistemas',
  c: 'Sistema, totalidad, retroalimentación, entropía, umbrales',
  pp: 'La TGS es una forma de estudiar cualquier cosa —una empresa, un ser vivo, un software— como un <b>sistema</b>: partes que se relacionan para cumplir un fin. Su idea central: para entender algo no alcanza con estudiar cada parte por separado; hay que estudiar cómo se relacionan.',

  lecciones: [

    /* ───────────── Lección 1 ───────────── */
    { id: 'tgs1', t: 'Qué es la TGS y por qué surge', min: 5,
      pp: 'La <b>Teoría General de Sistemas (TGS)</b> es una forma de estudiar la realidad mirando el <b>todo</b> y las <b>relaciones</b> entre sus partes, en lugar de estudiar cada parte por separado. La creó el biólogo <b>Ludwig von Bertalanffy</b>.',
      obj: ['Decir qué es la TGS en una frase y dar un ejemplo.', 'Explicar contra qué enfoque surge y qué cambia.', 'Nombrar a Bertalanffy, los tres objetivos de la TGS y las corrientes que salieron de ella.'],
      html: `
${def('<p><b>La TGS es</b> una forma de mirar la realidad: en vez de desarmar las cosas y estudiar cada pieza por separado, estudia el <b>todo</b> y cómo se <b>relacionan</b> sus piezas. Sirve para cualquier sistema: un ser vivo, una empresa, una ciudad o un programa.</p>')}
<p>La frase que la resume es <b>«el todo es más que la suma de las partes»</b> (viene de Aristóteles).</p>
${ej('Un equipo de fútbol. Podés conocer a cada jugador de memoria y aun así no saber cómo juega el equipo: eso depende de cómo se relacionan (quién le pasa a quién, cómo se cubren). La TGS dice: estudiá el equipo, no solo a los jugadores.')}
<h3>Por qué surge</h3>
<p>Antes, la ciencia usaba sobre todo el <b>enfoque analítico-reduccionista</b>: para entender algo, lo dividía en partes cada vez más chicas y estudiaba cada una <b>aislada</b>. Eso trajo dos problemas:</p>
<ul>
<li>Al aislar las partes se pierden las <b>relaciones</b>, que son justamente lo que explica cómo se comporta el todo.</li>
<li>Cada ciencia quedó encerrada en lo suyo y daba explicaciones <b>por pedazos</b>.</li>
</ul>
<p>La TGS surge como respuesta a ese agotamiento. Propone mirar <b>totalidades</b> (un enfoque <b>holístico</b>, que integra). Su principio clave es la <b>totalidad orgánica</b>: entender el mundo como organismos cuyas partes funcionan juntas, y no como piezas sueltas. El enfoque anterior tenía una imagen <b>inorgánica</b> del mundo.</p>
${tabla(['', 'Enfoque analítico-reduccionista', 'Enfoque sistémico (TGS)'], [
  ['Cómo estudia', 'Divide y estudia cada parte aislada', 'Estudia el todo y sus relaciones'],
  ['Qué mira', 'Las partes', 'Las relaciones entre las partes'],
  ['Qué obtiene', 'Explicaciones por pedazos', 'Una visión de conjunto']
])}
${ojo('La TGS <b>no tira a la basura</b> el análisis: los dos enfoques son <b>complementarios</b>, aunque uno no se reduce al otro. Hace falta conocer las partes <em>y</em> cómo se relacionan.')}
${pensa('¿Por qué estudiar cada parte aislada no alcanza para entender un sistema? Pensá un ejemplo.', 'Porque el comportamiento del sistema sale de las <b>relaciones</b> entre las partes, y al aislarlas esas relaciones desaparecen. Conocer a cada músico por separado no te dice cómo suena la banda.')}
<h3>Quién la creó y para qué</h3>
<p>El nombre lo puso el biólogo <b>Ludwig von Bertalanffy</b> (1901-1972). Quería una teoría que sirviera para <b>todas</b> las ciencias, naturales y sociales. Por eso le fijó tres objetivos:</p>
<ol>
<li>Un <b>vocabulario común</b> (terminología general) para describir cualquier sistema.</li>
<li><b>Leyes</b> que valgan para todos los sistemas.</li>
<li>Expresar esas leyes con <b>matemática</b> (formalizarlas).</li>
</ol>
<p>¿Tiene sentido buscar leyes generales? Sí, porque hay leyes que son <b>iguales en campos distintos</b>: la misma fórmula que describe cómo crece una población de conejos sirve para calcular cómo crece el dinero en un plazo fijo. Eso se llama <b>isomorfismo</b>. Para estudiarlo se fundó en <b>1954</b> la <em>Society for General Systems Research</em>.</p>
${pensa('Si cada ciencia ya tiene su vocabulario, ¿para qué querría la TGS uno común y leyes generales?', 'Porque hay leyes formalmente iguales en campos distintos (<b>isomorfismo</b>). Con un vocabulario común, lo que se descubre en un campo sirve en otro y no se repite el trabajo.')}
<h3>Lo que salió de la TGS</h3>
${tabla(['Corriente', 'De qué trata', 'Referente'], [
  ['Cibernética', 'Cómo se controlan y se comunican máquinas y seres vivos', 'N. Wiener'],
  ['Teoría de la información', 'Cómo se transmite la información', 'C. Shannon y W. Weaver'],
  ['Dinámica de sistemas', 'Cómo armar modelos de un sistema para simularlo', 'J. Forrester']
])}
<h3>Trabajar en equipo: inter, no multi</h3>
<p>La TGS pide trabajo <b>interdisciplinario</b>: especialistas de distintas áreas definen <b>juntos, desde el principio</b>, un problema nuevo. No es lo mismo que el trabajo <b>multidisciplinario</b>, donde cada uno estudia por su lado y al final se juntan («se cosen») los informes.</p>
${pensa('Un médico, un ingeniero y un abogado escriben cada uno su informe sobre un hospital y después los juntan en una carpeta. ¿Es trabajo interdisciplinario?', 'No: es <b>multidisciplinario</b>. Cada uno miró desde su disciplina y las visiones se juntaron al final. Sería interdisciplinario si definieran juntos, desde el principio, el problema a estudiar.')}
${extra(`<p><b>Otros enfoques</b> que Bertalanffy reconoce dentro de la teoría de sistemas: teoría de conjuntos (Mesarovic), de redes (Rapoport), de los autómatas (Turing) y de los juegos (von Neumann).</p>
<p><b>Antecedentes:</b> la idea de totalidad ya estaba en los griegos. En el siglo XX, Parsons usa en 1937 conceptos como estructura, función y sistema. En <b>1945</b> Bertalanffy propone juntar en una sola teoría esos conceptos que venían de distintos campos. Aparece el término <em>ecosistema</em>; la Gestalt aporta a la mirada sistémica. Más tarde se destacan el informe del Club de Roma (1972) y <em>El Macroscopio</em> de Rosnay (1975).</p>
<p><b>Observación de segundo orden</b> («nueva cibernética»): se pasa de observar sistemas a observar <b>sistemas de observadores</b>.</p>
<p><b>Filosofía de sistemas</b> (Bertalanffy): <b>ontología</b> (qué es un sistema; distingue sistemas <b>reales</b>, como una célula, de <b>conceptuales</b>, como la lógica o la música), <b>epistemología</b> (se aleja del positivismo y de la causalidad lineal) y <b>filosofía de valores</b> (la relación entre las personas y el mundo).</p>
<p><b>Límites:</b> la TGS nació mirando organismos y máquinas; aplicada a lo humano y lo social, muestra límites y necesita ajustes.</p>
<p><b>La frase de Aristóteles</b> aparece citada de dos maneras en el material: «el todo es más que la suma de las partes» y «el todo no es igual a la suma de sus partes». La segunda es más precisa: el todo puede ser más (emergencia) o menos (constreñimiento) que la suma.</p>`)}
`,
      mem: ['TGS = estudiar el todo y las relaciones, no las partes aisladas.', 'Surge contra el enfoque analítico-reduccionista. Principio clave: totalidad orgánica.', 'Bertalanffy (biólogo). Objetivos: vocabulario común · leyes generales · matemática.', 'Corrientes: cibernética (Wiener) · información (Shannon y Weaver) · dinámica de sistemas (Forrester).', 'Interdisciplina = construir juntos un problema nuevo (no juntar informes al final).'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
      chk: [
        { id: 'tgs1-c1', t: 's', q: '¿En respuesta a qué enfoque surge la TGS?',
          o: ['Al analítico-reduccionista', 'Al holístico-integrador', 'Al cibernético', 'Al de la teoría de la información'],
          w: 'La TGS surge ante el agotamiento del enfoque analítico-reduccionista y sus principios mecánico-causales.',
          n: [null, 'Holística e integradora es justamente la perspectiva de la TGS.', 'La cibernética es una corriente que se desarrolló bajo el alero de la TGS.', 'La teoría de la información también derivó de la TGS, no es lo que vino a superar.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs1-c2', t: 'vf', q: 'Bertalanffy pensaba la TGS como un mecanismo para integrar las ciencias naturales y las sociales.',
          o: ['Verdadero: quería que integrara ambas y sirviera para formar científicos.', 'Falso: la pensó solo para la biología, que era el campo en el que se formó.', 'Falso: la pensó solo para las máquinas y los sistemas artificiales.'],
          w: 'Para Bertalanffy la TGS debía integrar ciencias naturales y sociales y ser un instrumento básico para formar científicos.',
          n: [null, 'Era biólogo, pero buscaba principios para sistemas en general.', 'Sus raíces incluyen las máquinas, pero el objetivo era general.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs1-c3', t: 's', q: '¿Qué corriente desarrollada bajo el alero de la TGS se asocia con J. Forrester?',
          o: ['La dinámica de sistemas', 'La cibernética', 'La teoría de la información', 'La teoría de los juegos'],
          w: 'Forrester es el referente de la dinámica de sistemas.',
          n: [null, 'La cibernética se asocia con N. Wiener.', 'La teoría de la información, con Shannon y Weaver.', 'La teoría de los juegos, con von Neumann.'],
          src: 'Arnold y Osorio (1998)' }
      ] },

    /* ───────────── Lección 2 ───────────── */
    { id: 'tgs2', t: 'Qué es un sistema y cómo se describe', min: 7,
      pp: 'Un <b>sistema</b> es un conjunto de <b>elementos</b> que se relacionan de forma organizada y funcionan como una <b>unidad</b> para cumplir un fin. Para describirlo se dice cuáles son sus partes, dónde está su frontera, qué lo rodea y qué entra y sale.',
      obj: ['Definir sistema y reconocer sus partes en un ejemplo.', 'Clasificar las salidas de un sistema en servicio, función o retroinput.', 'Explicar qué son un modelo, el nivel de resolución y la caja negra.'],
      html: `
${def('<p><b>Un sistema es</b> un conjunto de elementos que <b>interactúan de forma organizada</b> y forman una <b>unidad</b> que persigue un objetivo.</p>')}
<p>En esa definición hay tres ideas:</p>
<ul>
<li><b>Relación</b> (interrelación de los elementos, o estructura): las partes no están sueltas, se influyen entre sí.</li>
<li><b>Totalidad</b> (holismo o sinergia): juntas forman algo que funciona como uno.</li>
<li><b>Objetivo:</b> el sistema hace algo, tiene un fin (a esto se le dice <b>teleología</b>).</li>
</ul>
${ej('Un supermercado: los cajeros, las góndolas, los productos y el programa de stock son elementos; se relacionan (el cajero cobra y el stock baja); y todo junto funciona como una unidad con un objetivo: vender.')}
<p>Además, casi todos los sistemas son <b>abiertos</b>: para seguir funcionando necesitan intercambiar cosas con lo que los rodea. El supermercado necesita proveedores y clientes.</p>
<h3>Las piezas para describir un sistema</h3>
${tabla(['Concepto', 'Qué es', 'En el supermercado'], [
  ['Elemento', 'Cada parte o componente. Puede ser una cosa o un proceso.', 'Cajeros, góndolas, el cobro'],
  ['Atributo', 'Una característica de una parte.', 'El precio de un producto'],
  ['Relación', 'El lazo entre dos partes, o entre el sistema y lo de afuera.', 'El cajero registra la venta en el stock'],
  ['Estructura', 'Las relaciones <b>más o menos estables</b> entre las partes en un momento dado.', 'Cómo está organizado: cajas, depósito, administración'],
  ['Frontera', 'El límite entre lo que es del sistema y lo que no. En general la traza <b>quien lo estudia</b> (el observador).', 'Lo que está dentro del local y su administración'],
  ['Ambiente', 'Todo lo de afuera que influye sobre el sistema.', 'Clientes, proveedores, la economía'],
  ['Subsistema', 'Un sistema más chico dentro del sistema. Tiene las mismas propiedades que un sistema. Dónde empieza y dónde termina lo decide el observador, según su modelo.', 'El depósito, las cajas']
])}
${clave('Un sistema <b>nunca</b> puede ser tan complejo como su ambiente: toma de afuera solo lo que le sirve (absorbe <b>selectivamente</b>). Si quisiera abarcarlo todo, dejaría de ser un sistema distinto de su ambiente.')}
<p>Un sistema se puede mirar de dos maneras, que se <b>complementan</b>: <b>todo/partes</b> (cómo dependen unas partes de otras) y <b>sistema/ambiente</b> (qué entra y qué sale por la frontera).</p>
${pensa('¿Por qué no alcanza con mirar lo que pasa adentro de un sistema?', 'Porque un sistema abierto, para seguir existiendo, depende de lo que <b>intercambia con su ambiente</b>. Si solo mirás adentro, no ves de dónde saca lo que necesita ni a quién afectan sus salidas.')}
<h3>Entradas y salidas</h3>
<p>La forma más usada de representar un sistema es el esquema <b>input-output</b>: el sistema recibe entradas, las procesa y produce salidas.</p>
${figsvg('<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema input-output: una entrada llega desde el ambiente al sistema, que está dentro de su frontera; sale un output y otra salida vuelve al mismo sistema como retroinput"><defs><marker id="punta-tgs2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><rect x="6" y="6" width="508" height="208" rx="12" class="s-linea" stroke-dasharray="2 6"/><text x="20" y="28" class="s-texto">Ambiente</text><rect x="170" y="58" width="180" height="92" rx="10" class="s-linea" stroke-dasharray="8 5"/><text x="260" y="50" text-anchor="middle" class="s-texto">Frontera</text><rect x="186" y="74" width="148" height="60" rx="8" class="s-acento"/><text x="260" y="109" text-anchor="middle" class="s-texto">Sistema</text><line x1="40" y1="104" x2="166" y2="104" class="s-linea" marker-end="url(#punta-tgs2)"/><text x="52" y="94" class="s-texto">Input</text><line x1="352" y1="104" x2="490" y2="104" class="s-linea" marker-end="url(#punta-tgs2)"/><text x="400" y="94" class="s-texto">Output</text><path d="M430 104 V186 H260 V154" class="s-linea" marker-end="url(#punta-tgs2)"/><text x="300" y="204" class="s-texto">Retroinput</text></svg>', 'El esquema input-output.')}
<ul>
<li><b>Input (entrada):</b> lo que el sistema toma del ambiente para funcionar: energía, materia o información.</li>
<li><b>Output (salida):</b> lo que el sistema produce. Según <b>a dónde va</b>, tiene tres nombres:</li>
</ul>
${tabla(['Salida', 'A dónde va', 'Ejemplo'], [
  ['<b>Servicio</b>', 'A <b>otro</b> sistema parecido, que la usa como entrada.', 'Compras le entrega la mercadería a Depósito.'],
  ['<b>Función</b>', 'Al <b>sistema mayor</b> del que forma parte, para mantenerlo.', 'La sangre que bombea el corazón mantiene vivo a todo el cuerpo.'],
  ['<b>Retroinput</b>', 'Vuelve al <b>mismo</b> sistema.', 'Una huerta guarda parte de sus semillas para sembrarlas la temporada siguiente.']
])}
${ojo('En TGS, «función» no significa «para qué sirve algo»: es la salida que mantiene al <b>sistema mayor</b>.')}
${pensa('Servicio, función y retroinput son todas salidas. ¿Qué es lo único que mirás para distinguirlas?', 'El <b>destino</b>: si va a otro sistema, es servicio; si mantiene al sistema mayor, es función; si vuelve al mismo sistema, es retroinput.')}
<h3>Modelo, nivel de resolución y caja negra</h3>
<ul>
<li><b>Modelo:</b> una representación <b>simplificada</b> de un sistema, armada por quien lo estudia. Simplificar es la esencia de modelar. Un mismo sistema admite varios modelos, según para qué se lo estudie.</li>
<li><b>Nivel de resolución:</b> cuánto <b>detalle</b> tiene el modelo. Más resolución, más partes y relaciones; menos resolución, más simple.</li>
<li><b>Caja negra:</b> un elemento del que te importa <b>qué hace</b> (qué entra y qué sale) pero no <b>cómo está hecho</b> por dentro.</li>
</ul>
${ej('Al modelar el tránsito de una ciudad, cada auto es una caja negra: importa cómo circula, no cómo funciona su motor.')}
${clave('Por eso se dice que el sistema «está en el ojo del observador» (Chadwick): <b>quien lo estudia</b> decide dónde poner la frontera, qué modelo armar y cuánto detalle mostrar.')}
${pensa('Si subís el nivel de resolución de un modelo, ¿qué pasa con las cajas negras?', 'Se abren: lo que antes era una caja negra pasa a describirse por dentro, con sus propias partes y relaciones. El modelo gana detalle pero pierde simplicidad.')}
${extra(`<p><b>Otra definición:</b> Rosnay define el sistema como un conjunto de elementos en interacción dinámica, organizados jerárquicamente en función de un fin.</p>
<p><b>Estructura primaria e hiperestructura:</b> la primaria son las relaciones internas; la hiperestructura, las externas. Las relaciones pueden ser recíprocas (circularidad) o de un solo sentido.</p>
<p><b>Principios estructurales</b> (los cuatro elementos donde se reconoce la estructura): el <b>límite</b> (la membrana de una célula), las <b>categorías de elementos</b> (las moléculas, los habitantes), el <b>almacenamiento</b> (stocks de energía, materia e información) y la <b>red de comunicación</b> que permite los intercambios internos.</p>
<p><b>Dinámica de sistemas</b> (Forrester): método para armar modelos formales. Pasos: observar el comportamiento del sistema real → identificar sus componentes y procesos → identificar sus ciclos de retroalimentación → construir un modelo cuantificado → cargarlo en una computadora → usarlo para simular.</p>`)}
`,
      mem: ['Sistema = elementos que interactúan de forma organizada y forman una unidad con un fin.', 'Frontera: separa el sistema del ambiente; la traza el observador.', 'Salidas según destino: servicio (otro sistema) · función (sistema mayor) · retroinput (el mismo).', 'Modelo = simplificación. Caja negra = importa qué hace, no cómo está hecho.'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
      chk: [
        { id: 'tgs2-c1', t: 's', q: '¿Qué es el <b>ambiente</b> de un sistema?',
          o: ['El área de sucesos y condiciones que influyen sobre el sistema', 'El conjunto de partes o componentes que forman parte del sistema', 'La línea que separa al sistema de lo que no le pertenece', 'Las salidas del sistema que vuelven a entrar en él mismo'],
          w: 'Arnold y Osorio definen el ambiente como el área de sucesos y condiciones que influyen sobre el comportamiento de un sistema.',
          n: [null, 'Eso son los elementos.', 'Eso es la frontera.', 'Eso es el retroinput.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs2-c2', t: 's', q: 'El output de un sistema que va a servir de input a otro sistema equivalente se llama:',
          o: ['Servicio', 'Función', 'Retroinput', 'Atributo'],
          w: 'Los servicios son los outputs que sirven de inputs a otros sistemas o subsistemas equivalentes.',
          n: [null, 'La función es el output dirigido a mantener al sistema mayor.', 'El retroinput vuelve al mismo sistema.', 'Un atributo es una característica de las partes, no una salida.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs2-c3', t: 'vf', q: 'Tratar un elemento como «caja negra» significa que interesa su comportamiento pero no su composición.',
          o: ['Verdadero: en el nivel más bajo de detalle, lo que no interesa queda en la caja negra.', 'Falso: significa que el elemento queda fuera del sistema y pasa a formar parte del ambiente.', 'Falso: significa que se lo analiza por dentro hasta llegar a su componente más pequeño.'],
          w: 'Flórez y Thomas: en el nivel inferior de detalle interesa el comportamiento del elemento, no su composición ni estructura; eso queda en la caja negra.',
          n: [null, 'Sigue siendo parte del sistema; solo no se lo desarma.', 'Es lo contrario: no se lo analiza por dentro.'],
          src: 'Flórez y Thomas (1993)' }
      ] },

    /* ───────────── Lección 3 ───────────── */
    { id: 'tgs3', t: 'Propiedades y tipos de sistemas', min: 7,
      pp: 'La <b>sinergia</b> es que el todo no se explique por sus partes sueltas: gana cualidades (emergencia) y las partes pierden otras (constreñimiento). Y los sistemas se clasifican de varias formas: abiertos o cerrados, naturales o artificiales, predecibles o no, gobernados desde afuera o por sí mismos.',
      obj: ['Explicar la sinergia y distinguir emergencia, constreñimiento y conglomerado con ejemplos.', 'Diferenciar complejidad de complicación y variedad de variabilidad.', 'Clasificar un sistema concreto con los distintos criterios.'],
      html: `
${def('<p><b>Sinergia es</b> que el comportamiento del sistema <b>no se pueda explicar</b> mirando sus partes por separado: «el todo no es igual a la suma de las partes». Puede ganar cualidades (emergencia) y sus partes pueden perder otras (constreñimiento).</p>')}
<p>Cuando un sistema se forma pasan dos cosas a la vez, y hay un caso donde no pasa nada:</p>
${tabla(['Concepto', 'Qué es', 'Frase', 'Ejemplo'], [
  ['<b>Emergencia</b>', 'Cualidades <b>nuevas</b> que aparecen en el todo y no tienen las partes.', 'El todo es <b>más</b> que la suma', 'El agua apaga el fuego; el hidrógeno y el oxígeno, por separado, no.'],
  ['<b>Constreñimiento</b>', 'Cualidades que las partes <b>pierden</b> al integrarse.', 'El todo es <b>menos</b> que la suma', 'Quien entra a trabajar en una empresa ya no maneja sus horarios como quiere.'],
  ['<b>Conglomerado</b>', 'Un conjunto <b>sin sinergia</b>: no es un sistema de verdad.', 'El todo es <b>igual</b> a la suma', 'Una pila de ladrillos sueltos.']
])}
${pensa('¿Puede un mismo sistema tener emergencias y constreñimientos a la vez? Dá un ejemplo.', 'Sí, se dan juntos. En un equipo de fútbol aparece un juego colectivo que ningún jugador tiene solo (<b>emergencia</b>) y cada jugador pierde libertad porque tiene que cubrir su posición (<b>constreñimiento</b>).')}
<p>Como cada sistema tiene cualidades nuevas y a la vez es parte de otro más grande, los sistemas se ordenan en <b>jerarquías</b>: sistemas dentro de sistemas (célula → órgano → organismo → ecosistema).</p>
<h3>Los cuatro conceptos que definen un sistema</h3>
${tabla(['Concepto', 'En pocas palabras'], [
  ['<b>Interacción</b>', 'Las relaciones son de <b>ida y vuelta</b>: si cambia una parte, cambia todo el sistema.'],
  ['<b>Globalidad</b>', 'El sistema es una totalidad con cualidades propias (la sinergia de arriba).'],
  ['<b>Organización</b>', 'Cómo están dispuestas las relaciones. La organización <b>transforma, produce, reúne y mantiene</b>.'],
  ['<b>Complejidad</b>', 'Cuántos elementos hay (complejidad cuantitativa), cuántas relaciones pueden tener (conectividad) y cuántos estados posibles. Es una medida <b>comparativa</b>: sirve para decir que un sistema es más o menos complejo que otro.']
])}
<p>Dos medidas de la complejidad:</p>
<ul>
<li><b>Variedad:</b> la cantidad de elementos.</li>
<li><b>Variabilidad:</b> la cantidad máxima de relaciones posibles entre ellos (se calcula como <b>n!</b>, el factorial).</li>
</ul>
${pensa('Si a un sistema de 3 elementos le agregás uno, ¿qué crece más rápido: la variedad o la variabilidad?', 'La variabilidad. La variedad pasa de 3 a 4, pero la variabilidad pasa de 3! = 6 a 4! = 24. Por eso la complejidad crece mucho más rápido que la cantidad de partes.')}
${ojo('<b>Complejidad no es lo mismo que complicación.</b> Todos los sistemas son complejos en algún grado; complicado es otra cosa (difícil de entender o de hacer).')}
<h3>Tipos de sistemas</h3>
<p>No hay una sola clasificación: depende de qué criterio uses.</p>
${tabla(['Criterio', 'Tipos', 'Ejemplo'], [
  ['Qué tipo de entidad es (<b>entitividad</b>)', '<b>Reales</b> (existen aunque nadie los mire) · <b>ideales</b> (construcciones simbólicas) · <b>modelos</b> (representaciones de la realidad)', 'Una galaxia · la matemática · un plano'],
  ['Origen', '<b>Naturales</b> · <b>artificiales</b> (hechos por el ser humano)', 'Un río · un puente'],
  ['Relación con el ambiente', '<b>Abiertos</b> (intercambian con el ambiente) · <b>cerrados</b> (no intercambian)', 'Una empresa · un termo bien cerrado'],
  ['Materialidad', '<b>Físicos</b> (se pueden tocar) · <b>abstractos</b> (ideas)', 'Una computadora · un plan de estudios'],
  ['Comportamiento', '<b>Deterministas</b> (se puede predecir qué harán) · <b>probabilísticos</b> (no del todo)', 'Una calculadora · un animal'],
  ['Gobierno', '<b>Gobernados</b> (los dirige alguien de afuera) · <b>autogobernados</b> (se dirigen y corrigen solos)', 'Un auto · una persona']
])}
<p>Dos tipos más que conviene distinguir:</p>
<ul>
<li><b>Sistema trivial:</b> muy predecible. Ante la misma entrada, da siempre la misma salida y <b>no aprende</b>. Ej.: un timbre, que suena igual cada vez que apretás el botón.</li>
<li><b>Sistema cibernético:</b> tiene mecanismos propios de control: mide lo que pasa afuera y <b>ajusta su respuesta</b> para cumplir su fin. Ej.: el piloto automático de un avión, que corrige el rumbo según el viento.</li>
</ul>
<p>La <b>cibernética</b> (del griego <em>kibernetes</em>, «timonel») estudia justamente cómo se controlan y se comunican máquinas y seres vivos.</p>
${pensa('¿En qué se diferencia un sistema trivial de uno cibernético?', 'El trivial responde siempre igual a la misma entrada y no cambia con la experiencia. El cibernético se controla a sí mismo: según lo que pasa en el ambiente, ajusta su respuesta para cumplir su fin.')}
${ojo('En sentido estricto, solo las personas (y lo que construyen social y culturalmente) son del todo <b>autogobernadas</b>. Una máquina que aprende de sus errores es <b>relativamente</b> autogobernada.')}
${extra(`<p><b>Relación no es correlación:</b> la relación es un lazo de influencia; la correlación es la medida de cuánto dependen dos elementos entre sí.</p>
<p><b>Tipos de unión en la organización:</b> van de la <b>asociación</b> (las partes conservan su individualidad) a la <b>combinación</b> (una relación más estrecha que las transforma). Wiener agrega que la interdependencia interna tiene grados: nunca es completa.</p>
<p><b>Por qué ningún sistema iguala a su ambiente</b> (Ashby): el ambiente puede tener una cantidad casi infinita de estados.</p>
<p><b>Otras clasificaciones del material:</b> Stafford Beer cruza complejidad y determinismo (una máquina es compleja pero determinista; tirar una moneda es simple, con dos posibilidades). Chorley y Kennedy ordenan por complejidad creciente: sistemas <b>morfológicos</b> → <b>en cascada</b> → de <b>proceso-respuesta</b> → de <b>control</b>.</p>
<p><b>Reales y conceptuales</b> (Bertalanffy): una célula o una galaxia son reales; la lógica o la música, conceptuales.</p>`)}
`,
      mem: ['Sinergia: el todo no se explica por las partes sueltas.', 'Emergencia = el todo es más · constreñimiento = las partes pierden · conglomerado = sin sinergia.', 'Interacción, globalidad, organización, complejidad.', 'Variedad = cantidad de elementos · variabilidad = n! relaciones. Complejidad ≠ complicación.', 'Trivial: misma entrada, misma salida. Cibernético: se autocontrola y ajusta.'],
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)',
      chk: [
        { id: 'tgs3-c1', t: 's', q: 'Las propiedades que <b>pierden</b> los elementos al integrarse en un sistema se llaman:',
          o: ['Constreñimientos', 'Emergencias', 'Atributos', 'Sinergias'],
          w: 'Los constreñimientos son las cualidades y propiedades de los elementos que desaparecen en el sistema («el todo es menos que la suma»).',
          n: [null, 'Las emergencias son las propiedades que se ganan, no las que se pierden.', 'Los atributos son las características de las partes en general.', 'La sinergia es que el todo no se explique por las partes aisladas.'],
          src: 'Flórez y Thomas (1993)' },
        { id: 'tgs3-c2', t: 'vf', q: 'Un sistema trivial modifica su comportamiento a partir de la experiencia.',
          o: ['Falso: ante el mismo input responde con el mismo output y no aprende.', 'Verdadero: por eso su comportamiento resulta difícil de predecir de antemano.', 'Verdadero: es lo que lo distingue de un sistema cibernético.'],
          w: 'Los sistemas triviales son altamente predecibles y no modifican su comportamiento con la experiencia.',
          n: [null, 'Es al revés: son altamente predecibles.', 'Es el sistema cibernético el que da respuestas variables ante cambios del ambiente.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs3-c3', t: 's', q: 'Según qué tipo de entidad son (su <b>entitividad</b>), los sistemas se clasifican en:',
          o: ['Reales, ideales y modelos', 'Naturales y artificiales', 'Abiertos y cerrados', 'Gobernados y autogobernados'],
          w: 'Por entitividad: reales (independientes del observador), ideales (construcciones simbólicas) y modelos (abstracciones de la realidad).',
          n: [null, 'Esa es la clasificación según el origen.', 'Esa es según la relación con el ambiente.', 'Esa es la de Flórez y Thomas según el gobierno.'],
          src: 'Arnold y Osorio (1998)' }
      ] },

    /* ───────────── Lección 4 ───────────── */
    { id: 'tgs4', t: 'Cómo se regula y cambia un sistema', min: 8,
      pp: 'Un sistema se mantiene o cambia gracias a la <b>retroalimentación</b>: mira el resultado de lo que hizo y ajusta. La <b>negativa</b> corrige desvíos (estabiliza); la <b>positiva</b> los agranda (hace crecer o cambiar). Si un sistema no recibe nada de afuera, se desordena: eso es la <b>entropía</b>.',
      obj: ['Distinguir retroalimentación negativa y positiva con ejemplos.', 'Explicar entropía y negentropía y por qué los sistemas cerrados se desordenan.', 'Reconocer homeostasis, equifinalidad, multifinalidad y los tipos de umbral.'],
      html: `
<h3>Retroalimentación</h3>
${def('<p><b>Retroalimentación es</b> cuando un sistema <b>recibe información sobre los resultados de lo que hizo</b> y la usa para decidir lo que hace después. Así se regula según lo que realmente pasa, y no según un plan fijo.</p>')}
${tabla(['', 'Retroalimentación <b>negativa</b>', 'Retroalimentación <b>positiva</b>'], [
  ['Qué hace', '<b>Corrige</b> el desvío: lo achica', '<b>Agranda</b> el desvío: lo refuerza'],
  ['Para qué', 'Mantener estable el sistema (control)', 'Hacer crecer o cambiar el sistema'],
  ['Se asocia con', 'Homeostasis, morfostasis', 'Morfogénesis'],
  ['Ejemplo', 'Un termostato: si hace calor apaga la estufa, si hace frío la prende.', 'Un video se comparte mucho, aparece en más pantallas y se comparte todavía más.']
])}
${ojo('«Negativa» <b>no</b> quiere decir mala: es la que estabiliza. Y la positiva no siempre es buena: si no se frena, el crecimiento puede terminar desarmando el sistema.')}
${pensa('Un comercio revisa cada noche su stock: si algo bajó del mínimo, lo repone; si sobra, deja de pedirlo. ¿Qué retroalimentación es y por qué?', '<b>Negativa</b>: usa el resultado para corregir el desvío y mantener el stock entre el mínimo y el máximo.')}
<p>Los sistemas complejos usan <b>las dos</b>: la negativa para no desarmarse y la positiva para crecer y adaptarse.</p>
<h3>Mantener la forma o cambiarla</h3>
${tabla(['Concepto', 'Qué es', 'Ejemplo'], [
  ['<b>Homeostasis</b>', 'El sistema compensa los cambios de afuera para mantener estable lo de adentro (equilibrio dinámico).', 'El cuerpo mantiene estable el azúcar en sangre, comas mucho o poco.'],
  ['<b>Morfostasis</b>', 'Procesos que <b>mantienen</b> la forma u organización del sistema (retro negativa).', 'Una empresa que sigue sus procedimientos y corrige desvíos.'],
  ['<b>Morfogénesis</b>', 'Procesos que <b>cambian</b> la forma del sistema para que siga siendo viable: crecer, especializarse, aprender (retro positiva).', 'Un diario de papel que pierde lectores y se reorganiza para publicar en internet.'],
  ['<b>Viabilidad</b>', 'La capacidad de sobrevivir y adaptarse a un ambiente que cambia (combinando las dos anteriores).', 'Una empresa que mantiene lo que le funciona y cambia lo que no.']
])}
<h3>Entropía y negentropía</h3>
${def('<p><b>Entropía es</b> la tendencia de todo sistema a <b>desordenarse</b> y terminar igualándose con su ambiente (viene de la segunda ley de la termodinámica).</p><p><b>Negentropía es</b> lo contrario: lo que el sistema <b>toma de afuera</b> (energía, información) para mantener su orden.</p>')}
${tabla(['Sistema abierto', 'Sistema cerrado'], [
  ['Intercambia energía, materia e información con el ambiente. Ej.: todo ser vivo, una empresa.', 'No intercambia nada con el ambiente.'],
  ['Puede frenar la entropía importando recursos (negentropía).', 'Está <b>condenado</b> a la entropía: se desordena hasta igualarse con el medio.']
])}
${ej('Un grupo de teatro que no suma actores ni recibe público ni ideas nuevas se va desarmando: actúa como un sistema cerrado. Si consigue gente y recursos de afuera, puede mantener su orden.')}
<p>La <b>información</b> es la fuente de negentropía más importante, porque al compartirla <b>no se pierde</b>: el que la da la sigue teniendo. Con la energía no pasa eso: lo que un sistema entrega, lo pierde.</p>
${pensa('¿Por qué la información es mejor fuente de negentropía que la energía?', 'Porque comunicarla <b>no la elimina</b> del que la da: los dos la tienen. La energía, en cambio, se conserva: lo que sale del sistema se resta de lo que queda.')}
${parcial('El material usa dos vocabularios para la misma idea. Si decís «entropía» y «negentropía», también podés encontrarlo como «entropía positiva» (<b>máximo de entropía</b>: el desorden le gana a los mecanismos que regulan al sistema; típico de los cerrados) y «entropía negativa» o «negantropía» (<b>mínimo de entropía</b>: el sistema logra contrarrestar el desorden; típico de los seres vivos).')}
<h3>Equifinalidad y multifinalidad</h3>
<ul>
<li><b>Equifinalidad:</b> llegar al <b>mismo final</b> desde puntos de partida <b>distintos</b> y por caminos distintos. Ej.: dos estudiantes que arrancan con formaciones muy distintas y terminan con el mismo título.</li>
<li><b>Multifinalidad:</b> lo inverso: puntos de partida <b>parecidos</b> que terminan en finales <b>distintos</b>. Ej.: dos hermanos criados igual con vidas muy distintas.</li>
</ul>
<h3>Umbrales</h3>
<p>Un <b>umbral</b> es el punto en que el sistema <b>cambia de golpe</b> su comportamiento. Suele llegar después de una acumulación (de gente, de agua, de tensiones).</p>
${tabla(['Umbral', 'Qué pasa', 'Ejemplo'], [
  ['<b>Manifestación</b>', 'Algo <b>aparece</b> al superar un mínimo.', 'Con cierta cantidad de habitantes, hace falta un acueducto.'],
  ['<b>Extinción</b>', 'Algo <b>deja de funcionar</b> al bajar de un mínimo.', 'Con muy poca lluvia, el ecosistema se vuelve desierto.'],
  ['<b>Divergencia</b>', 'Cambia de golpe la <b>velocidad</b>, pero sigue en el mismo sentido.', 'Una helada sube el precio del café, que después retoma su tendencia.'],
  ['<b>Inversión</b>', 'La evolución pasa a ir en <b>sentido contrario</b>.', 'Un país pasa de un régimen totalitario a uno democrático.'],
  ['<b>Saturación</b>', 'Se llega a la <b>capacidad máxima</b>.', 'El suelo ya no absorbe más agua y se inunda.']
])}
${pensa('¿Qué diferencia hay entre un umbral de divergencia y uno de inversión?', 'En la divergencia cambia bruscamente la <b>velocidad</b>, pero la evolución sigue en el mismo sentido. En la inversión cambia el <b>sentido</b>: pasa a ir al revés.')}
${extra(`<p><b>Conceptos cercanos a la retroalimentación:</b> <b>circularidad</b> es la autocausación (A causa B, B causa C y C causa A). <b>Recursividad</b>, en el material, es volver a meter en el sistema los resultados de sus propias operaciones. <b>Retroinput</b> es la salida que vuelve al mismo sistema.</p>
<p>Ojo: en otros libros, «recursividad» se usa para la idea de sistemas que contienen sistemas con sus mismas propiedades. Para la materia vale la definición de arriba.</p>
<p><b>Homeorrosis:</b> como la homeostasis, pero lo que se mantiene es una trayectoria o forma en movimiento, no un estado fijo.</p>
<p><b>Energía:</b> sigue la ley de conservación: la que queda en el sistema es igual a la que entró menos la que salió.</p>
<p><b>Sintropía:</b> la mayor complejidad y diferenciación a la que lleva la evolución de un sistema.</p>
<p><b>Principios funcionales:</b> el funcionamiento de un sistema se apoya en <b>flujos</b> (energía, materia o información que circulan), <b>compuertas</b> (centros de decisión que aceleran o frenan una parte), <b>discontinuidades</b> o umbrales (límites máximos y mínimos) y <b>feedback</b>.</p>
<p><b>Dos miradas sobre la retro positiva:</b> un texto la describe como acumulativa y al final desintegrante (puede romper el sistema); el otro la liga al crecimiento y la adaptación. Las dos son ciertas: depende de si se la controla.</p>`)}
`,
      mem: ['Retro negativa = corrige = estabiliza = morfostasis/homeostasis.', 'Retro positiva = amplifica = cambia o crece = morfogénesis.', 'Entropía = tendencia al desorden. Cerrado → se desordena; abierto → importa negentropía (energía e información).', 'Equifinalidad: distintos inicios, mismo final. Multifinalidad: inicios parecidos, finales distintos.', 'Umbrales: manifestación, extinción, divergencia (velocidad), inversión (sentido), saturación (tope).'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)',
      chk: [
        { id: 'tgs4-c1', t: 's', q: '¿Qué caracteriza a la retroalimentación <b>positiva</b>?',
          o: ['Que prima la amplificación de las desviaciones', 'Que prima el control y la autorregulación', 'Que mantiene invariante la estructura del sistema', 'Que reduce la variación hasta anularla'],
          w: 'Arnold y Osorio: la retroalimentación es positiva cuando prima la amplificación de las desviaciones, y negativa cuando prima el control.',
          n: [null, 'Eso describe la retroalimentación negativa.', 'Eso es la homeostasis, ligada a la retro negativa.', 'Reducir desviaciones es propio de la morfostasis (retro negativa).'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs4-c2', t: 's', q: '«Condiciones iniciales similares pueden llevar a estados finales diferentes.» ¿Qué concepto es?',
          o: ['Multifinalidad', 'Equifinalidad', 'Homeostasis', 'Circularidad'],
          w: 'La multifinalidad es el proceso inverso de la equifinalidad: inicios similares, finales distintos.',
          n: [null, 'La equifinalidad es al revés: inicios distintos, mismo final.', 'La homeostasis mantiene la estructura ante cambios del ambiente.', 'La circularidad es la autocausación (A→B→C→A).'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs4-c3', t: 's', q: '¿En qué tipo de umbral la evolución de un sistema pasa a ir en el sentido <b>contrario</b>?',
          o: ['Inversión', 'Divergencia', 'Saturación', 'Manifestación'],
          w: 'En el umbral de inversión el sentido de la evolución cambia totalmente; suele verse en curvas en forma de U o de V.',
          n: [null, 'En la divergencia cambia la velocidad, pero no el sentido.', 'La saturación es llegar a la capacidad máxima.', 'La manifestación es la aparición de un fenómeno al superar un mínimo.'],
          src: 'Flórez y Thomas (1993)' }
      ] }
  ],


  preguntas: [
    /* ── tgs1: origen y enfoque ── */
    { id: 'tgs-01', l: 'tgs1', t: 's', dif: 1, q: '¿Quién acuñó la denominación «Teoría General de Sistemas»?',
      o: ['El biólogo Ludwig von Bertalanffy', 'Norbert Wiener, referente de la cibernética', 'Jay Forrester, de la dinámica de sistemas', 'Claude Shannon, de la teoría de la información'],
      w: 'Arnold y Osorio atribuyen la primera formulación y el nombre de la TGS al biólogo Ludwig von Bertalanffy (1901-1972).',
      n: [null, 'Wiener desarrolló la cibernética, una corriente que creció bajo el alero de la TGS.', 'Forrester es el referente de la dinámica de sistemas, otra corriente desarrollada bajo el alero de la TGS.', 'Shannon (con Weaver) es el referente de la teoría de la información.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-02', l: 'tgs1', t: 'm', dif: 1, q: 'Marcá todos los que son <b>objetivos originales</b> de la TGS.',
      o: ['Impulsar una terminología general para describir sistemas', 'Desarrollar leyes aplicables a los comportamientos sistémicos', 'Promover una formalización matemática de esas leyes', 'Reemplazar las ciencias particulares por una sola disciplina', 'Estudiar cada objeto aislado de su entorno para medirlo mejor'],
      c: [0, 1, 2],
      w: 'Los tres objetivos originales son: terminología general, leyes aplicables a todos los comportamientos sistémicos y su formalización matemática.',
      n: [null, null, null, 'La TGS busca integrar las ciencias, no eliminarlas.', 'Aislar el objeto es lo propio del enfoque reduccionista que la TGS cuestiona.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-03', l: 'tgs1', t: 'vf', dif: 2, q: 'La TGS surge como una continuación del enfoque analítico-reduccionista y de sus principios mecánico-causales.',
      o: ['Falso: surge ante el agotamiento de ese enfoque; su clave es la totalidad orgánica.', 'Verdadero: profundiza el análisis de las partes aisladas para explicar el todo.', 'Falso: surge de la física atómica y su principio clave es la causalidad lineal.'],
      w: 'La TGS surge en respuesta al agotamiento e inaplicabilidad de los enfoques analítico-reduccionistas; su principio clave es la totalidad orgánica.',
      n: [null, 'Es lo contrario: la TGS pone el foco en las relaciones y la totalidad.', 'La TGS no comparte la causalidad lineal ni toma a la física como único modelo.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-04', l: 'tgs1', t: 'par', dif: 1, q: 'Uní cada enfoque de la teoría de sistemas con su referente.',
      o: [['Cibernética', 'N. Wiener'], ['Teoría de la información', 'C. Shannon y W. Weaver'], ['Dinámica de sistemas', 'J. Forrester'], ['Teoría de los juegos', 'J. von Neumann'], ['Teoría de los autómatas', 'A. Turing']],
      w: 'Bertalanffy reconoce que la teoría de sistemas reúne enfoques distintos: cibernética (Wiener), información (Shannon y Weaver), juegos (von Neumann), autómatas (Turing); Forrester es el de la dinámica de sistemas.',
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-05', l: 'tgs1', t: 'caso', dif: 3, q: 'Para estudiar la contaminación de un río, un biólogo, un economista y un sociólogo trabajan por separado, cada uno desde su disciplina, y al final juntan sus informes en un solo documento. ¿Qué describe este trabajo?',
      o: ['Multidisciplinariedad: miradas separadas que se «cosen» al final', 'Interdisciplinariedad: construyen juntos un objeto de estudio nuevo', 'Isomorfismo: transfieren leyes formalmente idénticas entre sus campos'],
      w: 'Flórez y Thomas distinguen la multidisciplinariedad (cada especialista ve el mismo objeto desde su perspectiva y luego se «cosen» las visiones) de la interdisciplinariedad que pide la TGS.',
      n: [null, 'En la interdisciplinariedad todos participan en construir un objeto nuevo; acá cada uno trabaja aparte.', 'El isomorfismo habla de leyes formalmente idénticas en distintos campos, no de cómo se organiza el equipo.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-06', l: 'tgs1', t: 'caso', dif: 3, q: 'Una bióloga advierte que el mismo modelo matemático con que describe el crecimiento de una colonia de bacterias sirve, cambiando solo los nombres de las variables, para describir cómo se difunde un rumor en una ciudad. ¿Qué idea de la TGS ilustra?',
      o: ['El isomorfismo: leyes formalmente idénticas en campos distintos', 'El reduccionismo: explicar lo social por sus partes biológicas', 'La multidisciplinariedad: dos miradas que se cosen al final', 'La caja negra: importa el comportamiento y no la composición'],
      w: 'La <em>Society for General Systems Research</em> (1954) se propuso investigar el isomorfismo de conceptos, leyes y modelos entre campos: leyes formalmente idénticas que valen en ciencias distintas, sin importar la naturaleza de los elementos.',
      n: [null, 'No se explica el rumor por las bacterias: se reconoce que la misma forma de ley vale en los dos campos.', 'No hay dos especialistas juntando informes; es una misma ley que sirve en dos campos.', 'La caja negra es una decisión sobre el nivel de detalle de un modelo, no la coincidencia de leyes entre campos.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-07', l: 'tgs1', t: 's', dif: 2, q: 'En un debate, alguien pregunta si la música es un sistema «en el mismo sentido» que una célula. Dentro de la filosofía de sistemas de Bertalanffy, ¿qué parte se ocupa de esa pregunta?',
      o: ['La ontología de sistemas', 'La epistemología de sistemas', 'La filosofía de valores de sistemas'],
      w: 'La ontología se ocupa de qué es un sistema y de problemas como distinguir un sistema real (una célula) de uno conceptual (la música).',
      n: [null, 'La epistemología trata la distancia de la TGS respecto del positivismo lógico, no qué tipo de existencia tiene cada sistema.', 'La filosofía de valores trata la relación entre los seres humanos y el mundo.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-08', l: 'tgs1', t: 'comp', dif: 1, q: 'El principio clave en que se basa la TGS es la noción de ___.',
      o: ['totalidad orgánica', 'causalidad lineal', 'imagen inorgánica', 'descomposición analítica'],
      w: 'La TGS se basa en la totalidad orgánica; el paradigma anterior se fundaba en una imagen inorgánica del mundo.',
      n: [null, 'La TGS no comparte la causalidad lineal o unidireccional.', 'La imagen inorgánica era la del paradigma anterior.', 'Descomponer en partes es lo propio del enfoque reduccionista.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-09', l: 'tgs1', t: 'vf', dif: 2, q: 'El enfoque sistémico reemplaza por completo al enfoque analítico.',
      o: ['Falso: son complementarios, aunque uno no se reduce al otro.', 'Verdadero: el análisis de partes ya no tiene lugar en la ciencia.', 'Verdadero: el enfoque analítico solo sirve para sistemas cerrados.'],
      w: 'Flórez y Thomas dicen que, más que una oposición, entre los enfoques analítico y sistémico hay complementariedad, aunque uno no se reduzca al otro.',
      n: [null, 'El material no descarta el análisis; lo considera complementario.', 'El material no limita el enfoque analítico a los sistemas cerrados.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-10', l: 'tgs1', t: 'ord', dif: 1, q: 'Ordená estos hitos del pensamiento sistémico del más antiguo al más reciente.',
      o: ['Parsons usa conceptos como estructura, función y sistema', 'Bertalanffy se propone articular esos conceptos en una teoría', 'Se funda la Society for General Systems Research', 'El Club de Roma publica «Alto al crecimiento»', 'Rosnay publica «El Macroscopio»'],
      w: 'Parsons (1937), Bertalanffy (1945, según Flórez y Thomas), la Society (1954, según Arnold y Osorio), el Club de Roma (1972) y Rosnay (1975).',
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)' },

    /* ── tgs2: el sistema y sus partes ── */
    { id: 'tgs-11', l: 'tgs2', t: 's', dif: 1, q: 'Además del objetivo, ¿qué dos conceptos arman la definición de sistema?',
      o: ['La interrelación de elementos y la totalidad', 'La entropía y la retroalimentación del sistema', 'Las entradas y las salidas del sistema', 'La frontera y el ambiente que la rodea'],
      w: 'En la definición (elementos que de forma organizada interactúan formando una unidad) están la interrelación de elementos (estructura) y la totalidad (holismo o sinergia).',
      n: [null, 'Son procesos funcionales, no los dos conceptos de la definición.', 'Es el esquema de entradas y salidas, una de las perspectivas para estudiarlo.', 'Son conceptos de la perspectiva sistema/ambiente, no de la definición.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-12', l: 'tgs2', t: 'par', dif: 1, q: 'Uní cada concepto con su definición.',
      o: [['Input', 'Importación de recursos para iniciar el ciclo de actividades'], ['Servicio', 'Output que sirve de input a otros sistemas equivalentes'], ['Función', 'Output dirigido a mantener al sistema mayor'], ['Retroinput', 'Salida del sistema dirigida al mismo sistema']],
      w: 'Input es lo que entra; los outputs se diferencian según su destino en servicios (a otros sistemas), funciones (al sistema mayor) y retroinputs (al mismo sistema).',
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-13', l: 'tgs2', t: 'caso', dif: 3, q: 'Al cerrar cada proyecto, un equipo de desarrollo escribe un informe de lecciones aprendidas que el mismo equipo usa para planificar el proyecto siguiente. Desde la TGS, ese informe es:',
      o: ['Un retroinput', 'Un servicio', 'Una función', 'Un input del ambiente'],
      w: 'Es una salida del sistema que vuelve al mismo sistema: un retroinput. En sistemas humanos y sociales corresponde a la autorreflexión.',
      n: [null, 'Un servicio sirve de input a otro sistema, no al mismo.', 'La función es un output dirigido a mantener al sistema mayor.', 'No viene del ambiente: lo produce el propio equipo.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-14', l: 'tgs2', t: 's', dif: 2, q: '¿Qué es correcto sobre la frontera de un sistema?',
      o: ['En general la traza quien lo estudia', 'Siempre coincide con un corte físico visible', 'La impone el ambiente sobre el sistema', 'Solo existe en los sistemas cerrados'],
      w: 'En algunos sistemas la frontera coincide con discontinuidades estructurales, pero corrientemente la demarcación queda en manos de un observador (modelo).',
      n: [null, 'Solo en algunos sistemas coincide con una discontinuidad estructural.', 'El material atribuye la demarcación al observador, no al ambiente.', 'El material no la restringe a los cerrados; en los abiertos es justamente donde se dan las entradas y salidas.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-15', l: 'tgs2', t: 'vf', dif: 2, q: 'Un sistema puede igualar la complejidad de su ambiente si absorbe todos sus aspectos.',
      o: ['Falso: nunca puede igualarla sin perder su identidad; absorbe selectivamente.', 'Verdadero: es la forma en que los sistemas abiertos logran sobrevivir en el tiempo.', 'Verdadero: es lo que ocurre cuando el sistema alcanza por fin la homeostasis.'],
      w: 'Nunca un sistema puede igualarse en complejidad con el ambiente y seguir siendo un sistema: solo puede absorber selectivamente aspectos de él.',
      n: [null, 'Si lo igualara, su identidad se diluiría en el ambiente.', 'La homeostasis mantiene la estructura; no implica igualar al ambiente.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-16', l: 'tgs2', t: 'caso', dif: 3, q: 'Un analista modela el sistema de cobros de un club. De la terminal de pago con tarjeta solo le importa que, si recibe un monto, responde «aprobado» o «rechazado»; no le interesa cómo funciona por dentro. ¿Cómo se describe esa decisión?',
      o: ['La terminal se trata como una caja negra', 'La terminal se trata como un conglomerado', 'La terminal queda afuera, en el ambiente', 'La terminal se trata como un retroinput'],
      w: 'En el nivel más bajo de detalle que se considera, de un elemento interesa su comportamiento y no su composición: queda como caja negra.',
      n: [null, 'Un conglomerado es un conjunto sin sinergia; no tiene que ver con el nivel de detalle.', 'La terminal sigue siendo parte del sistema de cobros; solo no se la desarma.', 'El retroinput es una salida que vuelve al sistema, no un elemento.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-17', l: 'tgs2', t: 'ord', dif: 2, q: 'Ordená los pasos de la <b>dinámica de sistemas</b> (Forrester).',
      o: ['Observar el comportamiento de un sistema real', 'Identificar sus componentes y procesos fundamentales', 'Identificar las estructuras de retroalimentación', 'Construir un modelo formalizado y cuantificado', 'Introducir el modelo en una computadora', 'Trabajar el modelo como modelo de simulación'],
      w: 'Son los seis pasos que Arnold y Osorio toman de Forrester, de la observación del sistema real a la simulación.',
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-18', l: 'tgs2', t: 's', dif: 1, q: '¿Cuál es la esencia de la modelística sistémica?',
      o: ['La simplificación', 'La exhaustividad', 'La observación directa', 'La retroalimentación'],
      w: 'Los modelos son constructos de un observador; un mismo sistema admite varios, y la esencia de la modelística sistémica es la simplificación.',
      n: [null, 'Un modelo no busca representar todo: elige las relaciones relevantes según sus objetivos.', 'El modelo es un constructo, no una observación directa del sistema.', 'La retroalimentación es un proceso del sistema, no la esencia del modelado.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-19', l: 'tgs2', t: 'm', dif: 1, q: 'Marcá todos los que son <b>principios estructurales</b> de un sistema.',
      o: ['Límite', 'Categorías de elementos', 'Almacenamiento', 'Red de comunicación', 'Compuertas', 'Flujos'],
      c: [0, 1, 2, 3],
      w: 'Los principios estructurales son límite, categorías de elementos, almacenamiento y red de comunicación.',
      n: [null, null, null, null, 'Las compuertas son un principio funcional.', 'Los flujos son un principio funcional.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-20', l: 'tgs2', t: 'caso', dif: 3, q: 'Al describir una biblioteca escolar como sistema, un analista anota: los socios, los libros, el préstamo de un libro a un socio y el estado de cada libro (disponible, prestado o dañado). ¿Cuál de esas anotaciones es un <b>atributo</b>?',
      o: ['El estado de cada libro', 'Los socios de la biblioteca', 'El préstamo de un libro', 'Los libros del catálogo'],
      w: 'Un atributo es una característica o propiedad estructural o funcional de las partes del sistema. El estado es una propiedad de cada libro, no una parte en sí.',
      n: [null, 'Los socios son partes del sistema: elementos.', 'El préstamo es un proceso que vincula socio y libro: un elemento (los elementos pueden ser procesos) o una relación, no una característica.', 'Los libros son partes del sistema: elementos.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-21', l: 'tgs2', t: 'vf', dif: 2, q: 'Dos sistemas que tienen exactamente los mismos elementos tienen, necesariamente, la misma estructura.',
      o: ['Falso: la estructura son las interrelaciones estables, que pueden ser otras.', 'Verdadero: la estructura es la lista de elementos que forman el sistema.', 'Verdadero: con los mismos elementos, el sistema queda totalmente definido.'],
      w: 'Para Arnold y Osorio la estructura son las interrelaciones más o menos estables entre las partes, verificables en un momento dado. Los mismos elementos relacionados de otro modo dan otra estructura.',
      n: [null, 'Confunde estructura con elementos: la estructura está en cómo se relacionan.', 'Un sistema no se define solo por sus elementos: importan las relaciones (y por eso la sinergia).'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-22', l: 'tgs2', t: 's', dif: 2, q: '¿De qué depende la delimitación de un subsistema?',
      o: ['De la posición del observador y del modelo que tenga', 'De la cantidad de energía que importa del ambiente', 'De que tenga propiedades distintas a las del sistema', 'De que su frontera coincida con un límite físico'],
      w: 'Los subsistemas tienen las mismas propiedades que los sistemas, y su delimitación es relativa a la posición del observador y a su modelo.',
      n: [null, 'El material no la vincula con la energía importada.', 'Es al revés: tienen las mismas propiedades que los sistemas (sinergia).', 'El material dice que depende del observador, no de un límite físico.'],
      src: 'Arnold y Osorio (1998)' },

    /* ── tgs3: totalidad, complejidad y tipos ── */
    { id: 'tgs-23', l: 'tgs3', t: 'caso', dif: 3, q: 'Una ferretería guarda tornillos sueltos en un cajón. Si sacás la mitad, te queda la mitad de lo mismo, y conocer un tornillo alcanza para saber cómo es el conjunto. Desde la TGS, ese cajón de tornillos es:',
      o: ['Un conglomerado', 'Un sistema sinérgico', 'Un sistema con constreñimientos', 'Un sistema con emergencias'],
      w: 'Cuando la suma de las partes es igual al todo hay una totalidad sin sinergia: un conglomerado. Ninguna relación entre los tornillos produce algo nuevo.',
      n: [null, 'En un sistema sinérgico el examen de las partes aisladas no explica el todo; acá sí lo explica.', 'Ningún tornillo pierde propiedades por estar en el cajón: el todo no es «menos» que la suma.', 'No aparece ninguna propiedad nueva que no tengan los tornillos por separado.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-24', l: 'tgs3', t: 'par', dif: 1, q: 'Uní cada concepto con la idea que expresa.',
      o: [['Emergencia', 'El todo es más que la suma de las partes'], ['Constreñimiento', 'El todo es menos que la suma de las partes'], ['Conglomerado', 'El todo es igual a la suma de las partes'], ['Jerarquía', 'Sistemas encajados unos dentro de otros']],
      w: 'Emergencias y constreñimientos garantizan la unidad en la diversidad, y la emergencia conduce a la noción de jerarquía; sin sinergia hay conglomerado.',
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)' },
    { id: 'tgs-25', l: 'tgs3', t: 'caso', dif: 3, q: 'Un reloj mecánico marca la hora, pero ninguno de sus engranajes, resortes o agujas, por separado, puede marcarla. ¿Qué concepto ilustra?',
      o: ['Emergencia', 'Constreñimiento', 'Conglomerado', 'Homeostasis'],
      w: 'Las emergencias son cualidades nuevas del sistema que no tienen sus partes aisladas: «el todo es más que la suma de las partes».',
      n: [null, 'El constreñimiento habla de lo que las partes pierden al integrarse, no de lo que aparece en el todo.', 'En un conglomerado el todo es igual a la suma; acá aparece una cualidad nueva.', 'La homeostasis es la autorregulación que mantiene la estructura ante cambios del ambiente.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-26', l: 'tgs3', t: 'caso', dif: 3, q: 'Un músico que toca solo improvisa como quiere. Al sumarse a una orquesta, tiene que seguir la partitura y al director. Esa libertad que pierde, ¿qué concepto de la TGS ilustra?',
      o: ['Constreñimiento', 'Emergencia', 'Entropía', 'Equifinalidad'],
      w: 'Los constreñimientos son las cualidades que los elementos pierden al formar parte de un sistema («el todo es menos que la suma»).',
      n: [null, 'La emergencia es lo nuevo que gana el conjunto (por ejemplo, el sonido de la orquesta), no lo que pierde el músico.', 'La entropía es la tendencia a la desorganización.', 'La equifinalidad es llegar a un mismo estado final por caminos distintos.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-27', l: 'tgs3', t: 's', dif: 1, q: 'En la TGS, la organización:',
      o: ['Transforma, produce, reúne y mantiene', 'Importa, procesa, exporta y regula', 'Sustituye, bloquea y complementa cambios', 'Observa, modela, cuantifica y simula'],
      w: 'Para Morin, «la organización transforma, produce, reúne y mantiene».',
      n: [null, 'Se parece al esquema input-output, no a la definición de Morin.', 'Esas son las compensaciones de la homeostasis.', 'Se parecen a los pasos de la dinámica de sistemas.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-28', l: 'tgs3', t: 'vf', dif: 2, q: 'En TGS, complejidad y complicación son sinónimos.',
      o: ['Falso: complejidad no es complicación; todos los sistemas son complejos en algún grado.','Verdadero: ambas miden la cantidad de elementos y relaciones de un sistema.', 'Verdadero: un sistema complejo es siempre uno difícil de entender y explicar.'],
      w: 'Complejidad no es lo mismo que complicación: la complejidad está en todos los sistemas, en mayor o menor grado; complicado es otra cosa (difícil de entender o de hacer).',
      n: [null, 'La complejidad incluye además interacciones y estados posibles, y no equivale a complicación.', 'El material no define la complejidad como dificultad de comprensión.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-29', l: 'tgs3', t: 'par', dif: 1, q: 'Uní cada criterio de clasificación con los tipos de sistema que distingue.',
      o: [['Entitividad', 'Reales, ideales y modelos'], ['Origen', 'Naturales y artificiales'], ['Relación con el ambiente', 'Abiertos y cerrados'], ['Comportamiento', 'Deterministas y probabilísticos'], ['Gobierno', 'Gobernados y autogobernados'], ['Materialidad', 'Físicos y abstractos']],
      w: 'Arnold y Osorio clasifican por entitividad, origen y ambiente; Flórez y Thomas suman materialidad, comportamiento, complejidad y gobierno.',
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
    { id: 'tgs-30', l: 'tgs3', t: 'ord', dif: 1, q: 'Ordená los sistemas de la clasificación de Chorley y Kennedy de <b>menor a mayor</b> complejidad.',
      o: ['Sistemas morfológicos', 'Sistemas en cascada', 'Sistemas de proceso-respuesta', 'Sistemas de control'],
      w: 'Morfológicos (relaciones entre partes), en cascada (unidas por flujos de masa o energía), proceso-respuesta (une variables morfológicas y flujos) y de control (controlados por el hombre).',
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-31', l: 'tgs3', t: 'caso', dif: 3, q: 'Una máquina expendedora entrega siempre la misma gaseosa cuando se aprieta el mismo botón, y su comportamiento no cambia con el uso. ¿Qué tipo de sistema es?',
      o: ['Un sistema trivial', 'Un sistema cibernético', 'Un sistema autogobernado', 'Un sistema probabilístico'],
      w: 'Los sistemas triviales son altamente predecibles: ante el mismo input dan el mismo output y no modifican su comportamiento con la experiencia.',
      n: [null, 'El cibernético da respuestas variables ante cambios del ambiente.', 'Un autogobernado dirige, modifica y corrige sus actos.', 'Su comportamiento es totalmente predecible, no se describe en probabilidades.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-32', l: 'tgs3', t: 'caso', dif: 2, q: 'Un programa está diseñado para detectar sus errores y corregir su propia conducta. ¿Cómo se lo clasifica por su gobierno?',
      o: ['Relativamente autogobernado', 'Gobernado por un agente externo', 'Autogobernado en sentido estricto', 'Sistema trivial'],
      w: 'Flórez y Thomas citan la computadora «inteligente», programada para aprender de sus errores y corregir su conducta, como ejemplo de máquina relativamente autogobernada.',
      n: [null, 'Corrige sus actos por sí mismo, que es lo propio del autogobierno.', 'En sentido estricto, solo el ser humano y sus manifestaciones socioculturales son autogobernados.', 'Un sistema trivial no cambia su comportamiento con la experiencia.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-33', l: 'tgs3', t: 'caso', dif: 3, q: 'Un equipo de trabajo tiene 4 integrantes. Con las medidas de complejidad de la TGS, ¿cuáles son su <b>variedad</b> y su <b>variabilidad</b>?',
      o: ['Variedad 4 y variabilidad 24 (4!)', 'Variedad 24 (4!) y variabilidad 4', 'Variedad 4 y variabilidad 16 (4²)', 'Variedad 4 y variabilidad 6 (pares)'],
      w: 'Variedad = número de elementos discretos (4); variabilidad = máximo de relaciones hipotéticamente posibles, n! = 4 × 3 × 2 × 1 = 24.',
      n: [null, 'Están invertidas: la variedad cuenta elementos y la variabilidad, relaciones posibles.', 'La variabilidad se calcula como n!, no como n².', 'Contar solo los pares no es la variabilidad, que se calcula como n!.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-34', l: 'tgs3', t: 'm', dif: 2, q: 'Con la distinción de Bertalanffy entre sistemas <b>reales</b> y <b>conceptuales</b>, marcá todos los que son sistemas reales.',
      o: ['Un hormiguero', 'Una laguna con sus peces y plantas', 'Un perro', 'La geometría', 'La lógica formal', 'El sistema de numeración decimal'],
      c: [0, 1, 2],
      w: 'Los sistemas reales existen con independencia del observador (galaxias, perros, células, átomos); los conceptuales son construcciones simbólicas, como la lógica, las matemáticas o la música.',
      n: [null, null, null, 'La geometría es parte de las matemáticas: una construcción simbólica, sistema conceptual.', 'La lógica es el ejemplo típico de sistema conceptual.', 'Un sistema de numeración es una construcción simbólica: sistema conceptual.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-35', l: 'tgs3', t: 's', dif: 2, q: 'Dos sistemas tienen 10 elementos cada uno. En el A, cada elemento puede interactuar con todos los demás; en el B, cada uno solo se conecta con el siguiente. ¿Cuál es más complejo?',
      o: ['El A, porque tiene más interacciones y estados posibles', 'Son iguales, porque tienen la misma cantidad de elementos', 'El B, porque es más difícil de seguir paso por paso', 'Ninguno: la complejidad no se puede comparar entre sistemas'],
      w: 'La complejidad indica la cantidad de elementos, pero también sus potenciales interacciones (conectividad) y el número de estados posibles. Es siempre una medida comparativa.',
      n: [null, 'La cantidad de elementos es solo la complejidad cuantitativa; falta la conectividad.', 'Confunde complejidad con complicación: que algo cueste seguirlo no lo hace más complejo.', 'Es al revés: Arnold y Osorio dicen que la complejidad es siempre una medida comparativa.'],
      src: 'Arnold y Osorio (1998)' },

    /* ── tgs4: regulación y cambio ── */
    { id: 'tgs-36', l: 'tgs4', t: 'caso', dif: 3, q: 'Una cooperativa de agua mide cada hora la presión de la red: si baja de cierto valor, enciende una bomba; si sube demasiado, la apaga. ¿Qué tipo de retroalimentación usa?',
      o: ['Negativa, porque corrige desvíos y mantiene un objetivo', 'Positiva, porque refuerza el cambio que detecta en la red', 'Negativa, porque es una falla que conviene eliminar', 'Positiva, porque la bomba suma presión cada vez que actúa'],
      w: 'La retroalimentación es negativa cuando prima el control: la información sobre los efectos se usa para reducir la desviación y mantener un objetivo.',
      n: [null, 'Si reforzara el cambio, una baja de presión llevaría a bajarla más; acá se la compensa.', 'Es negativa, pero no por ser una falla: «negativa» no significa mala, es la que estabiliza.', 'Que la bomba sume presión no la vuelve positiva: lo que importa es que corrige la desviación respecto del objetivo.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-37', l: 'tgs4', t: 'vf', dif: 2, q: 'La retroalimentación negativa es una falla que el sistema tiene que eliminar.',
      o: ['Falso: es la que estabiliza al sistema; «negativa» no significa mala.', 'Verdadero: siempre lleva al sistema a la desorganización y la ruptura.', 'Verdadero: impide que el sistema alcance los objetivos que se propone.'],
      w: 'La retroalimentación negativa es la que mantiene la constancia y estabiliza: está ligada a la autorregulación y la homeostasis.',
      n: [null, 'La desorganización es la entropía; la retro negativa la contrarresta.', 'Es al revés: los sistemas con retro negativa se caracterizan por mantener objetivos.'],
      src: 'Arnold y Osorio (1998); Resumen de cátedra' },
    { id: 'tgs-38', l: 'tgs4', t: 'par', dif: 1, q: 'Uní cada concepto con lo que describe.',
      o: [['Retroalimentación negativa', 'Retroalimentación en la que prima el control'], ['Retroalimentación positiva', 'Retroalimentación en la que prima la amplificación de las desviaciones'], ['Morfostasis', 'Procesos que preservan una forma, organización o estado'], ['Morfogénesis', 'Procesos que elaboran o cambian la forma para seguir viable']],
      w: 'Retro negativa y morfostasis apuntan a mantener; retro positiva y morfogénesis, a cambiar. La retroalimentación es el tipo de proceso; morfostasis y morfogénesis son los procesos que se asocian a cada tipo.',
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-39', l: 'tgs4', t: 'caso', dif: 3, q: 'Cuando hace calor, el cuerpo humano transpira, y cuando hace frío, tirita: así compensa los cambios del ambiente y mantiene estable su medio interno. ¿Qué concepto ilustra?',
      o: ['Homeostasis', 'Morfogénesis', 'Entropía positiva', 'Multifinalidad'],
      w: 'La homeostasis es el conjunto de compensaciones internas que, ante variaciones del ambiente, mantienen invariante la estructura y constante el medio interno.',
      n: [null, 'La morfogénesis cambia la forma del sistema; acá se la conserva.', 'La entropía positiva desorganiza el sistema; acá se lo estabiliza.', 'La multifinalidad habla de inicios similares con finales distintos.'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
    { id: 'tgs-40', l: 'tgs4', t: 'caso', dif: 3, q: 'Ante un mercado que cambia, una empresa crea áreas nuevas, especializa a su personal y aprende nuevas formas de trabajar para seguir siendo viable. ¿Qué proceso es?',
      o: ['Morfogénesis', 'Morfostasis', 'Homeostasis', 'Entropía'],
      w: 'La morfogénesis son los procesos por los que un sistema complejo elabora o modifica su forma para seguir viable: diferenciación, especialización, aprendizaje.',
      n: [null, 'La morfostasis preserva la forma; acá la empresa la cambia.', 'La homeostasis compensa cambios para mantener invariante la estructura.', 'La entropía es desorganización; acá la empresa se reorganiza.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-41', l: 'tgs4', t: 'caso', dif: 3, q: 'Dos sucursales de una cadena arrancan con recursos y estrategias muy distintas y, por caminos diferentes, terminan en el mismo estado de equilibrio. ¿Qué concepto ilustra?',
      o: ['Equifinalidad', 'Multifinalidad', 'Circularidad', 'Sinergia'],
      w: 'Equifinalidad: llegar al mismo estado final desde condiciones iniciales distintas y por caminos distintos.',
      n: [null, 'La multifinalidad es lo inverso: inicios similares, finales distintos.', 'La circularidad es la autocausación (A→B→C→A).', 'La sinergia es que el todo no se explique por sus partes aisladas.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-42', l: 'tgs4', t: 's', dif: 1, q: 'La <b>negentropía</b> es:',
      o: ['La energía que el sistema importa para mantener su organización', 'La tendencia del sistema a desorganizarse e igualarse con el medio', 'La salida del sistema que vuelve a ingresar en él mismo', 'El máximo de relaciones posibles entre los elementos'],
      w: 'La negentropía se refiere a la energía que el sistema importa del ambiente para mantener su organización y sobrevivir.',
      n: [null, 'Eso es la entropía.', 'Eso es el retroinput.', 'Eso es la variabilidad.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-43', l: 'tgs4', t: 'vf', dif: 2, q: 'Los sistemas cerrados están condenados a la desorganización.',
      o: ['Verdadero: sin intercambios, tienden a igualarse con el medio (entropía).', 'Falso: son los abiertos los que se desorganizan por recibir del ambiente.', 'Falso: los cerrados evitan la entropía porque no pierden energía.'],
      w: 'Los sistemas cerrados están irremediablemente condenados a la desorganización; los abiertos pueden revertirla temporalmente importando energía e información.',
      n: [null, 'Es al revés: importar del ambiente es lo que permite a los abiertos mantener su organización.', 'El material dice lo contrario: los cerrados alcanzan su máximo equilibrio igualándose con el medio.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-44', l: 'tgs4', t: 'comp', dif: 1, q: 'La ___ es la más importante corriente negentrópica de que disponen los sistemas complejos.',
      o: ['información', 'energía', 'materia', 'frontera'],
      w: 'La información es la corriente negentrópica más importante; además, comunicarla no la elimina del emisor.',
      n: [null, 'La energía también se importa, pero el material destaca a la información como la más importante.', 'La materia es un recurso de input, pero no es la que el material destaca.', 'La frontera separa al sistema del entorno; no es una corriente.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-45', l: 'tgs4', t: 'par', dif: 1, q: 'Uní cada tipo de umbral con lo que ocurre en él.',
      o: [['Manifestación', 'Un fenómeno aparece al superar un valor mínimo'], ['Extinción', 'Algo disminuye hasta que deja de funcionar'], ['Divergencia', 'Cambia la velocidad, pero no el sentido'], ['Inversión', 'La evolución pasa al sentido contrario'], ['Saturación', 'Se alcanza la capacidad máxima del sistema']],
      w: 'Son los cinco umbrales que Flórez y Thomas toman de Brunet (1967).',
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-46', l: 'tgs4', t: 'caso', dif: 3, q: 'Las inscripciones a un club venían creciendo de a poco. Un torneo televisado las dispara durante un mes, y después siguen creciendo al ritmo de antes. ¿Qué umbral describe?',
      o: ['Divergencia', 'Inversión', 'Saturación', 'Extinción'],
      w: 'En el umbral de divergencia el movimiento cambia bruscamente de velocidad, pero no de sentido: las inscripciones siempre crecen, solo cambia el ritmo.',
      n: [null, 'En la inversión la evolución pasa al sentido contrario; acá las inscripciones nunca dejan de crecer.', 'La saturación es llegar a la capacidad máxima; nada indica que el club se haya llenado.', 'La extinción es cuando el fenómeno disminuye hasta dejar de funcionar.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-47', l: 'tgs4', t: 'caso', dif: 3, q: 'Una localidad no tiene colectivos. Recién cuando su población supera cierto número de habitantes, una empresa empieza a ofrecer una línea que antes no existía. ¿Qué umbral describe?',
      o: ['Manifestación', 'Saturación', 'Divergencia', 'Inversión'],
      w: 'En el umbral de manifestación un fenómeno aparece cuando los factores superan un valor mínimo: antes de ese número de habitantes, la línea no existía.',
      n: [null, 'La saturación es que algo llegue a su capacidad máxima; acá no se colma nada, aparece algo nuevo.', 'La divergencia es un cambio brusco de velocidad de algo que ya existía.', 'La inversión es un cambio de sentido de una evolución que ya venía dándose.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-48', l: 'tgs4', t: 's', dif: 1, q: 'En la TGS, la <b>recursividad</b> es:',
      o: ['Introducir en el sistema los resultados de sus operaciones', 'La propiedad común a todo lo que observamos como sistemas', 'Conservar la forma del sistema ante cambios externos', 'Explicar el comportamiento del sistema por sus causas finales'],
      w: 'Arnold y Osorio definen la recursividad como la introducción de los resultados de las operaciones de un sistema en él mismo (retroalimentación).',
      n: [null, 'Esa es la sinergia.', 'Esa es la homeostasis.', 'Esa es la teleología.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-49', l: 'tgs4', t: 'm', dif: 2, q: 'Marcá todas las afirmaciones correctas sobre los <b>sistemas abiertos</b>.',
      o: ['Importan y procesan energía, materia e información', 'Ser abierto es propio de todos los sistemas vivos', 'Sus intercambios determinan su viabilidad', 'Alcanzan su máximo equilibrio al igualarse con el medio', 'Ningún elemento de afuera entra en ellos'],
      c: [0, 1, 2],
      w: 'Los sistemas abiertos importan y procesan elementos del ambiente, son propios de todo lo vivo, y esos intercambios determinan su equilibrio y viabilidad.',
      n: [null, null, null, 'Eso se dice de los sistemas cerrados.', 'Esa es la definición de sistema cerrado.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-50', l: 'tgs4', t: 'vf', dif: 2, q: 'La entropía positiva aparece cuando las contradicciones del sistema son más fuertes que sus mecanismos reguladores.',
      o: ['Verdadero: es el máximo de entropía, típico de los sistemas cerrados.', 'Falso: aparece cuando el sistema logra estabilizarse, crecer y desarrollarse.', 'Falso: es el mínimo de entropía, propio de los seres vivos.'],
      w: 'La entropía positiva se presenta cuando las contradicciones superan a los mecanismos reguladores; se la conoce como máximo de entropía y es típica de los sistemas cerrados.',
      n: [null, 'Eso describe a la negantropía (entropía negativa).', 'El mínimo de entropía es la negantropía, no la entropía positiva.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-51', l: 'tgs4', t: 'm', dif: 1, q: 'Marcá todos los que son <b>principios funcionales</b> de un sistema.',
      o: ['Flujos', 'Compuertas', 'Discontinuidades (umbrales)', 'Feedback', 'Almacenamiento', 'Límite'],
      c: [0, 1, 2, 3],
      w: 'Los procesos funcionales son flujos, compuertas (centros de decisión), discontinuidades o umbrales, y feedback.',
      n: [null, null, null, null, 'El almacenamiento es un principio estructural.', 'El límite es un principio estructural.'],
      src: 'Flórez y Thomas (1993)' },

    /* ── preguntas nuevas: comprensión y aplicación ── */
    { id: 'tgs-52', l: 'tgs1', t: 'vf', dif: 2, q: 'Para la TGS, si conocés a fondo cada parte de un sistema por separado, ya podés explicar el comportamiento del todo.',
      o: ['Falso: el comportamiento sale de las relaciones, que no están en las partes solas.', 'Verdadero: el todo es la suma de sus partes, si cada una está bien conocida y medida.', 'Falso: para la TGS las partes no importan, así que no hace falta estudiarlas.'],
      w: 'La TGS pone el foco en las relaciones y en la totalidad: un sistema es sinérgico porque el examen de sus partes aisladas no puede explicar ni predecir su comportamiento.',
      n: [null, 'Esa es la idea del enfoque reduccionista que la TGS cuestiona.', 'Exagera: el análisis de las partes sigue siendo útil; los enfoques analítico y sistémico son complementarios.'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
    { id: 'tgs-53', l: 'tgs1', t: 'caso', dif: 3, q: 'Para resolver los problemas de turnos de un hospital, médicos, enfermeros, administrativos y analistas se reúnen desde el primer día y definen juntos qué problema van a estudiar y con qué conceptos lo van a describir. ¿Qué tipo de trabajo es?',
      o: ['Interdisciplinario: construyen juntos un objeto de estudio nuevo', 'Multidisciplinario: cada uno aporta su mirada y después se juntan', 'Reduccionista: dividen el problema en partes para cada especialista', 'Disciplinario: cada profesión resuelve su parte del problema sola'],
      w: 'Flórez y Thomas dicen que la TGS pide interdisciplinariedad: los especialistas construyen juntos un objeto nuevo de conocimiento, en lugar de mirar cada uno el mismo objeto desde su disciplina.',
      n: [null, 'En la multidisciplinariedad cada uno trabaja desde su disciplina y las visiones se «cosen» al final; acá definen el problema juntos.', 'No dividen el problema en partes aisladas: lo construyen en común.', 'Nadie trabaja solo: todos participan en definir el mismo problema.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-54', l: 'tgs1', t: 's', dif: 2, q: '¿Por qué tiene sentido que la TGS busque una terminología y leyes <b>generales</b>, válidas para sistemas de campos distintos?',
      o: ['Porque hay leyes formalmente idénticas que valen en ciencias distintas', 'Porque todas las ciencias estudian, en el fondo, el mismo objeto físico', 'Porque cada ciencia necesita un vocabulario propio y bien cerrado', 'Porque así se evita tener que estudiar sistemas concretos y reales'],
      w: 'La TGS parte del isomorfismo: conceptos, leyes y modelos formalmente idénticos aparecen en campos distintos. Por eso una terminología general permite reducir la duplicación de esfuerzos y promover la unidad de la ciencia.',
      n: [null, 'Eso se parece al fisicalismo del positivismo lógico, del que la TGS toma distancia.', 'Es lo contrario: un vocabulario cerrado por ciencia es el aislamiento disciplinario que se quería superar.', 'Las leyes generales sirven para estudiar sistemas concretos, no para evitarlos.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-55', l: 'tgs1', t: 'vf', dif: 2, q: 'La TGS se puede aplicar sin ningún ajuste a los fenómenos humanos y sociales.',
      o: ['Falso: sus raíces están en organismos y máquinas, y con lo social muestra límites.', 'Verdadero: Bertalanffy la creó primero para las ciencias sociales y después la amplió.', 'Falso: la TGS no se puede aplicar de ninguna manera a los fenómenos sociales.'],
      w: 'Arnold y Osorio advierten que, al usar la TGS en fenómenos humanos, sociales y culturales, se ve que sus raíces están en los sistemas naturales (organismos) y artificiales (máquinas), y aparecen inadecuaciones. Igual la consideran fundante para estudiar sistemas sociales.',
      n: [null, 'Bertalanffy era biólogo y la TGS nació mirando organismos y máquinas.', 'Exagera: la aplican, por ejemplo, a organizaciones y empresas; solo advierten que aporta aspectos parciales.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-56', l: 'tgs2', t: 'caso', dif: 3, q: 'En un club, la secretaría cobra las cuotas de los socios. Lo recaudado no va a ninguna otra área en particular: con eso se pagan los gastos generales (luz, sueldos, mantenimiento) que mantienen en pie al club entero, que sin eso no podría seguir funcionando. Para la secretaría, vista como subsistema, ¿qué es esa recaudación?',
      o: ['Una función', 'Un servicio', 'Un retroinput', 'Un input'],
      w: 'Arnold y Osorio llaman función al output de un sistema dirigido a mantener al sistema mayor en el que está inscrito. La secretaría es un subsistema y lo recaudado sostiene al club entero.',
      n: [null, 'El servicio sirve de input a otros sistemas o subsistemas equivalentes; acá la salida no va a otra área en particular, sino a sostener al club entero.', 'El retroinput vuelve al mismo sistema; lo recaudado no vuelve a la secretaría.', 'Es una salida de la secretaría, no algo que entra en ella.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-57', l: 'tgs2', t: 'm', dif: 3, q: 'Un analista estudia la cocina de un restaurante como sistema. Marcá todos los que son <b>inputs</b> de ese sistema.',
      o: ['Los pedidos que llegan desde el salón', 'La mercadería que entrega el proveedor', 'El gas que usan las hornallas', 'Los platos que salen hacia las mesas', 'Las bolsas de residuos que se sacan'],
      c: [0, 1, 2],
      w: 'Input es la importación de los recursos (energía, materia, información) que el sistema necesita para iniciar su ciclo de actividades: información (pedidos), materia (mercadería) y energía (gas).',
      n: [null, null, null, 'Los platos son un output: corrientes de salida hacia el salón.', 'Los residuos también son una salida del sistema, no algo que entra.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-58', l: 'tgs2', t: 's', dif: 2, q: '¿Por qué un mismo sistema real puede representarse con más de un modelo?',
      o: ['Porque el modelo depende de los objetivos de quien lo arma', 'Porque todo modelo busca copiar el sistema con el máximo detalle', 'Porque los sistemas reales cambian tanto que ningún modelo dura', 'Porque cada modelo tiene que representar un subsistema distinto'],
      w: 'Los modelos son constructos de un observador. Qué modelo se arma depende de los objetivos del modelador y de su capacidad para distinguir las relaciones relevantes para esos objetivos.',
      n: [null, 'Es al revés: la esencia de la modelística sistémica es la simplificación, no el detalle máximo.', 'El material no lo explica por el cambio del sistema, sino por los objetivos del observador.', 'Un modelo puede representar el sistema completo; la cantidad de modelos no depende de los subsistemas.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-59', l: 'tgs2', t: 'vf', dif: 2, q: 'La perspectiva todo/partes y la perspectiva sistema/ambiente llevan a conclusiones opuestas, así que para estudiar un sistema hay que elegir una de las dos.',
      o: ['Falso: son complementarias; una mira la interdependencia interna y otra la frontera.', 'Verdadero: la TGS moderna descartó la perspectiva todo/partes por ser reduccionista.', 'Verdadero: la perspectiva sistema/ambiente solo vale para los sistemas cerrados.'],
      w: 'Arnold y Osorio presentan las dos estrategias (todo/partes y sistema/ambiente) como complementarias: una se centra en la interdependencia de las partes y su orden; la otra, en las corrientes de entradas y salidas.',
      n: [null, 'El material no la descarta: la presenta como una de las dos estrategias válidas.', 'Es al revés: las entradas y salidas son propias de los sistemas abiertos.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-60', l: 'tgs2', t: 'caso', dif: 3, q: 'Un analista modeló la cobranza de una cooperativa eléctrica describiendo cada sucursal con sus cajas, empleados y horarios. Ahora le piden un modelo para comparar sucursales en el que de cada una solo importe cuánto recauda por mes. ¿Qué cambió?',
      o: ['Bajó el nivel de resolución: cada sucursal pasa a ser una caja negra', 'Subió el nivel de resolución, porque se comparan todas las sucursales', 'Cambió la frontera: las sucursales pasan a formar parte del ambiente', 'Cambió el tipo de sistema: deja de ser un modelo y pasa a ser real'],
      w: 'El nivel de resolución es el grado de detalle según el interés del estudio. Con menos resolución se pierde el detalle interno, y de cada sucursal interesa su comportamiento (cuánto recauda), no su composición: caja negra.',
      n: [null, 'Se pierde detalle, así que la resolución baja, no sube.', 'Las sucursales siguen dentro del sistema; solo se las deja de mirar por dentro.', 'Sigue siendo un modelo: un constructo del observador para un objetivo.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993)' },
    { id: 'tgs-61', l: 'tgs3', t: 'vf', dif: 2, q: 'Que un sistema tenga emergencias y que sus partes sufran constreñimientos son ideas contradictorias: no pueden darse a la vez.',
      o: ['Falso: se dan juntas; el todo gana cualidades y las partes pierden algunas.', 'Verdadero: si el todo es más que la suma, no puede ser a la vez menos.', 'Falso: son sinónimos; las dos describen lo que gana el sistema al formarse.'],
      w: 'Flórez y Thomas presentan emergencias y constreñimientos como dos caras de la globalidad: juntas garantizan la unidad en la diversidad.',
      n: [null, 'Las dos frases miran cosas distintas: lo que aparece en el todo y lo que pierden las partes.', 'No son sinónimos: el constreñimiento es lo que las partes pierden.'],
      src: 'Flórez y Thomas (1993)' },
    { id: 'tgs-62', l: 'tgs3', t: 'm', dif: 3, q: 'El semáforo de una esquina cambia de verde a amarillo y a rojo siempre con el mismo ciclo, programado por la municipalidad. Marcá todas las clasificaciones que le corresponden.',
      o: ['Artificial', 'Determinista', 'Gobernado', 'Natural', 'Autogobernado', 'Probabilístico'],
      c: [0, 1, 2],
      w: 'Lo construyó el ser humano (artificial), su comportamiento es completamente predecible (determinista) y lo dirige un agente externo que fijó su programa (gobernado).',
      n: [null, null, null, 'No surge de la naturaleza: lo hizo el ser humano.', 'No modifica ni corrige sus actos: repite el ciclo que le fijaron.', 'Su comportamiento se puede predecir por completo, no se describe en probabilidades.'],
      src: 'Elaboración propia sobre Flórez y Thomas (1993); Arnold y Osorio (1998)' },
    { id: 'tgs-63', l: 'tgs3', t: 's', dif: 2, q: '¿Por qué la idea de emergencia lleva a pensar los sistemas en <b>jerarquías</b>?',
      o: ['Porque cada sistema tiene cualidades nuevas y forma parte de otro mayor', 'Porque los sistemas más grandes dan órdenes a los sistemas más chicos', 'Porque el sistema mayor siempre tiene menos propiedades que sus partes', 'Porque al formar un sistema las partes conservan todas sus propiedades'],
      w: 'Al componer sistemas aparecen niveles cualitativamente distintos, cada uno con sus emergencias, encajados unos en otros: «un sistema de sistemas de sistemas» (Morin).',
      n: [null, 'Jerarquía acá no significa mando: significa niveles encajados unos en otros.', 'Contradice la emergencia: el nivel mayor gana cualidades.', 'Las partes pierden algunas propiedades al integrarse (constreñimientos).'],
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)' },
    { id: 'tgs-64', l: 'tgs3', t: 'caso', dif: 3, q: 'Un sistema de riego de un vivero mide la humedad del suelo y, según lo que mide, riega más, menos o nada, para mantener las plantas en buen estado. ¿Qué tipo de sistema es?',
      o: ['Un sistema cibernético', 'Un sistema ideal', 'Un conglomerado', 'Un sistema cerrado'],
      w: 'Los sistemas cibernéticos tienen dispositivos internos de autocomando que reaccionan ante información de cambios en el ambiente con respuestas variables, para cumplir los fines instalados en el sistema.',
      n: [null, 'Los sistemas ideales son construcciones simbólicas, como la lógica; el riego es un sistema real que actúa sobre el suelo.','Un conglomerado es un conjunto sin sinergia; acá las partes funcionan coordinadas.', 'Recibe información y agua del ambiente: es abierto.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-65', l: 'tgs4', t: 'ord', dif: 2, q: 'Ordená los pasos de un ciclo de <b>retroalimentación</b> en un sistema abierto, empezando por la decisión del sistema.',
      o: ['El sistema toma una decisión y actúa sobre el medio', 'La acción produce efectos en el medio', 'El sistema recoge información sobre esos efectos', 'Esa información actúa sobre sus decisiones siguientes'],
      w: 'La retroalimentación es el proceso por el cual un sistema abierto recoge información sobre los efectos de sus decisiones en el medio, información que actúa sobre las decisiones sucesivas.',
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-66', l: 'tgs4', t: 'caso', dif: 3, q: 'Un almacén de pueblo empieza a ganar clientes; con más clientes, gana más y amplía el local; con el local más grande, atrae todavía más clientes. ¿Qué describe ese círculo?',
      o: ['Retroalimentación positiva', 'Retroalimentación negativa', 'Homeostasis', 'Equifinalidad'],
      w: 'En la retroalimentación positiva la variación de un componente se propaga y refuerza la variación inicial; se asocia al crecimiento y la diferenciación.',
      n: [null, 'La negativa corrige la desviación; acá cada cambio refuerza al anterior.', 'La homeostasis compensa cambios para mantener la estructura; acá el almacén cambia y crece.', 'La equifinalidad es llegar al mismo final desde inicios distintos.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-67', l: 'tgs4', t: 'vf', dif: 2, q: 'Cuando un sistema le comunica información a otro, la pierde, igual que cuando le transfiere energía.',
      o: ['Falso: comunicar información no la elimina del emisor; con la energía sí se resta.', 'Verdadero: tanto la información como la energía siguen la ley de conservación.', 'Falso: ni la información ni la energía se pierden cuando el sistema las exporta.'],
      w: 'La información tiene un comportamiento distinto al de la energía, pues su comunicación no elimina la información del emisor. La energía que queda es la importada menos la exportada.',
      n: [null, 'Solo la energía sigue la ley de conservación; la información se agrega sin restarse.', 'La energía exportada sí se descuenta de la que queda en el sistema.'],
      src: 'Arnold y Osorio (1998)' },
    { id: 'tgs-68', l: 'tgs4', t: 'caso', dif: 3, q: 'Un club de barrio deja de sumar socios, no recibe aportes ni información de afuera y se cierra sobre sí mismo. Si se comportara como un sistema cerrado, ¿qué predice la TGS?',
      o: ['Que se desorganice: sin importar recursos no puede sostener su orden', 'Que se estabilice para siempre: ya no lo perturba ningún cambio externo', 'Que crezca por morfogénesis: se especializa en lo que ya tiene adentro', 'Que alcance la equifinalidad: termina igual que los otros clubes del barrio'],
      w: 'Los sistemas cerrados están condenados a la entropía: progresiva desorganización y homogeneización con el medio. Solo los abiertos pueden contrarrestarla importando energía, materia e información (negentropía).',
      n: [null, 'Aislarse no lo estabiliza: sin importar recursos no puede compensar la desorganización.', 'La morfogénesis exige cambiar la forma para seguir viable, y eso depende de los intercambios con el ambiente.', 'La equifinalidad es propia de sistemas abiertos que llegan al mismo estado por caminos distintos.'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' }
  ],

  tarjetas: [
    /* tgs1 */
    ['Teoría General de Sistemas (TGS)', 'Forma de estudiar la realidad mirando el todo y las relaciones entre sus partes, en lugar de estudiar cada parte por separado. La creó el biólogo Ludwig von Bertalanffy.', 'tgs1'],
    ['Ludwig von Bertalanffy', 'Biólogo (1901-1972) que acuñó el nombre «Teoría General de Sistemas». Quería integrar ciencias naturales y sociales.', 'tgs1'],
    ['Objetivos originales de la TGS', '1) Terminología general para describir sistemas. 2) Leyes aplicables a todos los comportamientos sistémicos. 3) Formalización matemática de esas leyes.', 'tgs1'],
    ['Society for General Systems Research', 'Fundada en 1954. Buscaba investigar el isomorfismo entre campos, desarrollar modelos donde faltaban, reducir la duplicación de esfuerzos y promover la unidad de la ciencia.', 'tgs1'],
    ['Isomorfismo', 'Leyes formalmente idénticas que valen en distintos campos, sin importar la naturaleza de los elementos.', 'tgs1'],
    ['Enfoque analítico-reduccionista', 'Estudiar el objeto aislado, descomponiéndolo en elementos simples. La TGS surge ante su agotamiento.', 'tgs1'],
    ['Totalidad orgánica', 'Principio clave de la TGS: entender el mundo como organismos cuyas partes funcionan juntas, y no como piezas sueltas (la imagen inorgánica del enfoque anterior).', 'tgs1'],
    ['Corrientes derivadas de la TGS', 'Cibernética (Wiener), teoría de la información (Shannon y Weaver) y dinámica de sistemas (Forrester).', 'tgs1'],
    ['Interdisciplinariedad vs. multidisciplinariedad', 'Inter: los especialistas construyen juntos un objeto nuevo. Multi: cada uno mira el mismo objeto desde su disciplina y al final se «cosen» las visiones.', 'tgs1'],
    ['Filosofía de sistemas (Bertalanffy)', 'Ontología (qué es un sistema; real vs. conceptual), epistemología (distancia del positivismo lógico) y filosofía de valores (relación ser humano-mundo).', 'tgs1'],
    ['Teleología', 'Explicación basada en causas finales: el sistema persigue un fin. Aristóteles y los escolásticos, frente a causalistas o mecanicistas.', 'tgs2'],
    ['Observación de segundo orden', 'Nueva cibernética: se pasa de la observación de sistemas a la observación de sistemas de observadores.', 'tgs1'],
    /* tgs2 */
    ['Sistema', 'Conjunto de elementos que interactúan de forma organizada y forman una unidad que persigue un objetivo. Reúne tres ideas: relación (estructura), totalidad (holismo o sinergia) y objetivo (teleología).', 'tgs2', 'Sistema (Flórez y Thomas)'],
    ['Dos perspectivas para estudiar sistemas', 'Todo/partes (interdependencia y orden de los elementos) y sistema/ambiente (procesos de frontera, entradas y salidas). Son complementarias.', 'tgs2'],
    ['Elemento', 'Parte o componente de un sistema; puede ser un objeto o un proceso.', 'tgs2'],
    ['Atributo', 'Características y propiedades estructurales o funcionales de las partes de un sistema.', 'tgs2'],
    ['Relación', 'Lazos internos y externos del sistema (flujos, intercambios, interdependencias…). Pueden ser recíprocas (circularidad) o unidireccionales.', 'tgs2'],
    ['Estructura', 'Interrelaciones más o menos estables entre las partes, verificables en un momento dado. Primaria: relaciones internas; hiperestructura: externas.', 'tgs2'],
    ['Frontera', 'Línea que separa al sistema de su entorno y define lo que le pertenece. Corrientemente la demarca un observador.', 'tgs2'],
    ['Ambiente', 'Área de sucesos y condiciones que influyen sobre el sistema. El sistema nunca iguala su complejidad: absorbe aspectos de forma selectiva.', 'tgs2'],
    ['Subsistema', 'Conjunto de elementos y relaciones con estructura y función especializadas dentro de un sistema mayor. Tiene las mismas propiedades que un sistema.', 'tgs2'],
    ['Input', 'Importación de los recursos (energía, materia, información) que el sistema necesita para iniciar su ciclo de actividades.', 'tgs2'],
    ['Output', 'Corrientes de salida del sistema. Según su destino: servicios, funciones y retroinputs.', 'tgs2'],
    ['Servicio', 'Output que sirve de input a otros sistemas o subsistemas equivalentes.', 'tgs2'],
    ['Función', 'Output dirigido a mantener al sistema mayor en el que el sistema está inscrito.', 'tgs2', 'Función (Arnold y Osorio)'],
    ['Retroinput', 'Salida del sistema dirigida al mismo sistema. En sistemas humanos y sociales: la autorreflexión.', 'tgs2'],
    ['Modelo', 'Representación simplificada de un sistema, armada por quien lo estudia. Simplificar es su esencia; un mismo sistema admite varios modelos. El más usado: el esquema input-output.', 'tgs2'],
    ['Nivel de resolución', 'Grado de detalle con que se define un sistema según el interés de quien lo estudia.', 'tgs2'],
    ['Caja negra', 'Elemento del que interesa su comportamiento pero no su composición. Ej.: un auto dentro del sistema de transporte de una ciudad.', 'tgs2'],
    ['Principios estructurales', 'Límite, categorías de elementos, almacenamiento y red de comunicación.', 'tgs2'],
    ['Dinámica de sistemas', 'Metodología de Forrester para construir modelos formalizados de sistemas sociales: observar, identificar componentes y retroalimentaciones, cuantificar, computarizar y simular.', 'tgs2'],
    /* tgs3 */
    ['Interacción', 'Relaciones biunívocas (de ida y vuelta): un cambio en un elemento modifica la globalidad del sistema. El feedback es una forma particular.', 'tgs3'],
    ['Sinergia', 'El comportamiento del sistema no se explica ni se predice examinando sus partes aisladas: «el todo no es igual a la suma de sus partes».', 'tgs3'],
    ['Conglomerado', 'Totalidad sin sinergia: la suma de las partes es igual al todo.', 'tgs3'],
    ['Emergencia', 'Cualidades nuevas del sistema que no están en las partes aisladas. «El todo es más que la suma de las partes.»', 'tgs3'],
    ['Constreñimiento', 'Propiedades y cualidades que pierden los elementos al formar un sistema. «El todo es menos que la suma de las partes.»', 'tgs3'],
    ['Organización', 'Disposición de las relaciones entre componentes que produce una unidad con cualidades nuevas. Transforma, produce, reúne y mantiene.', 'tgs3', 'Organización (Morin)'],
    ['Complejidad', 'Cantidad de elementos, interacciones posibles y estados posibles de un sistema. Es una medida comparativa. No es lo mismo que complicación.', 'tgs3'],
    ['Variedad', 'Número de elementos discretos de un sistema.', 'tgs3'],
    ['Variabilidad', 'Máximo de relaciones hipotéticamente posibles entre los elementos (n!).', 'tgs3'],
    ['Clasificación por entidad, origen y ambiente', 'Por entitividad (reales, ideales, modelos), por origen (naturales, artificiales) y por relación con el ambiente (abiertos, cerrados).', 'tgs3', 'Clasificación de Arnold y Osorio'],
    ['Determinista vs. probabilístico', 'Determinista: comportamiento completamente predecible (unas gafas). Probabilístico: se describe en probabilidades (un animal).', 'tgs3'],
    ['Gobernado vs. autogobernado', 'Gobernado: lo dirigen agentes externos (un auto, una computadora). Autogobernado: dirige, modifica y corrige sus propios actos.', 'tgs3'],
    ['Sistema trivial', 'Altamente predecible: ante el mismo input da el mismo output; no modifica su comportamiento con la experiencia.', 'tgs3'],
    ['Sistema cibernético', 'Tiene dispositivos internos de autocomando que reaccionan ante cambios del ambiente con respuestas variables para cumplir sus fines.', 'tgs3'],
    ['Cibernética', 'Campo interdisciplinario del control y la comunicación (retroalimentación) en máquinas y seres vivos. Del griego kibernetes: timonear una goleta (Wiener).', 'tgs3'],
    ['Jerarquía', 'Idea a la que conduce la emergencia: los sistemas se encajan unos en otros. Morin: la vida es «un sistema de sistemas de sistemas».', 'tgs3'],
    ['Clasificación de Chorley y Kennedy', 'De menor a mayor complejidad: sistemas morfológicos, en cascada, de proceso-respuesta y de control.', 'tgs3'],
    /* tgs4 */
    ['Retroalimentación', 'Proceso por el cual el sistema recoge información sobre los efectos de sus decisiones en el medio y la usa para sus acciones siguientes.', 'tgs4'],
    ['Retroalimentación negativa', 'Corrige el desvío (lo achica) para mantener estable el sistema: control y autorregulación. Ej.: un termostato. Ligada a la homeostasis y la morfostasis.', 'tgs4'],
    ['Retroalimentación positiva', 'Agranda (refuerza) el desvío: hace crecer o cambiar el sistema (morfogénesis). Ej.: un video que se comparte cada vez más. Sin freno, puede terminar desarmando el sistema.', 'tgs4'],
    ['Circularidad', 'Autocausación: A causa B, B causa C y C causa A, así que A es en lo esencial autocausado.', 'tgs4'],
    ['Recursividad', 'Introducción de los resultados de las operaciones de un sistema en él mismo.', 'tgs4', 'Recursividad (Arnold y Osorio)'],
    ['Homeostasis', 'Compensaciones internas que, ante cambios del ambiente, mantienen invariante la estructura del sistema (constancia del medio interno).', 'tgs4'],
    ['Homeorrosis', 'Mantención de formas dinámicas o trayectorias (sistemas cibernéticos).', 'tgs4'],
    ['Morfostasis', 'Procesos que preservan una forma, organización o estado del sistema; reducen o controlan las desviaciones.', 'tgs4'],
    ['Morfogénesis', 'Procesos por los que el sistema elabora o cambia su forma para seguir viable: diferenciación, especialización, aprendizaje.', 'tgs4'],
    ['Entropía', 'Tendencia a la desorganización progresiva y a igualarse con el ambiente (segundo principio de la termodinámica). Los sistemas cerrados están condenados a ella.', 'tgs4', 'Entropía (Arnold y Osorio)'],
    ['Negentropía', 'Energía que el sistema importa del ambiente para mantener su organización y sobrevivir.', 'tgs4', 'Negentropía (Arnold y Osorio)'],
    ['Entropía positiva y negativa', 'Positiva: las contradicciones superan a los mecanismos reguladores (máximo de entropía, sistemas cerrados). Negativa o negantropía: el sistema contrarresta la desorganización (mínimo de entropía, seres vivos).', 'tgs4', 'Entropía positiva y negativa (Flórez y Thomas)'],
    ['Sintropía', 'Mayor complejidad y diferenciación a la que lleva la evolución de un sistema.', 'tgs4'],
    ['Información', 'Comunicarla no la elimina del emisor. Es la corriente negentrópica más importante de los sistemas complejos.', 'tgs4', 'Información (Arnold y Osorio)'],
    ['Energía', 'Se comporta según la ley de conservación: la energía que permanece en el sistema es igual a la importada menos la exportada.', 'tgs4', 'Energía (Arnold y Osorio)'],
    ['Equilibrio', 'En los sistemas abiertos se alcanza por diversos caminos (equifinalidad, multifinalidad) y mantenerlo exige importar recursos del ambiente: energía, materia o información.', 'tgs4', 'Equilibrio (Arnold y Osorio)'],
    ['Equifinalidad', 'Llegar al mismo estado final partiendo de condiciones iniciales distintas y por caminos distintos.', 'tgs4'],
    ['Multifinalidad', 'Condiciones iniciales similares que llevan a estados finales diferentes. Es el proceso inverso de la equifinalidad.', 'tgs4'],
    ['Viabilidad', 'Medida de la capacidad de un sistema de sobrevivir y adaptarse (morfostasis, morfogénesis) a un medio en cambio.', 'tgs4'],
    ['Sistema abierto vs. cerrado', 'Abierto: intercambia energía, materia e información con el ambiente (todo lo vivo). Cerrado: nada entra ni sale; termina igualándose con el medio.', 'tgs4'],
    ['Principios funcionales', 'Flujos, compuertas (centros de decisión), discontinuidades o umbrales, y feedback.', 'tgs4'],
    ['Umbral', 'Punto de discontinuidad donde cambian las características internas del sistema y su evolución salta o cambia de ritmo.', 'tgs4'],
    ['Tipos de umbral', 'Manifestación (aparece), extinción (deja de funcionar), divergencia (cambia la velocidad), inversión (cambia el sentido) y saturación (capacidad máxima).', 'tgs4', 'Tipos de umbral (Brunet)']
  ],

  desarrollo: [
    { id: 'tgs-d1', l: 'tgs1',
      q: 'Explicá por qué surge la TGS frente al enfoque analítico-reduccionista y en qué se diferencian las dos formas de estudiar la realidad. ¿La TGS reemplaza al análisis?',
      a: '<p>El enfoque <b>analítico-reduccionista</b> estudia el objeto aislado, separado del observador y de su entorno, y lo descompone en tantos elementos simples como puede; además, cada disciplina se cierra sobre sí misma y produce explicaciones fragmentadas. Ese camino se agotó frente a fenómenos donde lo decisivo son las relaciones. La TGS surge como respuesta: su principio clave es la <b>totalidad orgánica</b>, frente a la imagen inorgánica del mundo del paradigma anterior. Mira totalidades, pone el foco en las <b>relaciones</b> y en lo que emerge de ellas («el todo no es igual a la suma de sus partes») y no comparte la causalidad lineal. Por eso pide trabajo <b>interdisciplinario</b>, en el que los especialistas construyen juntos un objeto nuevo, y no solo sumar miradas. Pero no reemplaza al análisis: Flórez y Thomas dicen que los dos enfoques son <b>complementarios</b>, aunque uno no se reduzca al otro.</p>',
      k: ['El reduccionismo estudia el objeto aislado y descompuesto en partes simples', 'La TGS surge ante el agotamiento de ese enfoque', 'Principio clave: totalidad orgánica; foco en las relaciones', 'Rechaza la causalidad lineal y pide interdisciplinariedad', 'Los enfoques analítico y sistémico son complementarios'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
    { id: 'tgs-d2', l: 'tgs2',
      q: 'Elegí una organización que conozcas (un club, un comercio, una escuela) y describila como sistema abierto: elementos, frontera, ambiente, inputs y outputs. Clasificá al menos dos outputs según su destino.',
      a: '<p>Tomo un <b>club de barrio</b>. Sus <b>elementos</b> son los socios, los profesores, la comisión directiva, las instalaciones y procesos como el cobro de cuotas o las clases. La <b>frontera</b> la trazo yo como observador: incluyo lo que el club organiza y controla, y dejo afuera a la municipalidad, los proveedores y los otros clubes, que forman parte del <b>ambiente</b>: sucesos y condiciones que influyen sobre él. Los <b>inputs</b> son las cuotas, la energía eléctrica, los materiales y la información, como las inscripciones. Los <b>outputs</b> se clasifican por su destino: las clases de natación que el club da a los alumnos de una escuela vecina son un <b>servicio</b> (input de otro sistema); la memoria anual que la comisión analiza para planificar el año siguiente es un <b>retroinput</b> (vuelve al mismo sistema). Si mirara la secretaría como subsistema, su cobranza, que sostiene a todo el club, sería una <b>función</b>.</p>',
      k: ['Identifica elementos concretos (objetos o procesos)', 'Presenta la frontera como un recorte del observador', 'Distingue el ambiente del sistema', 'Da inputs de energía, materia o información', 'Clasifica outputs por destino: servicio, función o retroinput'],
      src: 'Elaboración propia sobre Arnold y Osorio (1998)' },
    { id: 'tgs-d3', l: 'tgs2',
      q: 'Chadwick dice que el sistema «está en el ojo del observador». Justificá esa idea con lo que dice el material sobre la frontera, los modelos, el nivel de resolución y los subsistemas.',
      a: '<p>La idea es que qué se toma como sistema, y cómo se lo describe, depende de <b>quién lo estudia y para qué</b>. Arnold y Osorio dicen que, salvo cuando coincide con una discontinuidad estructural, la <b>frontera</b> corrientemente la demarca un observador. Los <b>modelos</b> son constructos de un observador: un mismo sistema real admite varios, según los objetivos de quien modela, y su esencia es simplificar. El <b>nivel de resolución</b>, el grado de detalle con que se define el sistema, también lo fija el interés del estudio: lo que no interesa abrir queda como <b>caja negra</b>. Y la delimitación de los <b>subsistemas</b> es relativa a la posición del observador y a su modelo. Esto no significa que todo sea inventado: los sistemas reales existen con independencia del observador; lo que él decide es cómo recortarlos y representarlos.</p>',
      k: ['La frontera corrientemente la demarca un observador', 'Un sistema real admite varios modelos según los objetivos', 'El nivel de resolución depende del interés del estudio (caja negra)', 'La delimitación de subsistemas es relativa al observador', 'Aclara que el sistema real no depende del observador; el recorte sí'],
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)' },
    { id: 'tgs-d4', l: 'tgs3',
      q: 'Explicá qué es la sinergia y diferenciá emergencia, constreñimiento y conglomerado. Dá un ejemplo propio de cada uno.',
      a: '<p>Un sistema es <b>sinérgico</b> cuando el examen de sus partes aisladas no alcanza para explicar ni predecir su comportamiento: el todo no es igual a la suma de las partes. Esa diferencia tiene dos caras. Las <b>emergencias</b> son cualidades nuevas que aparecen en el sistema y no tienen las partes: un reloj marca la hora, pero ninguna pieza sola lo hace («el todo es más que la suma»). Los <b>constreñimientos</b> son propiedades que las partes pierden al integrarse: un músico que entra en una orquesta pierde la libertad de improvisar («el todo es menos que la suma»). Las dos se dan a la vez y garantizan la unidad en la diversidad. Cuando no hay sinergia, porque la suma de las partes es igual al todo, hay un <b>conglomerado</b>: un cajón de tornillos sueltos, donde sacar la mitad deja la mitad de lo mismo.</p>',
      k: ['Sinergia: las partes aisladas no explican el comportamiento del todo', 'Emergencia: cualidades nuevas del todo (el todo es más)', 'Constreñimiento: lo que pierden las partes (el todo es menos)', 'Conglomerado: totalidad sin sinergia (el todo es igual)', 'Un ejemplo correcto para cada concepto'],
      src: 'Flórez y Thomas (1993); Arnold y Osorio (1998)' },
    { id: 'tgs-d5', l: 'tgs4',
      q: 'Compará la retroalimentación negativa y la positiva: qué prima en cada una, con qué procesos se asocian y por qué un sistema complejo necesita las dos. Usá un ejemplo.',
      a: '<p>La <b>retroalimentación</b> es el proceso por el que un sistema abierto recoge información sobre los efectos de sus decisiones en el medio y la usa en sus acciones siguientes. En la <b>negativa</b> prima el <b>control</b>: corrige las desviaciones para mantener un objetivo, y se asocia a la homeostasis y la morfostasis. «Negativa» no quiere decir mala: es la que estabiliza. En la <b>positiva</b> prima la <b>amplificación de las desviaciones</b>: el cambio se refuerza a sí mismo y lleva al crecimiento y la diferenciación (morfogénesis); Flórez y Thomas advierten que sus efectos acumulativos pueden terminar en ruptura. Los sistemas complejos combinan las dos para ser <b>viables</b>: necesitan conservar su forma y, a la vez, cambiarla cuando el medio cambia. Una panadería ajusta cada día lo que hornea según lo que sobró (negativa), y ante un competidor nuevo aprende productos y crea áreas (positiva, morfogénesis).</p>',
      k: ['Define la retroalimentación: información sobre los efectos que vuelve a las decisiones', 'Negativa: prima el control, estabiliza; homeostasis y morfostasis', 'Positiva: amplifica desviaciones; crecimiento y morfogénesis', 'Aclara que «negativa» no es mala y que la positiva puede llevar a ruptura', 'Los sistemas complejos combinan las dos para ser viables', 'Da un ejemplo bien clasificado'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
    { id: 'tgs-d6', l: 'tgs4',
      q: 'Explicá por qué un sistema cerrado está condenado a la entropía y cómo un sistema abierto puede contrarrestarla. Mencioná también cómo se lo llama con el otro vocabulario del material (entropía positiva y negativa).',
      a: '<p>Por el segundo principio de la termodinámica, lo más probable para un sistema es su <b>progresiva desorganización</b> y su homogeneización con el ambiente: eso es la <b>entropía</b>. Un sistema <b>cerrado</b>, en el que nada entra ni sale, no tiene cómo compensar esa tendencia y termina igualándose con el medio. Un sistema <b>abierto</b>, en cambio, importa energía, materia e información y con eso puede mantener su organización, al menos por un tiempo: Arnold y Osorio lo llaman <b>negentropía</b>. Destacan a la <b>información</b> como la corriente negentrópica más importante, porque comunicarla no la elimina del emisor. Flórez y Thomas usan otros términos: <b>entropía positiva</b> cuando las contradicciones superan a los mecanismos reguladores (máximo de entropía, típico de los sistemas cerrados) y <b>entropía negativa o negantropía</b> cuando el sistema logra contrarrestar la desorganización (seres vivos). Suman la <b>sintropía</b>: la mayor complejidad que trae la evolución.</p>',
      k: ['Entropía: tendencia a la desorganización (segundo principio de la termodinámica)', 'El sistema cerrado no intercambia y termina igualándose con el medio', 'El abierto importa energía, materia e información: negentropía', 'La información es la corriente negentrópica más importante', 'Menciona el otro vocabulario: entropía positiva (máximo de entropía, típica de los sistemas cerrados) y entropía negativa o negantropía (mínimo de entropía, seres vivos)'],
      src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' }
  ],

  casos: [
    { id: 'tgs-k1', t: 'La cooperativa panadera', l: 'tgs2',
      esc: '<p>La cooperativa de trabajo «El Horno» tiene una panadería en un barrio. Sus doce socios se reparten en tres áreas: <b>producción</b> (amasan y hornean de madrugada), <b>mostrador</b> (atienden al público) y <b>administración</b> (compras, cobros y retiros de los socios). Cada mañana reciben harina, levadura y gas de sus proveedores, y por mensaje llegan los pedidos de dos escuelas, a cuyos comedores les entregan el pan del día.</p><p>Al cierre, la encargada anota qué productos sobraron y cuáles se agotaron; al día siguiente se hornea más de lo que faltó y menos de lo que sobró. El año pasado abrió un supermercado a dos cuadras y las ventas cayeron. La cooperativa decidió aprender a hacer pan sin TACC, armar un área de pedidos por encargo y capacitar a dos socios en pastelería. Los socios dicen que juntos logran algo que ninguno lograba horneando solo en su casa.</p>',
      src: 'Elaboración propia sobre Arnold y Osorio (1998) y Flórez y Thomas (1993)',
      preguntas: [
        { id: 'tgs-k1-1', l: 'tgs2', t: 'caso', dif: 3, q: '¿Cuál de estos es un <b>subsistema</b> de la cooperativa?',
          o: ['El área de producción', 'El supermercado de la otra cuadra', 'La harina de los proveedores', 'Los comedores de las escuelas'],
          w: 'Un subsistema es un conjunto de elementos y relaciones con estructura y función especializadas dentro de un sistema mayor. Producción tiene sus socios, sus tareas y su función propia dentro de la cooperativa.',
          n: [null, 'Influye sobre la cooperativa pero no le pertenece: es parte del ambiente.', 'Es un input (materia) que entra desde el ambiente, no un conjunto de elementos con función especializada.', 'Son otros sistemas del ambiente que reciben una salida de la cooperativa.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs-k1-2', l: 'tgs2', t: 'm', dif: 3, q: 'Marcá todos los que son <b>inputs</b> de la cooperativa, es decir, recursos que importa de su ambiente.',
          o: ['La harina y la levadura', 'El gas de los hornos', 'Los pedidos de las escuelas', 'El pan que llega a los comedores', 'La lista de sobrantes de la encargada'],
          c: [0, 1, 2],
          w: 'Input es la importación de recursos del ambiente para iniciar el ciclo de actividades: materia (harina, levadura), energía (gas) e información (pedidos).',
          n: [null, null, null, 'Es una salida de la cooperativa hacia otros sistemas.', 'La arma la propia cooperativa sobre su propia actividad y vuelve a sus decisiones (retroalimentación): no es algo que importe del ambiente.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs-k1-3', l: 'tgs2', t: 'caso', dif: 3, q: 'La cooperativa no forma parte de las escuelas: les entrega el pan, que cada comedor escolar usa para dar de comer a los chicos. Para la cooperativa, ese pan es, según su destino, un:',
          o: ['Servicio', 'Función', 'Retroinput', 'Input'],
          w: 'Los servicios son outputs que sirven de inputs a otros sistemas: el pan entra en el comedor de cada escuela.',
          n: [null, 'La función mantiene al sistema mayor en el que la cooperativa está inscripta; las escuelas no son ese sistema mayor.', 'El retroinput vuelve a la misma cooperativa; el pan sale hacia otros sistemas.', 'Es una salida de la cooperativa, no algo que entra en ella.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs-k1-4', l: 'tgs4', t: 'caso', dif: 3, q: 'Lo que hace la encargada al cierre de cada día, y cómo se usa al día siguiente, es un mecanismo de:',
          o: ['Retroalimentación negativa', 'Retroalimentación positiva', 'Morfogénesis', 'Entropía'],
          w: 'La información sobre los efectos (qué sobró, qué faltó) vuelve a las decisiones y corrige la desviación respecto de un objetivo: prima el control. Es autorregulación, ligada a la homeostasis.',
          n: [null, 'La positiva amplificaría la desviación (si sobró, hornear todavía más); acá se la corrige.', 'No cambia la forma de la cooperativa: ajusta la producción dentro de la misma forma.', 'Es lo contrario: un mecanismo que mantiene el orden, no desorganización.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs-k1-5', l: 'tgs4', t: 'caso', dif: 3, q: '¿Qué proceso describe la reacción de la cooperativa ante la llegada del supermercado?',
          o: ['Morfogénesis', 'Morfostasis', 'Homeostasis', 'Multifinalidad'],
          w: 'La morfogénesis son los procesos por los que un sistema elabora o modifica su forma para seguir viable: diferenciación, especialización, aprendizaje (retroalimentación positiva).',
          n: [null, 'La morfostasis preserva la forma; acá la cooperativa la cambia.', 'La homeostasis compensa cambios para mantener invariante la estructura; acá la estructura cambia (aparece un área nueva).', 'La multifinalidad compara sistemas que parten de condiciones similares y terminan en estados distintos.'],
          src: 'Arnold y Osorio (1998)' },
        { id: 'tgs-k1-6', l: 'tgs3', t: 'caso', dif: 3, q: '¿Qué concepto expresa lo que dicen los socios al final del escenario?',
          o: ['Sinergia', 'Conglomerado', 'Constreñimiento', 'Isomorfismo'],
          w: 'El comportamiento de la cooperativa no se explica sumando lo que cada socio hace solo: hay sinergia, y lo nuevo que aparece en el conjunto es una emergencia.',
          n: [null, 'En un conglomerado el todo es igual a la suma de las partes; los socios dicen lo contrario.', 'El constreñimiento es lo que las partes pierden al integrarse, no lo que gana el conjunto.', 'El isomorfismo son leyes formalmente idénticas en campos distintos.'],
          src: 'Arnold y Osorio (1998); Flórez y Thomas (1993)' },
        { id: 'tgs-k1-7', l: 'tgs4', t: 'caso', dif: 3, q: 'Si la cooperativa dejara de recibir insumos, pedidos e información de afuera, ¿qué le pasaría según la TGS?',
          o: ['Tendería a desorganizarse: entropía', 'Quedaría estable y sin cambios para siempre', 'Crecería por retroalimentación positiva', 'Llegaría a un umbral de manifestación'],
          w: 'Sin importar energía, materia e información se comportaría como un sistema cerrado, condenado a la desorganización progresiva. Mantener la organización (negentropía) depende de esos intercambios.',
          n: [null, 'Un sistema cerrado solo «se equilibra» al igualarse con el medio, es decir, al desorganizarse.', 'Para crecer y diferenciarse necesita recursos del ambiente.', 'La manifestación es la aparición de un fenómeno nuevo al superar un mínimo; acá se pierden recursos.'],
          src: 'Arnold y Osorio (1998)' }
      ] }
  ]
});
