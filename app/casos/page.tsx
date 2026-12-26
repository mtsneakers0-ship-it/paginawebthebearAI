import type { Metadata } from "next";
import { Portada, Seccion } from "@/components/sitio/Bloques";
import { Cierre } from "@/components/sitio/Cierre";
import { casos } from "@/content/casos";

const hayCasos = casos.length > 0;

export const metadata: Metadata = {
  title: "Casos de éxito",
  description: "Clínicas que ya trabajan con The Bear AI y lo que lograron.",
  alternates: { canonical: "/casos/" },
  robots: hayCasos ? undefined : { index: false, follow: true },
};

export default function Casos() {
  return (
    <>
      <Portada
        titulo="Casos de éxito"
        texto={
          hayCasos
            ? "Clínicas reales y los números que lograron."
            : "Estamos preparando los primeros casos reales. Aquí aparecerán con el permiso de cada clínica."
        }
      />
      {hayCasos && (
        <Seccion fondo="niebla">
          <ul className="grid gap-8 md:grid-cols-2">
            {casos.map((c) => (
              <li key={c.clinica} className="rounded-bear border border-linea bg-papel p-6">
                <p className="text-[15px] text-suave">{c.giro}</p>
                <h2 className="mt-1 text-[26px] leading-tight">{c.clinica}</h2>
                <dl className="mt-4 grid gap-3">
                  {[
                    ["El problema", c.problema],
                    ["Qué hicimos", c.queHicimos],
                    ["El resultado", c.resultado],
                  ].map(([titulo, texto]) => (
                    <div key={titulo}>
                      <dt className="font-semibold">{titulo}</dt>
                      <dd className="text-suave">{texto}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </Seccion>
      )}
      <Cierre />
    </>
  );
}
