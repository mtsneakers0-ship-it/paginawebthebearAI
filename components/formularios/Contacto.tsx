import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { CONTACTO } from "@/lib/config";
import { contactoPrevio } from "@/lib/contacto-previo";
import { ESTADOS } from "@/lib/estados";
import { validarContacto, type DatosContacto, type ErroresContacto } from "@/lib/validacion";

function Campo({ id, texto, error, children }: { id: string; texto: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold">{texto}</label>
      {children}
      {error && <p id={id + "-error"} className="text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

const camposTexto = [
  { id: "nombre", texto: "Tu nombre", type: "text", autoComplete: "name" },
  { id: "clinica", texto: "Nombre de la clínica", type: "text", autoComplete: "organization" },
] as const;

export function Contacto({
  titulo,
  accion,
  giros,
  encabezado,
  onCompletar,
}: {
  titulo: string;
  accion: string;
  /** Si se pasa, también pregunta el giro. */
  giros?: readonly string[];
  encabezado: RefObject<HTMLHeadingElement | null>;
  onCompletar: (datos: DatosContacto, giro: string) => void;
}) {
  const [errores, setErrores] = useState<ErroresContacto & { giro?: string }>({});
  const form = useRef<HTMLFormElement>(null);
  const previo = contactoPrevio();

  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errores]);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const campos = new FormData(e.currentTarget);
    const leer = (campo: string) => String(campos.get(campo) ?? "").trim();
    const datos: DatosContacto = {
      nombre: leer("nombre"),
      clinica: leer("clinica"),
      estado: leer("estado"),
      municipio: leer("municipio"),
      whatsapp: leer("whatsapp"),
      acepta: campos.has("acepta"),
    };
    const giro = leer("giro");
    const nuevos: typeof errores = validarContacto(datos);
    if (giros && !giros.includes(giro)) nuevos.giro = "Elige tu giro.";

    setErrores(nuevos);
    if (!Object.keys(nuevos).length) onCompletar(datos, giro);
  }

  const atributos = (id: keyof typeof errores) => ({
    id: "c-" + id,
    name: id,
    className: "campo",
    required: true,
    "aria-invalid": Boolean(errores[id]),
    "aria-describedby": errores[id] ? `c-${id}-error` : undefined,
  });

  return (
    <form ref={form} noValidate onSubmit={enviar} className="grid gap-4">
      <h2 ref={encabezado} tabIndex={-1} className="titulo-paso">{titulo}</h2>
      {camposTexto.map(({ id, texto, type, autoComplete }) => (
        <Campo key={id} id={"c-" + id} texto={texto} error={errores[id]}>
          <input {...atributos(id)} type={type} autoComplete={autoComplete} defaultValue={previo?.[id]} />
        </Campo>
      ))}
      {giros && (
        <Campo id="c-giro" texto="Giro" error={errores.giro}>
          <select {...atributos("giro")} defaultValue="">
            <option value="">Elige tu giro</option>
            {giros.map((giro) => <option key={giro}>{giro}</option>)}
          </select>
        </Campo>
      )}
      <Campo id="c-estado" texto="Estado" error={errores.estado}>
        <select {...atributos("estado")} autoComplete="address-level1" defaultValue={previo?.estado ?? ""}>
          <option value="">Elige tu estado</option>
          {ESTADOS.map((estado) => <option key={estado}>{estado}</option>)}
        </select>
      </Campo>
      <Campo id="c-municipio" texto="Municipio" error={errores.municipio}>
        <input {...atributos("municipio")} type="text" autoComplete="address-level2" defaultValue={previo?.municipio} />
      </Campo>
      <Campo id="c-whatsapp" texto="WhatsApp" error={errores.whatsapp}>
        <input {...atributos("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" defaultValue={previo?.whatsapp} />
      </Campo>
      <div>
        <div className="flex min-h-11 items-center gap-3 text-[15px]">
          <input
            type="checkbox"
            id="c-acepta"
            name="acepta"
            required
            defaultChecked={previo?.acepta}
            className="size-[22px] shrink-0 accent-tinta"
            aria-invalid={Boolean(errores.acepta)}
            aria-describedby={errores.acepta ? "c-acepta-error" : undefined}
          />
          <span>
            <label htmlFor="c-acepta">Acepto el</label>{" "}
            <a href="/aviso-de-privacidad/" target="_blank" rel="noopener noreferrer" className="underline">aviso de privacidad</a>
          </span>
        </div>
        {errores.acepta && <p id="c-acepta-error" className="text-sm font-semibold text-red-700">{errores.acepta}</p>}
      </div>
      <button type="submit" className="boton w-full">{accion}</button>
      <p className="text-sm text-suave">
        {!CONTACTO.webhook && "Tus datos nos llegan solo si agendas o nos escribes por WhatsApp. "}
        No incluyas datos de pacientes.
      </p>
    </form>
  );
}
