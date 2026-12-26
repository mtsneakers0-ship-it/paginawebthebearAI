import type { Metadata } from "next";
import { Portada, Seccion } from "@/components/sitio/Bloques";
import { Cierre } from "@/components/sitio/Cierre";
import { preguntasFrecuentes } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Resultados, garantía, costos, contrato y cómo funciona el Sistema CSC en tu clínica.",
  alternates: { canonical: "/preguntas/" },
};

export default function Preguntas() {
  return (
    <>
      <Portada titulo="Preguntas frecuentes" texto="Lo que casi todas las clínicas quieren saber antes de empezar." />
      <Seccion fondo="niebla">
        {preguntasFrecuentes.map(({ titulo, preguntas }) => (
          <div key={titulo} className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <h2 className="text-[26px] leading-tight">{titulo}</h2>
            <div>
              {preguntas.map(([pregunta, respuesta]) => (
                <details key={pregunta} className="group border-t border-linea">
                  <summary className="flex min-h-[60px] items-center justify-between gap-4 py-3.5 text-[19px] font-semibold">
                    {pregunta}
                    <span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-suave">{respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </Seccion>
      <Cierre />
    </>
  );
}
