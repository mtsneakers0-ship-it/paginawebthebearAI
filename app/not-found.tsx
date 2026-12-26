import Link from "next/link";
import { Portada } from "@/components/sitio/Bloques";

export default function NoEncontrada() {
  return (
    <>
      <Portada titulo="Esta página no existe." texto="Puede que el enlace esté mal escrito o que ya no exista." />
      <div className="mx-auto max-w-[1160px] px-[clamp(20px,5vw,64px)] pb-24 xl:px-0">
        <Link href="/" className="boton">Volver al inicio</Link>
      </div>
    </>
  );
}
