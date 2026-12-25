import Link from "next/link";
import { AnclaInicio } from "./AnclaInicio";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-3 bg-carbon px-5 py-3 text-hueso">
      <Link href="/" aria-label="The Bear AI, inicio" className="inline-flex min-h-11 items-center rounded-bear">
        <Logo tamano={30} />
      </Link>
      <AnclaInicio destino="filtro" className="inline-flex min-h-11 items-center justify-center rounded-bear bg-naranja px-3.5 text-[15px] font-semibold text-carbon">
        ¿Califico?
      </AnclaInicio>
    </header>
  );
}