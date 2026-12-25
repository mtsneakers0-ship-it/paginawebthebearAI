import { describe, expect, it } from "vitest";
import { LUGARES_DISPONIBLES, LUGARES_TOTALES, textoCupos } from "@/lib/cupos";

describe("textoCupos", () => {
  it("usa la misma disponibilidad en los dos textos", () => {
    expect(textoCupos()).toBe(textoCupos(LUGARES_DISPONIBLES));
    expect(textoCupos(2)).toBe("Quedan 2 lugares este mes");
    expect(textoCupos(2, LUGARES_TOTALES)).toBe("Quedan 2 de 3 lugares este mes");
  });

  it("usa el singular cuando queda un lugar", () => {
    expect(textoCupos(1)).toBe("Queda 1 lugar este mes");
    expect(textoCupos(1, 3)).toBe("Queda 1 lugar de 3 este mes");
  });

  it("explica cuando ya no hay lugares", () => {
    expect(textoCupos(0)).toBe("Este mes ya no quedan lugares");
    expect(textoCupos(0, 3)).toBe("Este mes ya no quedan lugares");
  });
});