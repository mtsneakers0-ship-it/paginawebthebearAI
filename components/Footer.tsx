import Link from "next/link";
import { sectores } from "@/content/home";
import { CONTACTO, SITE, esMarcador, urlInstagram } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { AnclaInicio } from "./AnclaInicio";
import { Marcador } from "./Marcadores";

const enlace = "inline-flex min-h-11 items-center underline-offset-2 hover:underline";

export function Footer() {
  return (
    <footer className="bg-carbon px-5 pb-14 text-sm text-hueso">
      <div className="home-column">
        <p>{SITE.nombre} · {SITE.lema}</p>
        <p>
          <a href={urlInstagram()} target="_blank" rel="noopener noreferrer" className="hover:underline">
            @the.bearai
          </a>
          {" · "}
          <Link href="/aviso-de-privacidad/" className="hover:underline">Aviso de privacidad</Link>
        </p>
        <nav aria-label="Especialidades y diagnóstico" className="mt-5">
          <ul className="flex flex-wrap gap-x-5">
            {sectores.map(([titulo]) => (
              <li key={titulo}>
                <AnclaInicio destino="para-quien" className={enlace}>{titulo}</AnclaInicio>
              </li>
            ))}
            <li><Link href="/diagnostico/" className={enlace}>Diagnóstico gratis</Link></li>
          </ul>
        </nav>
        <ul aria-label="Contacto" className="flex flex-wrap items-center gap-x-5">
          <li className="flex items-center gap-2">
            <a
              href={buildWhatsAppUrl(CONTACTO.whatsapp, "Hola, quiero información de The Bear AI")}
              className={enlace}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            {esMarcador(CONTACTO.whatsapp) && <Marcador>{CONTACTO.whatsapp}</Marcador>}
          </li>
          <li>
            {esMarcador(CONTACTO.correo) ? (
              <span>Correo <Marcador>{CONTACTO.correo}</Marcador></span>
            ) : (
              <a href={"mailto:" + CONTACTO.correo} className={enlace}>{CONTACTO.correo}</a>
            )}
          </li>
        </ul>
      </div>
    </footer>
  );
}