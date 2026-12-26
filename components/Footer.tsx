import Link from "next/link";
import { menu } from "@/content/sitio";
import { SITE, urlInstagram } from "@/lib/config";
import { Huella } from "./Logo";

const enlace = "inline-flex min-h-11 items-center underline underline-offset-4";

export function Footer() {
  return (
    <footer className="border-t border-linea-oscura bg-tinta px-[clamp(20px,5vw,64px)] py-9 text-[15px] text-papel">
      <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-x-12 gap-y-5">
        <p className="flex items-center gap-3">
          <Huella tamano={28} />
          {SITE.nombre}. {SITE.lema}.
        </p>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6">
          {menu.map(({ texto, href }) => (
            <Link key={href} href={href} className={enlace}>{texto}</Link>
          ))}
          <Link href="/radiografia/" className={enlace}>Radiografía</Link>
          <a href={urlInstagram()} target="_blank" rel="noopener noreferrer" className={enlace}>Instagram</a>
          <Link href="/aviso-de-privacidad/" className={enlace}>Aviso de privacidad</Link>
        </nav>
      </div>
    </footer>
  );
}
