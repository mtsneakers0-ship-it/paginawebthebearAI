import type { DatosContacto } from "./validacion";
import { buildWhatsAppUrl } from "./whatsapp";

export const preguntasRadiografia = [
  { pregunta: "¿Cuántos mensajes te llegan al día?", opciones: ["Menos de 5", "De 5 a 15", "De 16 a 40", "Más de 40"] },
  { pregunta: "¿Cuánto tardas en contestar?", opciones: ["Minutos", "Unas horas", "Un día o más"] },
  { pregunta: "¿Quién contesta de noche y en fin de semana?", opciones: ["Siempre hay alguien", "A veces alguien", "Nadie"] },
  { pregunta: "Si alguien no agenda, ¿le vuelves a escribir?", opciones: ["Siempre", "A veces", "Casi nunca"] },
  { pregunta: "¿Cómo te llegan los pacientes nuevos?", opciones: ["Con anuncios pagados", "Por redes, sin pagar anuncios", "Por recomendación"] },
] as const;

export type Radiografia = {
  titulo: string;
  volumen: string;
  pasos: { paso: string; estado: string; detalle: string }[];
  arreglo: string;
};

const ESTADO = ["Bien", "Se te van algunos", "Aquí se te van"];

/**
 * Recibe el índice de la opción elegida en cada pregunta. Siempre señala el
 * paso más débil según las respuestas, sin inventar cuántos pacientes se pierden.
 */
export function evaluarRadiografia(respuestas: readonly number[]): Radiografia | null {
  if (respuestas.length < preguntasRadiografia.length) return null;
  const [mensajes, demora, noche, insistencia, captacion] = respuestas;
  const seguimiento = Math.max(demora, noche);

  const pasos = [
    {
      paso: "Captación",
      estado: captacion ? "Se puede crecer" : "Bien",
      detalle: [
        "Ya inviertes en anuncios.",
        "Dependes de que te encuentren en redes.",
        "Dependes de que alguien te recomiende.",
      ][captacion],
    },
    {
      paso: "Seguimiento",
      estado: ESTADO[seguimiento],
      detalle:
        ["Contestas en minutos", "Tardas unas horas en contestar", "Tardas un día o más en contestar"][demora] +
        " y " +
        ["siempre hay alguien de noche.", "de noche solo a veces hay alguien.", "de noche no contesta nadie."][noche],
    },
    {
      paso: "Cierre",
      estado: ESTADO[insistencia],
      detalle: [
        "Vuelves a escribir a quien no agendó.",
        "Solo a veces vuelves a escribir.",
        "Quien no agenda a la primera se queda sin respuesta tuya.",
      ][insistencia],
    },
  ];

  const volumen = ["menos de 150", "entre 150 y 450", "entre 480 y 1,200", "más de 1,200"][mensajes];

  if (seguimiento > 0 && seguimiento >= insistencia) {
    return {
      titulo: "Tu punto más débil es el seguimiento.",
      volumen,
      pasos,
      arreglo: noche >= demora
        ? "Que alguien, o un chatbot, conteste de noche y en fin de semana."
        : "Contestar en minutos. Empieza con una respuesta automática que resuelva las dudas más comunes.",
    };
  }
  if (insistencia > 0) {
    return {
      titulo: "Tu punto más débil es el cierre.",
      volumen,
      pasos,
      arreglo: "Volver a escribir a quien preguntó y no agendó. Empieza con los de este mes.",
    };
  }
  if (captacion > 0) {
    return {
      titulo: "Tu punto más débil es la captación.",
      volumen,
      pasos,
      arreglo: "Traer más interesados con anuncios de tu tratamiento principal, en tu zona.",
    };
  }
  return {
    titulo: "Tu punto ciego: a quién no agendas.",
    volumen,
    pasos,
    arreglo: "Medir cuántos de los que preguntan llegan a valoración. Contestas bien, pero sin ese número no sabes a cuántos pierdes.",
  };
}

export type FichaRadiografia = Omit<DatosContacto, "acepta"> & {
  origen: "radiografia";
  giro: string;
  respuestas: { pregunta: string; respuesta: string }[];
  resultado: string;
  video: string | null;
  aceptoAvisoDePrivacidad: boolean;
};

export function enlaceRadiografia(numero: string, ficha: FichaRadiografia): string {
  const lineas = [
    `Hola, soy ${ficha.nombre}. Hice mi Radiografía de pacientes perdidos.`,
    `Clínica: ${ficha.clinica}`,
    `Giro: ${ficha.giro}`,
    `Estado: ${ficha.estado}`,
    `Municipio: ${ficha.municipio}`,
    `WhatsApp: ${ficha.whatsapp}`,
    ...ficha.respuestas.map(({ pregunta, respuesta }) => `${pregunta} ${respuesta}`),
    `Resultado: ${ficha.resultado}`,
  ];
  if (ficha.video) lineas.push(`Video de origen: ${ficha.video}`);
  return buildWhatsAppUrl(numero, lineas.join("\n"));
}
