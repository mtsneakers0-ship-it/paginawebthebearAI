import type { ReactNode } from "react";
import { Lista } from "@/components/sitio/Bloques";

export function PaginaFormulario({
  titulo,
  texto,
  puntos,
  pie,
  children,
}: {
  titulo: string;
  texto: string;
  puntos: readonly string[];
  pie: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="bg-niebla px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,88px)]">
      <div className="mx-auto grid max-w-[1160px] items-start gap-[clamp(36px,5vw,72px)] lg:grid-cols-2">
        <div className="flex flex-col items-start gap-[22px]">
          <h1 className="text-[clamp(38px,4.6vw,58px)] leading-[1.04]">{titulo}</h1>
          <p className="text-lg text-suave">{texto}</p>
          <Lista puntos={puntos} />
          {pie}
        </div>
        <div className="rounded-bear border border-linea bg-papel p-[clamp(20px,3vw,36px)]">{children}</div>
      </div>
    </section>
  );
}
