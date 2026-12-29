// The Spanish course (A1 → A2) for German speakers.
//
// Notation, parsed by Core.parseCourse in index.html:
//   items:   'Spanisch | Alternative = Deutsch | Alternative # Hinweis'
//            The first variant on each side is the main solution; every listed
//            variant is accepted when typed. The note after ' # ' is the one-line
//            "why" shown after answering.
//   cloze:   'Nosotros [vivimos:vivir] en Berlín. = Wir wohnen in Berlin.'
//            The brackets hold the gap: accepted answers (split by '|'), then the
//            hint shown next to the gap. Exactly one gap per sentence.
//   replies: [question, fitting reply, [two replies that do not fit], German translation]
//
// An item's identity is its main Spanish text, so editing that text starts the
// item's spaced-repetition history from scratch.
self.COURSE = {
  grammar: {
    ser: {
      title: 'ser – sein',
      rule: 'Mit ser sagst du, wer oder was jemand ist: Name, Herkunft, Beruf. Das Pronomen (yo, tú …) lässt man meist weg, weil die Verbform die Person schon zeigt.',
      table: [['yo soy', 'ich bin'], ['tú eres', 'du bist'], ['él / ella / usted es', 'er / sie ist, Sie sind'], ['nosotros somos', 'wir sind'], ['vosotros sois', 'ihr seid'], ['ellos / ustedes son', 'sie sind, Sie sind']]
    },
    numbers10: {
      title: 'Zahlen 0–10',
      rule: 'Die Zahlen bis zehn musst du einfach auswendig lernen. uno wird vor einem männlichen Wort zu un: un café.',
      table: [['0 cero', '6 seis'], ['1 uno', '7 siete'], ['2 dos', '8 ocho'], ['3 tres', '9 nueve'], ['4 cuatro', '10 diez'], ['5 cinco', '']]
    },
    querer: {
      title: 'Bestellen: quiero, quisiera, ¿me pone…?',
      rule: 'Quiero (ich will) ist beim Bestellen in Spanien ganz normal und nicht unhöflich. Noch höflicher klingt quisiera (ich hätte gern) oder die Frage ¿me pone…? (bringen Sie mir …?).',
      table: [['quiero', 'ich will, ich möchte'], ['quieres', 'du willst'], ['quiere', 'er / sie will, Sie wollen'], ['queremos', 'wir wollen'], ['quisiera', 'ich hätte gern'], ['¿me pone…?', 'bringen Sie mir …?']]
    },
    numbers100: {
      title: 'Zahlen bis 100',
      rule: 'Bis 29 schreibt man die Zahlen zusammen: veintiuno, veintidós. Ab 31 verbindet y Zehner und Einer: treinta y uno, cuarenta y cinco.',
      table: [['11 once · 12 doce', '13 trece · 14 catorce'], ['15 quince · 16 dieciséis', '20 veinte · 21 veintiuno'], ['30 treinta', '31 treinta y uno'], ['40 cuarenta · 50 cincuenta', '60 sesenta · 70 setenta'], ['80 ochenta · 90 noventa', '100 cien']]
    },
    tener: {
      title: 'tener – haben (auch fürs Alter)',
      rule: 'Das Alter sagst du mit tener: Tengo 30 años heißt wörtlich „ich habe 30 Jahre“. tener ist unregelmäßig, die Formen lohnen sich, weil du sie ständig brauchst.',
      table: [['yo tengo', 'ich habe'], ['tú tienes', 'du hast'], ['él / ella / usted tiene', 'er / sie hat, Sie haben'], ['nosotros tenemos', 'wir haben'], ['vosotros tenéis', 'ihr habt'], ['ellos / ustedes tienen', 'sie haben, Sie haben']]
    },
    articles: {
      title: 'Artikel und Adjektive',
      rule: 'Wörter auf -o sind meist männlich (el, un), Wörter auf -a meist weiblich (la, una); im Plural heißt es los und las. Adjektive passen sich in Geschlecht und Zahl an das Nomen an.',
      table: [['el piso pequeño', 'die kleine Wohnung'], ['la casa pequeña', 'das kleine Haus'], ['los pisos pequeños', 'die kleinen Wohnungen'], ['las casas pequeñas', 'die kleinen Häuser'], ['un amigo alemán', 'ein deutscher Freund'], ['una amiga alemana', 'eine deutsche Freundin']]
    },
    estar: {
      title: 'estar und hay',
      rule: 'Wo sich etwas Bestimmtes befindet, sagst du mit estar: El museo está en el centro. Ob es etwas überhaupt gibt, fragst du mit hay: ¿Hay una farmacia por aquí?',
      table: [['yo estoy', 'ich bin'], ['tú estás', 'du bist'], ['él / ella / usted está', 'er / sie ist, Sie sind'], ['nosotros estamos', 'wir sind'], ['vosotros estáis', 'ihr seid'], ['ellos / ustedes están', 'sie sind, Sie sind'], ['hay', 'es gibt']]
    },
    serEstar: {
      title: 'ser oder estar?',
      rule: 'ser beschreibt, was jemand oder etwas ist: Herkunft, Beruf, Eigenschaften. estar beschreibt, wo etwas ist und wie es jemandem gerade geht.',
      table: [['Soy de Berlín.', 'Herkunft → ser'], ['Estoy en Madrid.', 'Ort → estar'], ['Es simpático.', 'Eigenschaft → ser'], ['Está cansado.', 'Zustand → estar']]
    },
    presente: {
      title: 'Präsens: -ar, -er, -ir',
      rule: 'Im Präsens ersetzt du -ar, -er oder -ir durch die Personalendung. -er- und -ir-Verben unterscheiden sich nur bei nosotros und vosotros.',
      table: [['hablar · comer · vivir', ''], ['hablo · como · vivo', 'ich'], ['hablas · comes · vives', 'du'], ['habla · come · vive', 'er / sie / Sie'], ['hablamos · comemos · vivimos', 'wir'], ['habláis · coméis · vivís', 'ihr'], ['hablan · comen · viven', 'sie / Sie']]
    },
    hora: {
      title: 'Die Uhrzeit',
      rule: 'Für ein Uhr sagst du es la una, für alle anderen Stunden son las …. Nach der vollen Stunde kommt y, davor menos.',
      table: [['Es la una.', '1:00'], ['Son las dos y cuarto.', '2:15'], ['Son las tres y media.', '3:30'], ['Son las cinco menos cuarto.', '4:45'], ['a las ocho', 'um acht']]
    },
    gustar: {
      title: 'gustar – gefallen',
      rule: 'Bei gustar ist das, was gefällt, das Subjekt: Me gusta el café heißt „Kaffee gefällt mir“. Gefallen mehrere Dinge, heißt es gustan: Me gustan los gatos.',
      table: [['me gusta', 'mir gefällt'], ['te gusta', 'dir gefällt'], ['le gusta', 'ihm / ihr / Ihnen gefällt'], ['nos gusta', 'uns gefällt'], ['os gusta', 'euch gefällt'], ['les gusta', 'ihnen / Ihnen gefällt']]
    },
    tambien: {
      title: 'también und tampoco',
      rule: 'Auf eine bejahte Aussage antwortest du mit a mí también (ich auch), auf eine verneinte mit a mí tampoco (ich auch nicht). Wer widerspricht, sagt a mí no oder a mí sí.',
      table: [['Me gusta el mar. – A mí también.', 'Ich auch.'], ['Me gusta el mar. – A mí no.', 'Ich nicht.'], ['No me gusta el frío. – A mí tampoco.', 'Ich auch nicht.'], ['No me gusta el frío. – A mí sí.', 'Ich schon.']]
    },
    ir: {
      title: 'ir – gehen, fahren',
      rule: 'ir ist völlig unregelmäßig. Das Ziel steht mit a, und a + el wird zu al: Voy al centro. Das Verkehrsmittel steht mit en: en tren, en bici, aber a pie.',
      table: [['yo voy', 'ich gehe / fahre'], ['tú vas', 'du gehst'], ['él / ella / usted va', 'er / sie geht, Sie gehen'], ['nosotros vamos', 'wir gehen'], ['vosotros vais', 'ihr geht'], ['ellos / ustedes van', 'sie gehen, Sie gehen']]
    },
    preguntas: {
      title: 'Fragewörter',
      rule: 'Fragewörter tragen immer einen Akzent, und die Frage beginnt mit ¿. cuánto passt sich an das Nomen an: ¿cuántos billetes?, ¿cuántas horas?',
      table: [['¿dónde?', 'wo?'], ['¿adónde?', 'wohin?'], ['¿cuándo?', 'wann?'], ['¿cuánto? / ¿cuántos?', 'wie viel? / wie viele?'], ['¿cómo?', 'wie?'], ['¿por qué?', 'warum?']]
    },
    este: {
      title: 'este und ese',
      rule: 'este / esta zeigt auf etwas bei dir (dieses hier), ese / esa auf etwas beim Gegenüber (das da). Im Plural heißt es estos / estas und esos / esas.',
      table: [['este jersey', 'dieser Pullover (hier)'], ['esta camiseta', 'dieses T-Shirt (hier)'], ['estos zapatos', 'diese Schuhe (hier)'], ['ese abrigo', 'der Mantel (da)'], ['esa falda', 'der Rock (da)'], ['esos vaqueros', 'die Jeans (da)']]
    },
    quedar: {
      title: 'quedar – passen, stehen',
      rule: 'Ob Kleidung passt, sagst du mit quedar, gebaut wie gustar: Me queda grande heißt „es ist mir zu groß“. Bei mehreren Dingen heißt es quedan.',
      table: [['me queda bien', 'es passt / steht mir gut'], ['me queda grande', 'es ist mir zu groß'], ['me queda pequeño', 'es ist mir zu klein'], ['me quedan largos', 'sie sind mir zu lang']]
    },
    irA: {
      title: 'ir a + Infinitiv',
      rule: 'Was du vorhast, sagst du mit ir a + Infinitiv: Voy a cocinar (ich werde kochen). Nur ir wird konjugiert, das zweite Verb bleibt im Infinitiv.',
      table: [['voy a salir', 'ich werde ausgehen'], ['vas a salir', 'du wirst ausgehen'], ['va a salir', 'er / sie wird ausgehen'], ['vamos a salir', 'wir werden ausgehen'], ['vais a salir', 'ihr werdet ausgehen'], ['van a salir', 'sie werden ausgehen']]
    },
    tiempo: {
      title: 'Das Wetter',
      rule: 'Beim Wetter sagt man meist hace + Nomen: hace calor, hace frío, hace sol. Regen und Schnee haben eigene Verben: llueve, nieva.',
      table: [['hace calor', 'es ist heiß'], ['hace frío', 'es ist kalt'], ['hace sol', 'die Sonne scheint'], ['hace viento', 'es ist windig'], ['llueve', 'es regnet'], ['está nublado', 'es ist bewölkt']]
    },
    indefinido: {
      title: 'Indefinido: regelmäßige Verben',
      rule: 'Für abgeschlossene Handlungen zu einem bestimmten Zeitpunkt (ayer, el sábado, en 2020) nimmst du das Indefinido. -er- und -ir-Verben haben dieselben Endungen.',
      table: [['hablar · comer · vivir', ''], ['hablé · comí · viví', 'ich'], ['hablaste · comiste · viviste', 'du'], ['habló · comió · vivió', 'er / sie / Sie'], ['hablamos · comimos · vivimos', 'wir'], ['hablasteis · comisteis · vivisteis', 'ihr'], ['hablaron · comieron · vivieron', 'sie / Sie']]
    },
    indefinidoIrr: {
      title: 'Indefinido: ir, ser, hacer, tener',
      rule: 'ir und ser haben im Indefinido dieselben Formen: fui heißt „ich ging“ oder „ich war“. hacer und tener haben eigene Stämme und keinen Akzent.',
      table: [['ir / ser', 'fui · fuiste · fue · fuimos · fuisteis · fueron'], ['hacer', 'hice · hiciste · hizo · hicimos · hicisteis · hicieron'], ['tener', 'tuve · tuviste · tuvo · tuvimos · tuvisteis · tuvieron']]
    },
    perfecto: {
      title: 'Perfecto oder Indefinido?',
      rule: 'Das Perfecto (he comido) nimmst du für Zeiträume, die noch andauern: hoy, esta semana, alguna vez, nunca. Das Indefinido (comí) für abgeschlossene: ayer, el año pasado, en 2019.',
      table: [['Hoy he trabajado mucho.', 'Ayer trabajé mucho.'], ['Esta semana he ido al cine.', 'La semana pasada fui al cine.'], ['he · has · ha', '+ -ado / -ido'], ['hemos · habéis · han', '+ -ado / -ido']]
    },
    doler: {
      title: 'doler – wehtun',
      rule: 'doler funktioniert wie gustar: Me duele la cabeza heißt „der Kopf tut mir weh“. Bei mehreren Körperteilen heißt es duelen: Me duelen los pies.',
      table: [['me duele la cabeza', 'ich habe Kopfschmerzen'], ['me duele el estómago', 'ich habe Bauchschmerzen'], ['me duele la garganta', 'ich habe Halsschmerzen'], ['me duelen las piernas', 'mir tun die Beine weh']]
    },
    necesitar: {
      title: 'necesitar und tener que',
      rule: 'necesito steht mit Nomen oder Infinitiv: Necesito un médico, necesito descansar. Was jemand tun muss, sagst du mit tener que + Infinitiv: Tienes que descansar.',
      table: [['Necesito ayuda.', 'Ich brauche Hilfe.'], ['Necesito dormir.', 'Ich muss schlafen.'], ['Tengo que irme.', 'Ich muss gehen.'], ['Tiene que tomar esto.', 'Sie müssen das nehmen.']]
    },
    opinion: {
      title: 'Meinungen äußern',
      rule: 'Deine Meinung leitest du mit creo que, pienso que oder me parece que ein. Nach der Meinung des anderen fragst du mit ¿Qué te parece? oder ¿Tú qué opinas?',
      table: [['Creo que …', 'Ich glaube, dass …'], ['Me parece bien.', 'Finde ich gut.'], ['En mi opinión …', 'Meiner Meinung nach …'], ['¿Qué te parece?', 'Was hältst du davon?'], ['Estoy de acuerdo.', 'Ich bin einverstanden.']]
    },
    reflexivos: {
      title: 'Reflexive Verben',
      rule: 'Reflexive Verben haben ein Pronomen, das zur Person passt und vor dem konjugierten Verb steht: me levanto. Beim Infinitiv hängt es hinten an: Voy a levantarme.',
      table: [['me levanto', 'ich stehe auf'], ['te levantas', 'du stehst auf'], ['se levanta', 'er / sie steht auf'], ['nos levantamos', 'wir stehen auf'], ['os levantáis', 'ihr steht auf'], ['se levantan', 'sie stehen auf']]
    },
    conectores: {
      title: 'Sätze verbinden',
      rule: 'Mit kleinen Verbindungswörtern werden aus Einzelsätzen Gespräche. Nach porque bleibt die normale Satzstellung, anders als nach dem deutschen „weil“.',
      table: [['pero', 'aber'], ['porque', 'weil'], ['así que', 'also, deshalb'], ['entonces', 'dann, also'], ['además', 'außerdem']]
    }
  },

  units: [
    {
      title: 'Hola',
      goal: 'Begrüßen, dich vorstellen, ser, Zahlen 0–10',
      scenario: {
        title: 'Erstes Kennenlernen',
        setup: 'Du bist am ersten Tag in einer Sprachschule in Salamanca und lernst jemanden kennen.',
        role: 'Lucía, eine freundliche Studentin aus Salamanca',
        opening: '¡Hola! Soy Lucía. ¿Y tú, cómo te llamas?',
        opening_de: 'Hallo! Ich bin Lucía. Und du, wie heißt du?'
      },
      lessons: [
        {
          title: 'Begrüßen',
          items: [
            'Hola. = Hallo.',
            'Buenos días. = Guten Morgen. | Guten Tag. # In Spanien sagt man buenos días bis zum Mittagessen, also etwa bis 14 Uhr.',
            '¿Qué tal? = Wie geht’s? | Wie geht es dir? | Wie geht es Ihnen? | Wie läuft’s?',
            'Muy bien, gracias. ¿Y tú? = Sehr gut, danke. Und dir? | Sehr gut, danke. Und du? | Danke, sehr gut. Und dir?',
            'Hasta luego. = Bis später. | Bis dann. | Tschüss. # Hasta luego ist das alltägliche Tschüss, auch wenn man sich erst viel später wiedersieht.'
          ],
          replies: [
            ['¿Qué tal?', 'Muy bien, gracias. ¿Y tú?', ['Hasta luego.', 'Buenos días.'], 'Wie geht’s? – Sehr gut, danke. Und dir?']
          ]
        },
        {
          title: 'Sich vorstellen',
          grammar: 'ser',
          items: [
            '¿Cómo te llamas? = Wie heißt du? # Wörtlich: Wie nennst du dich?',
            'Me llamo Ana. | Soy Ana. = Ich heiße Ana. | Ich bin Ana.',
            'Mucho gusto. | Encantado. | Encantada. = Freut mich. | Sehr erfreut. # Encantado sagen Männer, encantada Frauen; mucho gusto passt für alle.',
            '¿De dónde eres? = Woher kommst du? | Woher bist du?',
            'Soy de Alemania. = Ich komme aus Deutschland. | Ich bin aus Deutschland.'
          ],
          cloze: [
            'Yo [soy:ser] de Hamburgo. = Ich bin aus Hamburg. | Ich komme aus Hamburg.',
            '¿Tú [eres:ser] Marta? = Bist du Marta?',
            'Ella [es:ser] de Viena. = Sie ist aus Wien. | Sie kommt aus Wien.'
          ],
          replies: [
            ['¿Cómo te llamas?', 'Me llamo Lukas.', ['Soy de Alemania.', 'Muy bien, gracias.'], 'Wie heißt du? – Ich heiße Lukas.']
          ]
        },
        {
          title: 'Zahlen 0–5',
          grammar: 'numbers10',
          items: [
            'cero = null',
            'uno = eins',
            'dos = zwei',
            'tres = drei',
            'cuatro = vier',
            'cinco = fünf',
            '¿Cuál es tu número de teléfono? = Wie ist deine Telefonnummer? | Was ist deine Telefonnummer?'
          ],
          cloze: [
            'Nosotros [somos:ser] de Austria. = Wir sind aus Österreich. | Wir kommen aus Österreich.'
          ]
        },
        {
          title: 'Zahlen 6–10 und Abschied',
          items: [
            'seis = sechs',
            'siete = sieben',
            'ocho = acht',
            'nueve = neun',
            'diez = zehn',
            'Adiós. | Hasta luego. = Tschüss. | Auf Wiedersehen.',
            'Hasta mañana. = Bis morgen.'
          ],
          cloze: [
            'Ellos [son:ser] de Suiza. = Sie sind aus der Schweiz. | Sie kommen aus der Schweiz.',
            'Vosotros [sois:ser] de Berlín, ¿no? = Ihr seid aus Berlin, oder? | Ihr kommt aus Berlin, oder?'
          ],
          replies: [
            ['¿De dónde eres?', 'Soy de Alemania, de Colonia.', ['Me llamo Ana.', 'Hasta mañana.'], 'Woher kommst du? – Ich komme aus Deutschland, aus Köln.']
          ]
        }
      ]
    },

    {
      title: 'Im Café',
      goal: 'Bestellen, quiero / quisiera, Zahlen bis 100, Preise',
      scenario: {
        title: 'Im Café in Madrid',
        setup: 'Du sitzt morgens in einem Café in Madrid und bestellst Frühstück.',
        role: 'el camarero, ein Kellner in einem Café in Madrid, freundlich und ein bisschen eilig',
        opening: 'Buenos días. ¿Qué te pongo?',
        opening_de: 'Guten Morgen. Was darf ich dir bringen?'
      },
      lessons: [
        {
          title: 'Bestellen',
          grammar: 'querer',
          items: [
            'Un café con leche, por favor. = Einen Milchkaffee, bitte. | Einen Kaffee mit Milch, bitte.',
            'Quisiera un té. = Ich hätte gern einen Tee. | Ich möchte einen Tee.',
            '¿Me pone una caña, por favor? = Ein kleines Bier, bitte. | Bringen Sie mir bitte ein kleines Bier? | Ich hätte gern ein kleines Bier. # Una caña ist ein kleines Bier vom Fass.',
            'Para mí, un agua sin gas. = Für mich ein stilles Wasser. | Für mich ein Wasser ohne Kohlensäure. # agua ist weiblich, bekommt aber un, weil es mit betontem a beginnt.'
          ],
          cloze: [
            'Yo [quiero:querer] un zumo de naranja. = Ich möchte einen Orangensaft. # zumo sagt man in Spanien, jugo in Lateinamerika.',
            '¿Tú [quieres:querer] algo? = Möchtest du etwas? | Willst du etwas?'
          ],
          replies: [
            ['¿Qué te pongo?', 'Un café solo, por favor.', ['Soy de Alemania.', 'Hasta mañana.'], 'Was darf’s sein? – Einen Espresso, bitte.']
          ]
        },
        {
          title: 'Essen und Rechnung',
          items: [
            '¿Tienen bocadillos? = Haben Sie belegte Brötchen? | Haben Sie Bocadillos? | Habt ihr belegte Brötchen? # Ein bocadillo ist ein belegtes Baguette. Tienen spricht das ganze Personal an (ustedes).',
            'Una tostada con tomate, por favor. = Einen Toast mit Tomate, bitte. | Ein Toast mit Tomate, bitte.',
            'La cuenta, por favor. = Die Rechnung, bitte. | Zahlen, bitte.',
            '¿Cuánto es? = Wie viel macht das? | Was macht das? | Wie viel kostet das?',
            'Son tres euros con cincuenta. | Son tres cincuenta. = Das macht drei Euro fünfzig. | Das sind drei Euro fünfzig. | Das macht 3,50 Euro.'
          ],
          cloze: [
            'Nosotros [queremos:querer] la cuenta, por favor. = Wir möchten bitte die Rechnung. | Wir möchten die Rechnung, bitte.'
          ],
          replies: [
            ['¿Algo más?', 'No, gracias. La cuenta, por favor.', ['Muy bien, ¿y tú?', 'Me llamo Ana.'], 'Sonst noch etwas? – Nein, danke. Die Rechnung, bitte.']
          ]
        },
        {
          title: 'Zahlen bis 100',
          grammar: 'numbers100',
          items: [
            'once = elf',
            'quince = fünfzehn',
            'veinte = zwanzig',
            'veintidós = zweiundzwanzig',
            'treinta = dreißig',
            'cincuenta = fünfzig',
            'cien = hundert | einhundert',
            'Son veinte euros. = Das macht zwanzig Euro. | Das sind zwanzig Euro.'
          ],
          replies: [
            ['¿Cuánto es?', 'Son cuatro euros.', ['Un té, por favor.', 'Soy de Austria.'], 'Was macht das? – Das macht vier Euro.']
          ]
        }
      ]
    },

    {
      title: 'Wer ich bin',
      goal: 'Herkunft, Beruf, Alter mit tener, Artikel und Adjektive',
      scenario: {
        title: 'Auf einer Party',
        setup: 'Du bist auf der Geburtstagsparty von Carlos in Valencia. Sein Bruder spricht dich an.',
        role: 'Javier, der Bruder von Carlos, neugierig und gesprächig',
        opening: 'Hola, soy Javier, el hermano de Carlos. ¿Y tú quién eres?',
        opening_de: 'Hallo, ich bin Javier, der Bruder von Carlos. Und wer bist du?'
      },
      lessons: [
        {
          title: 'Alter und Familie',
          grammar: 'tener',
          items: [
            '¿Cuántos años tienes? = Wie alt bist du?',
            'Tengo treinta y dos años. = Ich bin zweiunddreißig Jahre alt. | Ich bin zweiunddreißig. # Das Alter steht im Spanischen immer mit tener.',
            'Tengo un hermano y una hermana. = Ich habe einen Bruder und eine Schwester.',
            '¿Tienes hijos? = Hast du Kinder?'
          ],
          cloze: [
            'Mi hermana [tiene:tener] veinte años. = Meine Schwester ist zwanzig Jahre alt. | Meine Schwester ist zwanzig. # Alter immer mit tener.',
            'Nosotros [tenemos:tener] dos hijos. = Wir haben zwei Kinder.'
          ],
          replies: [
            ['¿Cuántos años tienes?', 'Tengo veinticinco años.', ['Soy de Múnich.', 'Un café, por favor.'], 'Wie alt bist du? – Ich bin fünfundzwanzig.']
          ]
        },
        {
          title: 'Beruf und Herkunft',
          items: [
            '¿A qué te dedicas? = Was machst du beruflich? | Was arbeitest du?',
            'Soy ingeniero. | Soy ingeniera. = Ich bin Ingenieur. | Ich bin Ingenieurin. # Beim Beruf steht im Spanischen kein Artikel.',
            'Trabajo en un hospital. = Ich arbeite in einem Krankenhaus.',
            'Soy alemán, pero vivo en Madrid. | Soy alemana, pero vivo en Madrid. = Ich bin Deutscher, aber ich wohne in Madrid. | Ich bin Deutsche, aber ich wohne in Madrid. | Ich bin Deutscher, wohne aber in Madrid. | Ich bin Deutsche, wohne aber in Madrid. # Nationalitäten schreibt man im Spanischen klein.'
          ],
          cloze: [
            'Ella es [alemana:alemán]. = Sie ist Deutsche. # Die weibliche Form bekommt -a, der Akzent fällt weg.'
          ],
          replies: [
            ['¿A qué te dedicas?', 'Soy profesora.', ['Tengo dos hermanos.', 'Muy bien, gracias.'], 'Was machst du beruflich? – Ich bin Lehrerin.']
          ]
        },
        {
          title: 'Artikel und Adjektive',
          grammar: 'articles',
          items: [
            'el amigo = der Freund',
            'la amiga = die Freundin',
            'la ciudad = die Stadt',
            'el piso = die Wohnung # In Spanien sagt man piso, in Lateinamerika apartamento.',
            'Mi piso es pequeño, pero bonito. = Meine Wohnung ist klein, aber schön.',
            'Madrid es una ciudad grande. = Madrid ist eine große Stadt.',
            'Mis amigos son muy simpáticos. = Meine Freunde sind sehr nett. | Meine Freunde sind sehr sympathisch.'
          ],
          cloze: [
            'Las casas son [blancas:blanco]. = Die Häuser sind weiß.',
            'Tengo [una:un / una] amiga en Sevilla. = Ich habe eine Freundin in Sevilla.',
            'Mi hermana es muy [simpática:simpático]. = Meine Schwester ist sehr nett.'
          ]
        }
      ]
    },

    {
      title: 'Wo ist …?',
      goal: 'estar, hay, nach dem Weg fragen, rechts / links, nah / weit',
      scenario: {
        title: 'Verlaufen in Sevilla',
        setup: 'Du suchst in der Altstadt von Sevilla den Weg zur Kathedrale und zu einer Apotheke.',
        role: 'eine hilfsbereite Frau aus Sevilla, die die Gegend gut kennt',
        opening: 'Hola, ¿necesitas ayuda?',
        opening_de: 'Hallo, brauchst du Hilfe?'
      },
      lessons: [
        {
          title: 'Wo ist …?',
          grammar: 'estar',
          items: [
            'Perdone, ¿dónde está la estación? | Perdona, ¿dónde está la estación? = Entschuldigung, wo ist der Bahnhof? | Entschuldigen Sie, wo ist der Bahnhof? # Perdone sagst du zu Fremden (usted), perdona zu jemandem, den du duzt.',
            '¿Hay una farmacia por aquí? = Gibt es hier in der Nähe eine Apotheke? | Gibt es hier eine Apotheke?',
            'Está muy cerca. = Es ist ganz in der Nähe. | Es ist sehr nah. | Das ist ganz in der Nähe.',
            'Está un poco lejos. = Es ist ein bisschen weit weg. | Es ist etwas weit. | Das ist ein bisschen weit.'
          ],
          cloze: [
            'El museo [está:estar] en el centro. = Das Museum ist im Zentrum. # Wo sich etwas befindet: estar.',
            '¿Dónde [están:estar] los servicios? = Wo sind die Toiletten? # servicios sagt man in Spanien für die Toiletten in Lokalen.'
          ],
          replies: [
            ['¿Hay un supermercado por aquí?', 'Sí, hay uno en la calle Mayor.', ['Tengo treinta años.', 'Un té, por favor.'], 'Gibt es hier einen Supermarkt? – Ja, es gibt einen in der Calle Mayor.']
          ]
        },
        {
          title: 'Rechts, links, geradeaus',
          items: [
            'a la derecha = rechts | nach rechts',
            'a la izquierda = links | nach links',
            'Siga todo recto. | Sigue todo recto. = Gehen Sie geradeaus. | Geh geradeaus. | Immer geradeaus.',
            'Gire a la derecha. | Gira a la derecha. = Biegen Sie rechts ab. | Bieg rechts ab.',
            'La segunda calle a la izquierda. = Die zweite Straße links.',
            'Está al lado del banco. = Es ist neben der Bank. # de + el wird zu del.',
            'Está enfrente del hotel. = Es ist gegenüber vom Hotel. | Es ist gegenüber dem Hotel.'
          ],
          cloze: [
            'La farmacia está a la [derecha:rechts]. = Die Apotheke ist rechts.'
          ],
          replies: [
            ['Perdone, ¿la plaza Mayor?', 'Siga todo recto y luego a la izquierda.', ['Soy ingeniero.', 'Son dos euros.'], 'Entschuldigung, die Plaza Mayor? – Gehen Sie geradeaus und dann links.']
          ]
        },
        {
          title: 'ser oder estar',
          grammar: 'serEstar',
          items: [
            'Estoy cansado. | Estoy cansada. = Ich bin müde.',
            '¿Cómo estás? | ¿Qué tal? = Wie geht es dir? | Wie geht’s dir?',
            'Estamos en el hotel. = Wir sind im Hotel.',
            'Mi madre es de Colonia, pero está en Valencia. = Meine Mutter ist aus Köln, aber sie ist gerade in Valencia. | Meine Mutter kommt aus Köln, ist aber in Valencia. | Meine Mutter ist aus Köln, aber sie ist in Valencia. # Herkunft mit ser, Aufenthaltsort mit estar.'
          ],
          cloze: [
            'Hoy [estoy:ser / estar] muy contento. = Heute bin ich sehr froh. | Ich bin heute sehr froh. # Stimmung ist ein Zustand: estar.',
            'Pedro [es:ser / estar] muy simpático. = Pedro ist sehr nett. # Eine Eigenschaft der Person: ser.',
            'La sopa [está:ser / estar] fría. = Die Suppe ist kalt. # Die Suppe ist gerade kalt, ein Zustand: estar.'
          ]
        }
      ]
    },

    {
      title: 'Mein Tag',
      goal: 'Präsens -ar / -er / -ir, Uhrzeiten, Wochentage',
      scenario: {
        title: 'Neue Kollegin',
        setup: 'Eine neue Kollegin in deinem Büro in Barcelona fragt dich in der Kaffeepause nach deinem Alltag.',
        role: 'Marta, eine neue Kollegin, offen und interessiert',
        opening: 'Hola, soy Marta, la nueva compañera. ¿A qué hora empiezas a trabajar normalmente?',
        opening_de: 'Hallo, ich bin Marta, die neue Kollegin. Um wie viel Uhr fängst du normalerweise an zu arbeiten?'
      },
      lessons: [
        {
          title: 'Alltag',
          grammar: 'presente',
          items: [
            'Trabajo de nueve a cinco. = Ich arbeite von neun bis fünf.',
            'Como a las dos. = Ich esse um zwei zu Mittag. | Ich esse um zwei. # comer heißt in Spanien auch „zu Mittag essen“.',
            'Vivo en un piso en el centro. = Ich wohne in einer Wohnung im Zentrum.',
            '¿Hablas inglés? = Sprichst du Englisch?'
          ],
          cloze: [
            'Nosotros [vivimos:vivir] en Berlín. = Wir wohnen in Berlin.',
            'Mis padres [hablan:hablar] un poco de español. = Meine Eltern sprechen ein bisschen Spanisch.',
            '¿Tú [comes:comer] carne? = Isst du Fleisch?',
            'Yo [leo:leer] el periódico por la mañana. = Ich lese morgens die Zeitung.'
          ],
          replies: [
            ['¿Dónde vives?', 'Vivo en Leipzig.', ['Tengo dos hijos.', 'Gira a la derecha.'], 'Wo wohnst du? – Ich wohne in Leipzig.']
          ]
        },
        {
          title: 'Die Uhrzeit',
          grammar: 'hora',
          items: [
            '¿Qué hora es? = Wie spät ist es? | Wie viel Uhr ist es?',
            'Son las tres y media. = Es ist halb vier. # y media zählt von der vollen Stunde weiter: 3:30.',
            'Es la una y cuarto. = Es ist Viertel nach eins. # Nur bei der Eins heißt es es la.',
            '¿A qué hora empieza? = Um wie viel Uhr fängt es an? | Wann fängt es an?',
            'A las ocho de la tarde. = Um acht Uhr abends. | Um zwanzig Uhr.'
          ],
          cloze: [
            'La clase [termina:terminar] a las siete. = Der Kurs endet um sieben. | Der Unterricht endet um sieben.'
          ],
          replies: [
            ['¿Qué hora es?', 'Son las cinco menos cuarto.', ['Vivo en Hamburgo.', 'Sí, hay uno.'], 'Wie spät ist es? – Es ist Viertel vor fünf.']
          ]
        },
        {
          title: 'Wochentage',
          items: [
            'el lunes | lunes = der Montag | am Montag | Montag',
            'el martes | martes = der Dienstag | am Dienstag | Dienstag',
            'el miércoles | miércoles = der Mittwoch | am Mittwoch | Mittwoch',
            'el jueves | jueves = der Donnerstag | am Donnerstag | Donnerstag',
            'el viernes | viernes = der Freitag | am Freitag | Freitag',
            'el sábado | sábado = der Samstag | am Samstag | Samstag',
            'el domingo | domingo = der Sonntag | am Sonntag | Sonntag',
            'Los sábados no trabajo. = Samstags arbeite ich nicht. | Am Samstag arbeite ich nicht. # Mit los + Wochentag sagst du „immer an diesem Tag“.',
            'El lunes tengo clase de español. = Am Montag habe ich Spanischkurs. | Am Montag habe ich Spanischunterricht. # Am Montag heißt einfach el lunes, ohne Präposition.'
          ],
          cloze: [
            'Los domingos mi familia [come:comer] junta. = Sonntags isst meine Familie zusammen.'
          ]
        }
      ]
    },

    {
      title: 'Was ich mag',
      goal: 'gustar / encantar, Hobbys, también / tampoco',
      scenario: {
        title: 'Tandem-Treffen',
        setup: 'Du bist bei einem Sprach-Tandem in einer Bar in Granada und sprichst mit jemandem über Hobbys.',
        role: 'Pablo, ein Student aus Granada, der Deutsch lernt und gern über Freizeit redet',
        opening: '¡Hola! Yo soy Pablo. ¿Qué te gusta hacer en tu tiempo libre?',
        opening_de: 'Hallo! Ich bin Pablo. Was machst du gern in deiner Freizeit?'
      },
      lessons: [
        {
          title: 'Mögen und lieben',
          grammar: 'gustar',
          items: [
            'Me gusta mucho el café. = Ich mag Kaffee sehr. | Kaffee mag ich sehr. | Ich trinke sehr gern Kaffee.',
            'No me gustan las películas de terror. = Ich mag keine Horrorfilme. | Horrorfilme mag ich nicht. # Mehrere Filme gefallen nicht: gustan.',
            '¿Te gusta cocinar? = Kochst du gern? | Magst du kochen?',
            'Me encanta viajar. = Ich reise total gern. | Ich liebe es zu reisen. | Ich reise sehr gern. # encantar ist stärker als gustar und wird genauso gebaut.'
          ],
          cloze: [
            'A mi hermano le [gustan:gustar] los videojuegos. = Mein Bruder mag Videospiele.',
            'Nos [encanta:encantar] la comida española. = Wir lieben das spanische Essen. | Wir lieben spanisches Essen.',
            '¿Os [gusta:gustar] el flamenco? = Mögt ihr Flamenco?'
          ],
          replies: [
            ['¿Te gusta el fútbol?', 'Sí, me encanta.', ['Son las tres.', 'Está a la derecha.'], 'Magst du Fußball? – Ja, ich liebe ihn.']
          ]
        },
        {
          title: 'Hobbys',
          items: [
            'leer = lesen',
            'nadar = schwimmen',
            'bailar = tanzen',
            'cocinar = kochen',
            'correr = laufen | joggen | rennen',
            'En mi tiempo libre leo mucho. = In meiner Freizeit lese ich viel.',
            'Juego al tenis los martes. = Ich spiele dienstags Tennis. | Dienstags spiele ich Tennis.',
            'Me gusta salir con mis amigos. = Ich gehe gern mit meinen Freunden aus. | Ich gehe gern mit Freunden aus.',
            '¿Qué haces los fines de semana? = Was machst du am Wochenende? | Was machst du an den Wochenenden?'
          ],
          replies: [
            ['¿Qué haces en tu tiempo libre?', 'Hago yoga y leo mucho.', ['Tengo un hermano.', 'A las ocho.'], 'Was machst du in deiner Freizeit? – Ich mache Yoga und lese viel.']
          ]
        },
        {
          title: 'Ich auch, ich auch nicht',
          grammar: 'tambien',
          items: [
            'A mí también. = Ich auch. | Mir auch.',
            'A mí tampoco. = Ich auch nicht. | Mir auch nicht.',
            'Pues a mí no. = Ich aber nicht. | Mir nicht. | Ich nicht.',
            'Prefiero el té. = Ich trinke lieber Tee. | Mir ist Tee lieber. | Ich mag lieber Tee.'
          ],
          cloze: [
            'No me gusta el frío. A mí [tampoco:también / tampoco]. = Ich mag keine Kälte. Ich auch nicht. # Auf eine verneinte Aussage: tampoco.',
            'Me encanta el mar. A mí [también:también / tampoco]. = Ich liebe das Meer. Ich auch.'
          ],
          replies: [
            ['No me gusta nada el frío.', 'A mí tampoco.', ['A mí también.', 'Sí, me gusta.'], 'Ich mag Kälte überhaupt nicht. – Ich auch nicht.'],
            ['Me encanta bailar.', '¡A mí también!', ['A mí tampoco.', 'Son las dos.'], 'Ich tanze total gern. – Ich auch!']
          ]
        }
      ]
    },

    {
      title: 'Unterwegs',
      goal: 'ir, Verkehrsmittel, Fahrkarten, Fragewörter',
      scenario: {
        title: 'Am Bahnhof Atocha',
        setup: 'Du kaufst am Schalter im Bahnhof Atocha in Madrid eine Fahrkarte nach Toledo.',
        role: 'ein Angestellter am Fahrkartenschalter, höflich, spricht die Kundschaft mit usted an',
        opening: 'Buenos días. ¿Adónde quiere ir?',
        opening_de: 'Guten Tag. Wohin möchten Sie fahren?'
      },
      lessons: [
        {
          title: 'Wohin?',
          grammar: 'ir',
          items: [
            'Voy al trabajo en bici. = Ich fahre mit dem Rad zur Arbeit. | Ich fahre mit dem Fahrrad zur Arbeit.',
            '¿Vamos en metro o a pie? = Fahren wir mit der U-Bahn oder gehen wir zu Fuß? | Nehmen wir die U-Bahn oder gehen wir zu Fuß?',
            'Mañana voy a Toledo en tren. = Morgen fahre ich mit dem Zug nach Toledo.',
            '¿Adónde vas? = Wohin gehst du? | Wohin fährst du?'
          ],
          cloze: [
            'Nosotros [vamos:ir] a la playa. = Wir gehen an den Strand. | Wir fahren an den Strand.',
            'Mis amigos [van:ir] al concierto. = Meine Freunde gehen zum Konzert. # a + el wird zu al.',
            '¿[Vas:ir] al centro? = Fährst du ins Zentrum? | Gehst du ins Zentrum?'
          ],
          replies: [
            ['¿Cómo vas al trabajo?', 'Normalmente voy en autobús.', ['Me gusta mucho.', 'Tengo cuarenta años.'], 'Wie kommst du zur Arbeit? – Normalerweise fahre ich mit dem Bus.']
          ]
        },
        {
          title: 'Fahrkarten',
          items: [
            'Un billete para Sevilla, por favor. = Eine Fahrkarte nach Sevilla, bitte.',
            'De ida y vuelta. = Hin und zurück.',
            '¿De qué andén sale el tren? = Von welchem Gleis fährt der Zug ab? | Von welchem Bahnsteig fährt der Zug ab?',
            '¿A qué hora sale el próximo autobús? = Wann fährt der nächste Bus? | Um wie viel Uhr fährt der nächste Bus?',
            'El tren llega con retraso. = Der Zug hat Verspätung. | Der Zug kommt mit Verspätung an.'
          ],
          cloze: [
            'El autobús [sale:salir] a las diez. = Der Bus fährt um zehn ab. | Der Bus fährt um zehn. # salir ist nur bei yo unregelmäßig: salgo.',
            'El vuelo [llega:llegar] a las seis. = Der Flug kommt um sechs an. | Der Flug landet um sechs.'
          ],
          replies: [
            ['¿Solo ida?', 'No, de ida y vuelta, por favor.', ['A mí también.', 'Está muy cerca.'], 'Nur hin? – Nein, hin und zurück, bitte.']
          ]
        },
        {
          title: 'Fragen stellen',
          grammar: 'preguntas',
          items: [
            '¿Cuándo sale el tren? = Wann fährt der Zug ab? | Wann fährt der Zug?',
            '¿Cuánto cuesta el billete? = Wie viel kostet die Fahrkarte? | Was kostet die Fahrkarte?',
            '¿Dónde se compran los billetes? = Wo kauft man die Fahrkarten? | Wo kann man Fahrkarten kaufen? | Wo kauft man Fahrkarten?',
            '¿Por qué no vamos en taxi? = Warum fahren wir nicht mit dem Taxi? | Warum nehmen wir kein Taxi?'
          ],
          cloze: [
            '¿[Cuántos:cuánto] billetes quiere? = Wie viele Fahrkarten möchten Sie? # billetes ist männlich Plural: cuántos.',
            '¿[Cuántas:cuánto] horas dura el viaje? = Wie viele Stunden dauert die Reise? # horas ist weiblich Plural: cuántas.'
          ]
        }
      ]
    },

    {
      title: 'Einkaufen',
      goal: 'Farben, Größen, este / ese, „me queda grande“',
      scenario: {
        title: 'Jacke kaufen in Barcelona',
        setup: 'Du suchst in einem Kleidungsgeschäft in Barcelona eine Jacke und probierst sie an.',
        role: 'eine Verkäuferin in einem Kleidungsgeschäft, locker, duzt die Kundschaft',
        opening: 'Hola, buenas. ¿Buscas algo en especial?',
        opening_de: 'Hallo. Suchst du etwas Bestimmtes?'
      },
      lessons: [
        {
          title: 'Farben',
          items: [
            'rojo = rot',
            'azul = blau',
            'verde = grün',
            'negro = schwarz',
            'blanco = weiß',
            'amarillo = gelb',
            'Busco una chaqueta negra. = Ich suche eine schwarze Jacke. # Die Farbe steht hinter dem Nomen und passt sich an: negra.',
            '¿La tienen en azul? = Haben Sie sie in Blau? | Gibt es die auch in Blau? | Haben Sie die in Blau?'
          ],
          cloze: [
            'Quiero unas zapatillas [blancas:blanco]. = Ich möchte weiße Turnschuhe.',
            'Las camisetas [rojas:rojo] están en oferta. = Die roten T-Shirts sind im Angebot.'
          ]
        },
        {
          title: 'Im Laden',
          grammar: 'este',
          items: [
            '¿Puedo probármelo? = Kann ich es anprobieren? | Kann ich das anprobieren? # lo (es) hängt hinten an den Infinitiv an.',
            '¿Dónde están los probadores? = Wo sind die Umkleidekabinen? | Wo sind die Umkleiden?',
            '¿Tiene una talla más grande? = Haben Sie eine Nummer größer? | Haben Sie eine größere Größe?',
            'Me llevo este. = Ich nehme diesen. | Ich nehme den hier. | Ich nehme das hier.',
            '¿Cuánto cuesta esa camiseta? = Wie viel kostet das T-Shirt da? | Was kostet das T-Shirt da? | Was kostet dieses T-Shirt?'
          ],
          cloze: [
            'Me gusta [esta:este] camisa. = Mir gefällt dieses Hemd. | Dieses Hemd gefällt mir. # camisa ist weiblich: esta.',
            '¿Cuánto cuestan [esos:ese] zapatos? = Was kosten die Schuhe da? | Wie viel kosten die Schuhe da?'
          ],
          replies: [
            ['¿Qué talla tiene?', 'La M, creo.', ['De ida y vuelta.', 'Me encanta viajar.'], 'Welche Größe haben Sie? – M, glaube ich.']
          ]
        },
        {
          title: 'Passt es?',
          grammar: 'quedar',
          items: [
            'Este me queda grande. = Der ist mir zu groß. | Das ist mir zu groß. | Der hier ist mir zu groß.',
            'Estos pantalones me quedan pequeños. = Diese Hose ist mir zu klein. # pantalones ist Plural, also quedan.',
            'Te queda muy bien. = Das steht dir sehr gut. | Steht dir sehr gut.',
            '¿Puedo pagar con tarjeta? = Kann ich mit Karte zahlen? | Kann ich mit Karte bezahlen?'
          ],
          cloze: [
            'La falda me [queda:quedar] larga. = Der Rock ist mir zu lang.',
            'Los zapatos me [quedan:quedar] bien. = Die Schuhe passen mir gut.'
          ],
          replies: [
            ['¿Qué tal te queda?', 'Me queda un poco grande.', ['Es la una.', 'Voy en metro.'], 'Wie passt es dir? – Es ist mir ein bisschen zu groß.']
          ]
        }
      ]
    },

    {
      title: 'Pläne',
      goal: 'ir a + Infinitiv, sich verabreden, Wetter',
      scenario: {
        title: 'Wochenende planen',
        setup: 'Ein Freund aus Madrid schreibt dir und will mit dir etwas fürs Wochenende ausmachen.',
        role: 'Álex, ein guter Freund, spontan und gut gelaunt',
        opening: '¡Hola! ¿Qué vas a hacer este fin de semana?',
        opening_de: 'Hallo! Was machst du dieses Wochenende?'
      },
      lessons: [
        {
          title: 'Vorhaben',
          grammar: 'irA',
          items: [
            '¿Qué vas a hacer este fin de semana? = Was machst du dieses Wochenende? | Was hast du am Wochenende vor? | Was wirst du dieses Wochenende machen?',
            'Voy a visitar a mis padres. = Ich werde meine Eltern besuchen. | Ich besuche meine Eltern. # Vor Personen als Objekt steht im Spanischen a.',
            'Vamos a cenar fuera. = Wir gehen auswärts essen. | Wir werden auswärts essen. | Wir gehen essen.',
            'Esta noche no voy a salir. = Heute Abend gehe ich nicht aus. | Heute Abend werde ich nicht ausgehen.'
          ],
          cloze: [
            'Mañana [voy:ir] a estudiar. = Morgen werde ich lernen. | Morgen lerne ich.',
            'Ellos [van:ir] a llegar tarde. = Sie werden zu spät kommen. | Sie kommen zu spät.',
            '¿[Vas:ir] a venir a la fiesta? = Kommst du zur Party? | Wirst du zur Party kommen?'
          ],
          replies: [
            ['¿Qué vas a hacer mañana?', 'Voy a ir a la playa.', ['Me queda grande.', 'Tengo dos hermanos.'], 'Was machst du morgen? – Ich gehe an den Strand.']
          ]
        },
        {
          title: 'Verabreden',
          items: [
            '¿Quedamos el sábado? = Treffen wir uns am Samstag? | Wollen wir uns am Samstag treffen? # quedar heißt hier „sich verabreden“.',
            '¿A qué hora quedamos? = Um wie viel Uhr treffen wir uns? | Wann treffen wir uns?',
            'El jueves no puedo. = Am Donnerstag kann ich nicht. | Donnerstag kann ich nicht.',
            '¿Qué tal el viernes por la tarde? = Wie wäre es mit Freitagnachmittag? | Wie wäre es am Freitagnachmittag? | Passt Freitagnachmittag?',
            'Vale, hasta el viernes. = Okay, bis Freitag. | Gut, bis Freitag. | Alles klar, bis Freitag. # vale ist das spanische Okay.'
          ],
          cloze: [
            '¿[Quedamos:quedar] a las siete? = Treffen wir uns um sieben?'
          ],
          replies: [
            ['¿Quedamos mañana?', 'Mañana no puedo. ¿Qué tal el domingo?', ['A mí también.', 'Son veinte euros.'], 'Treffen wir uns morgen? – Morgen kann ich nicht. Wie wäre es am Sonntag?']
          ]
        },
        {
          title: 'Das Wetter',
          grammar: 'tiempo',
          items: [
            '¿Qué tiempo hace? = Wie ist das Wetter?',
            'Hoy hace mucho calor. = Heute ist es sehr heiß.',
            'Mañana va a llover. = Morgen wird es regnen. | Morgen regnet es.',
            'Está nublado y hace frío. = Es ist bewölkt und kalt. | Es ist bewölkt und es ist kalt.',
            'Si hace sol, vamos a la playa. = Wenn die Sonne scheint, gehen wir an den Strand. | Wenn es sonnig ist, gehen wir an den Strand.'
          ],
          cloze: [
            'En invierno [hace:hacer] frío. = Im Winter ist es kalt.',
            'Hoy [llueve:llover] mucho. = Heute regnet es stark. | Heute regnet es viel.'
          ],
          replies: [
            ['¿Qué tiempo hace en Berlín?', 'Hace frío y llueve.', ['Voy en tren.', 'Me llevo este.'], 'Wie ist das Wetter in Berlin? – Es ist kalt und es regnet.']
          ]
        }
      ]
    },

    {
      title: 'Gestern',
      goal: 'Indefinido regelmäßig, ir / ser / hacer / tener, Perfecto',
      scenario: {
        title: 'Montagmorgen im Büro',
        setup: 'Es ist Montagmorgen. Eine Kollegin fragt dich an der Kaffeemaschine nach deinem Wochenende.',
        role: 'Carmen, eine Kollegin, erzählt auch gern von ihrem eigenen Wochenende',
        opening: 'Buenos días. ¿Qué tal el fin de semana? ¿Qué hiciste?',
        opening_de: 'Guten Morgen. Wie war das Wochenende? Was hast du gemacht?'
      },
      lessons: [
        {
          title: 'Gestern',
          grammar: 'indefinido',
          items: [
            'Ayer trabajé hasta tarde. = Gestern habe ich bis spät gearbeitet. | Ich habe gestern lange gearbeitet. | Gestern habe ich lange gearbeitet.',
            'Anoche cenamos en un restaurante italiano. = Gestern Abend haben wir in einem italienischen Restaurant gegessen.',
            '¿Viste el partido? = Hast du das Spiel gesehen? # ver ist im Indefinido unregelmäßig: vi, viste, vio.',
            'Llegué a casa a las once. = Ich bin um elf nach Hause gekommen. | Ich kam um elf nach Hause. # Bei yo wird aus llegar die Form llegué, damit das g hart bleibt.'
          ],
          cloze: [
            'El sábado [compré:comprar] un regalo para mi madre. = Am Samstag habe ich ein Geschenk für meine Mutter gekauft.',
            '¿[Hablaste:hablar] con Marta? = Hast du mit Marta gesprochen?',
            'Mis padres [vivieron:vivir] diez años en Chile. = Meine Eltern haben zehn Jahre in Chile gelebt.',
            'Ayer [comimos:comer] paella. = Gestern haben wir Paella gegessen.'
          ],
          replies: [
            ['¿Qué tal ayer?', 'Bien, trabajé mucho.', ['Voy a trabajar mucho.', 'Me queda pequeño.'], 'Wie war es gestern? – Gut, ich habe viel gearbeitet.']
          ]
        },
        {
          title: 'Das Wochenende',
          grammar: 'indefinidoIrr',
          items: [
            '¿Qué hiciste el fin de semana? = Was hast du am Wochenende gemacht?',
            'Fuimos a la sierra. = Wir sind in die Berge gefahren. | Wir waren in den Bergen. # La sierra ist das Gebirge, für Madrid meist die Berge im Norden.',
            'Fue un día muy bonito. = Es war ein sehr schöner Tag.',
            'Tuve un examen el viernes. = Ich hatte am Freitag eine Prüfung.',
            'No hice nada especial. = Ich habe nichts Besonderes gemacht. # Im Spanischen bleibt die doppelte Verneinung: no … nada.'
          ],
          cloze: [
            'El año pasado [fui:ir] a México. = Letztes Jahr bin ich nach Mexiko gereist. | Letztes Jahr war ich in Mexiko. | Letztes Jahr bin ich nach Mexiko gefahren.',
            '¿Qué [hizo:hacer] tu hermano ayer? = Was hat dein Bruder gestern gemacht?',
            'Ayer [tuvimos:tener] mucha suerte. = Gestern hatten wir viel Glück.',
            'La fiesta [fue:ser] genial. = Die Party war super. | Die Party war genial.'
          ],
          replies: [
            ['¿Qué hiciste el sábado?', 'Fui al cine con unos amigos.', ['Voy a ir al cine con unos amigos.', 'Hace mucho calor.'], 'Was hast du am Samstag gemacht? – Ich war mit Freunden im Kino.']
          ]
        },
        {
          title: 'Heute oder gestern?',
          grammar: 'perfecto',
          items: [
            'Hoy he trabajado mucho. = Heute habe ich viel gearbeitet.',
            '¿Has estado alguna vez en Sevilla? = Warst du schon einmal in Sevilla? | Warst du schon mal in Sevilla? | Bist du schon einmal in Sevilla gewesen?',
            'Esta semana he ido dos veces al gimnasio. = Diese Woche war ich zweimal im Fitnessstudio. | Diese Woche bin ich zweimal ins Fitnessstudio gegangen.',
            'Nunca he comido pulpo. = Ich habe noch nie Tintenfisch gegessen. | Ich habe noch nie Pulpo gegessen. | Ich habe noch nie Krake gegessen.'
          ],
          cloze: [
            'Esta mañana [he desayunado:desayunar] en casa. = Heute Morgen habe ich zu Hause gefrühstückt. # esta mañana gehört zum heutigen Tag: Perfecto.',
            'El lunes pasado [desayuné:desayunar] en un bar. = Letzten Montag habe ich in einer Bar gefrühstückt. # el lunes pasado ist abgeschlossen: Indefinido.'
          ],
          replies: [
            ['¿Has comido ya?', 'Sí, he comido hace un rato.', ['Sí, mañana.', 'No, voy en tren.'], 'Hast du schon gegessen? – Ja, ich habe vor kurzem gegessen.']
          ]
        }
      ]
    },

    {
      title: 'Arzt & Notfälle',
      goal: 'me duele …, Körperteile, beim Arzt, necesito, Notfälle',
      scenario: {
        title: 'In der Arztpraxis',
        setup: 'Du bist im Urlaub in Málaga und gehst zum Arzt, weil du dich krank fühlst.',
        role: 'eine Ärztin in einem Gesundheitszentrum, ruhig und freundlich, spricht dich mit usted an',
        opening: 'Buenos días, siéntese. ¿Qué le pasa?',
        opening_de: 'Guten Tag, setzen Sie sich. Was fehlt Ihnen?'
      },
      lessons: [
        {
          title: 'Was tut weh?',
          grammar: 'doler',
          items: [
            'la cabeza = der Kopf',
            'la garganta = der Hals',
            'el estómago = der Magen | der Bauch',
            'la espalda = der Rücken',
            'el pie = der Fuß',
            'la mano = die Hand # la mano ist weiblich, obwohl es auf -o endet.',
            'Me duele la cabeza. = Ich habe Kopfschmerzen. | Mir tut der Kopf weh.',
            'Me duele mucho la espalda. = Mir tut der Rücken sehr weh. | Ich habe starke Rückenschmerzen.'
          ],
          cloze: [
            'Me [duelen:doler] los pies. = Mir tun die Füße weh.',
            'A mi hijo le [duele:doler] el oído. = Mein Sohn hat Ohrenschmerzen.'
          ]
        },
        {
          title: 'Beim Arzt',
          items: [
            'Tengo fiebre desde ayer. = Ich habe seit gestern Fieber.',
            'Estoy resfriado. | Estoy resfriada. = Ich bin erkältet.',
            'Soy alérgico a la penicilina. | Soy alérgica a la penicilina. = Ich bin allergisch gegen Penicillin.',
            '¿Desde cuándo tiene estos síntomas? = Seit wann haben Sie diese Symptome?',
            'Tome una pastilla cada ocho horas. = Nehmen Sie alle acht Stunden eine Tablette.'
          ],
          cloze: [
            'Mi hija [tiene:tener] tos. = Meine Tochter hat Husten.'
          ],
          replies: [
            ['¿Qué le pasa?', 'Me duele la garganta y tengo fiebre.', ['Fui a la sierra.', 'Me queda bien.'], 'Was fehlt Ihnen? – Ich habe Halsschmerzen und Fieber.']
          ]
        },
        {
          title: 'Notfälle',
          grammar: 'necesitar',
          items: [
            '¡Ayuda! = Hilfe!',
            'Necesito un médico. = Ich brauche einen Arzt. | Ich brauche eine Ärztin.',
            '¡Llame a una ambulancia! = Rufen Sie einen Krankenwagen!',
            '¿Dónde está la farmacia más cercana? = Wo ist die nächste Apotheke?',
            'He perdido mi pasaporte. = Ich habe meinen Pass verloren. | Ich habe meinen Reisepass verloren.'
          ],
          cloze: [
            'Usted [tiene:tener] que beber mucha agua. = Sie müssen viel Wasser trinken.',
            '[Necesito:necesitar] algo para la tos. = Ich brauche etwas gegen Husten.'
          ],
          replies: [
            ['¿Necesita ayuda?', 'Sí, por favor. Me he caído.', ['No, gracias, solo estoy mirando.', 'Vale, hasta el viernes.'], 'Brauchen Sie Hilfe? – Ja, bitte. Ich bin hingefallen.']
          ]
        }
      ]
    },

    {
      title: 'Gespräche führen',
      goal: 'Meinungen, reflexive Verben, pero / porque / entonces',
      scenario: {
        title: 'Urlaub planen',
        setup: 'Du planst mit einer Freundin aus Bilbao den gemeinsamen Sommerurlaub und ihr seid euch nicht ganz einig.',
        role: 'Irene, eine Freundin aus Bilbao, mit klaren Meinungen, aber offen für Argumente',
        opening: 'Oye, ¿adónde vamos de vacaciones este verano? Yo creo que la playa es la mejor opción.',
        opening_de: 'Sag mal, wohin fahren wir diesen Sommer in den Urlaub? Ich glaube, der Strand ist die beste Wahl.'
      },
      lessons: [
        {
          title: 'Meinungen',
          grammar: 'opinion',
          items: [
            'Creo que tienes razón. = Ich glaube, du hast recht. | Ich glaube, dass du recht hast.',
            '¿Qué te parece la idea? = Was hältst du von der Idee? | Wie findest du die Idee?',
            'Me parece una buena idea. = Ich finde, das ist eine gute Idee. | Das finde ich eine gute Idee. | Das klingt nach einer guten Idee.',
            'No estoy de acuerdo. = Ich bin nicht einverstanden. | Da bin ich anderer Meinung. | Ich stimme nicht zu.'
          ],
          cloze: [
            'Me [parece:parecer] muy interesante. = Ich finde es sehr interessant.',
            'Yo [creo:creer] que va a llover. = Ich glaube, dass es regnen wird. | Ich glaube, es wird regnen.'
          ],
          replies: [
            ['¿Qué te parece el plan?', 'Me parece genial.', ['Me duele la cabeza.', 'Fuimos a la sierra.'], 'Was hältst du von dem Plan? – Ich finde ihn super.']
          ]
        },
        {
          title: 'Reflexive Verben',
          grammar: 'reflexivos',
          items: [
            'Me levanto a las siete. = Ich stehe um sieben auf.',
            'Me ducho por la mañana. = Ich dusche morgens.',
            '¿A qué hora te acuestas? = Um wie viel Uhr gehst du ins Bett? | Wann gehst du ins Bett? | Um wie viel Uhr gehst du schlafen?',
            'Nos vemos mañana. = Wir sehen uns morgen. | Bis morgen.'
          ],
          cloze: [
            'Mi hermano se [levanta:levantarse] muy tarde. = Mein Bruder steht sehr spät auf.',
            'Nosotros nos [acostamos:acostarse] a medianoche. = Wir gehen um Mitternacht ins Bett. # acostarse ändert o zu ue, aber nicht bei nosotros.',
            'Tengo que [ducharme:ducharse] antes de salir. = Ich muss duschen, bevor ich ausgehe. # Beim Infinitiv hängt das Pronomen hinten an.'
          ],
          replies: [
            ['¿A qué hora te levantas?', 'Normalmente a las seis y media.', ['Me parece bien.', 'Con tarjeta, por favor.'], 'Wann stehst du auf? – Normalerweise um halb sieben.']
          ]
        },
        {
          title: 'Sätze verbinden',
          grammar: 'conectores',
          items: [
            'Me gusta Madrid, pero prefiero Barcelona. = Ich mag Madrid, aber Barcelona gefällt mir besser. | Madrid gefällt mir, aber ich mag Barcelona lieber.',
            'Estudio español porque quiero vivir en España. = Ich lerne Spanisch, weil ich in Spanien leben will. | Ich lerne Spanisch, weil ich in Spanien leben möchte.',
            'Estoy cansado, así que me voy a casa. | Estoy cansada, así que me voy a casa. = Ich bin müde, also gehe ich nach Hause. | Ich bin müde, deshalb gehe ich nach Hause.',
            'Entonces, ¿quedamos a las ocho? = Also, treffen wir uns um acht? | Dann treffen wir uns um acht?',
            'Además, es muy barato. = Außerdem ist es sehr günstig. | Außerdem ist es sehr billig.'
          ],
          cloze: [
            'No voy a la fiesta [porque:weil] estoy enfermo. = Ich gehe nicht zur Party, weil ich krank bin.',
            'Hace frío, [pero:aber] no llueve. = Es ist kalt, aber es regnet nicht.'
          ],
          replies: [
            ['¿Por qué estudias español?', 'Porque me encanta viajar por Latinoamérica.', ['Entonces, hasta mañana.', 'Sí, me levanto pronto.'], 'Warum lernst du Spanisch? – Weil ich total gern durch Lateinamerika reise.']
          ]
        }
      ]
    }
  ]
};
