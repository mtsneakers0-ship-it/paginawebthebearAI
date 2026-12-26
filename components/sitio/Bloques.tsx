import Link from "next/link";
import type { ReactNode } from "react";

const fondos = {
  papel: "bg-papel text-tinta",
  niebla: "bg-niebla text-tinta",
  tinta: "bg-tinta text-papel",
  grafito: "bg-[#1b1e21] text-papel",
};

export function Seccion({
  fondo = "papel",
  className = "",
  children,
}: {
  fondo?: keyof typeof fondos;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`${fondos[fondo]} px-[clamp(20px,5vw,64px)] py-[clamp(64px,9vw,120px)]`}>
      <div className={`mx-auto flex max-w-[1160px] flex-col gap-[clamp(28px,4vw,48px)] ${className}`}>{children}</div>
    </section>
  );
}

export function Portada({ titulo, texto }: { titulo: string; texto?: string }) {
  return (
    <section className="bg-papel px-[clamp(20px,5vw,64px)] py-[clamp(56px,8vw,104px)]">
      <div className="mx-auto grid max-w-[1160px] gap-6">
        <h1 className="titulo-1">{titulo}</h1>
        {texto && <p className="text-xl text-suave">{texto}</p>}
      </div>
    </section>
  );
}

/** Dos columnas que se apilan en celular. */
export function DosColumnas({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-14 lg:grid-cols-2 lg:gap-16 ${className}`}>{children}</div>;
}

export function Puntos({
  puntos,
  oscuro = false,
  columnas,
}: {
  puntos: { titulo: string; texto: string }[];
  oscuro?: boolean;
  columnas: 3 | 4;
}) {
  return (
    <ul className={`grid gap-8 ${columnas === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {puntos.map(({ titulo, texto }) => (
        <li key={titulo} className={`flex flex-col gap-2.5 border-t pt-5 ${oscuro ? "border-linea-oscura" : "border-tinta"}`}>
          <h3 className={columnas === 3 ? "text-[26px] leading-tight" : "text-[22px] leading-tight"}>{titulo}</h3>
          <p className={oscuro ? "text-base text-suave-claro" : "text-base text-suave"}>{texto}</p>
        </li>
      ))}
    </ul>
  );
}

export function Lista({ puntos }: { puntos: readonly string[] }) {
  return (
    <ul className="w-full">
      {puntos.map((punto) => (
        <li key={punto} className="border-t border-linea py-4 font-medium">{punto}</li>
      ))}
    </ul>
  );
}

export function PasosRadiografia({ pasos }: { pasos: { paso: string; estado: string; detalle: string }[] }) {
  return (
    <ul className="grid gap-3.5">
      {pasos.map(({ paso, estado, detalle }) => (
        <li key={paso} className="border-t border-linea pt-3.5">
          <div className="flex justify-between gap-4 font-semibold">
            <span>{paso}</span>
            <span className="text-right">{estado}</span>
          </div>
          <p className="mt-1 text-base text-suave">{detalle}</p>
        </li>
      ))}
    </ul>
  );
}

export function DosOpciones() {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
      <Link href="/diagnostico/" className="boton">Agendar mi diagnóstico gratis</Link>
      <Link href="/radiografia/" className="enlace">Prefiero la Radiografía, sin llamada</Link>
    </div>
  );
}
