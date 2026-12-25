import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { casos } from "@/content/casos";

const hayCasos = casos.length > 0;

export const metadata: Metadata = {
  title: "Casos de éxito",
  description: "Clínicas que ya trabajan con The Bear AI y lo que lograron.",
  alternates: { canonical: "/casos" },
  robots: hayCasos ? undefined : { index: false, follow: true },
};

export default function Casos() {
  return (
    <>
      <section className="bg-carbon text-hueso">
        <Container className="py-16 md:py-20">
          <h1 className="max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Casos de éxito
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-hueso/85">
            {hayCasos
              ? "Clínicas reales y los números que lograron."
              : "Estamos preparando los primeros casos reales. Aquí aparecerán con el permiso de cada clínica."}
          </p>
        </Container>
      </section>

      <section className="on-hueso py-16 md:py-24">
        <Container>
          {hayCasos && (
            <ul className="mb-10 grid gap-6 md:grid-cols-2">
              {casos.map((c) => (
                <li key={c.clinica} className="rounded-bear border-2 border-carbon p-6">
                  <p className="text-sm font-semibold uppercase tracking-widest text-carbon/70">{c.giro}</p>
                  <h2 className="mt-1 text-2xl">{c.clinica}</h2>
                  <dl className="mt-4 grid gap-3">
                    {[
                      ["El problema", c.problema],
                      ["Qué hicimos", c.queHicimos],
                      ["El resultado", c.resultado],
                    ].map(([titulo, texto]) => (
                      <div key={titulo}>
                        <dt className="font-semibold">{titulo}</dt>
                        <dd className="text-carbon/80">{texto}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          )}
          <Button href="/diagnostico/" variante="secundario-claro">
            Haz tu diagnóstico gratis
          </Button>
        </Container>
      </section>
    </>
  );
}