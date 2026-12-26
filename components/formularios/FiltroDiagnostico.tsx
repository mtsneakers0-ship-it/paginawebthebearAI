"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { resultadosFiltro } from "@/content/sitio";
import { CONTACTO, urlInstagram } from "@/lib/config";
import { enlaceFiltro, type FichaFiltro } from "@/lib/enlaces-filtro";
import { evaluarFiltro, preguntasFiltro } from "@/lib/filtro";
import type { DatosContacto } from "@/lib/validacion";
import { videoDeOrigen } from "@/lib/video";
import { enviarAWebhook } from "@/lib/webhook";
import { Contacto } from "./Contacto";
import { Cuestionario } from "./Cuestionario";
import { ElegirHora } from "./ElegirHora";

export function FiltroDiagnostico() {
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const [ficha, setFicha] = useState<FichaFiltro | null>(null);
  const encabezado = useRef<HTMLHeadingElement>(null);
  const interactuo = useRef(false);

  const preguntas = preguntasFiltro(respuestas[0]);
  const pregunta = preguntas[respuestas.length];
  const evaluacion = evaluarFiltro(respuestas);
  const descartado = evaluacion?.resultado === "no_califica";

  useEffect(() => {
    if (interactuo.current) encabezado.current?.focus();
  }, [respuestas.length, ficha]);

  function elegir(indice: number) {
    interactuo.current = true;
    setRespuestas([...respuestas, pregunta.opciones[indice]]);
  }

  function completar({ acepta, ...datos }: DatosContacto) {
    if (!evaluacion) return;
    const nueva: FichaFiltro = {
      ...evaluacion,
      ...datos,
      origen: "diagnostico",
      aceptoAvisoDePrivacidad: acepta,
      respuestas: preguntas.map(({ pregunta }, i) => ({ pregunta, respuesta: respuestas[i] })),
      video: videoDeOrigen(),
    };
    setFicha(nueva);
    void enviarAWebhook(CONTACTO.webhook, nueva);
  }

  if (ficha || descartado) {
    const enlace = ficha && enlaceFiltro(CONTACTO.agenda, CONTACTO.whatsapp, ficha);
    const { titulo, texto, accion } = resultadosFiltro[descartado ? "no_califica" : "por_revisar"];
    return (
      <div className="grid gap-4">
        {enlace?.canal === "agenda" ? (
          <ElegirHora enlace={enlace.href} encabezado={encabezado} />
        ) : (
          <>
            <h2 ref={encabezado} tabIndex={-1} className="titulo-paso">{titulo}</h2>
            <p>{texto}</p>
            <a
              href={enlace?.href ?? urlInstagram()}
              target="_blank"
              rel="noopener noreferrer"
              className={descartado ? "boton-linea w-full" : "boton w-full"}
            >
              {accion}
            </a>
            {!descartado && <Link href="/radiografia/" className="enlace justify-center">Ver mi Radiografía mientras tanto</Link>}
          </>
        )}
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
        total={preguntas.length}
        pregunta={pregunta.pregunta}
        opciones={pregunta.opciones}
        encabezado={encabezado}
        onElegir={elegir}
        onRegresar={() => setRespuestas(respuestas.slice(0, -1))}
      />
    );
  }

  return <Contacto titulo="¿Con quién hablamos?" accion="Ver mi resultado" encabezado={encabezado} onCompletar={completar} />;
}
