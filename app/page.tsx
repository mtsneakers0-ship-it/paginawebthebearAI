import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DosColumnas, DosOpciones, Lista, PasosRadiografia, Puntos, Seccion } from "@/components/sitio/Bloques";
import { CalculadoraInicio } from "@/components/sitio/CalculadoraInicio";
import { Cierre } from "@/components/sitio/Cierre";
import { ejemploRadiografia, especialidades, incluye, sistemaCsc, solucionNocturna } from "@/content/sitio";
import { LUGARES_TOTALES, textoCupos } from "@/lib/cupos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Inicio() {
  return (
    <>
      <section className="bg-papel px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,88px)]">
        <div className="mx-auto grid max-w-[1160px] items-center gap-[clamp(36px,5vw,72px)] lg:grid-cols-[1.15fr_1fr]">
          <div className="grid gap-6">
            <p className="text-base text-suave">Clínicas de estética, dental y dermatología en todo México</p>
            <h1 className="text-[clamp(40px,5.2vw,64px)] leading-[1.02]">
              Escala tu clínica con nuestro Sistema CSC y su infraestructura de IA
            </h1>
            <p className="text-[19px]">
              Captación, seguimiento y cierre de pacientes en un solo sistema. Más valoraciones agendadas en 90
              días o trabajamos gratis.
            </p>
            <DosOpciones />
            <p className="text-[15px] text-suave">Tomamos {LUGARES_TOTALES} clínicas al mes. {textoCupos()}.</p>
          </div>
          <Image
            src="/img/consulta.jpg"
            alt="Consulta en clínica estética"
            width={1200}
            height={1500}
            preload
            className="aspect-[4/5] max-h-[640px] w-full rounded-bear object-cover"
          />
        </div>
      </section>

      <Seccion fondo="tinta">
        <DosColumnas>
          <div className="flex flex-col items-start gap-[22px]">
            <h2 className="titulo-2">¿Por dónde se te van los pacientes?</h2>
            <p className="text-[19px] text-suave-claro">
              Si todavía no quieres una llamada, empieza por tu{" "}
              <strong className="font-semibold text-papel">Radiografía de pacientes perdidos</strong>. Contestas 5
              preguntas y ves en pantalla tu paso más débil y qué arreglar primero.
            </p>
            <Link href="/radiografia/" className="boton">Ver mi Radiografía gratis</Link>
            <Link href="/diagnostico/" className="enlace">Prefiero el diagnóstico con llamada</Link>
          </div>
          <div className="grid gap-4 self-start rounded-bear bg-papel p-[clamp(24px,3vw,36px)] text-tinta">
            <p className="text-[15px] text-suave">Ejemplo de una Radiografía</p>
            <h3 className="text-[28px] leading-tight">Tu punto más débil es el seguimiento.</h3>
            <PasosRadiografia pasos={ejemploRadiografia} />
          </div>
        </DosColumnas>
      </Seccion>

      <Seccion fondo="niebla">
        <h2 className="titulo-2">Así trabaja el Sistema CSC de punta a punta.</h2>
        <Puntos puntos={sistemaCsc} columnas={3} />
        <Link href="/sistema/" className="enlace self-start">Ver el sistema paso a paso</Link>
      </Seccion>

      <Seccion fondo="tinta">
        <DosColumnas>
          <div className="grid gap-7">
            <h2 className="titulo-2">Son las 10 de la noche. Un paciente pregunta. ¿Quién le contesta?</h2>
            <p className="text-lg text-suave-claro">
              Mientras atiendes, cenas o duermes, esa persona ya le escribió a otra clínica.
            </p>
            <div>
              <h3 className="mb-5 text-[26px] leading-tight">Con The Bear AI, nadie se queda sin respuesta</h3>
              <dl>
                {solucionNocturna.map(([cuando, que]) => (
                  <div key={cuando} className="grid gap-1 border-t border-linea-oscura py-4 sm:grid-cols-[150px_1fr] sm:gap-5">
                    <dt className="font-semibold">{cuando}</dt>
                    <dd className="text-suave-claro">{que}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <CalculadoraInicio />
        </DosColumnas>
      </Seccion>

      <Seccion>
        <h2 className="titulo-2">Hecho para clínicas como la tuya.</h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {especialidades.map(({ titulo, texto, imagen, alt }) => (
            <li key={titulo} className="flex flex-col gap-3">
              <Image src={imagen} alt={alt} width={1400} height={933} className="aspect-[4/3] w-full rounded-bear object-cover" />
              <h3 className="text-[22px] leading-tight">{titulo}</h3>
              <p className="text-base text-suave">{texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion fondo="niebla">
        <DosColumnas>
          <div className="flex flex-col items-start gap-5">
            <h2 className="titulo-2">Plan Agenda Llena 90</h2>
            <h3 className="text-2xl leading-tight">Sistema CSC: Captación, Seguimiento y Cierre</h3>
            <p className="text-[19px] text-suave">Todo el sistema instalado y ajustado en 3 meses.</p>
            <p>
              <strong className="font-semibold">¿Por qué 90 días?</strong> El primer mes conocemos tu mercado. El
              segundo y el tercero ajustamos con lo que ya funcionó.
            </p>
            <p>
              <strong className="font-semibold">¿Por qué solo {LUGARES_TOTALES} clínicas al mes?</strong> Porque cada
              sistema se arma a mano y necesita atención al arrancar.
            </p>
            <Link href="/diagnostico/" className="boton">Ver si mi clínica califica</Link>
          </div>
          <Lista puntos={incluye} />
        </DosColumnas>
      </Seccion>

      <Seccion>
        <DosColumnas>
          <h2 className="titulo-2">Si no cumplimos, no pagas más.</h2>
          <div className="flex flex-col items-start gap-4">
            <p className="text-xl">
              Antes de empezar acordamos metas con número. Si al terminar los 3 meses no se cumplen, seguimos
              trabajando sin cobrarte hasta lograrlas.
            </p>
            <p className="text-base text-suave">La inversión en anuncios se paga aparte.</p>
            <Link href="/garantia/" className="enlace">Leer la garantía completa</Link>
          </div>
        </DosColumnas>
      </Seccion>

      <Seccion fondo="niebla">
        <DosColumnas className="items-center">
          <Image
            src="/img/recepcion.jpg"
            alt="Recepción de una clínica estética"
            width={1400}
            height={933}
            className="aspect-[3/2] w-full rounded-bear object-cover"
          />
          <div className="flex flex-col items-start gap-5">
            <h2 className="titulo-2">El paciente que pregunta hoy, decide hoy.</h2>
            <p className="text-[19px] text-suave">
              Nuestra misión es que ninguna clínica pierda a un paciente por no contestarle a tiempo.
            </p>
            <Link href="/nosotros/" className="enlace">Conocer The Bear AI</Link>
          </div>
        </DosColumnas>
      </Seccion>

      <Cierre />
    </>
  );
}
