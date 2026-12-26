import { describe, expect, it } from "vitest";
import { ESTADOS } from "@/lib/estados";
import { validarContacto } from "@/lib/validacion";

const valido = {
  nombre: "Ana López",
  clinica: "Clínica Sol",
  estado: "Jalisco",
  municipio: "Zapopan",
  whatsapp: "33 1234 5678",
  acepta: true,
};

describe("validarContacto", () => {
  it("acepta datos completos de cualquiera de los 32 estados", () => {
    expect(new Set(ESTADOS).size).toBe(32);
    for (const estado of ESTADOS) expect(validarContacto({ ...valido, estado })).toEqual({});
  });

  it("pide cada dato que falta", () => {
    const vacio = { nombre: " ", clinica: "", estado: "", municipio: " ", whatsapp: "123", acepta: false };
    expect(Object.keys(validarContacto(vacio)).sort()).toEqual(Object.keys(vacio).sort());
  });

  it("rechaza un estado fuera de la lista", () => {
    expect(validarContacto({ ...valido, estado: "Texas" })).toHaveProperty("estado");
  });
});
