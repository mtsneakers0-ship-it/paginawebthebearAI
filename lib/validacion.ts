export type DatosFormulario = {
  nombre: string;
  negocio: string;
  giro: string;
  whatsapp: string;
  acepta: boolean;
};

export type ErroresFormulario = Partial<Record<keyof DatosFormulario, string>>;

const MIN_DIGITOS_TELEFONO = 10;

export type DatosContacto = Pick<DatosFormulario, "nombre" | "whatsapp" | "acepta"> & {
  clinica: string;
};

export function validarContacto(datos: DatosContacto): Partial<Record<keyof DatosContacto, string>> {
  const errores: Partial<Record<keyof DatosContacto, string>> = {};
  if (!datos.nombre.trim()) errores.nombre = "Escribe tu nombre.";
  if (!datos.clinica.trim()) errores.clinica = "Escribe el nombre de tu clínica.";

  const digitos = datos.whatsapp.replace(/\D/g, "");
  if (digitos.length < MIN_DIGITOS_TELEFONO) {
    errores.whatsapp = "Escribe tu WhatsApp con lada, a 10 dígitos.";
  }

  if (!datos.acepta) {
    errores.acepta = "Necesitamos que aceptes el aviso de privacidad para continuar.";
  }

  return errores;
}

export function validarDiagnostico(datos: DatosFormulario): ErroresFormulario {
  const { clinica, ...errores } = validarContacto({ ...datos, clinica: datos.negocio });
  const erroresDiagnostico: ErroresFormulario = errores;
  if (clinica) erroresDiagnostico.negocio = clinica;
  if (!datos.giro.trim()) erroresDiagnostico.giro = "Elige a qué se dedica tu clínica.";
  return erroresDiagnostico;
}
