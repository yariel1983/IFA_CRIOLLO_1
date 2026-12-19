import { OduPataki } from '../types';

export interface MeyiEnrichment {
  orientacion: { ire: string; osogbo: string };
  extraNace: string[];
  extraDiceIfa: string[];
  extraProhibiciones: string[];
  obras: string[];
  extraPatakies: OduPataki[];
}

/**
 * Ampliación tradicional de Ifá afrocubano para los 16 Meyis mayores:
 * Iré/Osogbo, nacimientos adicionales, consejos, prohibiciones, obras de estudio
 * y patakís complementarios de la tradición criolla.
 */
export const MEYI_ENRICHMENTS: Record<number, MeyiEnrichment> = {
  0: {
    orientacion: {
      ire: 'Iré Ariku / Iré Aye: claridad de Lerí, mando legítimo, avance firme, salud estable y bendición de Olofin y Obatalá cuando se sostiene la humildad.',
      osogbo: 'Osogbo Eyo / Aro: soberbia, obstinación, dolores de cabeza o presión, pleitos por jerarquía y pérdida de paz por hablar más de lo debido.',
    },
    extraNace: [
      'La columna vertebral, el principio de la luz y el día sobre la oscuridad.',
      'El respeto a la palabra del mayor y la jerarquía dentro del ilé de Ifá.',
    ],
    extraDiceIfa: [
      'Cuide su cabeza (Lerí): evite dormir al descubierto, pasar mucho sol sin cubrirse o discutir en ayunas.',
      'No pretenda mandar por fuerza; Baba Eyiogbe vence cuando gobierna con justicia y cabeza fresca.',
    ],
    extraProhibiciones: [
      'No usar ropa demasiado sucia o rasgada en ceremonias; respetar el color blanco de Obatalá.',
      'No despreciar a quien le pide agua o un consejo en la puerta.',
    ],
    obras: [
      'Rogación de Lerí (Kobori Eledá) de estudio con coco, orí, efún y ashó fun fun marcada por un babalawo.',
      'Atención de claridad a Obatalá con omí tuto, frutas blancas e itánas.',
    ],
    extraPatakies: [
      {
        titulo: 'Cuando Eyiogbe quiso gobernar sin escuchar',
        texto: [
          'En los primeros tiempos, Baba Eyiogbe caminaba al frente de todos los signos con la frente muy alta. Un día, seguro de su inteligencia, salió al camino sin hacer ebó ni escuchar la advertencia de Elegguá.',
          'Al llegar al cruce de tres caminos, el polvo le nubló la vista y la multitud dejó de seguirlo porque ya no señalaba con claridad. Abatido, volvió a casa de Orunmila, refrescó su Lerí e hizo ebó con sencillez.',
          'Desde entonces Eyiogbe recuerda en el Ifá afrocubano que el verdadero rey escucha antes de mandar y se mantiene siempre limpio de corazón.',
        ],
      },
    ],
  },
  1: {
    orientacion: {
      ire: 'Iré Ariku / Iré Eggun: protección de los antepasados, larga vida, sabiduría serena y capacidad de transformar una pérdida en estabilidad.',
      osogbo: 'Osogbo Ikú / Aro: melancolía, desatención a Eggun, descuido de la salud, sustos nocturnos o encierro en duelos pasados.',
    },
    extraNace: [
      'La sombra, el sueño nocturno y el pacto de respeto entre los vivos y Eggun.',
      'El aprendizaje de la prudencia ante las fuerzas que no se ven.',
    ],
    extraDiceIfa: [
      'No se vista de negro ni mantenga objetos rotos en el cuarto sin necesidad; deje entrar luz y aire fresco a su ilé.',
      'Atienda regularmente a sus antepasados con su asistencia espiritual y evite prometer lo que no va a cumplir.',
    ],
    extraProhibiciones: [
      'Evitar deambular de noche por lugares solitarios o cementerios sin motivo ni resguardo.',
      'No burlarse de las costumbres antiguas ni del duelo ajeno.',
    ],
    obras: [
      'Atención tradicional a Eggun con omí tuto, flores blancas, vela (itána) y oración serena.',
      'Limpieza simbólica del hogar con algarrobo y agua fresca para despejar pesadez.',
    ],
    extraPatakies: [
      {
        titulo: 'El árbol que respetó la sombra',
        texto: [
          'Oyekun Meyi llegó a una tierra donde todos adoraban únicamente el sol del mediodía y cortaban los árboles que daban sombra porque decían que oscurecían el patio.',
          'Cuando vino la gran sequía, la tierra se agrietó y los frutos se secaron. Solo sobrevivieron las matas que habían quedado bajo la sombra del árbol de Oyekun.',
          'Orunmila enseñó entonces que tanto la luz de Eyiogbe como la sombra protectora de Oyekun son necesarias para alcanzar larga vida.',
        ],
      },
    ],
  },
  2: {
    orientacion: {
      ire: 'Iré Oyale / Iré Ashegún Otá: agudeza mental, éxito en estudios o juicios, capacidad de descubrir la verdad oculta y vencer obstáculos con astucia.',
      osogbo: 'Osogbo Eyo / Arayé: celos, envidias, intrigas de lengua, carácter explosivo que hace perder la razón y pleitos innecesarios.',
    },
    extraNace: [
      'La visión profunda de los ojos del alma y la facultad de atar cabos.',
      'El cuidado de la garganta, el estómago y las discusiones por orgullo.',
    ],
    extraDiceIfa: [
      'No se deje llevar por la primera impresión; en Iwori Meyi casi siempre hay un detalle escondido que solo ve quien observa con calma.',
      'Evite prestar dinero sin respaldo ni comentar sus logros delante de personas envidiosas.',
    ],
    extraProhibiciones: [
      'No guardar resentimiento crónico ni entrar en provocaciones callejeras.',
      'No descuidar el orden de papeles y cuentas.',
    ],
    obras: [
      'Refrescamiento del pensamiento y limpieza de estudio con atiponlá, albahaca y omí tuto.',
      'Ebó tradicional de tablero para desbaratar habladurías, determinado por su padrino.',
    ],
    extraPatakies: [
      {
        titulo: 'El cazador de ojos pacientes',
        texto: [
          'En un bosque difícil, dos cazadores perseguían el rastro del mismo venado. El primero corrió gritando y espantó a todos los animales; Iwori Meyi se sentó quieto sobre una piedra y leyó la dirección del viento y las hojas dobladas.',
          'Sin gastar fuerzas innecesarias, descubrió el sendero exacto y regresó con la pieza al amanecer. Así muestra este Odu en Ifá afrocubano que la cabeza fría vence al apuro.',
        ],
      },
    ],
  },
  3: {
    orientacion: {
      ire: 'Iré Omo / Iré Ariku: nacimiento de proyectos sólidos, firmeza de hogar, unión afectiva y protección de Yemayá y Olokun.',
      osogbo: 'Osogbo Ofo / Aro: traiciones de confianza, secretos revelados, inestabilidad emocional o malestares digestivos y de riñones.',
    },
    extraNace: [
      'El vientre materno, el principio de la gestación y las aguas hondas de Olokun.',
      'La reserva frente a extraños y la firmeza en el sostén de la familia.',
    ],
    extraDiceIfa: [
      'Cuide con celo los secretos de su casa; no toda visita viene con buenas intenciones.',
      'Si está esperando un hijo, una sociedad o un proyecto nuevo, protéjalo con constancia y silencio.',
    ],
    extraProhibiciones: [
      'No contar intimidades familiares fuera del hogar.',
      'Evitar la ingratitud con la madre o las figuras maternas.',
    ],
    obras: [
      'Atención de estudio a Yemayá con agua fresca, flores azules o blancas y respeto a la familia.',
      'Revisión de salud digestiva y cuidado de la alimentación cotidiana.',
    ],
    extraPatakies: [
      {
        titulo: 'El fondo del mar que guardó el secreto',
        texto: [
          'Una vez los peces de la superficie quisieron conocer todos los tesoros que Olokun guardaba en lo hondo. Le enviaron halagos para que abriera el cofre y los mostrara al viento.',
          'Odi Meyi recordó que las olas de arriba hablan mucho pero sostienen poco, y mantuvo sellado el fondo del océano. Por eso la verdadera riqueza y la familia segura se guardan con discreción.',
        ],
      },
    ],
  },
  4: {
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Aye: claridad ante las pruebas, descubrimiento oportuno de trampas, respeto en el trabajo y apoyo de Shangó.',
      osogbo: 'Osogbo Aro / Ofo: problemas de vista o tensión, envidias ocultas, pérdidas por exceso de confianza y tristezas súbitas.',
    },
    extraNace: [
      'El brillo del fuego vigilante, la sangre y la fosa de prueba donde se conoce al verdadero amigo.',
      'El respeto a la vista y al descanso de la mente.',
    ],
    extraDiceIfa: [
      'Abra bien los ojos antes de firmar documentos o aceptar sociedades.',
      'No se confíe de quien le sonríe demasiado en público y le resta apoyo en silencio.',
    ],
    extraProhibiciones: [
      'No jugar con fuego ni exponerse a disgustos fuertes que alteren la presión.',
      'No descuidar el chequeo de la vista.',
    ],
    obras: [
      'Atención respetuosa a Shangó con frutas frescas y vela en estudio.',
      'Limpieza simbólica con hojas frescas para despejar malas vistas.',
    ],
    extraPatakies: [
      {
        titulo: 'El hoyo cubierto de hojas',
        texto: [
          'En el camino hacia el palacio, un rival cubrió una trampa con ramas verdes para que Iroso Meyi cayera y quedara en ridículo. Otros viajeros pasaron riendo y no vieron el peligro.',
          'Iroso Meyi tanteó el terreno con un bastón y miró con atención el brillo extraño del suelo. Descubrió el engaño a tiempo y siguió adelante con la cabeza limpia.',
        ],
      },
    ],
  },
  5: {
    orientacion: {
      ire: 'Iré Owó / Iré Ashegun Otá: justicia, gratitud recompensada, superación de carencias y apertura de caminos con Elegguá.',
      osogbo: 'Osogbo Arayé / Eyo: malagradecimiento, chismes, problemas de justicia por terceras personas y tropiezos por carácter seco.',
    },
    extraNace: [
      'El agradecimiento como llave del progreso y las piedras de apoyo del camino.',
      'La alerta frente a la envidia disfrazada de amistad.',
    ],
    extraDiceIfa: [
      'Nunca olvide de dónde salió ni a quién le debe un favor sincero.',
      'Cuide sus palabras al reclamar; defienda su derecho con firmeza pero sin perder la calma.',
    ],
    extraProhibiciones: [
      'No responder mal a quien le sirve o le ayuda en el camino.',
      'No meterse en pleitos ajenos de la calle.',
    ],
    obras: [
      'Atención tradicional de estudio a Elegguá con omí tuto, frutas y firmeza.',
      'Ordenar cuentas y agradecer abiertamente a quienes han sido leales.',
    ],
    extraPatakies: [
      {
        titulo: 'El agua en la canasta',
        texto: [
          'Un hombre pedía ayuda a todos los vecinos cada vez que tenía necesidad, pero cuando le tocó agradecer, dio la espalda diciendo que todo lo había logrado solo. Orunmila le pidió entonces sacar agua del río en una canasta.',
          'Por más rápido que corría, el agua se escapaba entre las varas. Ojuani Meyi enseña así que el malagradecido pierde la bendición que intenta retener.',
        ],
      },
    ],
  },
  6: {
    orientacion: {
      ire: 'Iré Owó / Iré Aye: prosperidad por esfuerzo y palabra justa, crecimiento económico, carisma y bendición de Shangó y Oshún.',
      osogbo: 'Osogbo Ofo / Eyo: mentiras descubiertas, despilfarro, deudas por promesas apresuradas o pérdidas por hablar de más.',
    },
    extraNace: [
      'La calabaza (eleguedé) que guarda el tesoro cuando se sabe esperar.',
      'El poder creador y destructor de la palabra hablada.',
    ],
    extraDiceIfa: [
      'No cuente sus ganancias ni sus planes antes de tenerlos asegurados en la mano.',
      'Si habla con la verdad y ahorra, este signo lo levanta incluso desde la escasez.',
    ],
    extraProhibiciones: [
      'No mentir para impresionar ni gastar por apariencia.',
      'No desperdiciar alimentos ni olvidar agradecer la mesa.',
    ],
    obras: [
      'Ofrenda simbólica de frutas y calabaza en estudio para prosperidad ordenada.',
      'Disciplina de ahorro y palabra medida en los negocios.',
    ],
    extraPatakies: [
      {
        titulo: 'La calabaza que guardaba oro',
        texto: [
          'En tiempo de hambre, los demás hijos de Olofin se llevaron los regalos llamativos y dejaron para Obara unas simples calabazas verdes. Obara no se quejó; las cuidó y compartió su comida con respeto.',
          'Al abrir la calabaza mayor descubrió las riquezas que Olofin había ocultado dentro. Desde entonces Obara Meyi recuerda que las verdaderas bendiciones rara vez hacen ruido al llegar.',
        ],
      },
    ],
  },
  7: {
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Ariku: fuerza para abrir camino donde no lo hay, protección de Elegguá y Oyá y victorias merecidas.',
      osogbo: 'Osogbo Eyo / Ikú: soberbia, incredulidad ante los consejos, discusiones violentas o pérdida por no atender avisos a tiempo.',
    },
    extraNace: [
      'La soga, la cadena y el primer aviso que despierta la conciencia.',
      'El poder del verbo que corta la indiferencia cuando se habla con verdad.',
    ],
    extraDiceIfa: [
      'Escuche a quien le advierte aunque su mensaje no sea cómodo; en Okana Meyi no atender el primer aviso sale caro.',
      'Evite la terquedad y respete la palabra de los mayores de su casa.',
    ],
    extraProhibiciones: [
      'No menospreciar las señales ni provocar discusiones en la calle.',
      'No maldecir dentro del hogar.',
    ],
    obras: [
      'Atención de estudio a Elegguá y agua fresca en la puerta de la casa.',
      'Silencio y reflexión antes de contestar ante un desacuerdo.',
    ],
    extraPatakies: [
      {
        titulo: 'El único que hizo ebó',
        texto: [
          'Cuando se anunció una fuerte tormenta sobre la comarca, todos los sabios se burlaron de Okana Meyi porque el cielo estaba azul. Nadie quiso preparar su techo ni recoger la cosecha.',
          'Okana hizo ebó, aseguró su puerta y guardó agua fresca. Al caer la tarde llegó la tempestad, y quienes no creyeron tuvieron que pedir refugio bajo su alero.',
        ],
      },
    ],
  },
  8: {
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Oyale: fuerza de trabajo, apertura firme con Oggún, constancia recompensada y protección frente a enemigos.',
      osogbo: 'Osogbo Eyo / Fitibó: accidentes por prisa o descuido, cortes, pleitos acalorados y pérdida de oportunidades por mal genio.',
    },
    extraNace: [
      'El hierro (oggún), las herramientas de labranza, la cirugía y el trabajo honesto.',
      'La capacidad de cortar con firmeza lo que ya no sirve.',
    ],
    extraDiceIfa: [
      'Evite manipular herramientas o conducir con rabia o prisa.',
      'Resuelva las diferencias hablando claro; la fuerza verdadera no necesita gritar ni herir.',
    ],
    extraProhibiciones: [
      'No usar la violencia ni levantar falsos testimonios.',
      'No descuidar el mantenimiento de sus instrumentos de trabajo.',
    ],
    obras: [
      'Atención tradicional de estudio a Oggún y orden en su lugar de trabajo.',
      'Práctica de calma y respiración antes de responder en una discusión.',
    ],
    extraPatakies: [
      {
        titulo: 'El machete que abrió la vereda',
        texto: [
          'Dos pueblos quedaron separados por una selva espesa. Muchos hablaban de abrir paso, pero temían a las espinas. Ogunda Meyi tomó su machete con paciencia y fue cortando rama por rama sin herir los árboles grandes.',
          'Cuando terminó, el comercio y la amistad volvieron a unir a ambos pueblos. La firmeza constructiva siempre abre camino.',
        ],
      },
    ],
  },
  9: {
    orientacion: {
      ire: 'Iré Oyale / Iré Ariku: intuición extraordinaria, renovación favorable, viajes prósperos y respaldo de Oyá y Shangó.',
      osogbo: 'Osogbo Eyo / Ofo: traiciones inesperadas, cambios bruscos por nerviosismo, falsos amigos y desbalance emocional.',
    },
    extraNace: [
      'El viento de Oyá, la respiración y el cambio inevitable de las estaciones.',
      'La intuición que avisa antes de que estalle una tormenta.',
    ],
    extraDiceIfa: [
      'No se aferre a personas o lugares que ya le cerraron el respeto; el aire fresco renueva el destino.',
      'Firme acuerdos claros y evite confiar asuntos delicados a quienes hoy prometen y mañana se esconden.',
    ],
    extraProhibiciones: [
      'No tomar decisiones definitivas en medio del miedo o el enfado.',
      'Evitar la ingratitud hacia la madre o la madrina.',
    ],
    obras: [
      'Atención de estudio a Oyá y Shangó con aire fresco y orden en casa.',
      'Limpieza simbólica con albahaca y atiponlá para renovar el ambiente.',
    ],
    extraPatakies: [
      {
        titulo: 'El carnero y el viento de la sabana',
        texto: [
          'Cuando el incendio se acercaba a la sabana, el venado corrió sin mirar y se enredó en la maleza. Osa Meyi se detuvo a sentir de dónde soplaba el viento de Oyá.',
          'Caminó con serenidad en dirección contraria al humo y encontró el claro fresco donde todos pudieron ponerse a salvo.',
        ],
      },
    ],
  },
  10: {
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Ariku: astucia sana para proteger la familia, éxito frente a obstáculos y firmeza de Oggún y Orunmila.',
      osogbo: 'Osogbo Arayé / Eyo: chismes graves, calumnias, problemas de papeles o encierros morales por malas compañías.',
    },
    extraNace: [
      'La defensa de la honra, la serpiente prudente y la cautela al pisar terreno ajeno.',
      'El valor del agua clara para limpiar una reputación.',
    ],
    extraDiceIfa: [
      'Seleccione bien sus amistades; una compañía equivocada puede complicarle un año entero.',
      'Guarde copia de sus documentos y mantenga siempre limpias sus cuentas.',
    ],
    extraProhibiciones: [
      'No involucrarse en negocios turbios ni repetir rumores no comprobados.',
      'No jurar en falso.',
    ],
    obras: [
      'Limpieza de estudio con rompesaragüey y albahaca para despejar el entorno.',
      'Revisión cuidadosa de acuerdos y papeles pendientes.',
    ],
    extraPatakies: [
      {
        titulo: 'La boa que cruzó el río sin hacer ruido',
        texto: [
          'En un cruce vigilado por cazadores ruidosos, varios animales trataron de pasar a la carrera y fueron atrapados. Ika Meyi observó los remansos tranquilos y esperó la hora adecuada.',
          'Cruzó en silencio sin dejar rastro y alcanzó la otra orilla sana y salva. La cautela y la discreción protegen la vida.',
        ],
      },
    ],
  },
  11: {
    orientacion: {
      ire: 'Iré Ariku / Iré Omo: fuerza protectora, salud recuperada con disciplina, estabilidad familiar y apoyo de Obatalá y Yemayá.',
      osogbo: 'Osogbo Aro / Ofo: malestares de estómago o espalda, carga excesiva por querer resolverlo todo y terquedad.',
    },
    extraNace: [
      'La maternidad protectora, los huesos y la raíz que sostiene la casa.',
      'La importancia de cuidar la alimentación y el descanso.',
    ],
    extraDiceIfa: [
      'No cargue sobre sus hombros pesos que no le corresponden; aprenda a delegar con calma.',
      'Cuide el estómago, el sueño y la armonía de los niños o jóvenes del hogar.',
    ],
    extraProhibiciones: [
      'No caer en excesos de comida, bebida o rabia.',
      'No desatender a los padres o a los hijos.',
    ],
    obras: [
      'Atención blanca y tranquila a Obatalá con omí tuto y frutas frescas.',
      'Revisar hábitos diarios de descanso y comida.',
    ],
    extraPatakies: [
      {
        titulo: 'La raíz profunda del roble',
        texto: [
          'Un joven arbusto presumía de sus flores brillantes y se burlaba de las raíces oscuras del viejo roble bajo la tierra. Al llegar la estación de los vientos fuertes, las flores volaron.',
          'El roble de Otrupon Meyi resistió firme porque su fuerza verdadera estaba abajo, cuidando el sustento silencioso de toda la copa.',
        ],
      },
    ],
  },
  12: {
    orientacion: {
      ire: 'Iré Oyale / Iré Ariku: conexión espiritual elevada, palabra inspirada, guía de Eggun y Olofin y acierto en decisiones profundas.',
      osogbo: 'Osogbo Eyo / Aro: dispersión mental, promesas incumplidas, desvelo o aislamiento innecesario.',
    },
    extraNace: [
      'La oración que cruza el espacio, la luz de las estrellas y la palabra limpia.',
      'El respeto al pacto espiritual y a las disciplinas de estudio.',
    ],
    extraDiceIfa: [
      'No viva solo de sueños; convierta cada propósito bueno en un paso concreto cada día.',
      'Respete la palabra empeñada y cuide sus horas de sueño.',
    ],
    extraProhibiciones: [
      'No mentir sobre sus sentimientos ni descuidar la gratitud hacia sus mayores.',
      'Evitar la intoxicación de cuerpo o mente.',
    ],
    obras: [
      'Atención de luz y oración serena a Eggun y a Obatalá.',
      'Estudio constante y diario de los principios de Ifá.',
    ],
    extraPatakies: [
      {
        titulo: 'El mensajero de la estrella clara',
        texto: [
          'Cuando el cielo se llenó de neblina, los caminantes discutían hacia dónde quedaba el norte. Otura Meyi limpió su mente, levantó la vista y buscó la estrella fija entre las nubes.',
          'Siguiendo esa luz constante sin desviarse, llevó a todo el grupo hasta la ciudad sagrada de la paz.',
        ],
      },
    ],
  },
  13: {
    orientacion: {
      ire: 'Iré Ashegun Otá / Iré Aye: victoria tras pruebas duras, templanza, superación de enfermedades o reveses y respeto ganado.',
      osogbo: 'Osogbo Aro / Fitibó: pruebas de salud o piernas, agotamiento por exceso de orgullo y caídas por desobediencia.',
    },
    extraNace: [
      'La consagración firme, el aprendizaje a través de la dificultad y la disciplina.',
      'El respeto al tiempo que tarda en madurar cada fruto.',
    ],
    extraDiceIfa: [
      'No se rinda ante la primera piedra del camino; Irete Meyi vence cuando camina firme y escucha consejo.',
      'Cuide sus piernas, su circulación y no cargue resentimientos.',
    ],
    extraProhibiciones: [
      'No burlarse del dolor o del tropiezo ajeno.',
      'No desobedecer la guía médica ni la de sus mayores.',
    ],
    obras: [
      'Atención respetuosa a Babalu Ayé (San Lázaro) y Orunmila en estudio.',
      'Paciencia y disciplina en cualquier recuperación o proyecto largo.',
    ],
    extraPatakies: [
      {
        titulo: 'El hierro golpeado sobre el yunque',
        texto: [
          'Un trozo de metal se quejaba al sentir el calor y los golpes del martillo, creyendo que el herrero quería destruirlo. Irete Meyi le recordó que sin prueba no hay temple.',
          'Al enfriarse en agua limpia, el metal se convirtió en la campana más sonora del pueblo.',
        ],
      },
    ],
  },
  14: {
    orientacion: {
      ire: 'Iré Owó / Iré Ariku: abundancia, dulzura en el hogar, arte, atracción de buena fortuna y protección de Oshún.',
      osogbo: 'Osogbo Aro / Arayé: envidias fuertes, dolencias de sangre o circulación y tristeza si se pierde la alegría de vivir.',
    },
    extraNace: [
      'La sangre que corre por las venas, la miel (oñí) y la perseverancia dulce.',
      'La importancia de embellecer la vida sin caer en vanidad.',
    ],
    extraDiceIfa: [
      'Cuide su salud sanguínea y no permita que las envidias ajenas le amarguen el carácter.',
      'Agradezca a Oshún con obras limpias y mantenga siempre orden en su dinero.',
    ],
    extraProhibiciones: [
      'No devolver mal por mal ni descuidar la salud preventiva.',
      'No olvidar el agradecimiento cuando llega la abundancia.',
    ],
    obras: [
      'Atención de estudio a Oshún con miel, flores amarillas y agua dulce.',
      'Cuidado de la alegría cotidiana y la generosidad equilibrada.',
    ],
    extraPatakies: [
      {
        titulo: 'La tinaja de miel de la montaña',
        texto: [
          'En un año difícil, todos llevaban ofrendas ruidosas para llamar la atención del rey. Oshe Meyi preparó una pequeña tinaja limpia de miel silvestre con flores amarillas del río.',
          'Al probarla, la dulzura serenó el corazón del rey y devolvió la armonía a todo el palacio.',
        ],
      },
    ],
  },
  15: {
    orientacion: {
      ire: 'Iré Ariku / Iré Oyale: longevidad, sabiduría suprema, paz espiritual, bendición de Olofin y Obatalá y cierre armónico de ciclos.',
      osogbo: 'Osogbo Ikú / Aro: desobediencia a las prohibiciones, falta de respeto a los mayores, exceso de orgullo o descuido de la salud.',
    },
    extraNace: [
      'El misterio del origen y del cierre, la pureza del efún y la ley moral.',
      'El respeto supremo a las canas y a la calma.',
    ],
    extraDiceIfa: [
      'Camine con limpieza de pensamiento, palabra y acción; Ofun Meyi recompensa con creces a quien vive derecho.',
      'Cuide su respiración, su descanso y el ambiente sereno de su casa.',
    ],
    extraProhibiciones: [
      'No faltar el respeto a ancianos, madres ni padrinos.',
      'No vivir entre desorden, suciedad o gritos.',
    ],
    obras: [
      'Atención blanca y pura a Obatalá y Oduduwa con omí tuto y efún en estudio.',
      'Práctica diaria de gratitud y silencio reparador.',
    ],
    extraPatakies: [
      {
        titulo: 'La puerta blanca de Oragún',
        texto: [
          'Cuando el mundo estaba agitado por disputas interminables, los pueblos enviaron sus mensajeros a preguntar qué faltaba para vivir en paz. Ofun Meyi abrió su puerta blanca sin levantar la voz.',
          'Les ofreció agua fresca y les dijo: limpien primero su casa, respeten al mayor y hablen solo lo necesario. Quienes cumplieron hallaron descanso y larga vida.',
        ],
      },
    ],
  },
};
