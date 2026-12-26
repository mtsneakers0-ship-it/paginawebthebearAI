import { afterEach, describe, expect, it, vi } from "vitest";
import { enviarAWebhook } from "@/lib/webhook";

describe("enviarAWebhook", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("no hace nada si no hay URL configurada", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await enviarAWebhook("", { a: 1 })).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envía los datos como JSON por POST", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    expect(await enviarAWebhook("https://ejemplo.test/hook", { a: 1 })).toBe(true);
    const [url, opciones] = fetchMock.mock.calls[0];
    expect(url).toBe("https://ejemplo.test/hook");
    expect(opciones.method).toBe("POST");
    expect(JSON.parse(opciones.body)).toEqual({ a: 1 });
  });

  it("devuelve false, sin lanzar error, si la red falla", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));
    expect(await enviarAWebhook("https://ejemplo.test/hook", {})).toBe(false);
  });

  it("devuelve false si el servidor responde con error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    expect(await enviarAWebhook("https://ejemplo.test/hook", {})).toBe(false);
  });
});
