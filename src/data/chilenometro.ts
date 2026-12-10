import type { TestDefinition, TestQuestion } from "@/lib/tests/types";

// Chilenómetro (2026-12-10): contenido cerrado y aprobado por Juan (documento
// del proyecto "Chilenometro - Borrador"). No cambiar textos sin preguntarle.
// 30 preguntas de sí o no; la 17 lleva garabato por decisión de Juan. La 19
// es sobre Julio Iglesias en Viña 1969 (dato verificado).
const questionTexts = [
  "¿Les dices \"tío\" y \"tía\" a los amigos de tus papás?",
  "¿Cantaste en el colegio \"Yola tumba será de los libres\" sin saber quién era la Yola?",
  "¿Te gusta el pan con manjar?",
  "¿Has abierto una casata de helado del congelador y has encontrado porotos o pino?",
  "¿Has ido a La Piojera?",
  "¿Has obligado a un extranjero a probar la piscola o el terremoto?",
  "Cuando tiembla, ¿te paras solo si se empiezan a caer las cosas?",
  "¿Te fijas más en las pifias que en los chistes cuando ves a un humorista en el Festival de Viña?",
  "¿Has tenido que cambiar palabras para que te entienda alguien de otro país?",
  "¿Has quedado con palta y mayo hasta los codos por comerte un completo?",
  "¿Le tienes más cariño a Bielsa que a la mayoría de los técnicos chilenos?",
  "¿Has dicho \"el chileno es así\" como si tú no fueras chileno?",
  "¿Te quejas de Chile todo el año, pero para el 18 andas con la bandera pintada en la cara?",
  "¿Has llegado una hora tarde a un cumpleaños y aun así fuiste de los primeros?",
  "¿Has dicho en serio que somos \"los ingleses de Sudamérica\"?",
  "¿Has amenazado con ir al SERNAC sabiendo que sirve menos que un cenicero en una moto?",
  "En buen chileno, ¿te has hecho el hueón?",
  "¿Quieres más a 31 Minutos que a algunos de tus familiares?",
  "¿Te sigue dando rabia que Julio Iglesias prometiera en Viña ponerle Chile a un hijo y al final le pusiera Enrique?",
  "¿Has comido curanto?",
  "¿Has visto el video prohibido del Profesor Rossa más veces que tus propios videos de infancia?",
  "¿Has comprado algo que no necesitabas en doce cuotas \"precio contado\"?",
  "¿Has dicho \"ahora sí vamos al Mundial\" en cada clasificatoria?",
  "¿Crees que si Alexis Sánchez se postula a presidente, gana?",
  "¿Has dicho \"es chileno\" con orgullo cada vez que aparece Pedro Pascal en una serie?",
  "¿Sientes que un Año Nuevo sin \"Un año más\" no es Año Nuevo?",
  "¿Has visto más a Gabriela Mistral en el billete de cinco lucas que en un libro?",
  "¿Lloraste cuando Chile quedó fuera por penales contra Brasil en el Mundial 2014?",
  "¿Prefieres que gane la Selección antes que tu equipo? Aquí se ven los reales.",
  "¿Has votado en algún concurso internacional para que gane un chileno?"
];

// Arranque: abre con las preguntas de "sí" más alto (como el Chantómetro
// 1.1); las demás siguen en el orden de la lista. displayOrder es el número
// de la lista (las respuestas guardadas en el celular van por displayOrder);
// la posición en pantalla es el orden del arreglo, y es la que usan los
// contadores anónimos.
const openingQuestions = [3, 1, 10, 12, 14, 25];

const allQuestions: TestQuestion[] = questionTexts.map((text, index) => ({
  displayOrder: index + 1,
  originalNumber: String(index + 1),
  text,
  pointsYes: 1,
  pointsNo: 0
}));

const questions: TestQuestion[] = [
  ...openingQuestions.map((number) => allQuestions[number - 1]),
  ...allQuestions.filter((question) => !openingQuestions.includes(question.displayOrder))
];

// Niveles genéricos a propósito: no nombran preguntas, porque quien respondió
// "no" leería algo que no le calza. shareText vacío: el sitio usa el texto
// general ("Saqué «título» en el Chilenómetro. ¿Y tú qué tan chileno eres?").
export const chilenometro: TestDefinition = {
  slug: "chilenometro",
  title: "Chilenómetro",
  eyebrow: "Chilenidad",
  subtitle: "¿Qué tan chileno eres?",
  seoTitle: "Chilenómetro: test de chilenidad, ¿qué tan chileno eres?",
  description:
    "Test de chilenidad: 30 preguntas de sí o no para medir cuánto Chile llevas adentro, vivas donde vivas.",
  disclaimer:
    "Este test es una pieza de humor sobre cultura popular chilena. No representa una evaluación real de personas ni pretende diagnosticar nada más serio que ganas de reírse un rato. Las menciones a personas reales son humor y preguntan por tu experiencia u opinión; no afirman hechos.",
  version: "1.0",
  questions,
  resultRanges: [
    {
      groupNumber: 1,
      minScore: 0,
      maxScore: 3,
      title: "Turista con mapa",
      shortLabel: "0 a 3",
      description:
        "Nadie que haya vivido en Chile saca este puntaje diciendo la verdad. O llegaste la semana pasada, o tu chilenidad está más perdida que el teniente Bello.",
      shareText: ""
    },
    {
      groupNumber: 2,
      minScore: 4,
      maxScore: 8,
      title: "Pura cédula",
      shortLabel: "4 a 8",
      description:
        "Eres chileno en los papeles, pero el resto sigue en trámite, y ya sabemos cuánto demoran los trámites acá. Si el Registro Civil se entera, te pide el carnet de vuelta.",
      shareText: ""
    },
    {
      groupNumber: 3,
      minScore: 9,
      maxScore: 13,
      title: "Chileno en práctica",
      shortLabel: "9 a 13",
      description:
        "Tienes la teoría, pero te falta calle. Eres como el pebre sin cilantro: se parece, pero cualquiera nota la diferencia.",
      shareText: ""
    },
    {
      groupNumber: 4,
      minScore: 14,
      maxScore: 18,
      title: "Chileno light",
      shortLabel: "14 a 18",
      description:
        "Tienes el sabor original, pero con menos azúcar y sin colorantes. Eres chileno de manual, solo que en edición de bolsillo.",
      shareText: ""
    },
    {
      groupNumber: 5,
      minScore: 19,
      maxScore: 22,
      title: "Promedio país",
      shortLabel: "19 a 22",
      description:
        "Si una encuesta Cadem buscara al chileno promedio, saldrías tú en la portada. Ni muy muy, ni tan tan, que es justamente lo más chileno que hay.",
      shareText: ""
    },
    {
      groupNumber: 6,
      minScore: 23,
      maxScore: 26,
      title: "Iván Zamorano",
      shortLabel: "23 a 26",
      description:
        "Eres chileno de los que van a todas: porfiado, aguerrido y con más garra que técnica. Si te cierran una puerta, la abres de un cabezazo.",
      shareText: ""
    },
    {
      groupNumber: 7,
      minScore: 27,
      maxScore: 30,
      title: "Condorito",
      shortLabel: "27 a 30",
      description:
        "Eres chileno de historieta, de esos que cualquier generación reconoce al tiro. Te caes, te levantas, te ríes de ti mismo y sigues como si nada. ¡Plop!",
      shareText: ""
    }
  ]
};
