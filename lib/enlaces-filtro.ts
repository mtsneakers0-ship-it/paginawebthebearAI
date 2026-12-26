import { urlAgenda } from "./agenda";
import type { EvaluacionFiltro } from "./filtro";
import type { DatosContacto } from "./validacion";
import { buildWhatsAppUrl, telefonoInternacional } from "./whatsapp";

export type FichaFiltro = EvaluacionFiltro & Omit<DatosContacto, "acepta"> & {
  origen: "diagnostico";
  respuestas: { pregunta: string; respuesta: string }[];
  video: string | null;
  aceptoAvisoDePrivacidad: boolean;
};

export function enlaceFiltro(agenda: string, numero: string, ficha: FichaFiltro) {
  const notas = [
    `Clínica: ${ficha.clinica}`,
    `Estado: ${ficha.estado}`,
    `Municipio: ${ficha.municipio}`,
    `WhatsApp: ${ficha.whatsapp}`,
    ...ficha.respuestas.map(({ pregunta, respuesta }) => `${pregunta} ${respuesta}`),
    `Resultado: ${ficha.resultado === "califica" ? "Califica" : "Por revisar"}`,
    `Motivo: ${ficha.motivo.join(" ")}`,
  ];
  if (ficha.video) notas.push(`Video de origen: ${ficha.video}`);

  const url = ficha.resultado === "califica" ? urlAgenda(agenda) : null;
  if (url) {
    url.searchParams.set("name", ficha.nombre);
    url.searchParams.set("attendeePhoneNumber", telefonoInternacional(ficha.whatsapp));
    url.searchParams.set("notes", notas.join("\n"));
    if (ficha.video) url.searchParams.set("v", ficha.video);
    return { canal: "agenda", href: url.href } as const;
  }

  const mensaje = [`Hola, soy ${ficha.nombre}.`, ...notas].join("\n");
  return { canal: "whatsapp", href: buildWhatsAppUrl(numero, mensaje) } as const;
}
