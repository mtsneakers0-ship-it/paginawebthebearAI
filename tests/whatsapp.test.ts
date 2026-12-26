import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, telefonoInternacional } from "@/lib/whatsapp";

describe("buildWhatsAppUrl", () => {
  it("usa solo los dígitos del número y codifica el mensaje", () => {
    const url = buildWhatsAppUrl("+52 33 1234 5678", "Hola, ¿qué tal?");
    expect(url).toBe(
      "https://wa.me/523312345678?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F",
    );
  });

  it("sin número válido deja que la persona elija el contacto", () => {
    const url = buildWhatsAppUrl("[WHATSAPP]", "Hola");
    expect(url).toBe("https://api.whatsapp.com/send?text=Hola");
  });

  it("sin mensaje devuelve solo el enlace al número", () => {
    expect(buildWhatsAppUrl("523312345678")).toBe("https://wa.me/523312345678");
  });
});

describe("telefonoInternacional", () => {
  it.each([
    ["33 1234 5678", "+523312345678"],
    ["+52 33 1234 5678", "+523312345678"],
    ["52 1 33 1234 5678", "+523312345678"],
    ["+1 (310) 555-0100", "+13105550100"],
  ])("convierte %s", (entrada, salida) => expect(telefonoInternacional(entrada)).toBe(salida));
});
