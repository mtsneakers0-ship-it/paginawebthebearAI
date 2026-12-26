import type { Metadata } from "next";
import Link from "next/link";
import { FiltroDiagnostico } from "@/components/formularios/FiltroDiagnostico";
import { PaginaFormulario } from "@/components/formularios/PaginaFormulario";
import { LUGARES_DISPONIBLES, LUGARES_TOTALES, textoCupos } from "@/lib/cupos";

export const metadata: Metadata = {
  title: "Diagnóstico gratis",
  description:
    "Diagnóstico gratis de 30 minutos para clínicas de medicina estética, dental y dermatología en todo México.",
  alternates: { canonical: "/diagnostico/" },
};

export default function Diagnostico() {
  return (
    <PaginaFormulario
      titulo="Agenda tu diagnóstico gratis."
      texto="Contesta 5 preguntas. Si tu clínica califica, eliges la hora. En 30 minutos:"
      puntos={[
        "Revisamos juntos dónde se te van los pacientes",
        "Vemos qué metas son posibles en tu ciudad",
        "Te decimos cuánto cuesta para tu clínica",
      ]}
      pie={
        <>
          <p className="text-base">{textoCupos(LUGARES_DISPONIBLES, LUGARES_TOTALES)}.</p>
          <Link href="/radiografia/" className="enlace">¿Sin llamada? Pide tu Radiografía</Link>
        </>
      }
    >
      <FiltroDiagnostico />
    </PaginaFormulario>
  );
}
