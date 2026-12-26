export const menu = [
  { texto: "Inicio", href: "/" },
  { texto: "Sistema", href: "/sistema/" },
  { texto: "Garantía", href: "/garantia/" },
  { texto: "Nosotros", href: "/nosotros/" },
  { texto: "Preguntas", href: "/preguntas/" },
] as const;

export const sistemaCsc = [
  { titulo: "Captación", texto: "Anuncios hechos para tu clínica, tu zona y el tratamiento que quieres llenar." },
  { titulo: "Seguimiento", texto: "Una página filtra a los curiosos y un chatbot de WhatsApp contesta a cada interesado." },
  { titulo: "Cierre", texto: "El mismo chatbot resuelve dudas, vuelve a escribir y agenda la valoración." },
];

export const ejemploRadiografia = [
  { paso: "Captación", estado: "Se puede crecer", detalle: "Dependes de que alguien te recomiende." },
  { paso: "Seguimiento", estado: "Aquí se te van", detalle: "Tardas unas horas en contestar y de noche no contesta nadie." },
  { paso: "Cierre", estado: "Se te van algunos", detalle: "Solo a veces vuelves a escribir." },
];

export const solucionNocturna = [
  ["Al momento", "El chatbot de The Bear AI le contesta por WhatsApp y resuelve sus dudas."],
  ["Esa misma noche", "Le ofrece día y hora, y aparta su valoración."],
  ["Si no se decide", "Le vuelve a escribir. Nadie de tu equipo tiene que acordarse."],
  ["En la mañana", "Abres tu agenda y la valoración ya está ahí."],
];

export const especialidades = [
  {
    titulo: "Medicina estética y capilar",
    texto: "Capilar, cirugía plástica, inyectables, corporal, piel y láser.",
    imagen: "/img/capilar.jpg",
    alt: "Doctor revisando el cuero cabelludo de un paciente",
  },
  {
    titulo: "Dental estética",
    texto: "Carillas, ortodoncia, blanqueamiento e implantes.",
    imagen: "/img/dental.jpg",
    alt: "Dentista mostrando tonos de carillas a una paciente",
  },
  {
    titulo: "Dermatología",
    texto: "Acné, manchas, láser y tratamientos de piel.",
    imagen: "/img/laser.jpg",
    alt: "Tratamiento facial con láser",
  },
];

export const incluye = [
  "Anuncios a la medida, por tratamiento y por zona",
  "Página que filtra a quien solo pregunta por preguntar",
  "Chatbot de WhatsApp que contesta día y noche",
  "Seguimiento a quien dijo “luego te aviso”",
  "Agenda de valoraciones con recordatorios",
  "Revisión y ajustes con los datos de tu clínica",
];

export const recorrido = [
  ["Ve tu anuncio", "Hecho para tu clínica, con el tratamiento que quieres llenar y la zona donde atiendes."],
  ["Llega a tu página", "Entiende qué ofreces y contesta preguntas cortas que separan al interesado del curioso."],
  ["Pasa a WhatsApp", "El chatbot le contesta en el momento, también de noche y en fin de semana."],
  ["Recibe seguimiento", "Si no responde o dice “luego te aviso”, el chatbot le vuelve a escribir."],
  ["Agenda su valoración", "El chatbot resuelve sus dudas y aparta día y hora."],
  ["Llega a tu clínica", "Recibe un recordatorio y tú lo atiendes sabiendo qué busca."],
];

export const comparacion = [
  ["Trae interesados", "Sí", "No", "Sí"],
  ["Filtra antes de que te escriban", "Casi nunca", "No", "Sí"],
  ["Contesta de noche", "No", "Sí", "Sí"],
  ["Vuelve a escribir a quien no agendó", "No", "Casi nunca", "Sí"],
  ["Garantiza metas acordadas", "Casi nunca", "No", "Sí"],
];

export const valor = [
  { titulo: "El resultado que quieres", texto: "Valoraciones en tu agenda, no “me gusta” ni alcance." },
  { titulo: "La certeza de lograrlo", texto: "Metas por escrito y garantía: si no llegamos, seguimos gratis." },
  { titulo: "Menos espera", texto: "El chatbot contesta desde el primer día que se enciende." },
  { titulo: "Menos esfuerzo", texto: "Tu equipo no persigue mensajes. Solo recibe pacientes con cita." },
];

const fuenteHBR = "https://www.cirrusinsight.com/blog/response-time-statistics";

