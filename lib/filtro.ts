import {
  anunciosFiltro as anuncios,
  girosFiltro as giros,
  mensajesFiltro as mensajes,
  profesionalFiltro as profesional,
  textoPreguntasFiltro,
  tratamientosFiltro as tratamientos,
} from "@/content/filtro";

export function preguntasFiltro(giro = "") {
  const opciones = [giros, tratamientos[giro] ?? [], profesional, mensajes, anuncios];
  return textoPreguntasFiltro.map((pregunta, i) => ({ pregunta, opciones: opciones[i] }));
}

export type EvaluacionFiltro = {
  resultado: "califica" | "por_revisar" | "no_califica";
  motivo: string[];
};

export function evaluarFiltro(respuestas: readonly string[]): EvaluacionFiltro | null {
  const [giro, , cedula, volumen, inversion] = respuestas;

  const descarte =
    giro === giros[4] ? "Tu spa o estética no tiene un médico a cargo." :
    giro === giros[5] ? "Tu giro está fuera de las especialidades que atendemos." :
    cedula === profesional[2] ? "Tu clínica no tiene un médico o dentista con cédula a cargo." :
    null;

  if (descarte) return { resultado: "no_califica", motivo: [descarte] };
  if (respuestas.length < preguntasFiltro().length) return null;

  const motivo: string[] = [];
  if (giro === giros[3]) motivo.push("Tienes un consultorio médico con servicios estéticos.");
  if (cedula === profesional[1]) motivo.push("La cédula del profesional está en trámite.");
  if (volumen === mensajes[0]) motivo.push("Recibes menos de 5 mensajes al día.");
  if (inversion === anuncios[2]) motivo.push("Por ahora no quieres invertir en anuncios.");

  if (motivo.length) return { resultado: "por_revisar", motivo };
  return {
    resultado: "califica",
    motivo: ["Tu clínica es de una especialidad que atendemos, tiene un profesional con cédula a cargo, recibe al menos 5 mensajes al día e invierte o quiere invertir en anuncios."],
  };
}
