import { LUGARES_DISPONIBLES, LUGARES_TOTALES, textoCupos } from "@/lib/cupos";
import { DosOpciones, Seccion } from "./Bloques";

export function Cierre() {
  return (
    <Seccion fondo="tinta">
      <div className="grid gap-6">
        <h2 className="titulo-2">Empieza por saber dónde se te van los pacientes.</h2>
        <p className="text-lg text-suave-claro">
          Agenda un diagnóstico de 30 minutos con nosotros. Si no quieres llamada, contesta 5 preguntas y ve
          tu <strong className="font-semibold text-papel">Radiografía de pacientes perdidos</strong> en pantalla.
          Las dos son gratis.
        </p>
        <DosOpciones />
        <p className="text-[15px] text-suave-claro">{textoCupos(LUGARES_DISPONIBLES, LUGARES_TOTALES)}.</p>
      </div>
    </Seccion>
  );
}
