import type { Metadata } from "next";
import { DosColumnas, Lista, Portada, Puntos, Seccion } from "@/components/sitio/Bloques";
import { Cierre } from "@/components/sitio/Cierre";
import { condicionesGarantia, fechasGarantia } from "@/content/sitio";
import { LUGARES_TOTALES, textoCupos } from "@/lib/cupos";

export const metadata: Metadata = {
  title: "Garantía",
  description: "Metas por escrito a 3 meses. Si no se cumplen, seguimos trabajando sin cobrarte hasta lograrlas.",
  alternates: { canonical: "/garantia/" },
};

export default function Garantia() {
  return (
    <>
      <Portada
        titulo="Cumplimos las metas o trabajamos gratis."
        texto="El riesgo lo tomamos nosotros. Así funciona la garantía del Plan Agenda Llena 90."
      />
      <Seccion fondo="niebla">
        <h2 className="titulo-2">Los 90 días, por fecha</h2>
        <Puntos puntos={fechasGarantia} columnas={4} />
      </Seccion>
      <Seccion>
        <h2 className="titulo-2">Sin letras chiquitas</h2>
        <DosColumnas>
          {condicionesGarantia.map(({ titulo, puntos }) => (
            <div key={titulo} className="grid content-start gap-4">
              <h3 className="text-[26px] leading-tight">{titulo}</h3>
              <Lista puntos={puntos} />
            </div>
          ))}
        </DosColumnas>
      </Seccion>
      <Seccion fondo="grafito">
        <DosColumnas>
          <h2 className="titulo-2">¿Por qué podemos garantizarlo?</h2>
          <div className="grid gap-4">
            <p className="text-xl">
              Porque no vendemos a cualquiera. Primero vemos si tu clínica califica, y solo tomamos {LUGARES_TOTALES} al mes.
            </p>
            <p className="text-suave-claro">
              {textoCupos()}. Cuando se llenan, la siguiente clínica entra el mes que sigue.
            </p>
          </div>
        </DosColumnas>
      </Seccion>
      <Cierre />
    </>
  );
}
