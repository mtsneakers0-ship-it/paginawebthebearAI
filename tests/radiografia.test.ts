import { describe, expect, it } from "vitest";
import { enlaceRadiografia, evaluarRadiografia, preguntasRadiografia } from "@/lib/radiografia";

describe("evaluarRadiografia", () => {
  it("espera las cinco respuestas", () => {
    expect(evaluarRadiografia([1, 1, 1, 1])).toBeNull();
  });

  it.each([
    [[1, 1, 2, 1, 2], "seguimiento", "de noche"],
    [[1, 2, 1, 0, 0], "seguimiento", "en minutos"],
    [[1, 0, 1, 2, 0], "cierre", "Volver a escribir"],
    [[1, 0, 0, 0, 1], "captación", "anuncios"],
    [[1, 0, 0, 0, 0], "punto ciego", "Medir"],
  ])("señala el paso más débil para %j", (respuestas, paso, arreglo) => {
    const r = evaluarRadiografia(respuestas);
    expect(r?.titulo).toContain(paso);
    expect(r?.arreglo).toContain(arreglo);
  });

  it("siempre da título, tres pasos completos y un arreglo", () => {
    const combinaciones = preguntasRadiografia.reduce<number[][]>(
      (previas, { opciones }) => previas.flatMap((p) => opciones.map((_, i) => [...p, i])),
      [[]],
    );
    expect(combinaciones).toHaveLength(324);
    for (const c of combinaciones) {
      expect(JSON.stringify(evaluarRadiografia(c))).not.toMatch(/undefined|null/);
      expect(evaluarRadiografia(c)?.pasos.every((p) => p.paso && p.estado && p.detalle)).toBe(true);
    }
  });
});

it("enlaceRadiografia manda la ficha completa por WhatsApp", () => {
  const url = new URL(
    enlaceRadiografia("523312345678", {
      origen: "radiografia",
      nombre: "Ana",
      clinica: "Clínica Sol & Mar",
      giro: "Clínica dental",
      estado: "Jalisco",
      municipio: "Zapopan",
      whatsapp: "33 1234 5678",
      respuestas: [{ pregunta: "¿Cuánto tardas en contestar?", respuesta: "Minutos" }],
      resultado: "Tu punto más débil es el cierre.",
      video: "V03",
      aceptoAvisoDePrivacidad: true,
    }),
  );
  const texto = url.searchParams.get("text") ?? "";
  for (const dato of ["Ana", "Sol & Mar", "Clínica dental", "Jalisco", "Zapopan", "Minutos", "el cierre", "V03"]) {
    expect(texto).toContain(dato);
  }
});
