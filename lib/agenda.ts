import { esMarcador } from "./config";

export type DiaLibre = { fecha: string; horas: string[] };

const DIAS_A_BUSCAR = 30;

/** Dirección de la agenda, o null si falta o no es un enlace web. */
export function urlAgenda(agenda: string): URL | null {
  if (esMarcador(agenda)) return null;
  try {
    // URL.parse no existe en iPhone con iOS anterior a 18.
    const url = new URL(agenda);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

export function urlHorarios(agenda: string, zona: string, ahora: Date): string | null {
  const url = urlAgenda(agenda);
  const [usuario, evento] = url?.pathname.split("/").filter(Boolean) ?? [];
  if (url?.hostname !== "cal.com" || !usuario || !evento) return null;

  const fin = new Date(ahora.getTime() + DIAS_A_BUSCAR * 24 * 60 * 60 * 1000);
  const consulta = new URLSearchParams({
    eventTypeSlug: evento,
    username: usuario,
    start: ahora.toISOString().slice(0, 10),
    end: fin.toISOString().slice(0, 10),
    timeZone: zona,
  });
  return `https://api.cal.com/v2/slots?${consulta}`;
}

/** Convierte la respuesta de Cal.com en días con al menos una hora libre, del más cercano al más lejano. */
export function leerDias(respuesta: unknown): DiaLibre[] {
  const data = (respuesta as { data?: unknown } | null)?.data;
  if (!data || typeof data !== "object") return [];

  return Object.entries(data)
    .map(([fecha, horas]) => ({
      fecha,
      horas: Array.isArray(horas)
        ? horas.map((h) => h?.start).filter((h): h is string => typeof h === "string" && !Number.isNaN(Date.parse(h)))
        : [],
    }))
    .filter(({ horas }) => horas.length > 0)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export async function buscarDias(agenda: string, zona: string): Promise<DiaLibre[]> {
  const url = urlHorarios(agenda, zona, new Date());
  if (!url) return [];
  try {
    const respuesta = await fetch(url, {
      headers: { "cal-api-version": "2024-09-04" },
      signal: AbortSignal.timeout(8000),
    });
    return respuesta.ok ? leerDias(await respuesta.json()) : [];
  } catch {
    return [];
  }
}

export function textoDia(fecha: string): string {
  const texto = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T12:00:00Z`));
  return texto.replace(",", "");
}

export function textoHora(inicio: string, zona: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: zona,
  }).format(new Date(inicio));
}

/** Lleva la agenda directo a la hora elegida; solo falta el correo y confirmar. */
export function enlaceHora(enlace: string, fecha: string, inicio: string): string {
  const url = new URL(enlace);
  url.searchParams.set("date", fecha);
  url.searchParams.set("slot", new Date(inicio).toISOString());
  return url.href;
}
