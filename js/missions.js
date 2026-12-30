// Configuración editable: escribe aquí el día del cumpleaños del creador (01 a 31).
const CREATOR_BIRTHDAY_DAY = 25;

// Cada nivel usa una regla distinta. La señal correcta no siempre es el símbolo más obvio.
const VISUAL_STAGES = [
  {
    title: "ETAPA 1 / 3 — RASTREO",
    clue: "Hay 100 marcas. Encuentra el único rombo cuyo centro está vacío. No te distraigas con el tamaño ni con el giro.",
    count: 100, answer: 63, target: "◇", distractors: ["◆","◆","◆","◆","◆","◆","◆","◆","◆","◆"],
    hint: "Pista: la señal buscada tiene el contorno de un rombo, pero su interior no está relleno."
  },
  {
    title: "ETAPA 2 / 3 — FILTRO",
    clue: "La primera señal te enseñó a mirar el interior. Ahora ignora los símbolos huecos: busca el único rombo sólido que tiene una pequeña marca debajo.",
    count: 120, answer: 87, target: "◆̲", distractors: ["◆","◇","◆","◇","◆","◆","◇","◆","◇","◆"],
    hint: "Pista: no busques una forma distinta; busca una pequeña línea bajo el rombo."
  },
  {
    title: "ETAPA 3 / 3 — TRIANGULACIÓN",
    clue: "Último barrido. La señal final combina las dos reglas anteriores: es hueca y tiene una pequeña marca encima. Observa con atención.",
    count: 144, answer: 112, target: "◈̇", distractors: ["◆","◇","◆","◇","◆","◆","◇","◆","◇","◆","◆"],
    hint: "Pista: debe ser hueca y tener un punto justo encima. No confundas el punto con una estrella."
  }
];