import { describe, expect, it } from "vitest";
import { evaluarFiltro, preguntasFiltro } from "@/lib/filtro";

const respuestas = [
  "Clínica de medicina estética o capilar",
  "Capilar",
  "Sí",
  "De 5 a 15",
  "Ya invierto",
];

describe("preguntasFiltro", () => {
  it.each([
    ["Clínica de medicina estética o capilar", ["Capilar", "Cirugía plástica", "Inyectables", "Corporal", "Piel y láser"]],
    ["Clínica dental", ["Carillas", "Ortodoncia", "Blanqueamiento", "Implantes"]],
    ["Consultorio de dermatología", ["Acné", "Manchas", "Láser", "Otros tratamientos de piel"]],
    ["Consultorio médico con servicios estéticos", ["Capilar", "Inyectables", "Corporal", "Piel y láser"]],
  ])("ofrece los tratamientos de %s en la segunda pregunta", (giro, opciones) => {
    expect(preguntasFiltro(giro)[1].opciones).toEqual(opciones);
  });

  it("mantiene las cinco preguntas en el orden aprobado", () => {
    expect(preguntasFiltro().map(({ pregunta }) => pregunta)).toEqual([
      "¿Qué es tu negocio?",
      "¿Qué quieres llenar primero?",
      "¿Hay un médico o dentista con cédula a cargo?",
      "¿Cuántos mensajes te llegan al día?",
      "¿Inviertes en anuncios?",
    ]);
  });
});

describe("evaluarFiltro", () => {
  it.each(["Spa o estética sin médico", "Otro giro"])("termina en la primera pregunta para %s", (giro) => {
    expect(evaluarFiltro([giro])).toEqual({
      resultado: "no_califica",
      motivo: [expect.any(String)],
    });
  });

  it("termina en la tercera pregunta sin profesional a cargo, aunque el giro esté por revisar", () => {
    expect(evaluarFiltro(["Consultorio médico con servicios estéticos", "Capilar", "No"])).toEqual({
      resultado: "no_califica",
      motivo: [expect.stringContaining("cédula")],
    });
  });

  it("espera las cinco respuestas cuando no hay descarte inmediato", () => {
    expect(evaluarFiltro([])).toBeNull();
    expect(evaluarFiltro(respuestas.slice(0, 4))).toBeNull();
  });

  it.each([
    [0, "Consultorio médico con servicios estéticos", "servicios estéticos"],
    [2, "Está en trámite", "en trámite"],
    [3, "Menos de 5", "menos de 5"],
    [4, "Por ahora no quiero invertir", "invertir"],
  ])("envía a revisión por la respuesta %s: %s", (indice, respuesta, motivo) => {
    const entrada = respuestas.map((actual, i) => (i === indice ? respuesta : actual));
    expect(evaluarFiltro(entrada)).toEqual({
      resultado: "por_revisar",
      motivo: [expect.stringContaining(motivo)],
    });
  });

  it("conserva todos los motivos de revisión", () => {
    expect(evaluarFiltro(["Consultorio médico con servicios estéticos", "Capilar", "Está en trámite", "Menos de 5", "Por ahora no quiero invertir"])).toEqual({
      resultado: "por_revisar",
      motivo: [
        expect.stringContaining("servicios estéticos"),
        expect.stringContaining("en trámite"),
        expect.stringContaining("menos de 5"),
        expect.stringContaining("invertir"),
      ],
    });
  });

  it.each([
    ["Clínica de medicina estética o capilar", "Capilar", "Ya invierto"],
    ["Clínica dental", "Carillas", "Todavía no, pero quiero empezar"],
    ["Consultorio de dermatología", "Láser", "Ya invierto"],
  ])("califica a %s con cédula, suficientes mensajes y disposición para invertir", (giro, tratamiento, inversion) => {
    expect(evaluarFiltro([giro, tratamiento, "Sí", "De 5 a 15", inversion])).toEqual({
      resultado: "califica",
      motivo: [expect.stringContaining("cédula")],
    });
  });
});
