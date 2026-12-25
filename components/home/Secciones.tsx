import { comienzo, cuposTexto, garantia, hero, recorrido, sectores, soluciones, titulos } from "@/content/home";
import { textoCupos } from "@/lib/cupos";
import { Banda } from "./Banda";

export function Inicio() {
  return (
    <>
      <Banda className="bg-carbon text-hueso">
        <p className="text-sm font-semibold">{hero.zona}</p>
        <h1>
          {hero.inicio} <span className="text-naranja">{hero.destacado}</span>{hero.fin}
        </h1>
        <p className="text-lg">{hero.descripcion}</p>
        <a href="#filtro" className="home-action">{hero.accion}</a>
        <p className="text-sm opacity-80">{hero.tiempo}</p>
      </Banda>
      <Banda className="bg-carbon text-hueso">
        <div className="home-card border-2 border-naranja">
          <strong className="font-titulo text-2xl leading-tight font-extrabold tracking-[-0.01em]">
            {textoCupos()}
          </strong>
          <p>{cuposTexto}</p>
        </div>
      </Banda>
    </>
  );
}

export function Presentacion() {
  return (
    <>
      <Banda id="para-quien">
        <h2>{titulos.sectores}</h2>
        {sectores.map(([titulo, texto]) => (
          <div className="home-card bg-white" key={titulo}>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        ))}
      </Banda>
      <Banda>
        <h2>{titulos.soluciones}</h2>
        {soluciones.map(({ titulo, problema, accion, solucion }) => (
          <div className="overflow-hidden rounded-bear border border-gris-calido" key={accion}>
            <div className="flex flex-col gap-1.5 bg-white p-5">
              <p className="text-sm font-semibold">{titulos.problema}</p>
              <h3 className="text-[22px]">{titulo}</h3>
              <p>{problema}</p>
            </div>
            <div className="flex flex-col gap-1.5 bg-carbon p-5 text-hueso">
              <p className="text-sm font-semibold text-naranja">{titulos.solucion} {accion}</p>
              <p className="text-[17px]">{solucion}</p>
            </div>
          </div>
        ))}
      </Banda>
    </>
  );
}

export function Proceso() {
  return (
    <>
      <Banda className="bg-arena">
        <h2>{titulos.recorrido}</h2>
        <ol className="flex flex-col gap-[18px]" role="list">
          {recorrido.map(([titulo, texto], i) => (
            <li key={titulo} className="flex gap-3.5">
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-carbon font-titulo font-extrabold text-hueso">
                {i + 1}
              </span>
              <div className="flex flex-col gap-0.5">
                <strong className="text-lg">{titulo}</strong>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Banda>
      <Banda className="bg-carbon text-hueso">
        <h2>{titulos.comienzo}</h2>
        {comienzo.map(([titulo, texto], i) => (
          <div key={titulo} className="home-card bg-grafito">
            <p className="text-sm font-semibold opacity-75">{titulos.paso} {i + 1}</p>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        ))}
      </Banda>
      <Banda>
        <h2>{titulos.garantia}</h2>
        <p className="text-lg">{garantia.promesa}</p>
        {garantia.pasos.map(([titulo, texto], i) => (
          <div key={titulo} className="home-card bg-white">
            <p className="text-sm font-semibold opacity-75">{i + 1}</p>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        ))}
        <p className="text-sm">{garantia.condiciones}</p>
      </Banda>
    </>
  );
}