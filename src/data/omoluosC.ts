import { OduTreatise } from '../types';

/**
 * Clave con formato `${rightIndex}-${leftIndex}` (0 = Eyiogbe ... 15 = Ofun).
 * Tercera parte: Omoluos esenciales adicionales de Ogbe, Oyekun e Iwori.
 */
export const OMOLUOS_TREATISES_C: Record<string, OduTreatise> = {
  '0-3': {
    rezo: 'Ogbe Di kaka ogbe di lele adifafun obatalá, adifafun oshún, orunmila lorugbó.',
    suyere: 'Ogbe di kaka, ogbe di lele, orunmila unlo ire.',
    nace: [
      'La sabiduría que sabe callar en el momento justo para evitar un daño.',
      'El cuidado de los secretos de la casa y del corazón.',
      'La importancia de sostener la palabra dada frente a los mayores.',
    ],
    descripcion: [
      'Ogbe Di une la luz frontal de Baba Eyiogbe con la profundidad reservada de Odi. Habla de inteligencia aguda, intuición despierta y gran capacidad para resolver asuntos delicados con serenidad.',
      'Recomienda cuidar las confidencias, vigilar a quién se le abre la puerta del hogar y atender con respeto la salud y el equilibrio emocional.',
    ],
    refranes: [
      'El que debe y paga queda franco.',
      'No hay peor ciego que el que no quiere ver.',
      'La sabiduría está repartida entre todos.',
    ],
    diceIfa: [
      'No cuente sus planes antes de concretarlos; el silencio es su mejor resguardo.',
      'Cumpla sus compromisos pendientes y salde cualquier deuda moral o material.',
      'Atienda su intuición cuando algo no le dé confianza y busque consejo con calma.',
    ],
    ewes: ['Ewe tete', 'Algodón', 'Prodigiosa', 'Malva blanca'],
    orishas: ['Orula', 'Obatalá', 'Oshún', 'Elegguá', 'Olokun'],
    ebo: [
      'Limpieza y atención a Elegguá y Obatalá con frutas frescas.',
      'Ebó tradicional de estudio con ekú, eyá, awadó, orí, efún y derechos.',
    ],
    pataki: {
      titulo: 'El valor del secreto guardado',
      texto: [
        'Cierta vez, tres aprendices recibieron el encargo de custodiar una tinaja sellada antes de cruzar el monte. Dos de ellos hablaron de su contenido en la plaza para presumir de importantes, y en el camino fueron emboscados.',
        'Ogbe Di caminó sin revelar lo que llevaba, escuchó con atención y llegó intacto ante Obatalá. Desde entonces enseña que el silencio prudente protege lo valioso.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-5': {
    rezo: 'Ogbe Wale adifafun adiekun, maferefún ojuani, maferefún shangó y elegguá.',
    suyere: 'Ogbe wale ire, ojuani ire, ifá alafia.',
    nace: [
      'La constancia para construir el bienestar sin esperar favores gratuitos.',
      'La gratitud hacia quienes tendieron la mano en momentos difíciles.',
      'La capacidad de distinguir la amistad leal de la conveniencia.',
    ],
    descripcion: [
      'Ogbe Wale (Ogbe Ojuani) combina la apertura de Eyiogbe con el carácter firme y justiciero de Ojuani. Es un signo de personas trabajadoras que aprenden a no depender de promesas vacías.',
      'Indica que el esfuerzo propio y el agradecimiento sincero abren caminos estables y evitan disgustos por malentendidos.',
    ],
    refranes: [
      'Usted es candil de la calle y oscuridad de su casa.',
      'El agradecimiento abre la puerta que la queja cierra.',
      'A cada cual le llega su turno si sabe esperar.',
    ],
    diceIfa: [
      'Cuide primero la armonía de su propia casa antes de resolver la de los demás.',
      'Sea agradecido con quien lo ayudó y evite discusiones por orgullo.',
      'Organice sus finanzas y no se fíe de ganancias fáciles.',
    ],
    ewes: ['Atiponlá', 'Escoba amarga', 'Verdolaga', 'Albahaca'],
    orishas: ['Elegguá', 'Shangó', 'Oggún', 'Obatalá', 'Orula'],
    ebo: [
      'Atención a Elegguá con fruta fresca y vela blanca.',
      'Ebó tradicional de tablero para firmeza de casa y caminos.',
    ],
    pataki: {
      titulo: 'La lámpara que alumbraba afuera',
      texto: [
        'Ogbe Wale pasaba las noches llevando su farol para guiar a los vecinos por el sendero, mientras dejaba su propia mesa a oscuras. Cuando llegó una tormenta, su familia no encontraba dónde resguardarse.',
        'Orula le aconsejó compartir primero la luz con los suyos y luego salir a ayudar. Al ordenar su hogar, el respeto y la paz regresaron a su puerta.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-6': {
    rezo: 'Ogbe Bara bi obara tere adifafun sese, maferefún shangó y obatalá.',
    suyere: 'Ishonshon abe, odara kolori, ogbe bara ire.',
    nace: [
      'La transformación de la escasez en prosperidad mediante la palabra clara.',
      'La disciplina para no despilfarrar lo que costó esfuerzo conseguir.',
      'La prudencia frente a los halagos exagerados.',
    ],
    descripcion: [
      'Ogbe Bara reúne la luz de Ogbe con el verbo fértil y la expansión de Obara. Habla de personas carismáticas, creativas y de palabra persuasiva, llamadas a administrar bien su talento.',
      'Advierte sobre la tentación de hablar más de la cuenta o gastar antes de haber asegurado el fruto del trabajo.',
    ],
    refranes: [
      'El que mucho abarca poco aprieta.',
      'Las grandes cosas no se hacen en un solo día.',
      'Rey muerto, rey puesto; sepa cuidar su lugar.',
    ],
    diceIfa: [
      'No prometa lo que todavía no tiene seguro; cumpla paso a paso.',
      'Cuide su economía y ahorre para los tiempos quietos.',
      'Hable con sinceridad; la verdad sostenida vale más que la exageración.',
    ],
    ewes: ['Calabaza', 'Malvaté', 'Albahaca', 'Prodigiosa'],
    orishas: ['Shangó', 'Orula', 'Oshún', 'Obatalá', 'Elegguá'],
    ebo: [
      'Ofrenda sencilla de frutas y calabaza con fines de estudio.',
      'Ebó tradicional de tablero para ordenar el camino económico.',
    ],
    pataki: {
      titulo: 'Las palabras y el granero',
      texto: [
        'En tiempos de cosecha, Ogbe Bara se entretuvo contando en la plaza lo enorme que sería su riqueza antes de recoger el grano. Otros se adelantaron y la lluvia echó a perder parte del campo.',
        'Aprendió entonces a trabajar primero en silencio, guardar la semilla y celebrar solo cuando el fruto estuviera seguro en casa.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-7': {
    rezo: 'Ogbe Kana lordafun obatalá, maferefún elegbara, ogbe kana ire orunmila.',
    suyere: 'Ogbe kana ogbe ire, ebó la nire.',
    nace: [
      'La valentía de sostener la verdad aunque muchos duden al principio.',
      'La atención al fuego, los enojos repentinos y las palabras impulsivas.',
      'El respeto a las señales de cambio que avisan antes de la tormenta.',
    ],
    descripcion: [
      'Ogbe Kana une la claridad de Eyiogbe con la fuerza volcánica y anunciadora de Okana. Es un signo de inicios intensos, carácter decidido y protección cuando se obra con rectitud.',
      'Aconseja frenar la cólera, escuchar con atención antes de responder y mantener la calma frente a provocaciones.',
    ],
    refranes: [
      'El hombre desaprueba lo que no puede hacer.',
      'La montaña se cree muy grande, pero el agua la va gastando.',
      'No deje que el enojo decida por su cabeza.',
    ],
    diceIfa: [
      'Evite discusiones estériles y cuide sus nervios y su descanso.',
      'No subestime un problema pequeño; atiéndalo mientras sea sencillo.',
      'Confíe en su capacidad y no se detenga ante la crítica injusta.',
    ],
    ewes: ['Salvia', 'Paraíso', 'Vencedor', 'Algodón'],
    orishas: ['Elegguá', 'Shangó', 'Oyá', 'Obatalá', 'Orula'],
    ebo: [
      'Agua fresca en la puerta y atención a Elegguá y Egún.',
      'Ebó tradicional de tablero para calmar la tensión del camino.',
    ],
    pataki: {
      titulo: 'El río tranquilo y la piedra dura',
      texto: [
        'Una gran piedra cerró el paso del arroyo y se burló del agua porque parecía débil. Ogbe Kana no quiso chocar con furia; fluyó con constancia y buscó consejo.',
        'Con el tiempo, el agua constante rodeó y pulió la piedra hasta abrir paso. Así recuerda este signo que la firmeza tranquila vence a la impaciencia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-9': {
    rezo: 'Ogbe Sa yeyé matero afefe salú ayé, maferefún shangó, maferefún orunmila.',
    suyere: 'Abonsa aboniya, ogbe sa ire o.',
    nace: [
      'La astucia para esquivar trampas y traiciones mediante la observación.',
      'La hermandad genuina y el valor de la palabra cumplida entre amigos.',
      'El respeto a la fuerza del viento y a los cambios súbitos.',
    ],
    descripcion: [
      'Ogbe Sa une el mando sereno de Eyiogbe con el movimiento rápido e intuitivo de Osa. Habla de mentes despiertas, espíritu independiente y viajes o cambios que abren nuevas etapas.',
      'Pide prudencia con las sociedades, revisión de papeles y evitar conflictos donde la prisa pueda nublar el juicio.',
    ],
    refranes: [
      'Se hace el bobo para bien y con eso asegura su cabeza.',
      'Árbol que nace torcido, jamás su tronco endereza.',
      'El viento avisa antes de mover las hojas.',
    ],
    diceIfa: [
      'Revise bien cualquier acuerdo o contrato antes de comprometerse.',
      'No confíe en quienes cambian de discurso según la conveniencia.',
      'Cuide su cabeza, su sueño y mantenga buena relación con su familia.',
    ],
    ewes: ['Atiponlá', 'Ceiba', 'Albahaca', 'Vencedor'],
    orishas: ['Shangó', 'Oyá', 'Obatalá', 'Orula', 'Elegguá'],
    ebo: [
      'Rogación sencilla de estudio y atención a Oyá y Obatalá.',
      'Ebó tradicional de tablero para claridad en viajes y negocios.',
    ],
    pataki: {
      titulo: 'El mensajero que leyó el viento',
      texto: [
        'Cuando todos se preparaban para una fiesta en la colina, Ogbe Sa notó cómo las aves volaban bajo y el viento cambiaba de aroma. Prefirió asegurar primero el techo y guardar el grano.',
        'La ráfaga sorprendió a los confiados, pero la casa de Ogbe Sa resistió intacta. La inteligencia verdadera observa lo que otros pasan por alto.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-10': {
    rezo: 'Ogbe Ka lashe adifafun ashe, maferefún orunmila, maferefún oggún y obatalá.',
    suyere: 'Ogbe ka lashe o, ire orunmila.',
    nace: [
      'El cuidado frente a las falsas acusaciones y los malos entendidos.',
      'La importancia de actuar con transparencia para dormir en paz.',
      'La prudencia para apartarse de negocios turbios.',
    ],
    descripcion: [
      'Ogbe Ka mezcla la luz de Ogbe con la cautela aguda de Ika. Es un signo que enseña a proteger la reputación, elegir bien las compañías y no dejarse envolver en líos ajenos.',
      'Cuando la persona procede con honradez y orden, sale airosa de cualquier prueba y fortalece su prestigio.',
    ],
    refranes: [
      'Para sentenciar un juicio hay que oír las dos partes.',
      'El que tiene buen nombre lleva su mejor defensa.',
      'El agua clara deja ver hasta el fondo.',
    ],
    diceIfa: [
      'Aléjese de chismes y de personas conflictivas.',
      'No firme nada sin leerlo y conserve constancia de sus acuerdos.',
      'Cuide su salud digestiva y evite guardar rencores.',
    ],
    ewes: ['Rompesaragüey', 'Albahaca', 'Algodón', 'Vencedor'],
    orishas: ['Orula', 'Oggún', 'Obatalá', 'Elegguá', 'Oshún'],
    ebo: [
      'Baño de yerbas frescas con fines de estudio y limpieza del hogar.',
      'Ebó tradicional de tablero para alejar malentendidos.',
    ],
    pataki: {
      titulo: 'El peso de las dos campanas',
      texto: [
        'En un pueblo juzgaron apresuradamente a un artesano por un rumor escuchado en el mercado. Ogbe Ka pidió revisar las cuentas y escuchar también al acusado antes de decidir.',
        'La verdad apareció enseguida y la justicia quedó limpia. El signo enseña a no precipitarse ni juzgar solo por apariencia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-11': {
    rezo: 'Ogbe Tumako kuku yeye adifafun obatalá, maferefún oshún y elegguá.',
    suyere: 'Ogbe tumako o, ifá odara ire.',
    nace: [
      'La protección a los niños y el respeto a la familia.',
      'La humildad para reconocer un error y enmendarlo a tiempo.',
      'La importancia de refrescar el carácter antes de actuar.',
    ],
    descripcion: [
      'Ogbe Tumako (Ogbe Otrupon) une la claridad de Eyiogbe con la firmeza ancestral de Otrupon. Habla de personas protectoras, de gran corazón, que deben cuidar no endurecerse ante las decepciones.',
      'Recuerda la responsabilidad de educar con buen ejemplo y atender con ternura a los hijos y a los mayores.',
    ],
    refranes: [
      'Quien pisa su sombra pisa su propia fuerza.',
      'El buen ejemplo educa más que el regaño.',
      'Más vale prevenir con calma que lamentar con prisa.',
    ],
    diceIfa: [
      'Cuide la salud y la educación de los niños o jóvenes cercanos.',
      'No deje que las presiones diarias endurezcan su trato en casa.',
      'Escuche consejos de mayores antes de tomar una decisión importante.',
    ],
    ewes: ['Bledo blanco', 'Algodón', 'Prodigiosa', 'Malva blanca'],
    orishas: ['Obatalá', 'Elegguá', 'Orula', 'Yemayá', 'Oshún'],
    ebo: [
      'Atención a Obatalá con frutas blancas y vela en el hogar.',
      'Ebó tradicional de tablero para paz familiar.',
    ],
    pataki: {
      titulo: 'El árbol que cuidó sus retoños',
      texto: [
        'Durante un verano seco, una ceiba joven quiso crecer tan rápido que olvidó proteger sus raíces y las ramas bajas. Ogbe Tumako le mostró cómo refrescar la tierra y dar sombra a los brotes pequeños.',
        'Cuando llegaron los vientos fuertes, las raíces firmes sostuvieron a todo el bosque. Así enseña este signo el valor de proteger a la familia.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '0-14': {
    rezo: 'Ogbe She kanton obatalá, maferefún oshún, orunmila lorugbó.',
    suyere: 'Ogbe she ire oshún, ogbe she ire orula.',
    nace: [
      'La perseverancia frente a las pruebas y la dulzura en el trato.',
      'La importancia de cuidar la salud y no cargar culpas ajenas.',
      'La recompensa que llega a quien no pierde la fe en su trabajo.',
    ],
    descripcion: [
      'Ogbe She une el liderazgo luminoso de Eyiogbe con la constancia y la dulzura de Oshe. Habla de personas sensibles, artísticas y perseverantes, que triunfan cuando confían en su talento.',
      'Aconseja mantener el orden en las cuentas, honrar las promesas y evitar que la envidia apague la alegría.',
    ],
    refranes: [
      'El que tiene calma vence al impaciente.',
      'La miel no se pudre, pero atrae a los curiosos.',
      'Quien persevera en el bien termina venciendo.',
    ],
    diceIfa: [
      'No se desanime si un proyecto tarda; va madurando a su favor.',
      'Cuide su salud física y dedique tiempo al descanso mental.',
      'Agradezca las bendiciones pequeñas antes de pedir las grandes.',
    ],
    ewes: ['Botón de oro', 'Helecho', 'Albahaca', 'Algodón'],
    orishas: ['Oshún', 'Obatalá', 'Orula', 'Elegguá', 'Yemayá'],
    ebo: [
      'Atención a Oshún con miel y flores amarillas con fines de estudio.',
      'Ebó tradicional de tablero para constancia y bienestar.',
    ],
    pataki: {
      titulo: 'La gota paciente',
      texto: [
        'Todos los días caía una gota de agua dulce sobre una roca seca en el patio de Ogbe She. Los vecinos se reían pensando que nunca lograría cambiarla.',
        'Al cabo de los meses, la paciencia de la gota abrió un pequeño cuenco donde brotó agua fresca. Así triunfa quien sostiene el bien sin rendirse.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Ogbe).',
  },
  '1-2': {
    rezo: 'Oyekun Piti adifafun obatalá, maferefún orunmila, maferefún egún.',
    suyere: 'Oyekun piti ire, egún odara.',
    nace: [
      'La prudencia para observar en silencio antes de hablar.',
      'La fidelidad hacia los compromisos familiares y ancestrales.',
      'La protección contra los engaños disfrazados de halagos.',
    ],
    descripcion: [
      'Oyekun Piti (Oyekun Iwori) une la profundidad ancestral de Oyekun con la mirada analítica de Iwori. Favorece la reflexión, el estudio paciente y la capacidad de ver más allá de las apariencias.',
      'Aconseja cuidar la memoria de los mayores, evitar discusiones en la calle y no actuar por chismes.',
    ],
    refranes: [
      'Más vale saber esperar que correr sin rumbo.',
      'Quien mira dos veces no tropieza en la misma piedra.',
      'El respeto a los mayores protege el futuro.',
    ],
    diceIfa: [
      'Analice los hechos con calma antes de confiar en una propuesta.',
      'Atienda a sus ancestros con luz y respeto.',
      'Evite meterse en problemas ajenos que puedan salpicarle.',
    ],
    ewes: ['Algarrobo', 'Paraíso', 'Salvia', 'Vencedor'],
    orishas: ['Egún', 'Orula', 'Obatalá', 'Oggún', 'Elegguá'],
    ebo: [
      'Vela blanca y agua fresca dedicada a la memoria familiar.',
      'Ebó tradicional de estudio con ekú, eyá, awadó y derechos.',
    ],
    pataki: {
      titulo: 'El caminante de ojos atentos',
      texto: [
        'Al cruzar un camino oscuro, varios viajeros se dejaron guiar por una voz llamativa que venía de la maleza. Oyekun Piti prefirió detenerse, observar las huellas en el suelo y encender su lámpara.',
        'Descubrió el barranco a tiempo y guió a los suyos por la vereda firme. Así recuerda este Odu que la prudencia salva.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '1-3': {
    rezo: 'Oyekun Di orunmila adifafun alara, maferefún yemayá y egún.',
    suyere: 'Oyekun di ire, yemayá odara.',
    nace: [
      'La discreción en los asuntos íntimos y familiares.',
      'La necesidad de atender los sueños y mensajes de reflexión.',
      'El orden para no dejar cabos sueltos en el pasado.',
    ],
    descripcion: [
      'Oyekun Di combina la seriedad de Oyekun con el fondo profundo y secreto de Odi. Señala intuición muy desarrollada y la importancia de cerrar capítulos antiguos con paz.',
      'Advierte contra la melancolía excesiva y pide buscar claridad hablando con personas sabias y de confianza.',
    ],
    refranes: [
      'No diga todo lo que sabe ni gaste todo lo que tiene.',
      'El mundo está malo, pero la cabeza recta lo corrige.',
      'Las aguas quietas esconden hondura.',
    ],
    diceIfa: [
      'Guarde reserva sobre sus planes y asuntos privados.',
      'No permita que la tristeza del pasado frene su presente.',
      'Cuide su salud intestinal y su descanso nocturno.',
    ],
    ewes: ['Mar pacífico', 'Algarrobo', 'Atiponlá', 'Albahaca'],
    orishas: ['Egún', 'Yemayá', 'Olokun', 'Orula', 'Obatalá'],
    ebo: [
      'Atención a Egún y limpieza sencilla de la casa con agua fresca.',
      'Ebó tradicional de tablero para tranquilidad espiritual.',
    ],
    pataki: {
      titulo: 'La llave en el fondo del pozo',
      texto: [
        'Oyekun Di había perdido la calma buscando respuestas en todas las plazas. Una noche entendió que la respuesta no estaba afuera, sino en cerrar las deudas de su propia memoria.',
        'Al pedir perdón y ordenar su casa, recuperó la claridad que buscaba. El signo enseña que la paz empieza por dentro.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '1-4': {
    rezo: 'Oyekun Biroso adifafun olokun, maferefún shangó y egún.',
    suyere: 'Oyekun biroso ire, ifá alafia.',
    nace: [
      'La claridad para descubrir la verdad entre las dudas.',
      'La vigilancia de la vista, la salud y los descansos.',
      'El valor de la serenidad ante noticias inesperadas.',
    ],
    descripcion: [
      'Oyekun Biroso (Oyekun Iroso) junta la noche sabia de Oyekun con la brasa vigilante de Iroso. Habla de revelaciones importantes, verdades que salen a la luz y necesidad de mantenerse sereno.',
      'Enseña a mirar bien antes de avanzar y a no dejarse intimidar por los rumores.',
    ],
    refranes: [
      'Tenga siempre buena vista para no caer en la trampa.',
      'La noche no dura siempre; al final despunta el alba.',
      'Quien camina con luz no teme al camino.',
    ],
    diceIfa: [
      'No actúe por rumores; compruebe siempre las cosas por sí mismo.',
      'Cuide sus ojos y su presión evitando disgustos fuertes.',
      'Atienda sus deberes con calma y con orden.',
    ],
    ewes: ['Corojo', 'Algarrobo', 'Ewe tete', 'Salvia'],
    orishas: ['Shangó', 'Orula', 'Egún', 'Olokun', 'Elegguá'],
    ebo: [
      'Ofrenda de luz y atención a Egún y Shangó en estudio.',
      'Ebó tradicional de tablero para claridad y salud.',
    ],
    pataki: {
      titulo: 'La brasa que encendió el camino',
      texto: [
        'Durante una vigilia larga, todos creían que la oscuridad no iba a terminar. Oyekun Biroso conservó con cuidado una pequeña brasa bajo las cenizas.',
        'Cuando llegó el alba, esa brasa encendió el fuego del pueblo entero. Este signo recuerda cuidar siempre la esperanza y la lucidez.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '1-7': {
    rezo: 'Oyekun Foloko Kana adifafun elegguá, maferefún egún y orunmila.',
    suyere: 'Oyekun kana ire, ifá odara.',
    nace: [
      'La necesidad de evitar la obstinación y escuchar las advertencias.',
      'El cuidado frente a discusiones familiares o de vecindad.',
      'La capacidad de cambiar de rumbo a tiempo para salvar el bienestar.',
    ],
    descripcion: [
      'Oyekun Foloko Kana une la cautela de Oyekun con la fuerza súbita de Okana. Advierte que ignorar las señales claras trae contratiempos innecesarios, mientras que escuchar a tiempo evita tropiezos.',
      'Invita a la humildad, a la prudencia en el hablar y a atender la armonía del hogar.',
    ],
    refranes: [
      'La suerte y la desgracia caminan juntas si no hay juicio.',
      'Oído que escucha consejo llega a viejo.',
      'Un paso atrás a tiempo vale más que una caída.',
    ],
    diceIfa: [
      'Escuche a quienes le advierten con cariño; no se encierre en la terquedad.',
      'Evite pleitos en la vía pública y cuide sus palabras.',
      'Mantenga la casa limpia, fresca y en paz.',
    ],
    ewes: ['Paraíso', 'Algarrobo', 'Vencedor', 'Salvia'],
    orishas: ['Elegguá', 'Oyá', 'Egún', 'Orula', 'Shangó'],
    ebo: [
      'Atención a Elegguá y Egún con agua fresca y vela.',
      'Ebó tradicional de tablero para calmar desacuerdos.',
    ],
    pataki: {
      titulo: 'El puente antes del aguacero',
      texto: [
        'Oyekun Foloko Kana escuchó a un anciano advertir que el río iba a crecer esa tarde. Aunque el cielo todavía se veía despejado, prefirió cruzar con calma antes de la lluvia.',
        'Horas más tarde el puente se inundó, pero su familia ya estaba a salvo. Atender los avisos a tiempo es signo de sabiduría.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '1-9': {
    rezo: 'Oyekun Birekusa kukute kuku adifafun oshún y oyá, maferefún egún.',
    suyere: 'Oyekun birekusa, ifá ire orun.',
    nace: [
      'El aprendizaje de la serenidad ante los cambios bruscos.',
      'La protección espiritual mediante el respeto a los antepasados.',
      'La lealtad que no se quiebra en tiempos difíciles.',
    ],
    descripcion: [
      'Oyekun Birekusa (Oyekun Osa) junta la profundidad de Oyekun con el viento transformador de Osa. Anuncia movimientos importantes, cierres de ciclo y oportunidad de renacer más fuerte.',
      'Pide prudencia con las tensiones nerviosas, honestidad en los acuerdos y respeto a los mayores.',
    ],
    refranes: [
      'Revolución en la calle y calma en la casa.',
      'El que se apura en la oscuridad tropieza.',
      'Nada malo dura cien años si se obra con rectitud.',
    ],
    diceIfa: [
      'No tome decisiones definitivas en medio del enojo o el miedo.',
      'Cuide su tranquilidad y aléjese de ambientes cargados de discusión.',
      'Atienda a sus ancestros y agradezca las enseñanzas recibidas.',
    ],
    ewes: ['Atiponlá', 'Algarrobo', 'Albahaca', 'Ceiba'],
    orishas: ['Oyá', 'Egún', 'Shangó', 'Orula', 'Oshún'],
    ebo: [
      'Vela y flores dedicadas a Egún con fines de estudio y paz.',
      'Ebó tradicional de tablero para estabilidad en los cambios.',
    ],
    pataki: {
      titulo: 'La casa que aprendió del viento',
      texto: [
        'Cuando llegó un viento fuerte al valle, las paredes rígidas se agrietaron. Oyekun Birekusa reforzó las ventanas, dejó correr el aire por el patio y mantuvo serena a su familia.',
        'Al pasar la ráfaga, su hogar quedó fresco y limpio. Así enseña este Odu a adaptarse con sabiduría.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '1-15': {
    rezo: 'Oyekun Berdura maferefún obatalá, maferefún egún, adifafun orunmila.',
    suyere: 'Oyekun berdura ire, obatalá odara.',
    nace: [
      'La prudencia para no tentar la suerte ni jugar con la salud.',
      'El respeto profundo a las canas y a la palabra serena.',
      'La longevidad lograda mediante hábitos ordenados y mente limpia.',
    ],
    descripcion: [
      'Oyekun Berdura (Oyekun Ofun) enlaza los dos polos extremos del orden de Ifá: Oyekun y Ofun. Es un signo muy respetado que pide comedimiento, limpieza de vida y gratitud.',
      'Quien camina con modestia bajo este signo alcanza estabilidad, claridad y larga vida.',
    ],
    refranes: [
      'El que tiene cuidado vive más tranquilo.',
      'No se burle del viejo porque hacia allá vamos todos.',
      'La paz cuesta poco y vale más que el oro.',
    ],
    diceIfa: [
      'Cuide su salud con constancia y evite excesos.',
      'Respete las normas de su hogar y a las personas mayores.',
      'Evite jurar en vano y mantenga su conciencia limpia.',
    ],
    ewes: ['Algodón', 'Prodigiosa', 'Algarrobo', 'Bledo blanco'],
    orishas: ['Obatalá', 'Oduduwa', 'Egún', 'Orula', 'Yemayá'],
    ebo: [
      'Atención blanca y limpia a Obatalá y Egún en estudio.',
      'Ebó tradicional de tablero para salud y longevidad.',
    ],
    pataki: {
      titulo: 'El vaso de agua limpia',
      texto: [
        'Dos viajeros ofrecieron bebidas al anciano de la montaña: uno trajo licor costoso y alardeó de ello; Oyekun Berdura trajo agua fresca en una jícara limpia y guardó silencio.',
        'El anciano bendijo la jícara limpia diciendo que lo puro y constante es lo que realmente sostiene la vida.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Oyekun).',
  },
  '2-1': {
    rezo: 'Iwori Yekun adifafun orunmila, maferefún egún y obatalá.',
    suyere: 'Iwori yekun ire, ifá alafia.',
    nace: [
      'La mirada aguda que descubre lo escondido detrás de las palabras.',
      'La prudencia para no confiar en promesas apresuradas.',
      'El respeto a la experiencia y al estudio paciente.',
    ],
    descripcion: [
      'Iwori Yekun une el ingenio analítico de Iwori con la gravedad ancestral de Oyekun. Destaca por su inteligencia práctica, memoria y capacidad para dar buenos consejos.',
      'Aconseja no guardar rencor y mantener claridad en las relaciones familiares.',
    ],
    refranes: [
      'En boca cerrada no entran moscas.',
      'La verdad puede tardar, pero siempre encuentra camino.',
      'Quien estudia su paso evita el tropiezo.',
    ],
    diceIfa: [
      'Observe con calma antes de juzgar una situación.',
      'No deje asuntos importantes en manos descuidadas.',
      'Atienda con cariño a sus mayores y cuide su salud.',
    ],
    ewes: ['Vencedor', 'Algarrobo', 'Salvia', 'Atiponlá'],
    orishas: ['Orula', 'Egún', 'Obatalá', 'Elegguá', 'Oggún'],
    ebo: [
      'Vela y flores frescas para Egún con fines de estudio.',
      'Ebó tradicional de tablero para claridad y protección.',
    ],
    pataki: {
      titulo: 'El tejedor de redes firmes',
      texto: [
        'Mientras otros pescadores salían con redes remendadas de prisa, Iwori Yekun revisó cada nudo la noche anterior. Al amanecer, su red sostuvo la pesca completa sin romperse.',
        'Así enseña este signo que la revisión paciente ahorra pérdidas grandes.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Iwori).',
  },
  '2-3': {
    rezo: 'Iwori Odi (Iwori Bode) adifafun yemayá, maferefún orunmila.',
    suyere: 'Iwori bode ire, ifá odara.',
    nace: [
      'La discreción y la constancia en el trabajo intelectual o manual.',
      'La necesidad de cuidar las palabras dentro de la pareja y la familia.',
      'La capacidad de descubrir oportunidades donde otros ven rutina.',
    ],
    descripcion: [
      'Iwori Odi une la agudeza de Iwori con la profundidad reservada de Odi. Favorece el estudio, la disciplina y la protección del hogar.',
      'Pide paciencia frente a las demoras y firmeza para no ceder ante distracciones.',
    ],
    refranes: [
      'Lo negro no se vuelve blanco por mucho que se lave.',
      'Cada cosa tiene su momento y su lugar.',
      'El orden del hogar refleja el orden de la cabeza.',
    ],
    diceIfa: [
      'No pierda tiempo discutiendo lo que ya está claro.',
      'Proteja la intimidad de su hogar y dialogue con calma.',
      'Persevere en sus proyectos sin dispersarse.',
    ],
    ewes: ['Verdolaga', 'Atiponlá', 'Mar pacífico', 'Albahaca'],
    orishas: ['Yemayá', 'Olokun', 'Orula', 'Elegguá', 'Oshún'],
    ebo: [
      'Atención sencilla a Yemayá con agua fresca y flores.',
      'Ebó tradicional de tablero para firmeza en el hogar.',
    ],
    pataki: {
      titulo: 'El silencio del carpintero',
      texto: [
        'Iwori Odi construía una mesa firme sin anunciar cada golpe de martillo. Los curiosos criticaban su lentitud, pero cuando terminó, la mesa resistió el peso de toda la familia por generaciones.',
        'Este Odu recuerda que la obra bien pensada perdura.',
      ],
    },
    fuente: 'Tratado de Ifá Criollo (Omoluos de Iwori).',
  },
};
