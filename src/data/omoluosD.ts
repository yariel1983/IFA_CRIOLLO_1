import { OduTreatise } from '../types';

/**
 * Clave con formato `${rightIndex}-${leftIndex}` (0 = Eyiogbe ... 15 = Ofun).
 * Cuarta parte: Omoluos esenciales adicionales de Odi hasta Ofun.
 */
export const OMOLUOS_TREATISES_D: Record<string, OduTreatise> = {
  '3-4': {
    rezo: 'Odi Roso adifafun olokun, maferefún oshún y orunmila.',
    suyere: 'Odi roso ire, olokun odara.',
    nace: [
      'La vigilancia de la vista y del entorno cercano.',
      'La firmeza para no ceder ante las apariencias engañosas.',
      'La paz que llega cuando se habla con claridad en la familia.',
    ],
    descripcion: [
      'Odi Roso une la hondura de Odi con la mirada atenta de Iroso. Habla de personas intuitivas que deben cuidar el descanso, evitar los sobresaltos y no precipitarse al juzgar.',
      'Cuando se mantiene serenidad, los obstáculos se aclaran con rapidez.',
    ],
    refranes: [
      'Todo el cuerpo duerme menos la nariz.',
      'El que abre bien los ojos evita la caída.',
      'En la calma se escucha la verdad.',
    ],
    diceIfa: [
      'No se fíe de chismes; confirme lo que oye antes de actuar.',
      'Cuide su vista, su descanso y evite el estrés prolongado.',
      'Mantenga limpios y ordenados sus espacios de trabajo.',
    ],
    ewes: ['Corojo', 'Verdolaga', 'Malva blanca', 'Albahaca'],
    orishas: ['Olokun', 'Yemayá', 'Shangó', 'Orula', 'Oshún'],
    ebo: [
      'Atención a Olokun y Yemayá con agua fresca en estudio.',
      'Ebó tradicional de tablero para claridad mental.',
    ],
    pataki: {
      titulo: 'La vigilia en la orilla',
      texto: [
        'Durante la noche en la costa, todos se durmieron confiados en la marea baja. Odi Roso mantuvo un ojo atento al horizonte y notó el cambio de las olas.',
        'Despertó al grupo a tiempo para recoger las redes y asegurar la barca. La atención serena evita pérdidas.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Odi).',
  },
  '3-9': {
    rezo: 'Odi Sa adifafun yemayá, maferefún oyá y orunmila.',
    suyere: 'Odi sa ire, yemayá alafia.',
    nace: [
      'La capacidad de soltar lo que ya cumplió su ciclo.',
      'La protección en los viajes y cambios de residencia o trabajo.',
      'La fidelidad hacia la propia palabra.',
    ],
    descripcion: [
      'Odi Sa junta el sostén profundo de Odi con el movimiento renovador de Osa. Señala cambios favorables cuando se dejan atrás dudas y apegos innecesarios.',
      'Invita a cuidar la comunicación con la pareja y evitar decisiones apresuradas.',
    ],
    refranes: [
      'Estire la mano hasta donde alcance.',
      'Lo que se fue dejó espacio para lo nuevo.',
      'Quien se conoce bien camina seguro.',
    ],
    diceIfa: [
      'No se aferre a discusiones pasadas; busque soluciones concretas.',
      'Antes de emprender un cambio grande, planifique cada paso.',
      'Cuide la salud de sus vías respiratorias y su descanso.',
    ],
    ewes: ['Atiponlá', 'Mar pacífico', 'Albahaca', 'Ceiba'],
    orishas: ['Yemayá', 'Oyá', 'Obatalá', 'Orula', 'Elegguá'],
    ebo: [
      'Atención sencilla a Oyá y Yemayá en estudio.',
      'Ebó tradicional de tablero para buenos caminos y cambios.',
    ],
    pataki: {
      titulo: 'La vela que encontró el viento justo',
      texto: [
        'Odi Sa intentaba remar con fuerza contra el viento contrario y solo lograba agotarse. Un anciano marinero le mostró cómo girar la vela para aprovechar la brisa.',
        'En poco tiempo llegó al puerto tranquilo. Aprender a fluir con los cambios ahorra sufrimiento.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Odi).',
  },
  '3-10': {
    rezo: 'Odi Ka adifafun oggún, maferefún orunmila y yemayá.',
    suyere: 'Odi ka ire, oggún odara.',
    nace: [
      'La precaución para no caer en trampas ni comprometer el buen nombre.',
      'La firmeza para sostener los principios propios.',
      'La importancia de actuar siempre con claridad en las cuentas.',
    ],
    descripcion: [
      'Odi Ka combina la profundidad de Odi con la cautela firme de Ika. Enseña a elegir bien las amistades, no apresurar negocios y mantener la honradez como escudo.',
      'Da claridad para alejarse de ambientes turbios y proteger a la familia.',
    ],
    refranes: [
      'En la tierra no hay justicia divina si no se busca con rectitud.',
      'Más vale prevenir una falta que lamentar el castigo.',
      'La prudencia es la mejor compañera del valiente.',
    ],
    diceIfa: [
      'Aléjese de tratos poco claros o promesas de dinero rápido.',
      'Cuide sus palabras y no revele asuntos delicados de terceros.',
      'Atienda su salud y no descuide sus descansos.',
    ],
    ewes: ['Rompesaragüey', 'Vencedor', 'Verdolaga', 'Albahaca'],
    orishas: ['Oggún', 'Yemayá', 'Olokun', 'Orula', 'Elegguá'],
    ebo: [
      'Limpieza simbólica del hogar con yerbas frescas de estudio.',
      'Ebó tradicional de tablero para protección y orden.',
    ],
    pataki: {
      titulo: 'El camino recto entre la maleza',
      texto: [
        'Dos comerciantes buscaron atajos oscuros para llegar antes a la feria y perdieron parte de su carga entre las espinas. Odi Ka prefirió la vereda limpia aunque tomara una hora más.',
        'Llegó completo, vendió con honradez y regresó en paz a su casa.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Odi).',
  },
  '4-1': {
    rezo: 'Iroso Yekun adifafun olokun, maferefún egún y orunmila.',
    suyere: 'Iroso yekun ire, egún alafia.',
    nace: [
      'La luz de la memoria que guía en momentos de incertidumbre.',
      'El cuidado de la salud visual y la presión arterial.',
      'La prudencia en las promesas y los acuerdos familiares.',
    ],
    descripcion: [
      'Iroso Yekun une la claridad de Iroso con la sabiduría ancestral de Oyekun. Invita a escuchar el consejo de los mayores y a no caminar con prisa en terrenos desconocidos.',
      'Fortalece la disciplina espiritual y la lealtad en la casa.',
    ],
    refranes: [
      'El que tiene calma ve más lejos.',
      'La experiencia del mayor ilumina la noche.',
      'No apague la vela antes de llegar a la cama.',
    ],
    diceIfa: [
      'Respete y atienda la memoria de sus antepasados.',
      'Antes de tomar una decisión importante, escuche una segunda opinión.',
      'Cuide su descanso y evite disgustos innecesarios.',
    ],
    ewes: ['Algarrobo', 'Corojo', 'Salvia', 'Prodigiosa'],
    orishas: ['Egún', 'Shangó', 'Orula', 'Olokun', 'Obatalá'],
    ebo: [
      'Luz y agua fresca dedicada a Egún en el hogar.',
      'Ebó tradicional de tablero para claridad y salud.',
    ],
    pataki: {
      titulo: 'La lámpara heredada',
      texto: [
        'Iroso Yekun conservó limpia la lámpara antigua que le dejó su abuelo, aunque otros se burlaran por no comprar una nueva. Cuando faltó el fuego en el barrio, la única luz que ardió fue la suya.',
        'Así enseña este signo a valorar la herencia recibida.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Iroso).',
  },
  '4-9': {
    rezo: 'Iroso Sa adifafun shangó y oyá, maferefún orunmila.',
    suyere: 'Iroso sa ire, shangó odara.',
    nace: [
      'La fuerza para levantarse con dignidad después de un revés.',
      'La claridad para descubrir quién acompaña de corazón.',
      'El control del impulso para hablar en el momento adecuado.',
    ],
    descripcion: [
      'Iroso Sa combina el fuego vigilante de Iroso con la energía rápida de Osa. Es un signo de carácter valiente, liderazgo y protección frente a pruebas inesperadas.',
      'Pide mesura ante los enojos y atención a los detalles prácticos.',
    ],
    refranes: [
      'El que mucho corre pronto se cansa.',
      'La verdad se sostiene aunque el viento sople fuerte.',
      'Cuide su fuego para que alumbre sin quemar.',
    ],
    diceIfa: [
      'No responda en caliente a una provocación; espere a serenarse.',
      'Cuide sus finanzas y evite prestar dinero que le haga falta.',
      'Mantenga firme su palabra y valore a quienes le son leales.',
    ],
    ewes: ['Corojo', 'Ceiba', 'Albahaca', 'Vencedor'],
    orishas: ['Shangó', 'Oyá', 'Orula', 'Elegguá', 'Oggún'],
    ebo: [
      'Atención a Shangó y Oyá con frutas frescas en estudio.',
      'Ebó tradicional de tablero para firmeza y serenidad.',
    ],
    pataki: {
      titulo: 'La hoguera bien cuidada',
      texto: [
        'En una noche ventosa, varios fogones se apagaron por no resguardarlos. Iroso Sa colocó piedras alrededor de su brasa y alimentó el fuego despacio.',
        'El calor duró hasta el amanecer y sirvió para todos. La disciplina protege la fuerza.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Iroso).',
  },
  '5-6': {
    rezo: 'Ojuani Lozure adifafun elegguá y shangó, maferefún orunmila.',
    suyere: 'Ojuani lozure ire, ifá alafia.',
    nace: [
      'La recompensa que llega cuando se trabaja con constancia y alegría.',
      'La cautela frente a la envidia y las habladurías.',
      'El valor de la palabra sincera en los negocios.',
    ],
    descripcion: [
      'Ojuani Lozure (Ojuani Obara) une la firmeza de Ojuani con la expansión comunicativa de Obara. Habla de personas ingeniosas, capaces de abrirse paso incluso desde comienzos modestos.',
      'Recuerda agradecer cada logro y mantener el orden en los gastos.',
    ],
    refranes: [
      'No hay mal que por bien no venga.',
      'El que agradece recibe más bendiciones.',
      'La palabra honrada vale más que el dinero prestado.',
    ],
    diceIfa: [
      'Administre bien sus ingresos y guarde reserva para el mañana.',
      'No comparta todos sus planes con personas envidiosas.',
      'Sea constante en lo que comienza; ahí está su fruto.',
    ],
    ewes: ['Calabaza', 'Escoba amarga', 'Albahaca', 'Atiponlá'],
    orishas: ['Elegguá', 'Shangó', 'Oshún', 'Orula', 'Oggún'],
    ebo: [
      'Atención a Elegguá y Oshún con miel y frutas frescas.',
      'Ebó tradicional de tablero para prosperidad ordenada.',
    ],
    pataki: {
      titulo: 'La semilla sembrada con gratitud',
      texto: [
        'Ojuani Lozure recibió un puñado de semillas pequeñas mientras otros se quejaban por no recibir oro. Las sembró con cuidado, regó la tierra y agradeció cada brote.',
        'Cuando llegó la estación seca, su huerto alimentó a todo el vecindario.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ojuani).',
  },
  '6-1': {
    rezo: 'Obara Yekun (Obara Kuye) adifafun shangó, maferefún egún y orunmila.',
    suyere: 'Obara kuye ire, egún odara.',
    nace: [
      'La madurez para convertir la palabra impulsiva en sabiduría.',
      'La necesidad de respetar los consejos de los antepasados.',
      'El equilibrio entre ambición sana y tranquilidad.',
    ],
    descripcion: [
      'Obara Yekun junta la fuerza expansiva de Obara con la prudencia profunda de Oyekun. Invita a medir las palabras, cuidar la salud y fortalecer los lazos familiares.',
      'Quien escucha con humildad prospera sin tropezar.',
    ],
    refranes: [
      'El que no oye consejo no llega a viejo.',
      'En la casa ordenada cabe la bendición.',
      'El silencio también es respuesta.',
    ],
    diceIfa: [
      'No hable de más sobre sus proyectos ni sobre su economía.',
      'Atienda a sus ancestros y escuche la experiencia de sus mayores.',
      'Cuide su alimentación y evite los excesos.',
    ],
    ewes: ['Calabaza', 'Algarrobo', 'Malvaté', 'Albahaca'],
    orishas: ['Shangó', 'Egún', 'Orula', 'Oshún', 'Obatalá'],
    ebo: [
      'Atención a Egún con agua fresca, flores y vela.',
      'Ebó tradicional de tablero para firmeza y prudencia.',
    ],
    pataki: {
      titulo: 'El valor del silencio antes de sembrar',
      texto: [
        'Obara Yekun escuchó el consejo de su padre de arar la tierra con calma y no presumir del fruto antes de tiempo. Al llegar las lluvias, su cosecha superó a la de todos.',
        'Comprendió que la discreción hace crecer la suerte.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Obara).',
  },
  '6-9': {
    rezo: 'Obara Sa adifafun shangó y oyá, maferefún orunmila.',
    suyere: 'Obara sa ire, shangó alafia.',
    nace: [
      'La valentía para empezar de nuevo cuando un camino se cierra.',
      'La importancia de actuar con sinceridad frente a los socios.',
      'La cautela ante los cambios repentinos de ánimo.',
    ],
    descripcion: [
      'Obara Sa une la elocuencia de Obara con el impulso transformador de Osa. Señala dinamismo, capacidad para negociar y superación de pruebas mediante la palabra franca.',
      'Aconseja no precipitarse en compras ni compromisos.',
    ],
    refranes: [
      'Está loco o se hace el loco; observe antes de hablar.',
      'El fuego bien dirigido da calor a la casa.',
      'Cuentas claras conservan la amistad.',
    ],
    diceIfa: [
      'Deje todo acuerdo claro desde el principio para evitar disgustos.',
      'Evite cambios bruscos impulsados por el mal humor.',
      'Cuide su descanso y su presión arterial.',
    ],
    ewes: ['Calabaza', 'Ceiba', 'Vencedor', 'Albahaca'],
    orishas: ['Shangó', 'Oyá', 'Oshún', 'Orula', 'Elegguá'],
    ebo: [
      'Ofrenda sencilla de frutas y atención a Shangó y Oyá.',
      'Ebó tradicional de tablero para claridad en acuerdos.',
    ],
    pataki: {
      titulo: 'La balanza justa del mercado',
      texto: [
        'Cuando todos discutían por el precio de la cosecha, Obara Sa sacó una balanza limpia y mostró el peso exacto delante de todos. Las peleas cesaron y su puesto fue el más respetado.',
        'La franqueza abre puertas más duraderas que la astucia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Obara).',
  },
  '7-1': {
    rezo: 'Okana Yekun adifafun egún, maferefún elegguá y orunmila.',
    suyere: 'Okana yekun ire, egún alafia.',
    nace: [
      'El respeto profundo a la transformación y a la memoria ancestral.',
      'La precaución para evitar disgustos innecesarios y palabras duras.',
      'La fe tranquila que sostiene en momentos de prueba.',
    ],
    descripcion: [
      'Okana Yekun combina la alerta súbita de Okana con la gravedad de Oyekun. Invita a actuar con prudencia, cerrar ciclos con gratitud y atender el equilibrio espiritual del hogar.',
      'Quien escucha las señales y se conduce con humildad sale fortalecido.',
    ],
    refranes: [
      'La desgracia de hoy puede ser la enseñanza de mañana.',
      'Respete al silencio de la noche.',
      'Quien cuida su lengua cuida su vida.',
    ],
    diceIfa: [
      'Evite discusiones violentas y aléjese de lugares conflictivos.',
      'Atienda a sus ancestros con luz y respeto.',
      'Cuide su salud y no postergue revisiones médicas.',
    ],
    ewes: ['Algarrobo', 'Paraíso', 'Salvia', 'Rompesaragüey'],
    orishas: ['Egún', 'Elegguá', 'Oyá', 'Orula', 'Obatalá'],
    ebo: [
      'Vela blanca y agua fresca dedicada a Egún.',
      'Ebó tradicional de tablero para tranquilidad y resguardo.',
    ],
    pataki: {
      titulo: 'La palabra que calmó la plaza',
      texto: [
        'Una discusión amenazaba con dividir a todo el pueblo. Okana Yekun recordó el ejemplo de los mayores que habían fundado el caserío con sacrificio y pidió guardar un minuto de silencio.',
        'El respeto devolvió la calma y el acuerdo. La memoria serena protege a la comunidad.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Okana).',
  },
  '7-3': {
    rezo: 'Okana Di adifafun yemayá y elegguá, maferefún orunmila.',
    suyere: 'Okana di ire, ifá odara.',
    nace: [
      'La capacidad de descubrir la raíz de un problema sin alarmarse.',
      'El resguardo de la privacidad familiar.',
      'La firmeza para decir no a lo que perjudica la paz.',
    ],
    descripcion: [
      'Okana Di une la alerta directa de Okana con el fondo reservado de Odi. Advierte que la claridad y la firmeza en el hogar evitan disgustos mayores.',
      'Anima a resolver los asuntos pendientes con serenidad.',
    ],
    refranes: [
      'Cada cual sabe dónde le aprieta el zapato.',
      'No abra la puerta sin mirar primero.',
      'La verdad dicha con calma abre caminos.',
    ],
    diceIfa: [
      'No deje que terceros opinen sobre los asuntos íntimos de su casa.',
      'Atienda un problema pequeño hoy antes de que crezca.',
      'Cuide su sueño y evite guardar enojos.',
    ],
    ewes: ['Paraíso', 'Mar pacífico', 'Albahaca', 'Vencedor'],
    orishas: ['Elegguá', 'Yemayá', 'Olokun', 'Oyá', 'Orula'],
    ebo: [
      'Agua fresca en la puerta y atención a Elegguá.',
      'Ebó tradicional de tablero para firmeza familiar.',
    ],
    pataki: {
      titulo: 'La cerca bien cerrada',
      texto: [
        'Okana Di revisó cada tabla de su cerca mientras sus vecinos se distraían. Cuando llegó una tormenta con animales sueltos, su patio y su siembra quedaron intactos.',
        'Cuidar el propio hogar es la primera sabiduría.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Okana).',
  },
  '8-10': {
    rezo: 'Ogunda Ka adifafun oggún, maferefún orunmila y obatalá.',
    suyere: 'Ogunda ka ire, oggún alafia.',
    nace: [
      'La prudencia para no confiar la herramienta propia a cualquiera.',
      'La paciencia que evita errores al trabajar con prisa.',
      'La fuerza moral para salir limpio de un malentendido.',
    ],
    descripcion: [
      'Ogunda Ka junta la determinación trabajadora de Ogunda con la cautela aguda de Ika. Habla de personas firmes y capaces, que deben vigilar la impaciencia y elegir bien sus sociedades.',
      'La disciplina diaria abre caminos seguros.',
    ],
    refranes: [
      'El hierro que se templa con calma dura más.',
      'No se meta en pleito que no le toca.',
      'La rectitud es la mejor armadura.',
    ],
    diceIfa: [
      'Trabaje con cuidado y evite descuidos con herramientas o viajes.',
      'Aléjese de discusiones ajenas y de rumores en el trabajo.',
      'Mantenga limpios sus papeles y sus compromisos.',
    ],
    ewes: ['Vencedor', 'Rompesaragüey', 'Peregun', 'Albahaca'],
    orishas: ['Oggún', 'Orula', 'Obatalá', 'Elegguá', 'Shangó'],
    ebo: [
      'Atención a Oggún y limpieza sencilla del área de trabajo.',
      'Ebó tradicional de tablero para resguardo en el trabajo.',
    ],
    pataki: {
      titulo: 'El herrero paciente',
      texto: [
        'Dos aprendices forjaron una reja: uno apuró el fuego y el metal se quebró; Ogunda Ka esperó el punto exacto y templó la pieza con agua fresca.',
        'Su herramienta duró décadas sin fallar. La calma multiplica la fuerza.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogunda).',
  },
  '8-11': {
    rezo: 'Ogunda Trupon adifafun oggún y obatalá, maferefún orunmila.',
    suyere: 'Ogunda trupon ire, ifá odara.',
    nace: [
      'El valor de la constancia para sostener a la familia.',
      'La protección frente a los enojos repentinos y las tensiones.',
      'La importancia de refrescar la casa y el carácter.',
    ],
    descripcion: [
      'Ogunda Trupon une la fuerza constructiva de Ogunda con el peso protector de Otrupon. Habla de sacrificio noble, lealtad y necesidad de descansar para no agotarse.',
      'Enseña a equilibrar el esfuerzo físico con la serenidad emocional.',
    ],
    refranes: [
      'Un clavo bien puesto sostiene la viga.',
      'Quien cuida su salud cuida a los suyos.',
      'La fuerza sin calma se vuelve cansancio.',
    ],
    diceIfa: [
      'Evite sobrecargarse con responsabilidades que no le corresponden.',
      'Cuide su espalda, su descanso y evite los enojos fuertes.',
      'Reconozca el apoyo silencioso de su familia.',
    ],
    ewes: ['Peregun', 'Algodón', 'Bledo blanco', 'Vencedor'],
    orishas: ['Oggún', 'Obatalá', 'Orula', 'Elegguá', 'Yemayá'],
    ebo: [
      'Atención sencilla a Obatalá y Oggún en estudio.',
      'Ebó tradicional de tablero para salud y firmeza.',
    ],
    pataki: {
      titulo: 'La viga del techo',
      texto: [
        'Ogunda Trupon levantó una viga pesada pidiendo ayuda a sus hermanos en vez de intentar cargarla solo. La casa se terminó antes y nadie resultó lastimado.',
        'La fuerza verdadera también sabe compartir la carga.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogunda).',
  },
  '9-8': {
    rezo: 'Osa Kuleya adifafun oyá y oggún, maferefún shangó y orunmila.',
    suyere: 'Osa kuleya ire, oyá odara.',
    nace: [
      'La fuerza para afrontar pruebas con inteligencia y valentía.',
      'La prudencia para no dejar que la discusión apague el respeto.',
      'La renovación que llega cuando se sueltan viejos rencores.',
    ],
    descripcion: [
      'Osa Kuleya (Osa Ogunda) une el viento decidido de Osa con el hierro de Ogunda. Es un signo muy respetado de carácter firme, protección y capacidad de defensa frente a la injusticia.',
      'Exige dominio del genio, honestidad y respeto por la vida.',
    ],
    refranes: [
      'La guerra se gana primero en la cabeza.',
      'No hay enemigo pequeño cuando hay descuido.',
      'El respeto gana más que la amenaza.',
    ],
    diceIfa: [
      'Mantenga la calma en discusiones y no actúe por impulso.',
      'Cuide su entorno laboral y aléjese de provocaciones.',
      'Confíe en su capacidad para superar etapas difíciles.',
    ],
    ewes: ['Atiponlá', 'Peregun', 'Ceiba', 'Vencedor'],
    orishas: ['Oyá', 'Oggún', 'Shangó', 'Orula', 'Elegguá'],
    ebo: [
      'Atención a Oyá y Oggún con fines de estudio y paz.',
      'Ebó tradicional de tablero para calma y protección.',
    ],
    pataki: {
      titulo: 'El escudo y el abanico',
      texto: [
        'Ante un conflicto en la frontera, muchos pidieron afilar los machetes. Osa Kuleya prefirió escuchar a ambas partes y enfriar los ánimos con serenidad.',
        'El acuerdo evitó la pérdida de vidas y fortaleció la paz del pueblo.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Osa).',
  },
  '10-1': {
    rezo: 'Ika Yekun adifafun egún y orunmila, maferefún obatalá.',
    suyere: 'Ika yekun ire, egún alafia.',
    nace: [
      'La reflexión profunda antes de emitir cualquier juicio.',
      'La protección frente a calumnias y malos entendidos.',
      'La paz que nace del perdón y la distancia sana.',
    ],
    descripcion: [
      'Ika Yekun junta la cautela de Ika con la solemnidad ancestral de Oyekun. Advierte que la prudencia y la calma son las mejores herramientas para salir bien librado de momentos confusos.',
      'Fortalece el discernimiento y la serenidad.',
    ],
    refranes: [
      'Muere el que habla mal de los demás sin razón.',
      'Más vale callar a tiempo que arrepentirse después.',
      'Quien camina derecho no teme a la sombra.',
    ],
    diceIfa: [
      'Aléjese de murmuraciones y de personas que buscan conflicto.',
      'Atienda la memoria de sus ancestros con sencillez.',
      'Cuide su salud y descanse la mente.',
    ],
    ewes: ['Rompesaragüey', 'Algarrobo', 'Salvia', 'Albahaca'],
    orishas: ['Egún', 'Orula', 'Obatalá', 'Oggún', 'Elegguá'],
    ebo: [
      'Vela blanca y agua fresca para Egún.',
      'Ebó tradicional de tablero para claridad y protección.',
    ],
    pataki: {
      titulo: 'El rumor que se disolvió solo',
      texto: [
        'Cuando una calumnia corrió por el mercado, Ika Yekun no salió a gritar en defensa propia; siguió trabajando con honradez y respeto.',
        'En pocas semanas todos vieron la verdad de sus actos y el rumor se apagó por completo.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ika).',
  },
  '14-1': {
    rezo: 'Oshe Yekun adifafun oshún y egún, maferefún orunmila.',
    suyere: 'Oshe yekun ire, oshún odara.',
    nace: [
      'La dulzura unida a la prudencia ancestral.',
      'La capacidad de sanar heridas del pasado con paciencia.',
      'El cuidado de la salud y la estabilidad emocional.',
    ],
    descripcion: [
      'Oshe Yekun mezcla la sensibilidad perseverante de Oshe con la sabiduría madura de Oyekun. Anuncia claridad interior, respeto hacia la familia y buena fortuna cuando se mantiene la calma.',
      'Enseña a valorar la paz por encima de los lujos.',
    ],
    refranes: [
      'La paciencia endulza lo que el apuro amarga.',
      'El respeto a los mayores trae larga vida.',
      'No desprecies lo pequeño porque ahí empieza lo grande.',
    ],
    diceIfa: [
      'No permita que la nostalgia detenga sus planes nuevos.',
      'Atienda a sus ancestros y agradezca la vida diaria.',
      'Cuide su salud con constancia y descanso.',
    ],
    ewes: ['Botón de oro', 'Algarrobo', 'Helecho', 'Albahaca'],
    orishas: ['Oshún', 'Egún', 'Orula', 'Obatalá', 'Yemayá'],
    ebo: [
      'Flores amarillas y agua fresca para Egún y Oshún.',
      'Ebó tradicional de tablero para tranquilidad y salud.',
    ],
    pataki: {
      titulo: 'El río que encontró su cauce',
      texto: [
        'Un arroyo perdió fuerza al estancarse en una hondonada llena de hojas viejas. Oshe Yekun limpió con paciencia la salida y el agua volvió a correr clara y dulce.',
        'Así se renueva la vida cuando se suelta el peso antiguo.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oshe).',
  },
  '15-1': {
    rezo: 'Ofun Yemilo adifafun obatalá y egún, maferefún orunmila.',
    suyere: 'Ofun yemilo ire, obatalá alafia.',
    nace: [
      'El respeto absoluto a los mayores y a las normas éticas.',
      'La serenidad que vence al miedo y a la incertidumbre.',
      'La limpieza de pensamiento como fuente de longevidad.',
    ],
    descripcion: [
      'Ofun Yemilo (Ofun Oyekun) une la pureza culminante de Ofun con la profundidad de Oyekun. Pide vida ordenada, humildad y atención respetuosa a los mayores.',
      'Cuando se camina con limpieza de corazón, abre bendiciones estables y larga vida.',
    ],
    refranes: [
      'El agua limpia no deja mancha.',
      'Respete el descanso de los mayores.',
      'Quien actúa con paz duerme tranquilo.',
    ],
    diceIfa: [
      'Cuide sus palabras, su salud y su descanso.',
      'Evite discusiones y ambientes cargados de envidia.',
      'Mantenga el orden y la gratitud en su casa.',
    ],
    ewes: ['Algodón', 'Prodigiosa', 'Algarrobo', 'Bledo blanco'],
    orishas: ['Obatalá', 'Oduduwa', 'Egún', 'Orula', 'Oshún'],
    ebo: [
      'Atención blanca a Obatalá y luz para Egún en estudio.',
      'Ebó tradicional de tablero para paz y salud.',
    ],
    pataki: {
      titulo: 'La túnica limpia',
      texto: [
        'Ofun Yemilo cuidó su túnica blanca evitando caminar por el fango innecesario y ayudando a los ancianos a cruzar el patio. Al llegar la fiesta, su presencia trajo calma a toda la sala.',
        'La limpieza moral abre siempre la mejor puerta.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ofun).',
  },
};
