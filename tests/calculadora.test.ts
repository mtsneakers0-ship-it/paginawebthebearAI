import { describe, expect, it } from "vitest";
import { calcularSinRespuesta } from "@/lib/calculadora";

describe("calcularSinRespuesta", () => {
  it("calcula los mensajes mensuales con los valores iniciales", () => {
    expect(calcularSinRespuesta(15, 4)).toBe(180);
  });

  it("redondea el resultado al entero más cercano", () => {
    expect(calcularSinRespuesta("2.5", "1")).toBe(8);
  });

  it("limita a un rango de 0 a 10 y descarta mensajes negativos", () => {
    expect(calcularSinRespuesta(5, 11)).toBe(150);
    expect(calcularSinRespuesta(5, -1)).toBe(0);
    expect(calcularSinRespuesta(-1, 5)).toBe(0);
  });

  it("trata entradas vacías o inválidas como cero", () => {
    expect(calcularSinRespuesta("", 4)).toBe(0);
    expect(calcularSinRespuesta(15, "")).toBe(0);
    expect(calcularSinRespuesta("inválido", 4)).toBe(0);
    expect(calcularSinRespuesta(15, NaN)).toBe(0);
    expect(calcularSinRespuesta(Infinity, 4)).toBe(0);
    expect(calcularSinRespuesta(1e308, "")).toBe(0);
  });
});
