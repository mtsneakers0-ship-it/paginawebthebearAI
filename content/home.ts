import { LUGARES_TOTALES } from "@/lib/cupos";

export const hero = {
  zona: "Estética, dental y dermatología · Guadalajara",
  inicio: "Más pacientes que",
  destacado: "sí quieren tratarse",
  fin: ", atendidos hasta que agendan.",
  descripcion: "Anuncios a la medida de tu clínica, una página que filtra y un chatbot de WhatsApp que da seguimiento y agenda.",
  accion: "Ver si mi clínica califica",
  tiempo: "5 preguntas, menos de un minuto.",
};

export const sectores = [
  ["Medicina estética y capilar", "Capilar, cirugía plástica, inyectables, corporal, piel y láser."],
  ["Dental estética", "Carillas, ortodoncia, blanqueamiento e implantes."],
  ["Dermatología", "Acné, manchas, láser y tratamientos de piel."],
] as const;

export const soluciones = [
  {
    titulo: "Te escribe gente que solo quiere saber el precio",
    problema: "Gastas tiempo en mensajes que no terminan en cita.",
    accion: "Atraer",
    solucion: "Anuncios hechos a la medida de tu clínica, pensados para traer pacientes calificados.",
  },
  {
    titulo: "Contestas tarde y se van",
    problema: "Estás atendiendo y el mensaje se queda esperando.",
    accion: "Dar seguimiento",
    solucion: "Tu página los filtra y un chatbot de WhatsApp contesta, pregunta y da seguimiento.",
  },
  {
    titulo: "Se quedan en “luego te aviso”",
    problema: "Nadie les vuelve a escribir y el interés se enfría.",
    accion: "Cerrar",
    solucion: "El mismo chatbot resuelve dudas, insiste y agenda la valoración.",
  },
];

export const recorrido = [
  ["Ve tu anuncio", "Está hecho para tu clínica, con el tratamiento que quieres llenar y la zona donde atiendes."],
  ["Llega a tu página", "Entiende qué ofreces y contesta unas preguntas cortas que separan al interesado del curioso."],
  ["Pasa a WhatsApp", "El chatbot le contesta en el momento, también de noche y en fin de semana."],
  ["Recibe seguimiento", "Si no responde o dice “luego te aviso”, el chatbot le vuelve a escribir."],
  ["Agenda su valoración", "El mismo chatbot resuelve sus dudas y aparta día y hora."],
  ["Llega a tu clínica", "Recibe recordatorio antes de la cita y tú lo atiendes sabiendo qué busca."],
];

export const comienzo = [
  ["Diagnóstico gratis de 30 minutos", "Sales sabiendo dónde se te están yendo los pacientes."],
  ["Armamos tu sistema", "Anuncios, página y chatbot a la medida de tu clínica."],
  ["Lanzamos y ajustamos", "El primer mes vemos cómo responde tu mercado y después ajustamos con los datos."],
];

export const garantia = {
  promesa: "Si en 3 meses no cumplimos las metas acordadas, seguimos trabajando sin cobrarte hasta cumplirlas.",
  pasos: [
    ["Antes de empezar", "Acordamos contigo las metas, con número, y quedan en el contrato."],
    ["Mes 1", "Conocemos tu mercado: qué anuncio responde, qué preguntan y dónde se caen."],
    ["Meses 2 y 3", "Ajustamos anuncios, página y chatbot con lo que vimos."],
    ["Cierre del mes 3", "Revisamos las metas juntos. Si faltan, trabajamos gratis hasta llegar."],
  ],
  condiciones: "El contrato mínimo es de 3 meses. La inversión en anuncios se paga aparte y no entra en “trabajar gratis”.",
};

const fuenteHBR = "https://www.cirrusinsight.com/blog/response-time-statistics";

export const cifras = [
  {
    numero: "7×",
    texto: "más probable tener una conversación real con el interesado si lo contactas en la primera hora, contra una hora después.",
    fuente: "Harvard Business Review, 2011. EE. UU., empresas de varios giros, no clínicas.",
    url: fuenteHBR,
  },
  {
    numero: "23%",
    texto: "de las empresas nunca contestó a quien dejó sus datos en su página.",
    fuente: "Harvard Business Review, 2011. 2,241 empresas de EE. UU., no clínicas.",
    url: fuenteHBR,
  },
  {
    numero: "30%",
    texto: "de los mensajes de clientes por WhatsApp llegó fuera del horario de 9 a 18.",
    fuente: "Kosmo IA, 2026. 17 negocios de México, no solo clínicas. Kosmo vende automatización.",
    url: "https://kosmo.com.mx/blog/a-que-hora-escriben-clientes-whatsapp-mexico",
  },
];

export const calculadora = {
  titulo: "¿Cuántos se te quedan sin respuesta?",
  mensajes: "Mensajes que recibes al día",
  tarde: "De cada 10, cuántos contestas tarde o nunca",
  resultado: "personas al mes esperando respuesta. Es un cálculo con tus propios números.",
};

