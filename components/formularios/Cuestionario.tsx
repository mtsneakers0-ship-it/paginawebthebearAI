import type { RefObject } from "react";

export function Cuestionario({
  paso,
  total,
  pregunta,
  opciones,
  encabezado,
  onElegir,
  onRegresar,
}: {
  paso: number;
  total: number;
  pregunta: string;
  opciones: readonly string[];
  encabezado: RefObject<HTMLHeadingElement | null>;
  onElegir: (indice: number) => void;
  onRegresar: () => void;
}) {
  return (
    <div className="grid gap-4">
      <div className="flex min-h-11 items-center justify-between text-[15px] text-suave">
        <span aria-live="polite">Pregunta {paso} de {total}</span>
        {paso > 1 && <button type="button" className="enlace-boton text-tinta" onClick={onRegresar}>Regresar</button>}
      </div>
      <h2 key={pregunta} ref={encabezado} tabIndex={-1} className="titulo-paso">{pregunta}</h2>
      {opciones.map((opcion, i) => (
        <button key={opcion} type="button" className="opcion" onClick={() => onElegir(i)}>{opcion}</button>
      ))}
    </div>
  );
}
