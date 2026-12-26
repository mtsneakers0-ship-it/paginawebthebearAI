import { afterEach, expect, it, vi } from "vitest";
import { guardarVideo, videoDeOrigen } from "@/lib/video";

afterEach(() => vi.unstubAllGlobals());

function ventana(search: string, datos: Record<string, string>) {
  vi.stubGlobal("window", {
    location: { search },
    sessionStorage: {
      getItem: (k: string) => datos[k] ?? null,
      setItem: (k: string, v: string) => void (datos[k] = v),
    },
  });
}

it("recuerda el video al pasar a una página sin el código", () => {
  const datos = {};
  ventana("?v=V03", datos);
  guardarVideo();
  ventana("", datos);
  guardarVideo();
  expect(videoDeOrigen()).toBe("V03");
});

it("sigue sin error si el navegador bloquea el almacenamiento", () => {
  vi.stubGlobal("window", { location: { search: "" }, get sessionStorage() { throw new Error("bloqueado"); } });
  expect(videoDeOrigen()).toBeNull();
});
