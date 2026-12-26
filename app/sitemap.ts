import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/sistema/",
    "/garantia/",
    "/nosotros/",
    "/preguntas/",
    "/diagnostico/",
    "/radiografia/",
    "/aviso-de-privacidad/",
  ].map((ruta) => ({
    url: new URL(ruta, SITE.url).href,
  }));
}