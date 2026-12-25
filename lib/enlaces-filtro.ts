import { esMarcador } from "./config";
import type { EvaluacionFiltro } from "./filtro";
import { buildWhatsAppUrl } from "./whatsapp";

export type FichaFiltro = EvaluacionFiltro & {
  nombre: string;
  clinica: string;
  municipio: string;
  whatsapp: string;
  respuestas: { pregunta: string; respuesta: string }[];
  video: string | null;
  aceptoAvisoDePrivacidad: boolean;
};

export function enlaceFiltro(agenda: string, numero: string, ficha: FichaFiltro) {
  const notas = [
    `Clínica: ${ficha.clinica}`,
    `Municipio: ${ficha.municipio}`,
    `WhatsApp: ${ficha.whatsapp}`,
    ...ficha.respuestas.map(({ pregunta, respuesta }) => `${pregunta} ${respuesta}`),
    `Resultado: ${ficha.resultado === "califica" ? "Califica" : "Por revisar"}`,
    `Motivo: ${ficha.motivo.join(" ")}`,
  ];
  if (ficha.video) notas.push(`Video de origen: ${ficha.video}`);

  if (ficha.resultado === "califica" && !esMarcador(agenda)) {
    const url = URL.parse(agenda);
    if (url?.protocol === "https:" || url?.protocol === "http:") {
      url.searchParams.set("name", ficha.nombre);
      url.searchParams.set("notes", notas.join("\n"));
      if (ficha.video) url.searchParams.set("v", ficha.video);
      return { canal: "agenda", href: url.href } as const;
    }
  }

  const mensaje = [`Hola, soy ${ficha.nombre}.`, ...notas].join("\n");
  return { canal: "whatsapp", href: buildWhatsAppUrl(numero, mensaje) } as const;
}
