import type { TestDefinition, TestQuestion } from "@/lib/tests/types";

const questionTexts = [
  "¿Le has preguntado a alguien de qué colegio salió?",
  "¿Cuesta pronunciar tu apellido?",
  "¿Usas palabras en inglés innecesariamente?",
  "¿Te gusta dar consejos cuando nadie te los ha pedido?",
  "¿Consideras que tu viaje a Australia, a juntarte con chilenos, te cambió la vida?",
  "¿Conoces más de 10 países pero no conoces todo Chile?",
  "¿Piensas que el pobre es pobre porque es flojo?",
  "¿Crees que el golf es un deporte?",
  "¿Has entrado a una pega por pituto?",
  "¿Dices \"estoy pobre\" a la vuelta de unas vacaciones?",
  "¿Has ido a esquiar y lo cuentas como panorama normal de invierno?",
  "¿Consideras que Maitencillo se puso flaite?",
  "¿Tienes \"picás\" de platos de más de 20 lucas?",
  "¿Tienes o has tenido empleada doméstica?",
  "¿Te has puesto un chaleco cruzado sobre los hombros?",
  "¿Usas ropa Patagonia o North Face?",
  "Cuando regresas de un viaje, ¿comparas todo lo que ves con el lugar al que fuiste?",
  "¿Dices que algo \"queda lejos\" si no está en tu radio habitual de tres comunas?",
  "¿Consideras flaites a los ñuñoínos?",
  "¿Conoces Ñuñoa?",
  "¿Conoces a alguien, o tú, te has metido con tu primo/a?",
  "¿Dices \"la señora que nos ayuda\" por no decir nana?",
  "¿Has dicho \"es como de la familia\" sobre alguien que trabaja en tu casa?",
  "¿Dices \"hoy me tocó limpiar\" como si fuera una hazaña?",
  "¿Usas el \"no hay dónde estacionar\" como razón para no ir a un lugar?",
  "¿Dices \"heavy\" para todo lo que es levemente intenso?",
  "¿Vas menos de una vez al año al centro de tu ciudad?",
  "¿Consideras que Rancagua, Talca y Curicó son el sur?",
  "¿Hablas \"del lago\" como si el lago viniera especificado por defecto?",
  "¿Te gusta el programa de política Sin Filtros?",
  "¿Has dicho \"no fue pituto, fue dato\"?",
  "¿Dices \"no somos cuicos\" porque conoces a gente más cuica que tú?",
  "¿Has usado el concepto \"se desperfiló\"?",
  "¿Consideras ordinaria a la gente que dice \"provecho\"?",
  "¿Te cae bien la Paty Maldonado o la Raquel Argandoña?",
  "¿Consideras que la familia de Joaquín Lavín es honesta?",
  "¿Vas a misa?",
  "¿Te espantas cuando alguien dice \"la calor\" o \"la mar\"?",
  "¿Confundes ocasionalmente algo popular tildándolo de flaite?",
  "Ante los escándalos de corrupción, ¿eres de los que dicen \"dejemos que actúe la justicia\"?",
  "¿Consideras que El Mercurio se ha puesto zurdo?",
  "¿Te refieres a la Universidad Católica como \"la Cato\"?",
  "¿Ganas discusiones hablando más fuerte?",
  "¿Piensas que viajar por Sudamérica no es un viaje?",
  "¿Crees que RN no es de derecha?",
  "Si escuchas una canción de misa, ¿te pones a cantarla?",
  "¿Te gusta subir cerros?",
  "Cuando te invitan a algún lugar, ¿preguntas quiénes van?",
  "¿Llamas \"ingenería\" a la carrera de ingeniería comercial?",
  "¿Has ido al Interescolar?"
] as const;

const questions: TestQuestion[] = questionTexts.map((text, index) => ({
  displayOrder: index + 1,
  originalNumber: String(index + 1),
  text,
  pointsYes: 1,
  pointsNo: 0
}));

export const cuicometro: TestDefinition = {
  slug: "cuicometro",
  title: "Cuicómetro",
  eyebrow: "Humor de tribus chilenas",
  subtitle:
    "Un medidor social para detectar señales de cuiquerío cotidiano, familiar, universitario y de fin de semana largo.",
  description:
    "Cincuenta preguntas para medir cuánto se asoma el cuico interior entre colegios, apellidos, viajes, lago, misa, pitutos y frases que nadie pidió.",
  disclaimer:
    "Este test es una pieza de humor sobre cultura popular chilena. No representa una evaluación real de personas ni pretende diagnosticar nada más serio que ganas de reírse un rato.",
  version: "1.0",
  questions,
  resultRanges: [
    {
      groupNumber: 1,
      minScore: 0,
      maxScore: 5,
      title: "Chancho en misa",
      shortLabel: "0 a 5",
      description:
        "Seamos honestos: este test no es tu hábitat. Si algún día te invitan a Zapallar, va a ser para que les cuentes cómo es la vida real.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 2,
      minScore: 6,
      maxScore: 12,
      title: "Cuico a medias",
      shortLabel: "6 a 12",
      description:
        "Eres cuico a medias: cuico por linaje y flaite por elección. Buena combinación, aunque peligrosa.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 3,
      minScore: 13,
      maxScore: 20,
      title: "Cuico a crédito",
      shortLabel: "13 a 20",
      description:
        "Vas bien, pero tu cuiquería todavía no está pagada. Un mes sin sueldo y vuelves a ser gente normal.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 4,
      minScore: 21,
      maxScore: 28,
      title: "Cuico oficial",
      shortLabel: "21 a 28",
      description:
        "Ya es oficial: tienes menos calle que una pantufla. Te quieren igual, pero cuando dices \"yo soy súper normal\", nadie te cree.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 5,
      minScore: 29,
      maxScore: 36,
      title: "Cuico nivel avanzado",
      shortLabel: "29 a 36",
      description:
        "Ya vas en nivel avanzado: tu cuiquería no se nota, se huele. La gente normal te quiere, pero cuando llegas habla más bajito y se arregla el pelo.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 6,
      minScore: 37,
      maxScore: 44,
      title: "Riesgo de expropiación",
      shortLabel: "37 a 44",
      description:
        "Ojo, que en las sobremesas ya se habla de tu patrimonio, y no precisamente con cariño. Estás a un paso de que un diputado te use de ejemplo en su discurso.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 7,
      minScore: 45,
      maxScore: 50,
      title: "Expropiación inminente",
      shortLabel: "45 a 50",
      description:
        "La expropiación ya viene en camino. Ni se te ocurra salir en Forbes: es cosa de tiempo para que alguien pregunte de dónde salió tanto fundo.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    }
  ]
};
