"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { menu } from "@/content/sitio";
import { Huella } from "./Logo";

export function Header() {
  const ruta = usePathname();
  const desplegable = useRef<HTMLDetailsElement>(null);
  const cerrar = () => desplegable.current?.removeAttribute("open");
  const actual = (href: string) => (ruta === href || ruta + "/" === href ? "page" as const : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-papel px-[clamp(20px,5vw,64px)] py-3">
      <div className="mx-auto flex min-h-12 max-w-[1160px] items-center justify-between gap-5">
        <Link href="/" onClick={cerrar} className="flex min-h-11 items-center gap-2.5">
          <Huella tamano={30} />
          <span className="font-titulo text-[19px] font-semibold tracking-[-0.01em]">The Bear AI</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {menu.map(({ texto, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={actual(href)}
              className="border-b-2 border-transparent py-2.5 text-base font-medium hover:border-linea aria-[current=page]:border-tinta"
            >
              {texto}
            </Link>
          ))}
          <Link href="/diagnostico/" className="boton min-h-[46px]! px-5! text-base!">Agendar diagnóstico</Link>
        </nav>
        <details ref={desplegable} className="lg:hidden">
          <summary className="flex min-h-11 items-center font-semibold">Menú</summary>
          <nav aria-label="Principal, celular" className="absolute inset-x-0 top-full flex flex-col border-b border-linea bg-papel px-5 pb-6 pt-1">
            {menu.map(({ texto, href }) => (
              <Link
                key={href}
                href={href}
                onClick={cerrar}
                aria-current={actual(href)}
                className="flex min-h-[52px] items-center border-b border-linea text-[19px] font-medium"
              >
                {texto}
              </Link>
            ))}
            <Link href="/radiografia/" onClick={cerrar} className="flex min-h-[52px] items-center border-b border-linea text-[19px] font-medium">
              Radiografía
            </Link>
            <Link href="/diagnostico/" onClick={cerrar} className="boton mt-5">Agendar diagnóstico</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
