import type { Metadata } from "next";
import Image from "next/image";
import { Huella } from "@/components/Logo";
import { DosColumnas, Portada, Puntos, Seccion } from "@/components/sitio/Bloques";
import { Cierre } from "@/components/sitio/Cierre";
import { valores } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "La misión y los valores de The Bear AI, el oso que no hiberna.",
  alternates: { canonical: "/nosotros/" },
};

export default function Nosotros() {
  return (
    <>
      <Portada
        titulo="El oso que no hiberna."
        texto="The Bear AI instala en tu clínica un sistema que atrae, responde y agenda pacientes mientras tú te dedicas a atenderlos."
      />
      <Seccion fondo="niebla">
        <DosColumnas className="items-center">
          <Image
            src="/img/recepcion.jpg"
            alt="Recepción de una clínica estética"
            width={1400}
            height={933}
            className="aspect-[3/2] w-full rounded-bear object-cover"
          />
          <div className="grid gap-4">
            <p className="text-xl font-semibold">Nuestra misión</p>
            <h2 className="titulo-2">Que ninguna clínica pierda a un paciente por no contestarle a tiempo.</h2>
          </div>
        </DosColumnas>
      </Seccion>
      <Seccion>
        <h2 className="titulo-2">En qué creemos</h2>
        <Puntos puntos={valores} columnas={4} />
      </Seccion>
      <Seccion fondo="tinta">
        <DosColumnas className="items-center">
          <div className="grid gap-5">
            <h2 className="titulo-2">Por qué un oso</h2>
            <p className="text-[19px] text-suave-claro">
              Un oso guarda fuerza para el invierno. El nuestro no se duerme: cuida tu agenda en temporada alta y
              en temporada baja.
            </p>
            <p className="text-suave-claro">
              Nuestra huella crece de izquierda a derecha, como queremos que crezca tu clínica.
            </p>
          </div>
          <div className="flex justify-center"><Huella tamano={220} /></div>
        </DosColumnas>
      </Seccion>
      <Seccion>
        <div className="grid gap-4">
          <h2 className="titulo-2">Said Chávez</h2>
          <p className="text-[19px] text-suave">
            Fundador de The Bear AI. Es quien revisa tu clínica en el diagnóstico y acuerda contigo las metas.
          </p>
        </div>
      </Seccion>
      <Cierre />
    </>
  );
}
