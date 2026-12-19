import { OduTreatise } from '../types';

/**
 * Clave con formato `${rightIndex}-${leftIndex}` (0 = Eyiogbe ... 15 = Ofun).
 * Segunda parte: Omoluos esenciales de Okana hasta Ofun.
 */
export const OMOLUOS_TREATISES_B: Record<string, OduTreatise> = {
  '7-0': {
    rezo: 'Okana Sode ole mí ifá, ole mí orisha, adifafun elegguá adifafun orunmila.',
    suyere: 'Okana sode, ifá ire, elegguá laroye.',
    nace: [
      'La importancia de hablar con claridad y evitar la incomprensión.',
      'La victoria sobre la incredulidad y la fuerza para viajar o abrirse paso.',
    ],
    descripcion: [
      'Okana Sode (Okana Ogbe) une el aviso de Okana con la claridad de Ogbe. Advierte que a veces el consultante sabe la verdad pero otros tardan en creerle; por eso la constancia y el buen ejemplo son su mejor argumento.',
    ],
    refranes: [
      'Lo que se sabe no se pregunta.',
      'Mira, oye y calla.',
      'El perro tiene cuatro patas y solo toma un camino.',
    ],
    diceIfa: [
      'Que elija un solo camino firme y no disperse sus energías en demasiados planes a la vez.',
      'Evite discusiones con personas que no quieren escuchar; demuestre con hechos.',
      'Atienda a Elegguá y cuide su salud y su descanso.',
    ],
    ewes: ['Llantén', 'Algodón', 'Prodigiosa', 'Pata de gallina'],
    orishas: ['Elegguá', 'Inle', 'Obatalá', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí, cascarilla y derechos.',
    ],
    pataki: {
      titulo: 'El sendero único',
      texto: [
        'En una encrucijada con cuatro veredas, un viajero perdía las horas dudando entre todas. Al recordar Okana Sode, escogió la senda derecha con decisión y llegó al pueblo antes del anochecer.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Okana).',
  },
  '7-9': {
    rezo: 'Okana Sa mokisi bilari oní babalawo bilari, bilari ikú, bilari arún, bilari ofó.',
    suyere: 'Okana sa mokisi bilari, eshu awá tete.',
    nace: [
      'La fuerza para barrer y espantar las malas influencias (Bilari).',
      'La prudencia para no confiar ciegamente y cuidar la casa.',
    ],
    descripcion: [
      'Okana Sa (Bilari) es muy conocido y rezado en la tradición criolla para despejar tropiezos y librarse de la envidia y la traición. Une a Okana con Osa.',
      'Invita a hacer las cosas con calma, evitar la falsedad y escuchar la propia intuición.',
    ],
    refranes: [
      'La muerte de uno es vida de otro; el viento barre lo que no sirve.',
      'Se va el amigo falso y llega la paz verdadera.',
      'Con la verdad se llega a cualquier parte.',
    ],
    diceIfa: [
      'Que haga todo lo que emprende con calma y sin buscar atajos.',
      'Aléjese de chismes y de personas de doble cara.',
      'Atienda a Oyá y Elegguá; pronto se despejará un nubarrón.',
    ],
    ewes: ['Escoba amarga', 'Caimito', 'Llantén', 'Albahaca'],
    orishas: ['Oyá', 'Elegguá', 'Shangó', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: nueve cintas o telas pequeñas, escobita de estudio, ekú, eyá, awadó, epó y derechos.',
    ],
    pataki: {
      titulo: 'La brisa que despejó el portal',
      texto: [
        'Cuando el polvo cubría el portal de la casa, Okana Sa siguió el consejo de Orula y limpió con serenidad mientras rezaba por la paz. El viento de Oyá se llevó las sombras y devolvió la claridad al hogar.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Okana).',
  },
  '8-0': {
    rezo: 'Ogunda Bede nigara nigara adifafun obatala, ogunda biode abó ifá.',
    suyere: 'Baba yemi wawo, ogunda bede ire o.',
    nace: [
      'La firmeza y el cuidado en las manos del trabajador y del awó.',
      'El respeto a la disciplina y la cautela ante la envidia.',
    ],
    descripcion: [
      'Ogunda Bede / Biode (Ogunda Ogbe) reúne la fuerza de Ogunda con la luz de Ogbe. Es un signo de inteligencia práctica, capacidad de mando y protección de Oggún y Obatalá.',
      'Advierte que no conviene descuidar la casa ni dejarse arrastrar por disgustos; la prudencia asegura el triunfo.',
    ],
    refranes: [
      'Un hombre inteligente no se deja vencer por la rabia.',
      'El que sabe esperar recoge el mejor fruto.',
      'Donde reina la justicia no entra el miedo.',
    ],
    diceIfa: [
      'Que mantenga la serenidad en el trabajo y no responda provocaciones.',
      'Cuide la salud de la espalda y el estómago; descanse lo necesario.',
      'Valore a su familia y proteja los secretos de su hogar.',
    ],
    ewes: ['Perejil', 'Hoja de yuca', 'Algodón', 'Prodigiosa'],
    orishas: ['Oggún', 'Obatalá', 'Elegguá', 'Oshún', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'La llave de la disciplina',
      texto: [
        'Ogunda Bede aprendió a afilar su herramienta cada tarde y guardarla en su lugar. Cuando llegó el gran trabajo del pueblo, fue el único listo a tiempo y recibió el respeto de todos.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogunda).',
  },
  '8-9': {
    rezo: 'Ogunda Masa awara wará sokoñi adifafun oggún adifafun oyá.',
    suyere: 'Akuedi, akuedi, ogunda masa ire.',
    nace: [
      'La unión entre la fuerza del hierro y el movimiento del viento.',
      'La necesidad de elegir buenas alianzas y evitar la prisa.',
    ],
    descripcion: [
      'Ogunda Masa (Ogunda Osa) combina a Ogunda con Osa. Habla de valor, determinación y superación de obstáculos, pidiendo siempre unidad, honestidad y respeto entre compañeros.',
    ],
    refranes: [
      'Mientras el mundo sea mundo, la tiñosa no come hierba.',
      'El que imita fracasa; el que camina lo suyo triunfa.',
      'La unión hace la fuerza.',
    ],
    diceIfa: [
      'Que no intente copiar el camino ajeno; confíe en sus propios talentos.',
      'Cuide su amistad con personas leales y apártese de la falsedad.',
      'Atienda a Oggún y a Oyá; viene un cambio positivo de labor.',
    ],
    ewes: ['Caimito', 'Perejil', 'Rompesaragüey', 'Cabo de hacha'],
    orishas: ['Oggún', 'Oyá', 'Oshosi', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: tela de colores, ekú, eyá, awadó, epó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'El hierro y la vela del barco',
      texto: [
        'La vela quería navegar sin ancla y el ancla quería quedarse quieta para siempre. Al unirse bajo Ogunda Masa, la vela dio rumbo y el ancla dio descanso seguro, enseñando el valor de complementarse.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogunda).',
  },
  '9-0': {
    rezo: 'Osa Lofobeyo lamínagadda tori yampo be lampé shangó kawo kabiesile.',
    suyere: 'Piríti piríti omodé alará, osa lofobeyo.',
    nace: [
      'La fuerza para dominar la impaciencia y proteger el hogar.',
      'El respeto a la jerarquía y al trato afectuoso con la familia.',
      'La gran protección de Shangó, Obatalá y Elegguá.',
    ],
    descripcion: [
      'Osa Lofobeyo (Osa Ogbe) es uno de los signos más respetados y profundos del Ifá criollo. Une el viento renovador de Osa con la claridad de Ogbe.',
      'Habla de personas nobles, intuitivas y con mucha fuerza espiritual, que deben cuidar la cabeza, la calma y la discreción para que su prosperidad se mantenga firme.',
    ],
    refranes: [
      'Para saber hay que aprender, y para mandar hay que saber obedecer.',
      'La mosca sobre el tigre no asusta al tigre.',
      'Después de frita la manteca, vamos a ver los chicharrones que quedan.',
    ],
    diceIfa: [
      'Que mantenga la cabeza fría ante cualquier contratiempo; la paciencia le dará la victoria.',
      'No se confíe de halagos exagerados ni cuente sus proyectos antes de lograrlos.',
      'Atienda a Shangó, Obatalá y Elegguá; cuide los nervios y el corazón.',
    ],
    ewes: ['Caimito', 'Algodón', 'Prodigiosa', 'Bledo blanco', 'Escoba amarga'],
    orishas: ['Shangó', 'Obatalá', 'Elegguá', 'Oyá', 'Oshún'],
    ebo: [
      'Rogación de cabeza con coco, orí, efún y agua fresca.',
      'Ebó tradicional de tablero: tela blanca, frutas dulces, ekú, eyá, awadó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La serenidad del tigre',
      texto: [
        'Cuentan que el tigre descansaba a la sombra mientras los insectos zumbaban tratando de inquietarlo. En lugar de desperdiciar su fuerza, cerró los ojos en calma hasta que el silencio volvió por sí solo. Así recuerda Osa Lofobeyo que la dignidad serena no se altera por pequeñeces.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Osa).',
  },
  '10-0': {
    rezo: 'Ika Bemi baba adifafun elegguá, ika bemi omo orunmila.',
    suyere: 'Ika bemi, ire awo, ifá lodafun.',
    nace: [
      'La inteligencia para resolver enredos sin perder la honra.',
      'La precaución al tratar con promesas demasiado rápidas.',
    ],
    descripcion: [
      'Ika Bemi (Ika Ogbe) une la astucia y navegación de Ika con la luz de Ogbe. Invita a actuar con transparencia, cuidar los papeles y escuchar el consejo de los mayores.',
    ],
    refranes: [
      'La desobediencia es la madre de la inocencia perdida.',
      'Nadie reclama ser pariente de quien no tiene nada, pero cuando triunfa todos se acercan.',
    ],
    diceIfa: [
      'Que sea prudente en sus tratos y revise bien cada acuerdo antes de dar su palabra.',
      'Agradezca a quienes estuvieron con usted en los momentos difíciles.',
      'Atienda a Elegguá y Yemayá para mantener sus caminos limpios.',
    ],
    ewes: ['Canutillo', 'Algodón', 'Prodigiosa', 'Pata de gallina'],
    orishas: ['Elegguá', 'Yemayá', 'Obatalá', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí, cascarilla y derechos.',
    ],
    pataki: {
      titulo: 'El amigo de los días nublados',
      texto: [
        'Ika Bemi distinguió a sus verdaderos amigos cuando la marea bajó y su barca quedó en seco. Solo uno se quedó a ayudarlo a calafatear la madera, y con él compartió luego los frutos de la pesca abundante.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ika).',
  },
  '11-0': {
    rezo: 'Otrupon Bekonwa apupuá apala adifafun shangó, otrupon bekonwa ire.',
    suyere: 'Otrupon bekonwa, ifá ire, shangó mayekun.',
    nace: [
      'El tambor de la alegría y la prosperidad que nace de la perseverancia.',
      'La importancia de cuidar la palabra y la gratitud.',
    ],
    descripcion: [
      'Otrupon Bekonwa (Otrupon Ogbe) une la paciencia de Otrupon con la luz de Ogbe. Habla de mejoras que llegan tras superar pruebas, pidiendo siempre cuidado de la salud y fidelidad a los valores.',
    ],
    refranes: [
      'Un bien con un mal se paga solo cuando falta nobleza; usted pague siempre con dignidad.',
      'Dos carneros no beben agua de la misma fuente sin respeto.',
    ],
    diceIfa: [
      'Que cuide su alimentación y evite comidas apresuradas.',
      'No deje que las ingratitudes endurezcan su corazón; siga obrando bien con medida.',
      'Atienda a Shangó y Obatalá para sostener su alegría.',
    ],
    ewes: ['Salvia', 'Romerillo', 'Algodón', 'Hierba buena'],
    orishas: ['Shangó', 'Obatalá', 'Oshún', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La mesa compartida',
      texto: [
        'Otrupon Bekonwa aprendió que la abundancia crece cuando se comparte con orden y respeto. Al honrar su palabra, su hogar nunca conoció carencia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otrupon).',
  },
  '12-0': {
    rezo: 'Otura Niko oniko lowo abé si aye awo ketanshe onirewe adifafun egun.',
    suyere: 'Orishaoko dide, baba kareo kare lawo, otura niko egun.',
    nace: [
      'El sistema de atención y respeto profundo a los ancestros (Egún).',
      'La protección del espíritu guía sobre el hogar y el linaje.',
      'La dulzura de la obediencia y la sabiduría familiar.',
    ],
    descripcion: [
      'Otura Niko (Otura Ogbe) es el capataz de los Egún en la tradición criolla afrocubana. Se traza con reverencia en las tejas y atenciones a los antepasados.',
      'Habla de personas con una sensibilidad espiritual muy elevada, protegidas por sus mayores fallecidos. Aconseja humildad, obediencia, orden en el hogar y respeto constante a la memoria familiar.',
    ],
    refranes: [
      'La jícara rota nunca se llena; el respeto llena la casa.',
      'El padre dice: si quieres ser feliz, honra a tus mayores.',
      'La sabiduría y la memoria caminan de la mano.',
    ],
    diceIfa: [
      'Que atienda con regularidad a sus ancestros con agua fresca, flores, café y vela.',
      'Preste atención a sus sueños; allí recibe orientación y alivio.',
      'Sea obediente con los buenos consejos y mantenga la paz en su casa.',
    ],
    ewes: ['Salvia', 'Albahaca', 'Algodón', 'Mar pacífico', 'Avenida / canutillo'],
    orishas: ['Egún', 'Oduduwa', 'Orishaoko', 'Obatalá', 'Orula'],
    ebo: [
      'Atención solemne a Egún con agua, flores blancas, cascarilla y vela.',
      'Ebó tradicional de tablero: tela blanca, ekú, eyá, awadó, orí, efún, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La sombra protectora de los mayores',
      texto: [
        'Cuando el camino de la vida se hizo árido, Otura Niko se detuvo a recordar el nombre de sus padres y abuelos, derramando agua fresca sobre la tierra en señal de gratitud. De inmediato brotó una sombra amable que lo acompañó hasta la meta.',
        'Por eso este signo se reverencia cada vez que se invoca a los antepasados.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otura).',
  },
  '12-8': {
    rezo: 'Otura Aira ire aye timbelaye ire ilé osain adifafun oggún adifafun shangó.',
    suyere: 'Otura aira, oggún alawede, ire aye.',
    nace: [
      'La unión entre la espiritualidad y la firmeza del trabajo.',
      'La protección frente a los viajes y los cambios bruscos.',
    ],
    descripcion: [
      'Otura Aira (Otura Ogunda) une la elevación de Otura con la acción de Ogunda. Habla de personas rectas, nobles y de gran sentido de justicia.',
    ],
    refranes: [
      'Cuando no se sabe el camino, se pregunta al que ya lo anduvo.',
      'Un espíritu limpio camina sin temor.',
    ],
    diceIfa: [
      'Que actúe siempre con justicia y evite la impulsividad.',
      'Atienda a Oggún, Shangó y Obatalá para asegurar firmeza en sus proyectos.',
      'Cuide el descanso y evite exponerse a riesgos innecesarios.',
    ],
    ewes: ['Salvia', 'Perejil', 'Algodón', 'Jobo'],
    orishas: ['Oggún', 'Shangó', 'Obatalá', 'Oshosi'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La brújula del justo',
      texto: [
        'Otura Aira comprobó que la fuerza unida a la conciencia limpia jamás se extravía. Al pedir guía antes de emprender su obra, todo lo que tocó se sostuvo con firmeza.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otura).',
  },
  '12-13': {
    rezo: 'Otura Tiyu tiyu lape lobomini yewá kuroyorí adifafun orunmila adifafun eshu laroye.',
    suyere: 'Wan wan yere ashebo ifá aruda.',
    nace: [
      'La realización del ebó de los signos y la disciplina del estudio.',
      'La bendición de la paciencia y la perseverancia.',
    ],
    descripcion: [
      'Otura Tiyu (Otura Irete) es uno de los signos más apreciados en Ifá criollo, pues habla del cumplimiento cabal, de la buena fortuna que llega por mérito y de la protección de Orula.',
    ],
    refranes: [
      'La constancia vence la dificultad.',
      'Un paso firme vale más que mil intenciones.',
    ],
    diceIfa: [
      'Que concluya las tareas que ha iniciado; la recompensa está cerca.',
      'Cuide su salud y evite el agotamiento por exceso de preocupaciones.',
      'Agradezca a Orula y Elegguá por las puertas abiertas.',
    ],
    ewes: ['Salvia', 'Cundiamor', 'Algodón', 'Prodigiosa'],
    orishas: ['Orula', 'Elegguá', 'Oshún', 'Babalu Ayé'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, epó, oñí, cascarilla y derechos.',
    ],
    pataki: {
      titulo: 'La obra bien terminada',
      texto: [
        'Otura Tiyu se esforzó en terminar con esmero incluso el detalle más pequeño de su labor. Cuando el maestro pasó revista, su obra fue elegida ejemplo para toda la casa.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otura).',
  },
  '12-14': {
    rezo: 'Otura She baba yegue idakuda isekute obereketa oní babalawo lodafun to aban eshu ashe olofin.',
    suyere: 'Oshe be ashe to, otura she, ashe bo ashe to.',
    nace: [
      'La pérdida y recuperación del aché cuando se respeta la voluntad de Olofin.',
      'El cierre de la plegaria en el primer tablero junto a Oshe Tura.',
      'La comprensión de que las cosas buenas llegan cuando se actúa con nobleza.',
    ],
    descripcion: [
      'Otura She (Otura Oshe) es inseparable de Oshe Tura en la liturgia del ebó de tablero criollo. Mientras Oshe Tura abre y lleva el mensaje, Otura She sella y asegura que el aché permanezca y se cumpla.',
      'Habla de personas bondadosas, a veces probadas por el egoísmo ajeno, que encuentran realización y paz cuando se rodean de sinceridad y defienden su propio valor.',
    ],
    refranes: [
      'Haz bien y no mires a quién.',
      'Si vas suave, vas bien; y si vas bien, llegas lejos.',
      'La palabra justa tiene aché.',
    ],
    diceIfa: [
      'Que siga actuando con bondad, pero aprenda a poner límites sanos para que no abusen de su confianza.',
      'Un asunto de familia o de trabajo se resuelve favorablemente con paciencia y diplomacia.',
      'Atienda a Oshún y Obatalá; celebre sus logros con humildad.',
    ],
    ewes: ['Salvia', 'Romerillo', 'Botón de oro', 'Algodón'],
    orishas: ['Oshún', 'Obatalá', 'Orula', 'Elegguá', 'Olofin'],
    ebo: [
      'Ebó tradicional de tablero: tela blanca y amarilla, miel (oñí), ekú, eyá, awadó, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'El regreso del aché',
      texto: [
        'Cuentan las libretas que cuando se perdió la armonía entre el deseo y la obra, Otura She acudió humildemente ante Olofin con miel, agua clara y corazón sincero. Olofin le devolvió el sello del aché, disponiendo que desde entonces su nombre confirmara el buen término de toda ceremonia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otura).',
  },
  '12-15': {
    rezo: 'Otura Adakoy adakoy epon obatala adifafun oya, otura fun jekua.',
    suyere: 'Baba olofin, otura adakoy, ire arikú.',
    nace: [
      'El respeto supremo al ciclo de la vida y la transformación.',
      'La serenidad espiritual ante las pruebas más delicadas.',
    ],
    descripcion: [
      'Otura Adakoy (Otura Ofun) une la elevación de Otura con la profundidad de Ofun. Es un signo de gran respeto en Ifá criollo que pide humildad, pureza, atención a la salud y veneración a los ancestros.',
    ],
    refranes: [
      'Cuando se camina con respeto, se atraviesa cualquier sombra.',
      'La paciencia y la fe sostienen el alma.',
    ],
    diceIfa: [
      'Que cuide su salud, evite los excesos y vista de colores claros cuando busque serenidad.',
      'Honre a sus ancestros y mantenga su casa en orden y armonía.',
      'No se aflija antes de tiempo; las pruebas pasan cuando se enfrentan con calma.',
    ],
    ewes: ['Bledo blanco', 'Algodón', 'Salvia', 'Prodigiosa'],
    orishas: ['Oduduwa', 'Obatalá', 'Oyá', 'Egún', 'Orula'],
    ebo: [
      'Baño de calma con bledo blanco y cascarilla; atención a Egún y Obatalá.',
      'Ebó tradicional de tablero: tela blanca, algodón, ekú, eyá, awadó, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'La lámpara en el silencio',
      texto: [
        'En medio de una noche cerrada, Otura Adakoy encendió una pequeña vela blanca y mantuvo la puerta limpia. Quienes buscaban consuelo hallaron luz y paz en su umbral, comprendiendo que la serenidad vence al temor.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Otura).',
  },
  '13-0': {
    rezo: 'Irete Untelu morení olofin irete untelu bemore adifafun obatala adifafun orunmila.',
    suyere: 'Irete untelu, obatala mayekun, ire aye.',
    nace: [
      'La protección del hogar y la firmeza en el comportamiento.',
      'El respeto a la justicia y el valor de la palabra calmada.',
    ],
    descripcion: [
      'Irete Untelu (Irete Ogbe / Lobe) es un signo de enorme importancia en la tradición criolla. Une la firmeza de Irete con la luz de Ogbe.',
      'Aconseja controlar el genio, evitar malentendidos con la justicia y proteger la tranquilidad de la casa.',
    ],
    refranes: [
      'No hagas a nadie lo que no quieres que te hagan.',
      'La lengua es el azote del cuerpo cuando no se domina.',
      'El buen ejemplo educa sin gritar.',
    ],
    diceIfa: [
      'Que mantenga la compostura ante cualquier discusión y evite pleitos innecesarios.',
      'Mantenga en regla todos sus documentos y asuntos legales o laborales.',
      'Atienda a Obatalá y Elegguá; la paz regresa cuando se actúa con rectitud.',
    ],
    ewes: ['Bledo blanco', 'Cundiamor', 'Algodón', 'Prodigiosa'],
    orishas: ['Obatalá', 'Elegguá', 'Oshosi', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: tela blanca, ekú, eyá, awadó, orí, efún, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La casa en paz',
      texto: [
        'Irete Untelu aprendió que el orden empieza por la propia puerta. Al hablar con suavidad y cumplir con sus deberes, transformó un hogar inquieto en un refugio respetado por todo el barrio.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Irete).',
  },
  '13-2': {
    rezo: 'Irete Yero tinshomo olodumare orunmila lorugbo adifafun yewá adifafun egún.',
    suyere: 'Oyiki yiki otá lo mi, oyiki yiki awadó okuma.',
    nace: [
      'El respeto a los ancestros en la teja (junto a Otura Niko) y la profundidad de la ceremonia.',
      'La unión entre la mente analítica y la constancia.',
    ],
    descripcion: [
      'Irete Yero (Irete Iwori) se acompaña con Otura Niko en la atención a Egún y se asocia también a la herencia espiritual, los estudios profundos y la serenidad de espíritu.',
    ],
    refranes: [
      'Todo lo que entra en la casa con respeto trae bendición.',
      'El que mira hacia el cielo recuerda de dónde viene la luz.',
    ],
    diceIfa: [
      'Que atienda a sus ancestros y valore las enseñanzas recibidas de sus mayores.',
      'No deje que las dudas frenen un proyecto bien pensado.',
      'Cuide la salud de la cabeza, los oídos y el descanso.',
    ],
    ewes: ['Caisimón', 'Cundiamor', 'Albahaca', 'Prodigiosa'],
    orishas: ['Egún', 'Yewá', 'Oduduwa', 'Orula', 'Oshún'],
    ebo: [
      'Atención a Egún y Ebó tradicional de tablero: ekú, eyá, awadó, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'La piedra firme en el agua',
      texto: [
        'Como la piedra lisa que reposa en el lecho del río mientras el agua corre por encima, Irete Yero enseña a mantenerse firme en la fe y en los principios sin dejarse arrastrar por la confusión.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Irete).',
  },
  '13-8': {
    rezo: 'Irete Kutan orí irí adifafun inle ogere afokoyeri adifafun egún.',
    suyere: 'Inle ogere, afokoyeri, irete kutan.',
    nace: [
      'La comprensión de que todo lo que nace de la tierra vuelve a ella.',
      'El respeto al suelo que pisamos (Inle Ogere) y a la memoria ancestral.',
    ],
    descripcion: [
      'Irete Kutan (Irete Ogunda) une a Irete con Ogunda. En Ifá criollo es el signo que recuerda la humildad ante la tierra y la trascendencia de las buenas obras.',
    ],
    refranes: [
      'Lo que la tierra da, la tierra se lo vuelve a llevar.',
      'Candil de la calle, oscuridad de su casa.',
    ],
    diceIfa: [
      'Que cuide primero la armonía y el bienestar de su propia familia antes de resolver la vida ajena.',
      'Mantenga la humildad sin importar cuánto logre en la vida.',
      'Atienda a Oggún y a sus ancestros; agradezca el pan de cada día.',
    ],
    ewes: ['Aroma', 'Cundiamor', 'Perejil', 'Algarrobo'],
    orishas: ['Inle Ogere', 'Egún', 'Oggún', 'Orula', 'Babalu Ayé'],
    ebo: [
      'Ebó tradicional de tablero: tierra limpia, frutas, ekú, eyá, awadó, epó y derechos.',
    ],
    pataki: {
      titulo: 'El fruto que regresa al suelo',
      texto: [
        'Un árbol orgulloso olvidó agradecer la tierra que lo nutría. Al caer sus propias hojas en otoño, comprendió que la tierra lo alimentaba y sostenía en todo momento. En Irete Kutan, la gratitud a la raíz asegura la vida.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Irete).',
  },
  '13-12': {
    rezo: 'Irete Suka apokankola adifafun akopela adifafun orunmila.',
    suyere: 'Eyureo ewá, irete suka awo.',
    nace: [
      'La importancia del buen consejo espiritual y la prudencia en los tratos.',
      'La fortaleza para rehacer el camino con sabiduría.',
    ],
    descripcion: [
      'Irete Suka / Sukankola (Irete Otura) une a Irete con Otura. Habla de disciplina espiritual, necesidad de escuchar consejos y cuidado en las relaciones familiares y amistosas.',
    ],
    refranes: [
      'El ojo del amo engorda el caballo.',
      'Nadie puede hacer por ti el camino que te toca caminar.',
    ],
    diceIfa: [
      'Que atienda personalmente sus asuntos importantes sin delegarlo todo en terceros.',
      'Cuide la paz en su casa y escuche a quienes lo quieren bien.',
      'Busque serenidad y mantenga constancia en sus propósitos.',
    ],
    ewes: ['Salvia', 'Cundiamor', 'Albahaca', 'Algodón'],
    orishas: ['Orula', 'Oshún', 'Shangó', 'Obatalá'],
    ebo: [
      'Ebó tradicional de tablero: ekú, eyá, awadó, orí, efún, oñí y derechos.',
    ],
    pataki: {
      titulo: 'El jardín cuidado por su dueño',
      texto: [
        'Mientras el dueño dejaba su huerto en manos ajenas, la maleza crecía. Cuando regresó y cuidó cada surco personalmente, la cosecha superó todas sus expectativas.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Irete).',
  },
  '14-0': {
    rezo: 'Oshe Nilobe otolomu otolaye adifafun olofin adifafun orunmila.',
    suyere: 'Baba awá oshé nilobe, ifá ire.',
    nace: [
      'El poder del oído atento y los secretos del lenguaje.',
      'La discreción y la superación de las murmuraciones.',
    ],
    descripcion: [
      'Oshe Nilobe (Oshe Ogbe) combina la dulzura de Oshe con la luz de Ogbe. Es un signo de inteligencia sutil, creatividad y éxito cuando se evita hablar de más y se mantiene la claridad.',
    ],
    refranes: [
      'Nadie sabe el bien que tiene hasta que lo pierde.',
      'Para sentenciar un juicio hay que oír las dos partes.',
      'En el silencio crece la buena idea.',
    ],
    diceIfa: [
      'Que valore a las personas y bendiciones que hoy tiene a su lado.',
      'No juzgue por una sola versión; escuche siempre ambas partes.',
      'Cuide los oídos, la sangre y la garganta; atienda a Oshún.',
    ],
    ewes: ['Romerillo', 'Botón de oro', 'Algodón', 'Prodigiosa'],
    orishas: ['Oshún', 'Obatalá', 'Orula', 'Elegguá'],
    ebo: [
      'Ebó tradicional de tablero: tela amarilla y blanca, miel, ekú, eyá, awadó y derechos.',
    ],
    pataki: {
      titulo: 'El valor de las dos campanas',
      texto: [
        'Un juez justo jamás dictaba sentencia después de oír solo la primera campana. Al escuchar ambas con calma bajo Oshe Nilobe, la verdad brilló y todos quedaron en paz.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oshe).',
  },
  '14-2': {
    rezo: 'Oshe Paure shilekonfebó olorun shilekonfebó inle mokue ayé adifafun olofin.',
    suyere: 'Ewá yeni olorun, shilekonfebó olorun.',
    nace: [
      'La apertura de las puertas del cielo (shilekonfebó olorun) mediante la oración y la generosidad.',
      'La riqueza espiritual que precede a la prosperidad material.',
      'El respeto y la devoción en el canto y la liturgia.',
    ],
    descripcion: [
      'Oshe Paure (Oshe Iwori) es uno de los signos más hermosos y reverenciados del Ifá criollo, pues en él se abren las puertas del cielo para recibir las plegarias del mundo.',
      'Anuncia protección divina, inteligencia y fortuna cuando la persona mantiene la fe, la humildad y la generosidad hacia los demás.',
    ],
    refranes: [
      'El que tiene buen corazón encuentra abiertas las puertas del cielo.',
      'El dinero entra en la casa donde hay alegría y agradecimiento.',
      'La sabiduría es el mayor tesoro del hombre.',
    ],
    diceIfa: [
      'Que eleve sus pensamientos con gratitud; una gran bendición está en camino.',
      'Sea generoso con lo que sabe y con lo que tiene, sin caer en el orgullo.',
      'Atienda a Oshún, Obatalá y Orula con alegría y devoción.',
    ],
    ewes: ['Clavel', 'Botón de oro', 'Caisimón', 'Girasol'],
    orishas: ['Oshún', 'Olorun', 'Olofin', 'Shangó', 'Orula'],
    ebo: [
      'Ofrenda de flores frescas, miel y velas a Oshún y Obatalá.',
      'Ebó tradicional de tablero: cinco monedas, tela amarilla, ekú, eyá, awadó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'Las puertas abiertas del amanecer',
      texto: [
        'Oshe Paure elevó un canto limpio de agradecimiento antes de pedir nada para sí. Al escucharlo, Olofin abrió las puertas del cielo y dejó caer bendiciones de salud, paz y sustento sobre toda la tierra.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oshe).',
  },
  '14-12': {
    rezo: 'Oshe Tura eshu awá tete, oshe tura asekonsé moloná adifafun iyami osoronga adifafun orunmila.',
    suyere: 'Aurelá aureleó, aurelá aureleó, adifafun umbatolosi ilé yekú.',
    nace: [
      'El mensajero supremo del aché: el primer signo que se traza en el ebó de tablero para llevar la ofrenda ante Olofin.',
      'El arte de la adivinación eficaz y la respuesta favorable de las plegarias.',
      'El poder del perdón, la inclusión y la palabra que convence.',
    ],
    descripcion: [
      'Oshe Tura (Oshe Otura) ocupa un sitio de honor absoluto en el Ifá criollo afrocubano. Ningún ebó de tablero se realiza sin marcarlo a la derecha, pues él es el hijo de Oshún y Orula encargado de subir la súplica hasta el cielo y regresar con la bendición.',
      'Anuncia gracia, inteligencia, liderazgo, prosperidad y don de la palabra. Aconseja no excluir ni menospreciar a nadie, respetar a las madres y mujeres mayores, y cuidar la humildad cuando llega el éxito.',
      'Sus ocho conchas —I-0-I-0 en la pata derecha (Oshe) y I-0-I-I en la pata izquierda (Otura)— son el punto de partida más simbólico para iniciar la lectura y el estudio de Ifá.',
    ],
    refranes: [
      'Donde su cabeza lo lleve, allí estará su suerte si lleva aché.',
      'El que tiene el aché de la palabra abre todos los caminos.',
      'Gato con guantes no caza; actúa con sinceridad y empeño.',
      'La lluvia vuelve a la tierra cuando se respeta a la madre.',
    ],
    diceIfa: [
      'Que usted posee un don especial para comunicar, reconciliar y abrir caminos donde otros ven muros.',
      'Nunca subestime a nadie por su apariencia o edad; quien menos imagina puede traer la solución.',
      'Honre a su madre, a Oshún y a las mujeres mayores de su familia.',
      'Cuide la sangre, el descanso y mantenga la calma frente a la envidia.',
      'Es un excelente momento para iniciar un proyecto, pedir consejo y agradecer lo recibido.',
    ],
    ewes: ['Romerillo', 'Botón de oro', 'Salvia', 'Prodigiosa', 'Hierba niña'],
    orishas: ['Oshún', 'Eshu / Elegguá', 'Orula', 'Olofin', 'Shangó'],
    prohibiciones: [
      'No despreciar a los más jóvenes ni excluir a la familia de las alegrías.',
      'No olvidar agradecer al concluir una meta.',
    ],
    ebo: [
      'Ofrenda dulce a Oshún con miel (oñí), cinco flores amarillas y vela.',
      'Ebó tradicional de tablero: abierto con Oshe Tura, ekú, eyá, awadó, epó, oñí, cascarilla, tela amarilla y blanca y derechos.',
    ],
    pataki: {
      titulo: 'El niño que llevó el ebó hasta Olofin',
      texto: [
        'Al principio del mundo, los dieciséis Meyi bajaron a la tierra y olvidaron incluir a Oshún en sus consejos. Aunque preparaban grandes ofrendas, la lluvia no caía y las plegarias se quedaban detenidas a mitad del camino.',
        'Cuando acudieron a Orula y pidieron disculpas a Oshún, ella les presentó a su hijo pequeño, Oshe Tura. Solo él supo cruzar las puertas del cielo con dulzura y respeto, presentando el ebó directamente ante Olofin. Al instante regresó la lluvia y reverdecieron los campos.',
        'Desde aquel día, Olofin decretó que ningún ebó ni petición tendría respuesta completa si no era abierto e invocado en primer lugar por Oshe Tura.',
      ],
    },
    fuente: 'Tratado Enciclopédico de Ifá Criollo (Omoluos de Oshe).',
  },
  '14-13': {
    rezo: 'Oshe Bile boroboro mofá irete mokure irete yama yamasa adifafun bemi lola.',
    suyere: 'Sotuto taraweyeye, sotuto taraweyeye, baba dogun baba doma.',
    nace: [
      'El secreto y el rezo del oráculo del coco (Obi Omi Tutu).',
      'El saludo sagrado a las cuatro piedras y al agua fresca antes de consultar el coco.',
      'La importancia de la verdad, la humildad y no despreciar a los ancianos.',
    ],
    descripcion: [
      'Oshe Bile (Oshe Irete) es el signo fundamental del Obi (coco) en la tradición criolla afrocubana. Su rezo acompaña la consulta con cuatro pedazos de coco y agua fresca para pedir licencia y claridad.',
      'Enseña la importancia de la humildad, de la propiedad bien cuidada y del respeto hacia el consejo de los mayores.',
    ],
    refranes: [
      'Cuando se elige bien el camino, se llega seguro.',
      'La lengua y el corazón deben caminar juntos.',
      'Quien pregunta con respeto siempre recibe respuesta clara.',
    ],
    diceIfa: [
      'Que antes de tomar una decisión importante, consulte con calma y no actúe por capricho.',
      'Cuide su casa, sus documentos y la relación con sus mayores.',
      'La humildad le abrirá puertas que el orgullo mantiene cerradas.',
    ],
    ewes: ['Coco (obi)', 'Romerillo', 'Botón de oro', 'Prodigiosa'],
    orishas: ['Orula', 'Oshún', 'Obatalá', 'Elegguá', 'Inle'],
    ebo: [
      'Dar coco (Obi Omi Tutu) con agua fresca, cascarilla y respeto a los guerreros o a la bóveda.',
      'Ebó tradicional de tablero: cuatro pedazos de coco, jícara de agua, ekú, eyá, awadó, oñí y derechos.',
    ],
    pataki: {
      titulo: 'La herencia del coco (Adiato)',
      texto: [
        'Cuentan que un padre justo dejó sus tierras a sus hijos y enseñó a Adiato el respeto por el coco y el agua fresca. Cuando surgió una disputa, Adiato no peleó con gritos: arrojó el coco con humildad invocando a los testigos del cielo, y la verdad le fue confirmada con claridad.',
        'Desde entonces se reza Oshe Bile cada vez que se consulta el Obi Omi Tutu.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oshe).',
  },
  '15-0': {
    rezo: 'Ofun Nalbe ayere yorde ofun nalbe adifafun obatala adifafun orunmila.',
    suyere: 'Ofun nalbe, baba jekua, ire arikú.',
    nace: [
      'La necesidad de la moderación, la serenidad y el cuidado de la cabeza.',
      'El respeto profundo a los mayores y a las reglas del hogar.',
    ],
    descripcion: [
      'Ofun Nalbe (Ofun Ogbe) invierte a Ogbe Fun: la pata derecha es Ofun y la izquierda es Ogbe. Combina la pureza y cautela de Oragun con la luz plena de Ogbe.',
      'Aconseja obediencia, calma y cuidado con los impulsos y la salud estomacal.',
    ],
    refranes: [
      'La desobediencia pierde al que tenía todo para ganar.',
      'Con paciencia y buena letra se aclara cualquier asunto.',
    ],
    diceIfa: [
      'Que evite la terquedad y escuche el consejo de su familia o mayores.',
      'Cuide su alimentación, la vista y el descanso.',
      'Vista de claro y mantenga la calma en el trato diario.',
    ],
    ewes: ['Bledo blanco', 'Algodón', 'Prodigiosa', 'Sauce'],
    orishas: ['Obatalá', 'Oduduwa', 'Orula', 'Oshún'],
    ebo: [
      'Ebó tradicional de tablero: tela blanca, algodón, cascarilla, ekú, eyá, awadó y derechos.',
    ],
    pataki: {
      titulo: 'El vaso de agua clara',
      texto: [
        'Obatalá pidió a Ofun Nalbe que cruzara el patio sin derramar una gota de agua. Cuando corrió, derramó la mitad; cuando caminó despacio y atento, llegó intacto. Así enseña este signo el valor de la serenidad.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ofun).',
  },
  '15-12': {
    rezo: 'Ofun Tempola ifá oyú ení adifafun obatala adifafun orunmila.',
    suyere: 'Ofun tempola, obatala mayekun, ifá ire.',
    nace: [
      'La prudencia en el hablar y la claridad espiritual.',
      'La protección frente a los malos entendidos y la prisa.',
    ],
    descripcion: [
      'Ofun Tempola (Ofun Otura) une a Ofun con Otura. Es un signo muy espiritual que invita a la quietud, al respeto y a pensar dos veces antes de hablar o actuar.',
    ],
    refranes: [
      'Cabeza verde y cabeza hueca no entienden hasta que maduran.',
      'Lo que hoy parece confuso, mañana brilla con claridad.',
    ],
    diceIfa: [
      'Que cuide sus palabras y no prometa en medio de la emoción.',
      'Dedique tiempo a la paz interior y al orden de su casa.',
      'Atienda a Obatalá y Olorun agradeciendo cada día.',
    ],
    ewes: ['Salvia', 'Bledo blanco', 'Algodón', 'Lirio blanco'],
    orishas: ['Obatalá', 'Olorun', 'Oduduwa', 'Orula'],
    ebo: [
      'Ebó tradicional de tablero: tela blanca, agua fresca, ekú, eyá, awadó, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'La palabra pensada',
      texto: [
        'En Ofun Tempola, el sabio guardó silencio durante tres lunas antes de responder una ofensa. Al cuarto día, quien lo había ofendido pidió disculpas por sí mismo, reconociendo la grandeza de su calma.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ofun).',
  },
  '15-14': {
    rezo: 'Ofun She adifafun iya, adifafun orunmila, ofun shewe adifafun oshún.',
    suyere: 'Ofun shewe, ifá ire, oshún mayekun.',
    nace: [
      'La oratoria elegante, el vestido limpio y la victoria con dignidad.',
      'El equilibrio entre la pureza de Ofun y la dulzura de Oshe.',
    ],
    descripcion: [
      'Ofun She (Ofun Oshe) cierra la gran tabla de los 256 Odus como el último de los 240 Omoluos. Reúne la serenidad de Oragun con la gracia de Oshún.',
      'Habla de personas queridas, elegantes y prudentes que vencen las pruebas mediante la educación, la constancia y la fe.',
    ],
    refranes: [
      'El muerto lo aparta el santo; la luz vence a la sombra.',
      'Si los hombres escucharan el consejo de la madre, errarían menos.',
      'La buena educación abre más puertas que la fuerza.',
    ],
    diceIfa: [
      'Que mantenga su buena presencia, su limpieza y su trato amable.',
      'Escuche a su madre o a las mujeres mayores de su entorno.',
      'Llega una etapa de estabilidad y alegría; cuide la sangre y el descanso.',
    ],
    ewes: ['Botón de oro', 'Bledo blanco', 'Romerillo', 'Algodón'],
    orishas: ['Oshún', 'Obatalá', 'Orula', 'Oduduwa', 'Egún'],
    ebo: [
      'Ofrenda de flores blancas y amarillas, miel y cascarilla.',
      'Ebó tradicional de tablero: ekú, eyá, awadó, orí, efún, oñí y derechos.',
    ],
    pataki: {
      titulo: 'El cierre con honra',
      texto: [
        'Siendo el último en llegar a la gran sala de los 256 signos, Ofun She no se apuró ni empujó a nadie. Entró limpio, sonriente y con flores en las manos. Olofin lo bendijo diciendo que quien cierra el ciclo con gracia asegura el buen inicio del siguiente.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ofun).',
  },
};
