import { TreatiseDoc } from '../types';

export const ESTERA_IMAGE = '/src/assets/images/estera_verde_amarillo_elefante_1797649559340.jpg';
export const EKUELE_COVER_IMAGE = '/src/assets/images/treatise_ekuele_archive_1797630831361.jpg';
export const EWES_COVER_IMAGE = '/src/assets/images/treatise_botanical_ewes_1797630830998.jpg';

export const TREATISE_DOCS: TreatiseDoc[] = [
  {
    id: 'tratado-ekuele',
    title: 'Tratado del Ékuele y su lectura',
    subtitle: 'Estructura de la cadena de ocho conchas, sentido de lectura y determinación de Iré y Osogbo.',
    category: 'Oráculo',
    readMinutes: 6,
    coverImage: EKUELE_COVER_IMAGE,
    coverAlt: 'Tablero de Ifá tallado en madera junto a un ékuele de semillas con cuentas verdes y amarillas y una libreta abierta sobre lino.',
    source: 'Compendio de estudio · Tradición criolla afrocubana',
    sections: [
      {
        heading: 'Qué es el Ékuele',
        paragraphs: [
          'El ékuele (u okuele) es la cadena sagrada de consulta diaria del babalawo en la Regla de Ifá. Está compuesto por ocho conchas o medallones unidos por eslabones metálicos o de cuerda, tradicionalmente elaborados con semilla de okuele, cáscara de coco, hueso, carapacho, metal o madera consagrada.',
          'Al lanzarlo sobre la estera, las ocho conchas se disponen en dos columnas paralelas de cuatro piezas unidas por el arco superior. Cada pieza posee dos caras bien diferenciadas: la cara interior (cóncava o boca arriba) y la cara exterior (convexa o boca abajo).',
        ],
      },
      {
        heading: 'Cómo se lee el signo en la estera',
        paragraphs: [
          'En Ifá criollo afrocubano la lectura siempre se realiza de arriba hacia abajo en cada columna, y de derecha a izquierda entre ambas patas desde la perspectiva del lector.',
        ],
        items: [
          {
            label: 'Concha boca arriba (cóncava · I)',
            detail: 'Se anota con una sola raya vertical (I) tanto en notación criolla como en clásica. Equivale a un trazo simple en el iyefá.',
          },
          {
            label: 'Concha boca abajo (convexa · 0 / II)',
            detail: 'En las libretas cubanas se anota con un cero (0); en la notación clásica de tablero equivale a dos trazos paralelos (II).',
          },
          {
            label: 'Pata derecha (1.ª lectura)',
            detail: 'Define la primera parte del nombre del signo y su familia u orden principal. En la cadena física suele distinguirse con remates o cuentas particulares.',
          },
          {
            label: 'Pata izquierda (2.ª lectura)',
            detail: 'Complementa el signo. Si coincide con la pata derecha se trata de un Meyi (16 posibles); si difiere, es un Omoluo (240 posibles).',
          },
        ],
        quote: 'Ejemplo: si la pata derecha cae I-0-I-0 (Oshe) y la izquierda I-0-I-I (Otura), se lee de derecha a izquierda: Oshe Tura.',
      },
      {
        heading: 'Signo toyale, testigos, Iré y Osogbo',
        paragraphs: [
          'La primera tirada completa define el signo toyale (principal). A continuación se tiran dos signos testigos —primero y segundo— que matizan el mensaje y confirman el alcance de la consulta.',
          'Para conocer si el signo viene en Iré (bien, bendición) o en Osogbo (advertencia, obstáculo), se pregunta mediante los igbó (pequeños objetos guardados en las manos, como piedra pequeña otá y cascarilla efún, caracol ayé o hueso). Según la antigüedad de los signos que caen al preguntar, se pide la mano izquierda o la mano derecha.',
        ],
      },
    ],
  },
  {
    id: 'moyugba-criolla',
    title: 'Moyugba tradicional de Ifá Criollo',
    subtitle: 'Orden respetuoso de saludo, permiso y memoria a Olodumare, los ancestros y los mayores del linaje.',
    category: 'Liturgia',
    readMinutes: 5,
    source: 'Cuadernos litúrgicos de Ifá criollo (estructura general)',
    sections: [
      {
        heading: 'Sentido de la Moyugba',
        paragraphs: [
          'Moyugbar significa pedir licencia, rendir reverencia y recordar antes de iniciar cualquier rezo, consulta o atención. Nadie habla por sí solo en Ifá: cada palabra se apoya en quienes abrieron el camino antes.',
          'Aunque cada casa y rama conserva fórmulas y nombres propios de su linaje, la estructura tradicional sigue un orden claro de mayor a menor, desde lo supremo hasta el presente.',
        ],
      },
      {
        heading: 'Estructura clásica de la oración',
        items: [
          {
            label: '1. Al agua fresca (Omi tuto)',
            detail: 'Se dejan caer tres gotas de agua fresca en la tierra o jícara diciendo: «Omi tuto, ona tuto, ilé tuto, tuto laroye, tuto arikú babawa» (agua fresca, camino fresco, casa fresca, frescura y salud duradera).',
          },
          {
            label: '2. A la fuente suprema',
            detail: '«Moyugba Olofin, moyugba Olorun, moyugba Olodumare. Ayubá.» (Pido licencia y reverencia al Creador en sus tres manifestaciones).',
          },
          {
            label: '3. A los ancestros (Bogbo Egún)',
            detail: 'Se nombran con respeto los mayores de la rama, los awoses antiguos de Cuba (como Ño Carlos Adé Bí, Atandá, Remigio Herrera, Tata Gaitán, Bernardo Rojas, Miguel Febles, entre muchos otros según el linaje) y los familiares fallecidos, añadiendo «Ibaé bayen tonú» (que descansen en paz y tengan luz).',
          },
          {
            label: '4. A los mayores vivos (Kinkamashé)',
            detail: 'Se pide salud y bendición para el padrino (oluwo siwayú), la oyugbona kan, la apetebí, los hermanos de Ifá y los mayores presentes en la casa.',
          },
          {
            label: '5. A Orula y el propósito',
            detail: 'Se presenta el propio nombre y signo (si se está consagrado) y se explica con claridad el motivo de la atención o consulta, pidiendo salud (arikú), firmeza y paz.',
          },
        ],
        quote: '«Ashe baba, ashe yeye, ashe oluwo siwayú, ashe oyugbona kan, ashe bogbo orisha, ashe to, iboru, iboya, iboshishe.»',
      },
    ],
  },
  {
    id: 'jerarquia-meyis-igbo',
    title: 'Los 16 Meyi: jerarquía y antigüedad',
    subtitle: 'Orden tradicional de los signos mayores y criterios básicos para cotejar con Igbó.',
    category: 'Oráculo',
    readMinutes: 4,
    source: 'Tratado Enciclopédico de Ifá Criollo',
    sections: [
      {
        heading: 'El orden de antigüedad',
        paragraphs: [
          'En Ifá criollo los dieciséis Meyi guardan una jerarquía invariable del 1 al 16. Dominar de memoria sus marcas (I / 0) y su posición permite leer con soltura cualquier combinación de los 256 Odus y saber cuál signo es mayor cuando se compara una tirada con otra.',
          'Observe además cómo se agrupan en ocho pares opuestos exactos: al invertir todas las conchas de Baba Eyiogbe (I-I-I-I) se obtiene Oyekun Meyi (0-0-0-0); Iwori (0-I-I-0) se opone a Odi (I-0-0-I); Iroso a Ojuani; Obara a Okana; Ogunda a Osa; Ika a Otrupon; Otura a Irete; y Oshe a Ofun.',
        ],
      },
      {
        heading: 'Reglas esenciales de mano con Igbó',
        items: [
          {
            label: 'Los dieciséis Meyi',
            detail: 'Todo signo Meyi se considera mayor y pide directamente la mano izquierda en la pregunta de igbó.',
          },
          {
            label: 'Comparación entre dos Omoluos',
            detail: 'Si el primer signo que sale al preguntar es de mayor antigüedad que el segundo, se pide la mano izquierda; si el segundo es mayor que el primero, se pide la mano derecha.',
          },
          {
            label: 'Excepciones y costumbre de rama',
            detail: 'Algunos Omoluos con gran peso ritual (como los signos de Ofun o las combinaciones encabezadas por Ogbe) conservan matices específicos según la casa y el padrino; confírmelos siempre con su estudio directo.',
          },
        ],
      },
    ],
  },
  {
    id: 'tratado-obi-omi-tutu',
    title: 'Tratado del Obi Omi Tutu',
    subtitle: 'El oráculo del coco en Ifá criollo: preparación, rezo de Oshe Bile y las cinco letras.',
    category: 'Liturgia',
    readMinutes: 5,
    coverImage: EWES_COVER_IMAGE,
    coverAlt: 'Composición botánica de hojas medicinales frescas, algodón blanco, dos mitades de coco seco e ikines de palma sobre lino.',
    source: 'Cuadernos de estudio · Regla de Osha-Ifá',
    sections: [
      {
        heading: 'El coco y el agua fresca',
        paragraphs: [
          'El Obi Omi Tutu es la consulta más cotidiana y cercana para confirmar la satisfacción de un Orisha, de Egún o el cierre de una atención. Se emplean cuatro pedazos frescos de masa de coco seco (blanca por dentro, oscura por fuera) acompañados de una jícara con agua limpia.',
          'Antes de lanzar los cuatro pedazos se moyugba, se reza Oshe Bile y se pide permiso tocando suavemente la tierra con las palabras «Ile mokué — Akueye».',
        ],
      },
      {
        heading: 'Las cinco caídas tradicionales',
        items: [
          {
            label: 'Alafia (4 blancas)',
            detail: 'Sí de paz, claridad y bendición. Por costumbre muchos mayores confirman Alafia cuando la pregunta es delicada, recordando que todo está en armonía pero requiere serenidad.',
          },
          {
            label: 'Eyeife (2 blancas y 2 negras)',
            detail: 'Sí rotundo, firme y definitivo. Es el equilibrio exacto entre la luz y la sombra; no necesita confirmación.',
          },
          {
            label: 'Etawa / Itaguá (3 blancas y 1 negra)',
            detail: 'Respuesta incompleta o «falta algo». Se vuelve a lanzar una vez más: si repite Etawa, es sí seguro (Etawa meyi); si sale Alafia o Eyeife, confirma; si cae Okana u Oyekun, dice no.',
          },
          {
            label: 'Okana / Okanasode (1 blanca y 3 negras)',
            detail: 'No. Señala desacuerdo, aviso o que debe preguntarse qué falta o qué obstáculo se presenta.',
          },
          {
            label: 'Oyekun (4 negras)',
            detail: 'No rotundo, advertencia seria o presencia de Egún que reclama atención. Se refrescan los cocos con agua limpia y se indaga con respeto qué sucede.',
          },
        ],
      },
    ],
  },
  {
    id: 'osanyin-ewes-orula',
    title: 'Osanyin y Ewes principales de Orula',
    subtitle: 'Hierbas fundamentales de las libretas cubanas, sus usos tradicionales de frescura y armonía.',
    category: 'Botánica',
    readMinutes: 5,
    source: 'Notas botánicas de Osha-Ifá criollo',
    sections: [
      {
        heading: 'Kosi ewé, kosi Orisha',
        paragraphs: [
          'En la tradición afrocubana se repite el axioma «sin hierbas no hay Orisha». El monte y las plantas —bajo el amparo de Osanyin— concentran la fuerza viva de la naturaleza para refrescar, limpiar, consagrar y restaurar el equilibrio.',
          'Antes de recoger cualquier planta se saluda al monte, se pide permiso y nunca se arranca más de lo necesario.',
        ],
      },
      {
        heading: 'Cuatro hierbas principales de frescura en Ifá',
        items: [
          {
            label: 'Atiponlá (Tostón)',
            detail: 'Hierba de frescura, suerte y armonía doméstica. Indispensable en omieros, baños suaves y limpiezas del hogar.',
          },
          {
            label: 'Ewé Dundún (Prodigiosa / Siempreviva)',
            detail: 'Símbolo de paz mental, paciencia y salud. Acompaña rogaciones de cabeza y trabajos de serenidad con Obatalá.',
          },
          {
            label: 'Ewé Teté (Bledo blanco)',
            detail: 'Planta de pureza y elevación espiritual. Muy utilizada en lavatorios de tranquilidad y en los signos de Ogbe y Ofun.',
          },
          {
            label: 'Peregun (Bayoneta)',
            detail: 'Hoja de firmeza, defensa y estabilidad. Marca el cierre y la solidez en la preparación del omiero tradicional.',
          },
        ],
      },
      {
        heading: 'Otras plantas frecuentes en los Odus',
        items: [
          {
            label: 'Algarrobo y Espanta muerto (Aberikunló)',
            detail: 'Empleadas tradicionalmente en limpiezas de casa y atenciones vinculadas a Egún.',
          },
          {
            label: 'Botón de oro y Romerillo',
            detail: 'Hierbas dulces asociadas a Oshún y a los signos de Oshe para atraer alegría y concordia.',
          },
          {
            label: 'Algodón (Ewé Oú) y Almendra',
            detail: 'Suavidad, claridad y protección de Obatalá y Baba Eyiogbe.',
          },
        ],
      },
    ],
  },
  {
    id: 'orden-ebo-tablero',
    title: 'Esquema general del Ebó de Tablero',
    subtitle: 'Referencia de estudio sobre la secuencia clásica de los signos en los tres tableros.',
    category: 'Ceremonial',
    readMinutes: 4,
    source: 'Referencia de estudio · Tratado de Ebó criollo',
    sections: [
      {
        heading: 'Nota de respeto y estudio',
        paragraphs: [
          'El ebó de tablero es una ceremonia que corresponde ejecutar exclusivamente al babalawo consagrado bajo la guía de su rama. Este esquema sirve únicamente como índice de estudio para reconocer el orden de los signos al leer los tratados.',
        ],
      },
      {
        heading: 'Primer tablero (central)',
        items: [
          {
            label: 'Lado derecho',
            detail: 'Se abre con Oshe Tura, seguido del signo toyale, los dos testigos, Oyekun Nilobe, Iwori Bofun, Oshe Paure, Ogbe Bara, Obara Bogbe, Ogunda Bede, Osa Lofobeyo y demás signos de la rama, cerrando con Otura She.',
          },
          {
            label: 'Lado izquierdo',
            detail: 'Los dieciséis Meyi en su orden de Baba Eyiogbe hasta Ofun Meyi (Oragun), concluyendo habitualmente con Iwori Juani e Iroso Umbo.',
          },
        ],
      },
      {
        heading: 'Segundo y tercer tablero',
        items: [
          {
            label: 'Segundo tablero',
            detail: 'Se marcan Ogbe Roso (centro), Otura She (izquierda) y el signo toyale (derecha) para consagrar y recoger el aché sobre el paquete.',
          },
          {
            label: 'Tercer tablero',
            detail: 'Se divide el tablero y se trazan los signos de despedida y salida: signo toyale, Otura She, Irete Yero, Oshe Nilobe, Iroso Umbo, Ika Meyi, Ojuani Shobe, Okana Sa y Odi Fumbo (con el cual se despide el ebó hacia su destino).',
          },
        ],
      },
    ],
  },
  {
    id: 'glosario-lucumi-criollo',
    title: 'Glosario Lucumí–Criollo esencial',
    subtitle: 'Vocabulario frecuente en las libretas y tratados de Ifá afrocubano.',
    category: 'Glosario',
    readMinutes: 6,
    source: 'Léxico de uso común en la tradición afrocubana',
    sections: [
      {
        heading: 'Términos fundamentales',
        items: [
          { label: 'Aché / Ashé', detail: 'Gracia, bendición, fuerza vital y poder espiritual que hace posible que las cosas se cumplan.' },
          { label: 'Adimú', detail: 'Ofrenda sencilla de alimentos, frutas, dulces o flores presentada a un Orisha.' },
          { label: 'Aleyo', detail: 'Persona no consagrada en Ifá u Osha que acude a consulta o visita la casa.' },
          { label: 'Apetebí', detail: 'Mujer consagrada al cuidado de Orula (Mano de Orula) que asiste y sostiene la casa de Ifá.' },
          { label: 'Arikú', detail: 'Salud duradera, larga vida, no ver la muerte prematura.' },
          { label: 'Awó / Babalawo', detail: 'Sacerdote de Ifá consagrado («padre de los secretos»).' },
          { label: 'Ebó', detail: 'Obra, limpieza u ofrenda indicada por Ifá para sostener el Iré o transformar el Osogbo.' },
          { label: 'Efún', detail: 'Cascarilla; polvo blanco sagrado símbolo de pureza, paz y frescura.' },
          { label: 'Egún', detail: 'Espíritu de los ancestros y mayores fallecidos.' },
          { label: 'Ékuele / Okuele', detail: 'Cadena de ocho conchas empleada por el babalawo para consultar.' },
          { label: 'Ekú, Eyá, Awadó', detail: 'Jutía ahumada, pescado ahumado y maíz tostado; trío básico de atención en las ofrendas.' },
          { label: 'Epó', detail: 'Manteca de corojo.' },
          { label: 'Ewé', detail: 'Hierba, hoja o planta sagrada.' },
          { label: 'Ewó', detail: 'Prohibición o tabú indicado por un Odu.' },
          { label: 'Iború, Iboya, Iboshishe', detail: 'Saludo respetuoso a Orula y entre babalawos («que los sacrificios sean oídos, aceptados y bendecidos»).' },
          { label: 'Igbó', detail: 'Instrumentos auxiliares (piedra, caracol, hueso, semilla) para preguntar sí o no durante la consulta.' },
          { label: 'Ikín / Ikines', detail: 'Semillas de palma consagradas con las que se realiza la adivinación mayor de Ifá.' },
          { label: 'Iré', detail: 'Bien, suerte, bendición, camino favorable (salud, firmeza, prosperidad, etc.).' },
          { label: 'Itaná', detail: 'Vela encendida en señal de luz y respeto.' },
          { label: 'Iyefá', detail: 'Polvo sagrado (tradicionalmente de ñame y ingredientes consagrados) que se esparce sobre el tablero.' },
          { label: 'Meyi', detail: 'Doble; cada uno de los dieciséis signos mayores donde ambas patas son iguales.' },
          { label: 'Obi', detail: 'Coco seco o nuez de kola; también el oráculo del coco.' },
          { label: 'Odu / Oddun', detail: 'Signo, letra o capítulo del cuerpo literario de Ifá (256 en total).' },
          { label: 'Omiero', detail: 'Agua sagrada preparada con hierbas ripiadas y rezadas.' },
          { label: 'Omoluo', detail: 'Cualquiera de los 240 signos compuestos por dos Meyis distintos.' },
          { label: 'Oñí', detail: 'Miel de abejas.' },
          { label: 'Opón Ifá', detail: 'Tablero redondo de madera tallada donde se marcan los signos.' },
          { label: 'Orí', detail: 'La cabeza física y el destino espiritual individual; también manteca de cacao.' },
          { label: 'Osogbo', detail: 'Aspecto desfavorable, advertencia u obstáculo que se atiende y corrige mediante ebó y conducta.' },
          { label: 'Patakí', detail: 'Relato tradicional o parábola que ilustra la enseñanza moral de un Odu.' },
          { label: 'Súyere', detail: 'Canto breve que acompaña un rezo o paso ceremonial.' },
          { label: 'Toyale', detail: 'Signo principal u cabeza que abre y rige la consulta.' },
        ],
      },
    ],
  },
];
