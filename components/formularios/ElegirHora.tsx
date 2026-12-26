"use client";

import { useEffect, useState, type RefObject } from "react";
import { buscarDias, enlaceHora, textoDia, textoHora, type DiaLibre } from "@/lib/agenda";
import { CONTACTO } from "@/lib/config";

/** Muestra el día libre más cercano para que la persona solo elija la hora. */
export function ElegirHora({
  enlace,
  encabezado,
}: {
  /** Agenda con los datos de la persona ya puestos. */
  enlace: string;
  encabezado: RefObject<HTMLHeadingElement | null>;
}) {
  const [zona] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Mexico_City");
  const [dias, setDias] = useState<DiaLibre[] | null>(null);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    let vigente = true;
    void buscarDias(CONTACTO.agenda, zona).then((libres) => {
      if (vigente) setDias(libres);
    });
    return () => {
      vigente = false;
    };
  }, [zona]);

  const dia = dias?.[indice];

  return (
    <div className="grid gap-4">
      <h2 ref={encabezado} tabIndex={-1} className="titulo-paso">Tu clínica califica. Elige la hora.</h2>
      <div aria-live="polite" className="grid gap-4">
        {dias === null && <p>Buscando el día libre más cercano…</p>}
        {dias?.length === 0 && (
          <>
            <p>Elige el día y la hora de tu diagnóstico en nuestra agenda. Tus datos ya van puestos.</p>
            <a href={enlace} className="boton w-full">Abrir la agenda</a>
          </>
        )}
        {dia && (
          <p>
            {indice === 0 ? "El día libre más cercano es el " : "También hay lugar el "}
            <strong className="font-semibold">{textoDia(dia.fecha)}</strong>. Las horas son las de tu ciudad.
          </p>
        )}
      </div>
      {dia && dias && (
        <>
          <ul className="grid grid-cols-3 gap-2.5">
            {dia.horas.map((hora) => (
              <li key={hora}><a href={enlaceHora(enlace, dia.fecha, hora)} className="hora">{textoHora(hora, zona)}</a></li>
            ))}
          </ul>
          <p className="text-[15px] text-suave">Al tocar la hora solo falta tu correo y confirmar.</p>
          {dias.length > 1 && (
            <button type="button" className="boton-linea w-full" onClick={() => setIndice((indice + 1) % dias.length)}>
              Ver otro día
            </button>
          )}
        </>
      )}
    </div>
  );
}
