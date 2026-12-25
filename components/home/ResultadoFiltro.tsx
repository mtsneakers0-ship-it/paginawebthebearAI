import type { RefObject } from "react";
import { filtro } from "@/content/home";
import { CONTACTO, urlInstagram } from "@/lib/config";
import { enlaceFiltro, type FichaFiltro } from "@/lib/enlaces-filtro";
import type { EvaluacionFiltro } from "@/lib/filtro";

export function ResultadoFiltro({
  resultado,
  ficha,
  encabezado,
}: {
  resultado: EvaluacionFiltro["resultado"];
  ficha: FichaFiltro | null;
  encabezado: RefObject<HTMLHeadingElement | null>;
}) {
  const contenido = filtro.resultados[resultado];
  const enlace = ficha ? enlaceFiltro(CONTACTO.agenda, CONTACTO.whatsapp, ficha) : null;
  const accion = enlace?.canal === "whatsapp" ? filtro.resultados.por_revisar.accion : contenido.accion;

  return (
    <div className="flex flex-col gap-3.5 rounded-bear bg-carbon p-6 text-hueso">
      <h3 className="home-result-title" ref={encabezado} tabIndex={-1}>{contenido.titulo}</h3>
      <p>{enlace?.canal === "whatsapp" && resultado === "califica" ? filtro.agendaPorWhatsApp : contenido.texto}</p>
      <a
        href={enlace?.href ?? urlInstagram()}
        target="_blank"
        rel="noopener noreferrer"
        className={resultado === "no_califica" ? "home-action home-action-outline" : "home-action"}
      >
        {accion}
      </a>
    </div>
  );
}