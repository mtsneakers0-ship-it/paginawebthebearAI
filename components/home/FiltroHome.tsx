"use client";

import { useEffect, useRef, useState } from "react";
import { filtro } from "@/content/home";
import { CONTACTO } from "@/lib/config";
import { LUGARES_DISPONIBLES, LUGARES_TOTALES, textoCupos } from "@/lib/cupos";
import type { FichaFiltro } from "@/lib/enlaces-filtro";
import { evaluarFiltro, preguntasFiltro } from "@/lib/filtro";
import { codigoVideo } from "@/lib/video";
import { enviarAWebhook } from "@/lib/webhook";
import { Banda } from "./Banda";
import { ContactoFiltro, type DatosContactoFiltro } from "./ContactoFiltro";
import { ResultadoFiltro } from "./ResultadoFiltro";

export function FiltroHome() {
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const [ficha, setFicha] = useState<FichaFiltro | null>(null);
  const encabezado = useRef<HTMLHeadingElement>(null);
  const interactuo = useRef(false);

  const preguntas = preguntasFiltro(respuestas[0]);
  const pregunta = preguntas[respuestas.length];
  const evaluacion = evaluarFiltro(respuestas);
  const resultado = ficha?.resultado ??
    (evaluacion?.resultado === "no_califica" ? evaluacion.resultado : null);

  useEffect(() => {
    if (interactuo.current) encabezado.current?.focus();
  }, [respuestas.length, resultado]);

  function elegir(respuesta: string) {
    interactuo.current = true;
    setRespuestas([...respuestas, respuesta]);
  }

  function completar(datos: DatosContactoFiltro) {
    if (!evaluacion || evaluacion.resultado === "no_califica") return;

    const nuevaFicha: FichaFiltro = {
      ...evaluacion,
      nombre: datos.nombre,
      clinica: datos.clinica,
      municipio: datos.municipio,
      whatsapp: datos.whatsapp,
      aceptoAvisoDePrivacidad: datos.acepta,
      respuestas: preguntas.map(({ pregunta }, i) => ({ pregunta, respuesta: respuestas[i] })),
      video: codigoVideo(window.location.search),
    };
    setFicha(nuevaFicha);
    void enviarAWebhook(CONTACTO.webhook, nuevaFicha);
  }

  function reiniciar() {
    setRespuestas([]);
    setFicha(null);
  }

  return (
    <Banda id="filtro">
      <h2>{filtro.titulo}</h2>
      <p className="font-semibold">{textoCupos(LUGARES_DISPONIBLES, LUGARES_TOTALES)}.</p>
      {resultado ? (
        <ResultadoFiltro resultado={resultado} ficha={ficha} encabezado={encabezado} />
      ) : pregunta ? (
        <div className="grid gap-3">
          <p className="text-sm font-semibold" aria-live="polite" aria-atomic="true">
            {filtro.progreso(respuestas.length + 1, preguntas.length)}
          </p>
          <h3 key={pregunta.pregunta} className="home-step-title" tabIndex={-1} ref={encabezado}>
            {pregunta.pregunta}
          </h3>
          {pregunta.opciones.map((opcion) => (
            <button key={opcion} type="button" className="home-option" onClick={() => elegir(opcion)}>
              {opcion}
            </button>
          ))}
        </div>
      ) : (
        <ContactoFiltro encabezado={encabezado} onCompletar={completar} />
      )}
      {respuestas.length > 0 && (
        <button type="button" className="min-h-[52px] cursor-pointer text-[15px] font-medium underline" onClick={reiniciar}>
          {filtro.reinicio}
        </button>
      )}
    </Banda>
  );
}