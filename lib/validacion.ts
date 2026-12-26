import { ESTADOS } from "./estados";

const MIN_DIGITOS_TELEFONO = 10;

export type DatosContacto = {
  nombre: string;
  clinica: string;
  estado: string;
  municipio: string;
  whatsapp: string;
  acepta: boolean;
};

export type ErroresContacto = Partial<Record<keyof DatosContacto, string>>;

export function validarContacto(datos: DatosContacto): ErroresContacto {
  const errores: ErroresContacto = {};
  if (!datos.nombre.trim()) errores.nombre = "Escribe tu nombre.";
  if (!datos.clinica.trim()) errores.clinica = "Escribe el nombre de tu clínica.";
  if (!(ESTADOS as readonly string[]).includes(datos.estado)) errores.estado = "Elige tu estado.";
  if (!datos.municipio.trim()) errores.municipio = "Escribe tu municipio.";

  const digitos = datos.whatsapp.replace(/\D/g, "");
  if (digitos.length < MIN_DIGITOS_TELEFONO) {
    errores.whatsapp = "Escribe tu WhatsApp con lada, a 10 dígitos.";
  }

  if (!datos.acepta) {
    errores.acepta = "Necesitamos que aceptes el aviso de privacidad para continuar.";
  }

  return errores;
}
