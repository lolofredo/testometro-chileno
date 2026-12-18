import type { TestDefinition, TestQuestion } from "@/lib/tests/types";

const questionTexts = [
  "¿Escuchas música con tu celular sin audífonos en lugares públicos?",
  "¿Evades el pago en el transporte público, pero para criticarlo eres el primero?",
  "¿Sigues al repartidor en el mapa como si fuera final de campeonato?",
  "¿Usas \"mejores amigos\" para contar lo que te pasa?",
  "¿Publicas frases filosóficas de reflexión de baño público?",
  "¿Consumes OnlyFans o Arsmate?",
  "¿Publicas más de una historia al día?",
  "¿Has ido en pijama a buscar un delivery?",
  "¿Tienes una colección de bolsas plásticas en tu casa que solo aumenta?",
  "¿Usas papel higiénico como servilleta?",
  "¿Usas toalla nova como papel higiénico?",
  "¿Has usado calcetines viejos, diario u otro recurso de emergencia en el baño?",
  "¿Pones reclamos en el delivery buscando ganar una compensación, cuando sabes que el pedido llegó bien?",
  "¿Te gusta la farándula?",
  "¿Has dejado basura en la micro, plaza, playa o estadio?",
  "¿Has comido sopaipillas, completo o empanada en transporte público dejando olor a todo el carro?",
  "Cuando ves una emergencia en la calle, ¿eres de los que graban en lugar de ayudar?",
  "¿Has tomado bebida directo de la botella familiar y después te haces el hueón?",
  "¿Sigues cuentas de copuchas?",
  "¿Compartes funas sin leerlas?",
  "¿Peleas con otras personas por redes sociales?",
  "¿Regalas alcohol para los cumpleaños?",
  "Si sales con más gente a comer o tomar, ¿esperas a pagar al final para ver si zafaste?",
  "¿Eres de los que dice \"te transfiero\" y jamás lo haces?",
  "¿Dices \"son cinco minutitos\" dejando el auto bloqueando y cagándose en el resto?",
  "¿Eres de los que toca la bocina al segundo exacto en que cambia la luz?",
  "¿Tiras basura o no recoges la caca de tu perro cuando nadie te ve?",
  "¿Te gusta ir con música fuerte en el auto para que todos escuchen?",
  "¿Encuentras que los autos enchulados con luces se ven bien?",
  "¿Dejas el carro del supermercado en cualquier parte del estacionamiento?",
  "¿Usas el estacionamiento de visitas de tu edificio como si fuera tuyo?",
  "¿Eres de los que usa el carro del edificio y no lo devuelve?",
  "¿Has dejado pelos pegados en el jabón?",
  "¿Crees que el perfume, desodorante o champú seco reemplaza la ducha?",
  "Cuando sientes olor a axila, ¿te hueles disimuladamente para ver si eres tú?",
  "¿Picoteas papas fritas de otro plato o mesa \"pa que no se pierdan\"?",
  "¿Eres de los que pregunta \"a ver cuál es tu nombre\" cuando pones un reclamo?",
  "Si llevas algo a un asado y no se abrió, ¿te lo llevas de vuelta sin que te vean?",
  "¿Has rellenado una botella de destilado bueno con uno penca?",
  "Cuando te invitan a almorzar, ¿te comes hasta el último grano de arroz, porque \"es gratis\"?",
  "¿Compras poleras de fútbol o remedios en las ferias?",
  "¿Te gusta ver los videos del tío René?",
  "¿Te gusta ver las fiscalizaciones del matinal?",
  "Si vas a un tenedor libre, ¿comes hasta \"salir ganando\"?",
  "¿Te subes al metro antes de que la gente termine de bajar?",
  "¿Le pones Coca-Cola al vino tinto?",
  "¿Consideras que la TV chilena es seria?",
  "¿Te gusta el fanshop?",
  "¿Te tiras peos en lugares públicos?",
  "¿Te inspira Sammis Reyes?"
] as const;

const questions: TestQuestion[] = questionTexts.map((text, index) => ({
  displayOrder: index + 1,
  originalNumber: String(index + 1),
  text,
  pointsYes: 1,
  pointsNo: 0
}));

export const rotometro2: TestDefinition = {
  slug: "rotometro-2",
  title: "Rotómetro 2.0",
  seoTitle: "Rotómetro 2.0: test de rotería, ¿qué tan roto eres?",
  eyebrow: "Chile digital actual",
  subtitle: "Una actualización del medidor para el Chile de delivery, copuchas y convivencia al límite.",
  description:
    "El clásico test chileno de los 2000, actualizado: 50 preguntas sobre carrete, micro, WhatsApp y vecinos. En 3 minutos sabes qué tan roto eres.",
  disclaimer:
    "Este test es una pieza de humor sobre cultura popular chilena. No representa una evaluación real de personas ni pretende diagnosticar nada más serio que ganas de reírse un rato.",
  version: "2.0",
  questions,
  resultRanges: [
    {
      groupNumber: 1,
      minScore: 0,
      maxScore: 5,
      title: "Santito de yeso",
      shortLabel: "0 a 5",
      description:
        "Nadie en Chile saca este puntaje diciendo la verdad. O eres un ángel, o andas inscribiendo marcas ajenas como el Huevo Fuenzalida.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 2,
      minScore: 6,
      maxScore: 12,
      title: "Al borde de la rotura",
      shortLabel: "6 a 12",
      description:
        "No eres mala persona, pero tampoco te alcanza para fino: estás con promedio 3,95. Un descuido, una mala junta, y ya no hay vuelta atrás.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 3,
      minScore: 13,
      maxScore: 20,
      title: "Roto, pero en 12 cuotas",
      shortLabel: "13 a 20",
      description:
        "Eres roto, pero en cómodas cuotas y sin hacerle daño a nadie. Ojo, eso sí: más de alguno ya te tiene catalogado y tú ni lo sospechas.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 4,
      minScore: 21,
      maxScore: 28,
      title: "Roto oficial",
      shortLabel: "21 a 28",
      description:
        "Ya no hay duda: eres roto oficial, con todos los timbres. Lo bueno es que tú te encuentras espectacular, y eso es lo único que te importa.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 5,
      minScore: 29,
      maxScore: 36,
      title: "Roto nivel avanzado",
      shortLabel: "29 a 36",
      description:
        "Ya vas en nivel avanzado: lo tuyo no es costumbre, es carrera. Tus amigos te quieren, pero no te presentan a sus suegros.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 6,
      minScore: 37,
      maxScore: 44,
      title: "Riesgo de funa",
      shortLabel: "37 a 44",
      description:
        "Ojo, que la gente ya lo está comentando y la funa está a la vuelta de la esquina. Estás a un paso de ser el protagonista de \"Vecinos molestos\".",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    },
    {
      groupNumber: 7,
      minScore: 45,
      maxScore: 50,
      title: "Funa inminente",
      shortLabel: "45 a 50",
      description:
        "La funa ya viene en camino. Ni se te ocurra manejar en la mañana: es cosa de tiempo para que un matinal te saque de quicio y te exponga tal cual eres.",
      // Ya no se usa al compartir (desde 2026-12-10 el mensaje es solo el título).
      shareText: ""
    }
  ]
};
