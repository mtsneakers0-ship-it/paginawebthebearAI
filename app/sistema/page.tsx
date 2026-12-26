import type { Metadata } from "next";
import { Portada, Puntos, Seccion } from "@/components/sitio/Bloques";
import { Cierre } from "@/components/sitio/Cierre";
import { cifras, comparacion, recorrido, valor } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Sistema CSC",
  description:
    "Captación, Seguimiento y Cierre: anuncios, página que filtra y chatbot de WhatsApp en un solo sistema para tu clínica.",
  alternates: { canonical: "/sistema/" },
};

const celda = "py-4 pr-2.5 align-top sm:pr-5";

export default function Sistema() {
  return (
    <>
      <Portada
        titulo="Sistema CSC: Captación, Seguimiento y Cierre."
        texto="Tres trabajos que casi siempre hacen tres proveedores distintos. Aquí son uno solo, y por eso no se pierde nadie en medio."
      />

      <Seccion fondo="niebla">
        <h2 className="titulo-2">El recorrido de tu paciente</h2>
        <ol>
          {recorrido.map(([titulo, texto], i) => (
            <li key={titulo} className="grid grid-cols-[44px_1fr] gap-4 border-t border-linea py-6 sm:grid-cols-[88px_1fr]">
              <span aria-hidden="true" className="font-titulo text-3xl font-semibold leading-none text-suave">{i + 1}</span>
              <div className="grid gap-2">
                <h3 className="text-2xl leading-tight">{titulo}</h3>
                <p className="text-suave">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion>
        <h2 className="titulo-2">Por qué funciona cuando lo demás no alcanza</h2>
        <table className="w-full border-collapse text-left text-sm sm:text-[17px]">
          <thead>
            <tr className="border-b border-tinta align-bottom">
              <td />
              {["Agencia de anuncios", "Chatbot suelto", "The Bear AI"].map((nombre) => (
                <th key={nombre} scope="col" className={celda + " align-bottom font-semibold"}>{nombre}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparacion.map(([punto, agencia, chatbot, bear]) => (
              <tr key={punto} className="border-b border-linea">
                <th scope="row" className={celda + " font-medium"}>{punto}</th>
                <td className={celda + " text-suave"}>{agencia}</td>
                <td className={celda + " text-suave"}>{chatbot}</td>
                <td className={celda + " font-semibold"}>{bear}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-suave">Comparación general según lo que suele incluir cada servicio.</p>
      </Seccion>

      <Seccion fondo="tinta">
        <h2 className="titulo-2">Lo que ganas y lo que te ahorras</h2>
        <Puntos puntos={valor} columnas={4} oscuro />
      </Seccion>

      <Seccion>
        <h2 className="titulo-2">Contestar tarde sí cuesta</h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {cifras.map(({ numero, texto, fuente, url }) => (
            <li key={numero} className="flex flex-col gap-2.5 border-t border-tinta pt-5">
              <strong className="font-titulo text-[56px] font-semibold leading-none tracking-[-0.025em]">{numero}</strong>
              <p>{texto}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-suave underline">{fuente}</a>
            </li>
          ))}
        </ul>
      </Seccion>

      <Cierre />
    </>
  );
}
