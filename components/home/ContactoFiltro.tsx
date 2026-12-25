import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { filtro } from "@/content/home";
import { validarContacto, type DatosContacto } from "@/lib/validacion";

export type DatosContactoFiltro = DatosContacto & { municipio: string };
type Errores = Partial<Record<keyof DatosContactoFiltro, string>>;

const campos = [
  { id: "nombre", autoComplete: "name", type: "text" },
  { id: "clinica", autoComplete: "organization", type: "text" },
  { id: "municipio", autoComplete: "address-level2", type: "text" },
  { id: "whatsapp", autoComplete: "tel", type: "tel" },
] as const;

export function ContactoFiltro({
  encabezado,
  onCompletar,
}: {
  encabezado: RefObject<HTMLHeadingElement | null>;
  onCompletar: (datos: DatosContactoFiltro) => void;
}) {
  const [errores, setErrores] = useState<Errores>({});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
  }, [errores]);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const campos = new FormData(e.currentTarget);
    const datos = {
      nombre: String(campos.get("nombre") ?? "").trim(),
      clinica: String(campos.get("clinica") ?? "").trim(),
      municipio: String(campos.get("municipio") ?? "").trim(),
      whatsapp: String(campos.get("whatsapp") ?? "").trim(),
      acepta: campos.has("acepta"),
    };
    const errores: Errores = validarContacto(datos);
    if (!datos.municipio) errores.municipio = "Escribe tu municipio.";

    if (Object.keys(errores).length) {
      setErrores(errores);
      return;
    }

    onCompletar(datos);
  }

  return (
    <form className="grid gap-3.5" noValidate onSubmit={enviar} ref={form}>
      <h3 className="home-step-title" tabIndex={-1} ref={encabezado}>{filtro.contacto}</h3>
      {campos.map(({ id, autoComplete, type }) => {
        const error = errores[id];
        const inputId = "filtro-" + id;
        const errorId = inputId + "-error";
        return (
          <div key={id} className="grid gap-1.5">
            <label htmlFor={inputId} className="text-sm font-semibold">{filtro.campos[id]}</label>
            <input
              id={inputId}
              name={id}
              type={type}
              autoComplete={autoComplete}
              className="home-input"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
            />
            {error && <p id={errorId} className="text-sm font-semibold text-red-800">{error}</p>}
          </div>
        );
      })}
      <div>
        <div className="flex min-h-11 items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            id="filtro-acepta"
            name="acepta"
            className="size-[22px] shrink-0 accent-carbon"
            required
            aria-labelledby="filtro-aviso-prefijo filtro-aviso"
            aria-invalid={Boolean(errores.acepta)}
            aria-describedby={errores.acepta ? "filtro-acepta-error" : undefined}
          />
          <div>
            <label htmlFor="filtro-acepta" id="filtro-aviso-prefijo">{filtro.avisoPrefijo}</label>{" "}
            <a href="/aviso-de-privacidad/" target="_blank" rel="noopener noreferrer" id="filtro-aviso" className="underline">
              {filtro.aviso}
            </a>
          </div>
        </div>
        {errores.acepta && <p id="filtro-acepta-error" className="text-sm font-semibold text-red-800">{errores.acepta}</p>}
      </div>
      <button type="submit" className="home-action">{filtro.enviar}</button>
      <p className="text-[13px]">{filtro.nota}</p>
    </form>
  );
}