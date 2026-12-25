import { cierre, cifras, preguntasFrecuentes, titulos } from "@/content/home";
import { Banda } from "./Banda";

export function Cifras() {
  return (
    <Banda className="bg-carbon text-hueso">
      <h2>{titulos.cifras}</h2>
      {cifras.map(({ numero, texto, fuente, url }) => (
        <div className="home-card bg-grafito" key={numero}>
          <strong className="home-number text-[44px] leading-none">{numero}</strong>
          <p className="text-[17px]">{texto}</p>
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-[13px] underline opacity-80">
            {fuente}
          </a>
        </div>
      ))}
    </Banda>
  );
}

export function Preguntas() {
  return (
    <Banda id="preguntas">
      <h2>{titulos.preguntas}</h2>
      {preguntasFrecuentes.map(([pregunta, respuesta]) => (
        <details key={pregunta} className="border-b border-gris-calido">
          <summary className="flex min-h-11 cursor-pointer items-center py-2 font-semibold">
            {pregunta}
          </summary>
          <p className="mb-3.5">{respuesta}</p>
        </details>
      ))}
    </Banda>
  );
}

export function Cierre() {
  return (
    <Banda className="bg-carbon pb-5 text-hueso">
      {cierre.cifras.map(([numero, texto]) => (
        <div key={numero} className="border-b border-grafito pb-3">
          <strong className="home-number text-[34px]">{numero}</strong>
          <p>{texto}</p>
        </div>
      ))}
      <h2>{cierre.titulo}</h2>
      <a href="#filtro" className="home-action">{cierre.accion}</a>
    </Banda>
  );
}