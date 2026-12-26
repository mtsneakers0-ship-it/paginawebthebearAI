import { afterEach, describe, expect, it, vi } from "vitest";
import { buscarDias, enlaceHora, leerDias, textoDia, textoHora, urlHorarios } from "@/lib/agenda";

const agenda = "https://cal.com/the-bear/30min";
const respuesta = {
  data: {
    "2027-01-04": [{ start: "2027-01-04T19:30:00.000-06:00" }],
    "2027-01-02": [],
    "2027-01-01": [{ start: "2027-01-01T14:00:00.000-06:00" }, { start: "mal" }, {}],
  },
};

afterEach(() => vi.unstubAllGlobals());

describe("agenda", () => {
  it("pide los próximos 30 días del evento en la zona de la persona", () => {
    const url = new URL(urlHorarios(agenda, "America/Tijuana", new Date("2026-12-26T05:00:00Z")) ?? "");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      eventTypeSlug: "30min",
      username: "the-bear",
      start: "2026-12-26",
      end: "2027-01-25",
      timeZone: "America/Tijuana",
    });
  });

  it.each(["", "[LINK_CAL]", "https://ejemplo.test/a/b", "https://cal.com/the-bear"])(
    "no consulta horarios con una agenda que no sirve (%s)",
    (mala) => expect(urlHorarios(mala, "UTC", new Date())).toBeNull(),
  );

  it("ordena los días y descarta los vacíos y las horas inválidas", () => {
    expect(leerDias(respuesta)).toEqual([
      { fecha: "2027-01-01", horas: ["2027-01-01T14:00:00.000-06:00"] },
      { fecha: "2027-01-04", horas: ["2027-01-04T19:30:00.000-06:00"] },
    ]);
    for (const mala of [null, {}, { data: null }, { data: { x: 1 } }]) expect(leerDias(mala)).toEqual([]);
  });

  it("devuelve una lista vacía si Cal.com falla", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));
    expect(await buscarDias(agenda, "UTC")).toEqual([]);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    expect(await buscarDias(agenda, "UTC")).toEqual([]);
  });

  it("escribe el día y la hora en español, en la zona de la persona", () => {
    expect(textoDia("2027-01-01")).toBe("viernes 1 de enero");
    expect(textoHora("2027-01-01T14:00:00.000-06:00", "America/Tijuana")).toMatch(/^12:00/);
  });

  it("agrega día y hora sin perder los datos de la persona", () => {
    const url = new URL(enlaceHora(agenda + "?name=Ana", "2027-01-01", "2027-01-01T14:00:00.000-06:00"));
    expect(Object.fromEntries(url.searchParams)).toEqual({
      name: "Ana",
      date: "2027-01-01",
      slot: "2027-01-01T20:00:00.000Z",
    });
  });
});