export const cifras = [
  {
    numero: "7×",
    texto: "más probable tener una conversación real si contactas al interesado en la primera hora que una hora después.",
    fuente: "Harvard Business Review 2011, citado por Cirrus Insight. EE. UU., varios giros.",
    url: fuenteHBR,
  },
  {
    numero: "23%",
    texto: "de las empresas nunca contestó a quien dejó sus datos en su página.",
    fuente: "Harvard Business Review 2011, citado por Cirrus Insight. 2,241 empresas de EE. UU.",
    url: fuenteHBR,
  },
  {
    numero: "30%",
    texto: "de los mensajes de WhatsApp llegó fuera del horario de 9 a 18.",
    fuente: "Kosmo IA 2026, 17 negocios de México de varios giros. Vende automatización.",
    url: "https://kosmo.com.mx/blog/a-que-hora-escriben-clientes-whatsapp-mexico",
  },
];

export const fechasGarantia = [
  { titulo: "Antes de empezar", texto: "Acordamos metas con número y quedan escritas en el contrato." },
  { titulo: "Mes 1. Conocer", texto: "Vemos qué anuncio responde en tu mercado, qué preguntan los pacientes y dónde se caen." },
  { titulo: "Meses 2 y 3. Ajustar", texto: "Mejoramos anuncios, página y chatbot con lo que ya funcionó." },
  { titulo: "Fin del mes 3. Revisar", texto: "Comparamos juntos las metas con el resultado. Si faltan, seguimos sin cobrarte." },
];

export const condicionesGarantia = [
  {
    titulo: "Lo que cubre",
    puntos: [
      "Nuestro trabajo completo durante 3 meses",
      "Las metas que acordamos y firmamos contigo",
      "Trabajo sin cobro hasta cumplirlas, si faltan",
    ],
  },
  {
    titulo: "Lo que va aparte",
    puntos: [
      "La inversión en anuncios, que se paga directo",
      "El contrato mínimo es de 3 meses",
      "Las metas dependen de tu tratamiento y tu ciudad",
    ],
  },
];

export const valores = [
  { titulo: "Contestar a tiempo", texto: "Un paciente que espera es un paciente que se va." },
  { titulo: "Números claros", texto: "Acordamos metas y las revisamos contigo, salgan como salgan." },
  { titulo: "Pocas clínicas, bien atendidas", texto: "Tres al mes. Preferimos decir que no a quedarte mal." },
  { titulo: "Respeto por el paciente", texto: "El chatbot orienta y agenda. El diagnóstico siempre es del médico." },
];

export const preguntasFrecuentes = [
  {
    titulo: "Resultados y garantía",
    preguntas: [
      ["¿En cuánto tiempo veo resultados?", "El primer mes es para conocer cómo responde tu mercado. Después de ese mes ajustamos y medimos resultados."],
      ["¿Qué pasa si no cumplen?", "Seguimos trabajando sin cobrarte hasta cumplir las metas acordadas."],
      ["¿Por qué solo 3 clínicas al mes?", "Para dedicarle tiempo a cada una mientras armamos y ajustamos su sistema."],
    ],
  },
  {
    titulo: "Costos y contrato",
    preguntas: [
      ["¿Cuánto cuesta?", "Depende de tu clínica. Te lo decimos en el diagnóstico gratis."],
      ["¿La inversión en anuncios va aparte?", "Sí. Se paga aparte de nuestro cobro."],
      ["¿Cuánto tengo que invertir en anuncios?", "Depende de tu tratamiento y tu ciudad. Lo definimos contigo en el diagnóstico."],
      ["¿Y si no quiero una llamada?", "Pide la Radiografía de pacientes perdidos. Contestas 5 preguntas y la ves en pantalla, sin agendar."],
      ["¿Hay contrato mínimo?", "Sí, de 3 meses."],
    ],
  },
  {
    titulo: "El sistema",
    preguntas: [
      ["¿Necesito tener página web?", "No. La página que filtra es parte del sistema."],
      ["¿Reemplaza a mi recepción?", "No. El chatbot contesta lo repetido y tu equipo atiende lo importante."],
      ["¿El chatbot da diagnósticos médicos?", "No. Solo orienta, da seguimiento y agenda."],
      ["¿Trabajan en mi ciudad?", "Sí, trabajamos con clínicas de todo México."],
    ],
  },
];

export const resultadosFiltro = {
  por_revisar: {
    titulo: "Queremos revisar tu caso",
    texto: "Puede que sí seamos para ti. Escríbenos por WhatsApp y lo vemos antes de agendar.",
    accion: "Escribir por WhatsApp",
  },
  no_califica: {
    titulo: "Por ahora no somos para ti",
    texto: "Hoy trabajamos con clínicas de estética, dental y dermatología con un profesional con cédula a cargo. Gracias por tu tiempo.",
    accion: "Seguirnos en Instagram",
  },
};