export const filtro = {
  titulo: "¿Tu clínica califica?",
  contacto: "¿A quién le respondemos?",
  campos: {
    nombre: "Tu nombre",
    clinica: "Nombre de la clínica",
    municipio: "Municipio",
    whatsapp: "WhatsApp",
  },
  aviso: "aviso de privacidad",
  avisoPrefijo: "Acepto el",
  nota: "No pidas ni envíes datos de pacientes.",
  agendaPorWhatsApp: "Escríbenos por WhatsApp para acordar el horario de tu diagnóstico gratis de 30 minutos.",
  progreso: (paso: number, total: number) => "Pregunta " + paso + " de " + total,
  enviar: "Ver mi resultado",
  reinicio: "Empezar de nuevo",
  resultados: {
    califica: {
      titulo: "Sí calificas",
      texto: "Elige tu horario para el diagnóstico gratis de 30 minutos. Ahí vemos tu caso y el precio.",
      accion: "Agendar mi diagnóstico",
    },
    por_revisar: {
      titulo: "Déjanos revisarlo",
      texto: "Puede que sí seamos para ti. Te escribimos por WhatsApp para entender tu caso antes de agendar.",
      accion: "Escribir por WhatsApp",
    },
    no_califica: {
      titulo: "Por ahora no somos para ti",
      texto: "Hoy solo trabajamos con clínicas de estética, dental y dermatología con profesional a cargo. Gracias por tu tiempo.",
      accion: "Seguirnos en Instagram",
    },
  },
};

export const preguntasFrecuentes = [
  ["¿Por qué solo " + LUGARES_TOTALES + " clínicas al mes?", "Para dedicarle tiempo a cada una mientras armamos y ajustamos su sistema."],
  ["¿Qué pasa el primer mes?", "Armamos anuncios, página y chatbot, los lanzamos y vemos cómo responde tu mercado."],
  ["¿Necesito tener página web?", "No. La página que filtra es parte del sistema."],
  ["¿Cuánto tengo que invertir en anuncios?", "Depende de tu tratamiento y tu zona. Lo definimos contigo en el diagnóstico."],
  ["¿Reemplaza a mi recepción?", "No. El chatbot contesta lo repetido y tu equipo atiende lo importante."],
  ["¿En cuánto tiempo veo resultados?", "El primer mes es para ver cómo responde tu mercado. A partir de ahí ajustamos y medimos resultados."],
  ["¿La inversión en anuncios va aparte?", "Sí. La pauta se paga aparte de nuestro cobro."],
  ["¿Hay contrato mínimo?", "Sí, de 3 meses, que es lo necesario para ver resultados."],
  ["¿Qué pasa si no cumplen?", "Seguimos trabajando sin cobrarte hasta cumplir las metas acordadas."],
  ["¿El chatbot da diagnósticos médicos?", "No. Solo orienta, da seguimiento y agenda."],
  ["¿Cuánto cuesta?", "Depende de tu clínica. Te lo decimos en el diagnóstico gratis."],
];

export const cierre = {
  cifras: [
    ["3", "pasos conectados: atraer, seguir y cerrar"],
    ["24 h", "de atención por WhatsApp"],
    ["3 meses", "de garantía"],
  ],
  titulo: "Tu clínica puede crecer aunque esté cerrada.",
  accion: "Ver si califico",
};

export const titulos = {
  sectores: "¿Para quién es?",
  soluciones: "Atraer, dar seguimiento y cerrar",
  recorrido: "El recorrido de tu paciente, paso a paso",
  comienzo: "Cómo empezamos",
  garantia: "La garantía, explicada",
  cifras: "Contestar tarde sí cuesta",
  preguntas: "Preguntas frecuentes",
  problema: "El problema",
  solucion: "La solución:",
  paso: "Paso",
};

export const cuposTexto = "Solo tomamos " + LUGARES_TOTALES + " clínicas nuevas al mes, para dedicarle tiempo a cada una.";

export const girosFiltro = [
  "Clínica de medicina estética o capilar",
  "Clínica dental",
  "Consultorio de dermatología",
  "Consultorio médico con servicios estéticos",
  "Spa o estética sin médico",
  "Otro giro",
] as const;

export const tratamientosFiltro: Partial<Record<string, readonly string[]>> = {
  [girosFiltro[0]]: ["Capilar", "Cirugía plástica", "Inyectables", "Corporal", "Piel y láser"],
  [girosFiltro[1]]: ["Carillas", "Ortodoncia", "Blanqueamiento", "Implantes"],
  [girosFiltro[2]]: ["Acné", "Manchas", "Láser", "Otros tratamientos de piel"],
  [girosFiltro[3]]: ["Capilar", "Inyectables", "Corporal", "Piel y láser"],
};

export const profesionalFiltro = ["Sí", "Está en trámite", "No"] as const;
export const mensajesFiltro = ["Menos de 5", "De 5 a 15", "De 16 a 40", "Más de 40"] as const;
export const anunciosFiltro = ["Ya invierto", "Todavía no, pero quiero empezar", "Por ahora no quiero invertir"] as const;

export const textoPreguntasFiltro = [
  "¿Qué es tu negocio?",
  "¿Qué quieres llenar primero?",
  "¿Hay un médico o dentista con cédula a cargo?",
  "¿Cuántos mensajes te llegan al día?",
  "¿Inviertes en anuncios?",
] as const;