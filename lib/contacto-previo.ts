import type { DatosContacto } from "./validacion";

/**
 * Quien ya dejó sus datos en la Radiografía no los vuelve a escribir en el
 * diagnóstico. Vive solo en memoria: se borra al cerrar o recargar la página.
 */
let previo: DatosContacto | null = null;

export function recordarContacto(datos: DatosContacto): void {
  previo = datos;
}

export function contactoPrevio(): DatosContacto | null {
  return previo;
}
