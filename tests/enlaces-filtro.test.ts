import { describe, expect, it } from "vitest";
import { enlaceFiltro, type FichaFiltro } from "@/lib/enlaces-filtro";
import { preguntasFiltro } from "@/lib/filtro";
import { codigoVideo } from "@/lib/video";
import { buildDiagnosticoMessage } from "@/lib/whatsapp";

const respuestas = ["Clínica dental", "Carillas", "Sí", "De 5 a 15", "Ya invierto"];
const ficha: FichaFiltro = {
  nombre: "Ana López",
  clinica: "Clínica Sol & Mar",
  municipio: "Zapopan",
  whatsapp: "+52 33 1234 5678",
  respuestas: preguntasFiltro(respuestas[0]).map(({ pregunta }, i) => ({ pregunta, respuesta: respuestas[i] })),
  resultado: "califica",
  motivo: ["Tiene un dentista con cédula a cargo."],
  video: codigoVideo("?v=V_03-az"),
  aceptoAvisoDePrivacidad: true,
};
const agenda = "https://cal.com/the-bear/diagnostico?layout=month_view";
const numero = "+52 33 1234 5678";

function comprobarFicha(texto: string, datos: FichaFiltro) {
  for (const valor of [datos.clinica, datos.municipio, datos.whatsapp, datos.resultado === "califica" ? "Resultado: Califica" : "Resultado: Por revisar", ...datos.motivo]) {
    expect(texto).toContain(valor);
  }
  for (const { pregunta, respuesta } of datos.respuestas) {
    expect(texto).toContain(pregunta + " " + respuesta);
  }
  if (datos.video) expect(texto).toContain("Video de origen: " + datos.video);
}

describe("enlaceFiltro", () => {
  it("prellena el nombre, las notas y el código v en Cal.com", () => {
    const enlace = enlaceFiltro(agenda, numero, ficha);
    const url = new URL(enlace.href);
    expect(enlace.canal).toBe("agenda");
    expect(url.origin + url.pathname).toBe("https://cal.com/the-bear/diagnostico");
    expect(url.searchParams.get("layout")).toBe("month_view");
    expect(url.searchParams.get("name")).toBe(ficha.nombre);
    expect(url.searchParams.get("v")).toBe("V_03-az");
    comprobarFicha(url.searchParams.get("notes") ?? "", ficha);
  });

  it("omite el código cuando no se recibió", () => {
    const url = new URL(enlaceFiltro(agenda, numero, { ...ficha, video: null }).href);
    expect(url.searchParams.has("v")).toBe(false);
    expect(url.searchParams.get("notes")).not.toContain("Video de origen");
  });

  it("envía a revisión por WhatsApp con toda la ficha", () => {
    const revision = { ...ficha, resultado: "por_revisar" as const, motivo: ["Recibes menos de 5 mensajes al día."] };
    const enlace = enlaceFiltro(agenda, numero, revision);
    const url = new URL(enlace.href);
    expect(enlace.canal).toBe("whatsapp");
    expect(url.origin + url.pathname).toBe("https://wa.me/523312345678");
    const texto = url.searchParams.get("text") ?? "";
    expect(texto).toContain(ficha.nombre);
    comprobarFicha(texto, revision);
  });

  it.each(["[LINK_CAL]", "", "javascript:alert(1)"])("usa WhatsApp si la agenda no es un enlace válido (%s)", (sinAgenda) => {
    const enlace = enlaceFiltro(sinAgenda, numero, ficha);
    expect(enlace.canal).toBe("whatsapp");
    comprobarFicha(new URL(enlace.href).searchParams.get("text") ?? "", ficha);
  });
});

describe("codigoVideo", () => {
  it.each(["", "?v=", "?v=á", "?v=A%0A", "?v=A%20B", "?v=uno%2Fdos", "?v=" + "A".repeat(33)])(
    "descarta un código ausente o inválido (%s)",
    (search) => expect(codigoVideo(search)).toBeNull(),
  );

  it("acepta hasta 32 caracteres permitidos y llega al mensaje de diagnóstico", () => {
    const codigo = "V_03-" + "A".repeat(27);
    expect(codigoVideo("?v=" + codigo)).toBe(codigo);
    const mensaje = buildDiagnosticoMessage({ nombre: ficha.nombre, negocio: ficha.clinica, giro: respuestas[0] }, null, codigo);
    expect(mensaje).toContain("Video de origen: " + codigo);
  });
});