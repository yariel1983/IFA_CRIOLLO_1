import { OduTreatise } from '../types';

/**
 * Quinta parte: Omoluos de Ifá afrocubano con orientacion (Iré/Osogbo),
 * obras de estudio y dos patakís tradicionales cada uno.
 * Claves: 1-5, 1-6, 1-8, 1-12, 2-4, 2-6, 2-9, 3-1, 3-7, 4-5, 4-13, 5-4
 */
export const OMOLUOS_TREATISES_E: Record<string, OduTreatise> = {
  '1-5': {
    rezo: 'Oyekun Juani adifafun elegguá, lordafun egún, maferefún orunmila.',
    suyere: 'Oyekun juani ire, elegguá alafia, ashé to.',
    nace: [
      'La importancia de dejar las cuentas claras antes de cerrar un trato.',
      'El respeto hacia la familia que acogió cuando no había camino.',
      'El cuidado de no dejarse provocar en la calle ni en reuniones.',
      'La atención constante a Eggun junto con Elegguá.',
    ],
    descripcion: [
      'Oyekun Juani une la prudencia nocturna de Oyekun con el carácter firme y justiciero de Ojuani. En el Ifá afrocubano habla de la persona que progresa cuando agradece, cumple sus deberes y no responde a chismes.',
      'Advierte que las pequeñas faltas de atención a los mayores o a la casa terminan generando enredos innecesarios si no se corrigen a tiempo.',
    ],
    refranes: [
      'Antes que me maten, voy primero a ver a Orunmila.',
      'El agradecimiento abre la puerta que la queja cierra.',
      'A cada cual le llega su justicia a su tiempo.',
    ],
    diceIfa: [
      'Ifá dice que no olvide a quien lo ayudó en momentos de escasez.',
      'Evite discusiones en la vía pública y cuide sus palabras frente a personas alteradas.',
      'Atienda regularmente a Eggun y revise cualquier deuda pequeña pendiente.',
      'Si tiene una sociedad, deje claras las cuentas desde el primer día.',
    ],
    orientacion: {
      ire: 'Iré Owó / Iré Ashegun Otá: respaldo de Elegguá y Eggun, justicia a favor y apertura económica constante.',
      osogbo: 'Osogbo Eyo / Arayé: ingratitud que cobra factura, chismes y disgustos por falta de calma.',
    },
    ewes: ['Algarrobo', 'Atiponlá', 'Escoba amarga', 'Albahaca'],
    orishas: ['Elegguá', 'Eggun', 'Orunmila', 'Oggún', 'Shangó'],
    prohibiciones: ['No responder ofensas con violencia.', 'No guardar objetos prestados sin devolverlos.'],
    ebo: [
      'Atención tradicional de estudio a Elegguá y Eggun con omí tuto, itánas, ekú, eyá y awadó.',
      'Ebó de tablero determinado por un babalawo consagrado según sea Iré u Osogbo.',
    ],
    obras: ['Agua fresca y vela dedicada a Eggun.', 'Revisar acuerdos pendientes y agradecer un favor antiguo.'],
    pataki: {
      titulo: 'El perro agradecido de Elegguá',
      texto: [
        'Cierto hombre salía cada mañana sin compartir nada con quienes cuidaban su patio. Un día perdió sus llaves en la encrucijada y nadie quiso ayudarle a buscarlas, salvo un perro fiel que siempre recibía un poco de agua fresca.',
        'Elegguá observó la escena y le recordó que en Oyekun Juani la gratitud abre caminos incluso cuando la noche se cierra.',
      ],
    },
    patakies: [
      {
        titulo: 'La deuda del tambor',
        texto: [
          'En un pueblo afrocubano, un tocador prometió dar un toque en agradecimiento a Eggun si recuperaba la salud. Cuando sanó, postergó su palabra por ocuparse de fiestas ajenas.',
          'Al poco tiempo se rompió su cuero y perdió la armonía de su casa. Orunmila le marcó cumplir su palabra con humildad, y con ella volvió el respeto y la tranquilidad.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Oyekun).',
  },
  '1-6': {
    rezo: 'Oyekun Bara adifafun shangó, lordafun obatalá, maferefún eggun.',
    suyere: 'Oyekun bara ifá ire, shangó odara.',
    nace: [
      'El respeto hacia la palabra dicha antes de que se cumpla.',
      'La protección frente a los malos entendidos en la casa.',
      'La necesidad de administrar el dinero con cabeza fría.',
      'La fuerza que nace cuando se une la calma con la firmeza.',
    ],
    descripcion: [
      'Oyekun Bara enlaza la seriedad de Oyekun con la elocuencia expansiva de Obara. Es un signo muy recordado en Ifá afrocubano para cuidar la lengua, no presumir antes de tiempo y sostener la paz familiar.',
      'Cuando se actúa con verdad y modestia, atrae prosperidad sólida y respaldo de Shangó y Obatalá.',
    ],
    refranes: [
      'El caballo solo entiende a su dueño cuando lleva freno.',
      'Quien promete sin pensar termina debiendo su paz.',
      'Lo que se habla de noche se aclara a la luz del día.',
    ],
    diceIfa: [
      'Ifá dice que no cuente sus logros ni sus planes antes de asegurarlos.',
      'Cuide el orden de su economía y evite gastos por vanidad.',
      'Atienda a Shangó y a sus mayores con sinceridad.',
      'Evite discusiones dentro del hogar sobre dinero.',
    ],
    orientacion: {
      ire: 'Iré Owó / Iré Aye: crecimiento económico firme, palabra respetada y protección de Shangó.',
      osogbo: 'Osogbo Ofo / Eyo: pérdidas por imprudencia verbal, deudas o malentendidos familiares.',
    },
    ewes: ['Calabaza', 'Algarrobo', 'Malvaté', 'Prodigiosa'],
    orishas: ['Shangó', 'Eggun', 'Orunmila', 'Obatalá', 'Oshún'],
    prohibiciones: ['No exagerar la verdad para quedar bien.', 'No descuidar el descanso nocturno.'],
    ebo: [
      'Ofrenda de estudio con calabaza, frutas y atención a Shangó y Eggun.',
      'Ebó de tablero confirmado en consulta con babalawo consagrado.',
    ],
    obras: ['Guardar reserva de sus ingresos.', 'Atención de omí tuto y luz en el hogar.'],
    pataki: {
      titulo: 'El freno del caballo real',
      texto: [
        'Shangó tenía un caballo brioso que corría más rápido que todos los demás, pero en una curva se lanzó sin esperar la señal y perdió la carrera. Al volver, Orunmila le aconsejó domar la prisa antes de exigir más fuerza.',
        'Desde entonces, Oyekun Bara enseña que el carácter fuerte necesita prudencia para triunfar.',
      ],
    },
    patakies: [
      {
        titulo: 'El secreto del granero cerrado',
        texto: [
          'Dos hermanos sembraron maíz: el primero anunció por toda la comarca cuánto recogería y atrajo curiosos envidiosos. Oyekun Bara guardó silencio, atendió la memoria de sus padres y almacenó el grano en orden.',
          'Al llegar la estación seca, su familia vivió con calma mientras otros lamentaban el descuido.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Oyekun).',
  },
  '1-8': {
    rezo: 'Oyekun Tekunda adifafun oggún, lordafun eggun, maferefún orunmila.',
    suyere: 'Oyekun tekunda ire, oggún alafia.',
    nace: [
      'La necesidad de evitar la violencia y los enojos repentinos.',
      'El cuidado especial al conducir, viajar o usar herramientas.',
      'La firmeza de Eggun para resguardar la entrada del hogar.',
      'La prudencia para apartarse de trampas en el trabajo.',
    ],
    descripcion: [
      'Oyekun Tekunda (Oyekun Ogunda) reúne la cautela ancestral de Oyekun con el hierro decidido de Ogunda. Advierte contra la impaciencia y los riesgos innecesarios, y enseña que el respeto protege más que la fuerza bruta.',
      'En Iré da determinación extraordinaria, lealtad familiar y estabilidad laboral.',
    ],
    refranes: [
      'Quien deja su machete tirado termina tropezando con él.',
      'No busque pleito donde no lo han llamado.',
      'La cabeza fría vence al brazo apurado.',
    ],
    diceIfa: [
      'Ifá dice que evite discusiones acaloradas y no se precipite en el trabajo.',
      'Cuide sus manos, sus pies y revise sus herramientas o transporte.',
      'Atienda a Oggún y a Eggun con humildad y orden.',
      'Aléjese de personas que lo empujen a pelear.',
    ],
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Ariku: fortaleza en el trabajo, resguardo de Oggún y superación de obstáculos.',
      osogbo: 'Osogbo Fitibó / Eyo: accidentes por descuido, cortes, pleitos fuertes y pérdida de calma.',
    },
    ewes: ['Peregun', 'Algarrobo', 'Vencedor', 'Rompesaragüey'],
    orishas: ['Oggún', 'Eggun', 'Orunmila', 'Elegguá', 'Shangó'],
    prohibiciones: ['No manipular objetos peligrosos con rabia.', 'No levantar falsos testimonios.'],
    ebo: [
      'Atención tradicional de estudio a Oggún y Eggun con omí tuto e itána.',
      'Ebó de tablero determinado por un babalawo consagrado.',
    ],
    obras: ['Mantener limpias y ordenadas las herramientas.', 'Pausa serena antes de responder ante un enojo.'],
    pataki: {
      titulo: 'El hierro que descansó en agua fresca',
      texto: [
        'Oggún forjaba sin detenerse día y noche, hasta que el metal se volvió quebradizo de tanto calor. Eggun se presentó en su sueño para recordarle que hasta el hierro necesita reposo y agua fresca.',
        'Al refrescar la pieza y descansar la mente, Oyekun Tekunda logró una obra firme y duradera.',
      ],
    },
    patakies: [
      {
        titulo: 'El aviso en la curva del monte',
        texto: [
          'Un leñador apurado quiso tomar un atajo oscuro para regresar antes a casa. En el camino sintió el aviso de sus mayores y prefirió volver por la vereda amplia.',
          'Al día siguiente supo que una zanja honda cortaba el atajo. Escuchar los avisos salva la vida.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Oyekun).',
  },
  '1-12': {
    rezo: 'Oyekun Tesia adifafun orunmila, lordafun obatalá, maferefún eggun.',
    suyere: 'Oyekun tesia ire, ifá alafia.',
    nace: [
      'La luz espiritual que acompaña el estudio serio y la oración.',
      'La importancia de escuchar la conciencia antes de juzgar.',
      'La paz que llega cuando se cumplen las promesas hechas.',
      'El respeto profundo a la noche y a la calma.',
    ],
    descripcion: [
      'Oyekun Tesia (Oyekun Otura) combina la hondura ancestral de Oyekun con la elevación espiritual de Otura. Es un signo favorable para el estudio, la reflexión y la claridad moral.',
      'Pide disciplina diaria para que las buenas ideas se conviertan en hechos.',
    ],
    refranes: [
      'El que no asegura lo que tiene se queda mirando.',
      'La oración limpia vale más que el ruido.',
      'Quien cumple con su conciencia duerme en paz.',
    ],
    diceIfa: [
      'Ifá dice que no descuide sus horas de descanso ni su salud espiritual.',
      'Sea constante en sus estudios y no abandone un propósito bueno a mitad de camino.',
      'Atienda a Eggun y a Obatalá con sencillez y respeto.',
      'Evite prometer en falso o postergar decisiones importantes.',
    ],
    orientacion: {
      ire: 'Iré Oyale / Iré Ariku: claridad espiritual, respeto de mayores y acierto en estudios o decisiones.',
      osogbo: 'Osogbo Aro / Ofo: insomnio, dispersión mental o descuido de deberes espirituales.',
    },
    ewes: ['Algarrobo', 'Algodón', 'Prodigiosa', 'Salvia'],
    orishas: ['Obatalá', 'Eggun', 'Orunmila', 'Olofin', 'Shangó'],
    prohibiciones: ['No burlarse de la fe ajena.', 'No vivir en desorden mental ni nocturno.'],
    ebo: [
      'Atención blanca de estudio con omí tuto, flores e itána para Eggun y Obatalá.',
      'Ebó de tablero confirmado en consulta con un babalawo.',
    ],
    obras: ['Lectura y silencio diario para despejar la Lerí.', 'Revisar compromisos pendientes y cumplirlos.'],
    pataki: {
      titulo: 'El sueño de la estrella quieta',
      texto: [
        'Durante una temporada de confusión, Oyekun Tesia consultaba a todos en la plaza y cada cual le daba un rumbo distinto. Orunmila le aconsejó guardar silencio y observar el cielo de madrugada.',
        'Allí distinguió la estrella fija que no cambiaba de lugar. Al ordenar sus pensamientos, halló la dirección exacta de su destino.',
      ],
    },
    patakies: [
      {
        titulo: 'El mensajero de palabra limpia',
        texto: [
          'Dos enviados llevaron noticias al palacio de Obatalá: uno exageró los hechos para parecer importante y sembró alarma; Oyekun Tesia dijo solo la verdad comprobada.',
          'La casa real agradeció su exactitud y le confió los encargos más delicados.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Oyekun).',
  },
  '2-4': {
    rezo: 'Iwori Koso adifafun shangó, lordafun olokun, maferefún orunmila.',
    suyere: 'Iwori koso ire, shangó odara.',
    nace: [
      'La vigilancia de la vista y de la lengua para evitar malentendidos.',
      'La firmeza para sostener la verdad cuando todos dudan.',
      'La necesidad de revisar bien los papeles antes de firmar.',
      'El cuidado frente a envidias cercanas en el trabajo.',
    ],
    descripcion: [
      'Iwori Koso (Iwori Iroso) une la aguda observación de Iwori con la claridad vigilante de Iroso. Habla de personas despiertas y justas, capaces de descubrir engaños antes de que crezcan.',
      'Aconseja serenidad con la presión arterial y calma frente a críticas infundadas.',
    ],
    refranes: [
      'Lo que se ve no se pregunta.',
      'Al que madruga con cabeza clara, Orunmila lo ayuda.',
      'No hay sombra que dure siempre frente al sol.',
    ],
    diceIfa: [
      'Ifá dice que abra bien los ojos y compruebe siempre la verdad por sí mismo.',
      'No firme documentos apresuradamente ni se fíe de rumores.',
      'Cuide su vista, su presión y sus horas de sueño.',
      'Atienda a Shangó y mantenga limpio su espacio de trabajo.',
    ],
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Aye: lucidez, descubrimiento oportuno de trampas y avance profesional.',
      osogbo: 'Osogbo Aro / Arayé: envidias disimuladas, tensión ocular o disgustos por chismes.',
    },
    ewes: ['Corojo', 'Atiponlá', 'Albahaca', 'Salvia'],
    orishas: ['Shangó', 'Orunmila', 'Olokun', 'Elegguá', 'Oggún'],
    prohibiciones: ['No repetir rumores sin pruebas.', 'No descuidar el descanso visual.'],
    ebo: [
      'Atención tradicional de estudio a Shangó con frutas frescas e itána.',
      'Ebó de tablero determinado por un babalawo consagrado.',
    ],
    obras: ['Revisar cuentas y contratos pendientes.', 'Evitar discusiones en horas de cansancio.'],
    pataki: {
      titulo: 'El guardián de la linterna alta',
      texto: [
        'En un almacén real desaparecían sacos cada noche. Todos se culpaban unos a otros sin revisar las cerraduras. Iwori Koso colocó una linterna en alto y observó en silencio desde el patio.',
        'Al amanecer quedó claro por dónde entraba el descuido y la paz volvió al pueblo sin injusticias.',
      ],
    },
    patakies: [
      {
        titulo: 'Las dos gafas del sabio',
        texto: [
          'Un aprendiz discutía que el río se veía rojo y otro afirmaba que era azul. Iwori Koso se acercó a la orilla con calma y mostró que el reflejo cambiaba según la hora del sol.',
          'Orunmila enseñó entonces a no juzgar nunca una situación sin mirarla desde todos los ángulos.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Iwori).',
  },
  '2-6': {
    rezo: 'Iwori Obere adifafun shangó y oshún, maferefún orunmila.',
    suyere: 'Iwori obere ire, ifá odara.',
    nace: [
      'La importancia de evitar la prisa al negociar o hablar.',
      'La capacidad de levantar un proyecto desde poco capital.',
      'La necesidad de distinguir la alegría sana de la imprudencia.',
      'La lealtad hacia la familia y la palabra dada.',
    ],
    descripcion: [
      'Iwori Obere (Iwori Obara) junta el análisis de Iwori con la expansión de Obara. Es un signo favorable para el comercio y los oficios creativos siempre que exista orden y honestidad.',
      'Advierte que no se debe confiar el secreto del trabajo a curiosos.',
    ],
    refranes: [
      'Tanto va el cántaro a la fuente hasta que se rompe.',
      'El que sabe escuchar vende mejor que el que grita.',
      'Poquito a poco se llena la jícara.',
    ],
    diceIfa: [
      'Ifá dice que no fuerce las situaciones ni gaste por adelantado.',
      'Administre con cuidado sus ingresos y guarde reserva para emergencias.',
      'Escuche a las personas con experiencia antes de invertir.',
      'Cuide el buen trato dentro de su casa.',
    ],
    orientacion: {
      ire: 'Iré Owó / Iré Aye: prosperidad por ingenio, buenos tratos y respaldo de Shangó y Oshún.',
      osogbo: 'Osogbo Ofo / Eyo: pérdidas por prisa, excesos o promesas mal calculadas.',
    },
    ewes: ['Calabaza', 'Albahaca', 'Verdolaga', 'Malvaté'],
    orishas: ['Shangó', 'Oshún', 'Orunmila', 'Elegguá', 'Obatalá'],
    prohibiciones: ['No presumir de dinero.', 'No dejar cuentas sin anotar.'],
    ebo: [
      'Atención de estudio a Oshún y Shangó con frutas frescas y miel.',
      'Ebó de tablero confirmado en consulta con babalawo.',
    ],
    obras: ['Organizar presupuesto doméstico.', 'Agradecer con humildad cada logro pequeño.'],
    pataki: {
      titulo: 'El cántaro de barro cuidado',
      texto: [
        'Dos aguadoras iban al río: una corría por las piedras golpeando su vasija y terminó rompiéndola; Iwori Obere caminaba a paso firme cuidando cada apoyo.',
        'Al final de la semana llevó agua limpia para toda la cuadra mientras la otra tuvo que empezar de cero.',
      ],
    },
    patakies: [
      {
        titulo: 'La balanza del alfarero',
        texto: [
          'En el mercado todos gritaban el precio de sus piezas. Iwori Obere dejó que los compradores revisaran la firmeza del barro en silencio.',
          'Su honradez atrajo a los clientes más fieles y le dio estabilidad duradera.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Iwori).',
  },
  '2-9': {
    rezo: 'Iwori Bosaso adifafun oyá y shangó, maferefún orunmila.',
    suyere: 'Iwori bosaso ire, oyá alafia.',
    nace: [
      'La serenidad para no actuar por miedo ante un cambio repentino.',
      'La defensa frente a traiciones descubiertas a tiempo.',
      'El equilibrio entre independencia y respeto a los mayores.',
      'La fuerza del viento para limpiar lo estancado.',
    ],
    descripcion: [
      'Iwori Bosaso (Iwori Osa) enlaza la inteligencia penetrante de Iwori con la energía veloz de Osa. Señala cambios importantes, viajes o renovaciones donde la calma marca la diferencia.',
      'Recomienda elegir bien a los aliados y mantener limpias las intenciones.',
    ],
    refranes: [
      'El que tiene buen ojo ve venir la ráfaga.',
      'No hay mal viento para quien sabe asegurar el techo.',
      'Más vale prevenir que correr tarde.',
    ],
    diceIfa: [
      'Ifá dice que no se alarme ante noticias rápidas; verifique primero.',
      'Evite sociedades improvisadas y revise acuerdos con cuidado.',
      'Cuide sus nervios y su respiración evitando discusiones.',
      'Atienda a Oyá y a sus ancestros con respeto.',
    ],
    orientacion: {
      ire: 'Iré Oyale / Iré Ashegun Otá: intuición certera, renovación favorable y victorias limpias.',
      osogbo: 'Osogbo Eyo / Ofo: traiciones, nerviosismo o cambios bruscos mal planificados.',
    },
    ewes: ['Atiponlá', 'Ceiba', 'Albahaca', 'Vencedor'],
    orishas: ['Oyá', 'Shangó', 'Orunmila', 'Elegguá', 'Obatalá'],
    prohibiciones: ['No discutir con rabia.', 'No confiar secretos a desconocidos.'],
    ebo: [
      'Atención de estudio a Oyá y Shangó con omí tuto y frutas.',
      'Ebó de tablero determinado por un babalawo consagrado.',
    ],
    obras: ['Ventilar y limpiar el hogar con frescura.', 'Anotar pros y contras antes de decidir un cambio.'],
    pataki: {
      titulo: 'El ave que leyó el cielo',
      texto: [
        'Cuando el viento empezó a cambiar sobre la loma, muchas aves se quedaron peleando por la misma rama. Iwori Bosaso levantó vuelo con calma buscando un árbol firme más bajo.',
        'La tormenta pasó sin herirla, recordando que la inteligencia anticipa el cambio.',
      ],
    },
    patakies: [
      {
        titulo: 'El pacto de los tres amigos',
        texto: [
          'Tres compañeros juraron cuidarse en la feria. Al surgir un problema, dos corrieron y solo uno se quedó a aclarar los hechos con serenidad.',
          'Desde entonces Iwori Bosaso recuerda que la verdadera lealtad se prueba cuando el viento aprieta.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Iwori).',
  },
  '3-1': {
    rezo: 'Odi Yekun adifafun yemayá, lordafun olokun y eggun.',
    suyere: 'Odi yekun ire, yemayá odara.',
    nace: [
      'El respeto profundo a la madre, a Yemayá y a los mayores fallecidos.',
      'La necesidad de cerrar duelos sin quedarse atrapado en la tristeza.',
      'La discreción en los asuntos íntimos de la casa.',
      'La fortaleza interior en momentos de cambio.',
    ],
    descripcion: [
      'Odi Yekun reúne el fondo hondo de Odi con la solemnidad ancestral de Oyekun. Es un signo muy respetado en Ifá afrocubano para cuidar la salud emocional, la familia y la asistencia a Eggun.',
      'Quien limpia su corazón de resentimientos antiguos encuentra estabilidad y larga vida.',
    ],
    refranes: [
      'Todo aquel que encuentra una joya en el camino debe cuidar no perderla.',
      'Las penas viejas no deben sentarse en la mesa nueva.',
      'El mar profundo guarda silencio y sostiene la vida.',
    ],
    diceIfa: [
      'Ifá dice que no se encierre en la nostalgia; atienda su presente con fe.',
      'Respete y honre a las madres y a sus antepasados.',
      'Cuide su salud estomacal y su descanso nocturno.',
      'No cuente problemas de su familia fuera de casa.',
    ],
    orientacion: {
      ire: 'Iré Ariku / Iré Omo: protección de Eggun y Yemayá, paz familiar y sanación emocional.',
      osogbo: 'Osogbo Ikú / Aro: tristeza prolongada, insomnio o desatención a la salud y a la casa.',
    },
    ewes: ['Mar pacífico', 'Algarrobo', 'Verdolaga', 'Albahaca'],
    orishas: ['Yemayá', 'Olokun', 'Eggun', 'Orunmila', 'Obatalá'],
    prohibiciones: ['No guardar objetos que traigan tristeza constante.', 'No descuidar el sueño.'],
    ebo: [
      'Atención de estudio a Yemayá y Eggun con agua fresca, flores blancas e itána.',
      'Ebó de tablero indicado por babalawo consagrado.',
    ],
    obras: ['Conversar en paz con un mayor de confianza.', 'Mantener limpio y ventilado el dormitorio.'],
    pataki: {
      titulo: 'La marea que devolvió la calma',
      texto: [
        'Una mujer lloraba cada tarde junto a la playa recordando una pérdida antigua. Odi Yekun la escuchó con respeto y le pidió arrojar flores blancas al agua agradeciendo lo bueno vivido.',
        'Al volver a su casa sintió el pecho más ligero y volvió a dormir en paz.',
      ],
    },
    patakies: [
      {
        titulo: 'El cofre de la abuela',
        texto: [
          'En un hogar todos discutían por la herencia material olvidando la sabiduría de los mayores. Odi Yekun encendió una luz y pidió recordar las enseñanzas sencillas que sostuvieron a la familia.',
          'Al volver el respeto, los desacuerdos se disiparon.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Odi).',
  },
  '3-7': {
    rezo: 'Odi Kana adifafun olokun, lordafun elegguá y oyá.',
    suyere: 'Odi kana ire, ifá alafia.',
    nace: [
      'La alerta ante los cambios bruscos dentro del hogar.',
      'La firmeza para no tolerar faltas de respeto en la familia.',
      'El cuidado frente a discusiones entre vecinos.',
      'La sabiduría de detenerse antes de decir algo hiriente.',
    ],
    descripcion: [
      'Odi Kana une la reserva profunda de Odi con la fuerza súbita de Okana. Pide orden, calma y atención a los primeros avisos en la salud o en las relaciones.',
      'En Iré da carácter resuelto, fidelidad y capacidad para defender lo suyo con justicia.',
    ],
    refranes: [
      'El buen hijo tiene la bendición de Dios y de su madre.',
      'No deje para mañana la gotera pequeña de hoy.',
      'Quien cuida su puerta cuida su paz.',
    ],
    diceIfa: [
      'Ifá dice que no ignore una señal temprana de molestia o desacuerdo.',
      'Evite pleitos en el vecindario y proteja la intimidad de su hogar.',
      'Escuche a su familia con calma antes de decidir.',
      'Cuide su descanso y su alimentación.',
    ],
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Ariku: firmeza familiar, respaldo de Elegguá y claridad para resolver problemas.',
      osogbo: 'Osogbo Eyo / Ofo: discusiones en casa, terquedad o descuido de advertencias.',
    },
    ewes: ['Paraíso', 'Mar pacífico', 'Vencedor', 'Salvia'],
    orishas: ['Elegguá', 'Yemayá', 'Olokun', 'Oyá', 'Orunmila'],
    prohibiciones: ['No gritar ni maldecir en la puerta.', 'No intervenir en pleitos de vecinos.'],
    ebo: [
      'Agua fresca en la entrada y atención de estudio a Elegguá.',
      'Ebó de tablero confirmado en consulta con babalawo.',
    ],
    obras: ['Atender reparaciones pendientes del hogar.', 'Mantener un diálogo claro y sereno con la pareja.'],
    pataki: {
      titulo: 'La gotera en el techo',
      texto: [
        'Durante toda la estación seca, un vecino se burlaba de Odi Kana por arreglar una pequeña rajadura en el tejado. Cuando llegaron los aguaceros fuertes, su casa se mantuvo seca y tibia.',
        'Así enseña este signo que atender a tiempo evita pérdidas grandes.',
      ],
    },
    patakies: [
      {
        titulo: 'El respeto a la madre',
        texto: [
          'Antes de salir de viaje, un joven pidió la bendición de su madre con humildad, mientras su compañero partió sin despedirse. En el camino, el primero halló ayuda en cada parada.',
          'En Ifá afrocubano, Odi Kana recuerda el poder protector de la bendición materna.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Odi).',
  },
  '4-5': {
    rezo: 'Iroso Juani adifafun elegguá y shangó, maferefún orunmila.',
    suyere: 'Iroso juani ire, ifá odara.',
    nace: [
      'La importancia de ver con claridad quién merece su confianza.',
      'La recompensa a la constancia y al trabajo honesto.',
      'El cuidado de no descuidar a la familia por atender compromisos externos.',
      'La gratitud sincera como escudo contra la envidia.',
    ],
    descripcion: [
      'Iroso Juani combina la mirada atenta de Iroso con el carácter firme de Ojuani. Enseña a cuidar las finanzas, mantener los pies sobre la tierra y agradecer cada puerta que Elegguá abre.',
      'Pide calma frente a malentendidos y revisión cuidadosa de papeles.',
    ],
    refranes: [
      'Cría fama y échate a dormir; cuide su buen nombre.',
      'Un amigo fiel vale más que una bolsa de oro.',
      'Quien mira bien dónde pisa no resbala.',
    ],
    diceIfa: [
      'Ifá dice que no olvide atender a los suyos antes que a extraños.',
      'Sea prudente con préstamos y no firme sin leer todo.',
      'Cuide su vista, su presión arterial y sus horas de descanso.',
      'Agradezca a quienes lo han sostenido con hechos.',
    ],
    orientacion: {
      ire: 'Iré Owó / Iré Ashegun Otá: trabajo próspero, apertura de caminos con Elegguá y respeto ganado.',
      osogbo: 'Osogbo Arayé / Ofo: malagradecimiento, engaños de falsos amigos o disgustos por dinero.',
    },
    ewes: ['Corojo', 'Escoba amarga', 'Atiponlá', 'Albahaca'],
    orishas: ['Elegguá', 'Shangó', 'Orunmila', 'Oggún', 'Olokun'],
    prohibiciones: ['No prestar dinero que comprometa el sustento.', 'No contestar chismes con rencor.'],
    ebo: [
      'Atención tradicional de estudio a Elegguá y Shangó con omí tuto y frutas.',
      'Ebó de tablero determinado por un babalawo consagrado.',
    ],
    obras: ['Revisar cuentas del hogar y ahorrar.', 'Agradecer abiertamente una ayuda recibida.'],
    pataki: {
      titulo: 'El amigo del farol',
      texto: [
        'Iroso Juani solía caminar con un compañero que solo aparecía en los días de fiesta. Cuando una noche se apagó la luna y el sendero se volvió difícil, fue un vecino humilde quien le prestó su farol.',
        'Desde entonces aprendió a distinguir la compañía verdadera.',
      ],
    },
    patakies: [
      {
        titulo: 'El pozo compartido',
        texto: [
          'En un barrio seco, varios cuidaron un pozo común. Quienes mantuvieron limpio el brocal tuvieron agua fresca todo el año; los que lo descuidaron terminaron pidiendo auxilio.',
          'La constancia y la gratitud sostienen las bendiciones.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Iroso).',
  },
  '4-13': {
    rezo: 'Iroso Ate adifafun orunmila, lordafun babalu ayé y shangó.',
    suyere: 'Iroso ate ire, orunmila odara.',
    nace: [
      'La disciplina en el estudio y en el cuidado de la salud.',
      'La capacidad de salir fortalecido después de una prueba dura.',
      'El respeto profundo a las indicaciones médicas y de los mayores.',
      'La paciencia que convierte el esfuerzo en respeto.',
    ],
    descripcion: [
      'Iroso Ate (Iroso Irete) une la claridad vigilante de Iroso con la templanza de Irete. Recuerda que no hay éxito duradero sin disciplina, humildad y cuidado del cuerpo.',
      'En Iré anuncia reconocimiento justo, firmeza espiritual y avance tras una etapa difícil.',
    ],
    refranes: [
      'No hay mal que dure cien años ni cuerpo que lo resista.',
      'El que se cae y se levanta con juicio camina dos veces más firme.',
      'Cuide sus pasos si quiere llegar lejos.',
    ],
    diceIfa: [
      'Ifá dice que no descuide chequeos de salud ni el cuidado de sus piernas y vista.',
      'Escuche a sus mayores y sea disciplinado en sus estudios o trabajo.',
      'No se rinda ante un tropiezo; aprenda la lección y avance.',
      'Aléjese de vicios y excesos.',
    ],
    orientacion: {
      ire: 'Iré Ariku / Iré Ashegun Otá: recuperación firme, sabiduría ganada y respeto en el camino.',
      osogbo: 'Osogbo Aro / Fitibó: pruebas físicas, agotamiento o caídas por desobediencia.',
    },
    ewes: ['Corojo', 'Escoba amarga', 'Ewe tete', 'Vencedor'],
    orishas: ['Babalu Ayé', 'Orunmila', 'Shangó', 'Obatalá', 'Elegguá'],
    prohibiciones: ['No ignorar síntomas de salud.', 'No burlarse de quien atraviesa dificultad.'],
    ebo: [
      'Atención respetuosa de estudio a Orunmila y Babalu Ayé.',
      'Ebó de tablero confirmado en consulta con un babalawo.',
    ],
    obras: ['Ordenar descanso y hábitos de salud.', 'Estudio constante sin prisas.'],
    pataki: {
      titulo: 'La escalera firme',
      texto: [
        'Dos albañiles subieron una torre alta: uno saltaba escalones para llegar primero y resbaló; Iroso Ate revisaba cada peldaño antes de pisar.',
        'Llegó arriba con calma y terminó la obra entera. Así enseña este Odu a respetar el proceso.',
      ],
    },
    patakies: [
      {
        titulo: 'El bastón de madera noble',
        texto: [
          'Tras una larga caminata, un peregrino sintió cansancio y quiso tirar su bastón para caminar más ligero. Iroso Ate le mostró que ese apoyo era el que lo sostenía en las subidas.',
          'La humildad de aceptar ayuda fortalece el paso.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Iroso).',
  },
  '5-4': {
    rezo: 'Ojuani Hermoso adifafun elegguá, lordafun olokun y shangó.',
    suyere: 'Ojuani hermoso ire, elegguá alafia.',
    nace: [
      'La importancia de ver con claridad más allá de las apariencias bonitas.',
      'La fidelidad en los acuerdos y la gratitud hacia la familia.',
      'La vigilancia de la vista, la salud y las compañías.',
      'El respeto a las señales de Elegguá al abrir un camino.',
    ],
    descripcion: [
      'Ojuani Hermoso (Ojuani Iroso) mezcla la firmeza directa de Ojuani con la luz vigilante de Iroso. Muy mencionado en Ifá afrocubano para recordar que no todo lo que brilla es seguro y que el ojo atento evita engaños.',
      'Favorece el orden económico, las amistades verdaderas y el respeto mutuo.',
    ],
    refranes: [
      'Si usted no se quiere a sí mismo, nadie lo va a querer.',
      'No se fíe de sonrisas sin hechos.',
      'Ojo limpio descubre el engaño.',
    ],
    diceIfa: [
      'Ifá dice que no se deje deslumbrar por promesas llamativas.',
      'Valore su trabajo, su casa y a quienes le demuestran lealtad diaria.',
      'Cuide sus ojos y evite desvelos prolongados.',
      'Mantenga limpios sus papeles y sus compromisos.',
    ],
    orientacion: {
      ire: 'Iré Oyale / Iré Owó: lucidez en negocios, buena compañía y protección de Elegguá.',
      osogbo: 'Osogbo Arayé / Ofo: desilusiones por confiar de más o descuidar lo propio.',
    },
    ewes: ['Atiponlá', 'Corojo', 'Escoba amarga', 'Albahaca'],
    orishas: ['Elegguá', 'Shangó', 'Olokun', 'Orunmila', 'Oshún'],
    prohibiciones: ['No confundir halagos con amistad.', 'No descuidar el hogar por terceros.'],
    ebo: [
      'Atención tradicional de estudio a Elegguá con omí tuto y frutas.',
      'Ebó de tablero determinado por un babalawo consagrado.',
    ],
    obras: ['Revisar con calma cualquier propuesta nueva.', 'Dedicar tiempo de calidad a la familia.'],
    pataki: {
      titulo: 'El espejo y la máscara',
      texto: [
        'En una feria llegaron muchos vendedores con máscaras brillantes para impresionar al pueblo. Ojuani Hermoso esperó a ver qué ocurría al final del día cuando caía la lluvia.',
        'Los colores falsos se corrieron, pero el oro auténtico permaneció intacto. La observación serena protege la confianza.',
      ],
    },
    patakies: [
      {
        titulo: 'El agua del pozo propio',
        texto: [
          'Un hombre dejó secar su patio buscando agua dulce en fincas ajenas donde siempre lo humillaban. Orunmila le aconsejó limpiar primero su propio pozo.',
          'Al poco tiempo brotó agua fresca y recuperó su independencia y dignidad.',
        ],
      },
    ],
    fuente: 'Tratado de Ifá Afrocubano (Ifá Criollo · Omoluos de Ojuani).',
  },
};
