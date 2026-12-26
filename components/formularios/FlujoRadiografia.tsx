"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PasosRadiografia } from "@/components/sitio/Bloques";
import { girosFiltro } from "@/content/filtro";
import { CONTACTO } from "@/lib/config";
import { recordarContacto } from "@/lib/contacto-previo";
import { enlaceRadiografia, evaluarRadiografia, preguntasRadiografia, type FichaRadiografia } from "@/lib/radiografia";
import type { DatosContacto } from "@/lib/validacion";
import { videoDeOrigen } from "@/lib/video";
import { enviarAWebhook } from "@/lib/webhook";
import { Contacto } from "./Contacto";
import { Cuestionario } from "./Cuestionario";

// El spa sin médico entra en "Otro giro".
const giros = girosFiltro.filter((giro) => giro !== "Spa o estética sin médico");

export function FlujoRadiografia() {
  const [respuestas, setRespuestas] = useState<number[]>([]);
  const [ficha, setFicha] = useState<FichaRadiografia | null>(null);
  const encabezado = useRef<HTMLHeadingElement>(null);
  const interactuo = useRef(false);

  const pregunta = preguntasRadiografia[respuestas.length];
  const radiografia = evaluarRadiografia(respuestas);

  useEffect(() => {
    if (interactuo.current) encabezado.current?.focus();
  }, [respuestas.length, ficha]);

  function elegir(indice: number) {
    interactuo.current = true;
    setRespuestas([...respuestas, indice]);
  }

  function completar(datos: DatosContacto, giro: string) {
    if (!radiografia) return;
    const { acepta, ...contacto } = datos;
    const nueva: FichaRadiografia = {
      ...contacto,
      origen: "radiografia",
      giro,
      aceptoAvisoDePrivacidad: acepta,
      respuestas: preguntasRadiografia.map(({ pregunta, opciones }, i) => ({ pregunta, respuesta: opciones[respuestas[i]] })),
      resultado: radiografia.titulo,
      video: videoDeOrigen(),
    };
    recordarContacto(datos);
    setFicha(nueva);
    void enviarAWebhook(CONTACTO.webhook, nueva);
  }

  if (ficha && radiografia) {
    return (
      <div className="grid gap-4">
        <p className="text-[15px] text-suave">Tu Radiografía de pacientes perdidos</p>
        <h2 ref={encabezado} tabIndex={-1} className="titulo-paso">{radiografia.titulo}</h2>
        <p>Te escriben {radiografia.volumen} personas al mes, según lo que contestaste.</p>
        <PasosRadiografia pasos={radiografia.pasos} />
        <div className="rounded-bear bg-niebla p-[18px]">
          <p className="font-semibold">Arregla esto primero</p>
          <p className="mt-1.5">{radiografia.arreglo}</p>
        </div>
        <p>En el diagnóstico vemos cuántos pacientes son y cómo dejar de perderlos.</p>
        <Link href="/diagnostico/" className="boton w-full">Agendar mi diagnóstico gratis</Link>
        <a href={enlaceRadiografia(CONTACTO.whatsapp, ficha)} target="_blank" rel="noopener noreferrer" className="boton-linea w-full">
          Platicarla por WhatsApp
        </a>
        <button
          type="button"
          className="enlace-boton"
          onClick={() => {
            setRespuestas([]);
            setFicha(null);
          }}
        >
          Empezar de nuevo
        </button>
      </div>
    );
  }

  if (pregunta) {
    return (
      <Cuestionario
        paso={respuestas.length + 1}
        total={preguntasRadiografia.length}
        pregunta={pregunta.pregunta}
        opciones={pregunta.opciones}
        encabezado={encabezado}
        onElegir={elegir}
        onRegresar={() => setRespuestas(respuestas.slice(0, -1))}
      />
    );
  }

  return (
    <Contacto
      titulo="Tu Radiografía está lista. ¿De quién es?"
      accion="Ver mi Radiografía"
      giros={giros}
      encabezado={encabezado}
      onCompletar={completar}
    />
  );
}
