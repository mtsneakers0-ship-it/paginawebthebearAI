import type { Metadata } from "next";
import Link from "next/link";
import { FlujoRadiografia } from "@/components/formularios/FlujoRadiografia";
import { PaginaFormulario } from "@/components/formularios/PaginaFormulario";

export const metadata: Metadata = {
  title: "Radiografía de pacientes perdidos",
  description: "Contesta 5 preguntas y ve en pantalla el paso por donde se te van los pacientes. Gratis y sin llamada.",
  alternates: { canonical: "/radiografia/" },
};

export default function RadiografiaPagina() {
  return (
    <PaginaFormulario
      titulo="Tu Radiografía de pacientes perdidos."
      texto="Casi toda clínica tiene un paso por donde se le van pacientes. Contesta 5 preguntas, gratis y sin llamada, y encuentra el tuyo:"
      puntos={[
        "Tu paso más débil: captación, seguimiento o cierre",
        "Cuántas personas te escriben al mes",
        "Qué arreglar primero, trabajes o no con nosotros",
      ]}
      pie={<Link href="/diagnostico/" className="enlace">Prefiero agendar una llamada</Link>}
    >
      <FlujoRadiografia />
    </PaginaFormulario>
  );
}
