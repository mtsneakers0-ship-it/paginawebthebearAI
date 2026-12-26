const LLAVE = "video-origen";

export function codigoVideo(search: string): string | null {
  const codigo = new URLSearchParams(search).get("v");
  return codigo && /^[A-Za-z0-9_-]{1,32}$/.test(codigo) ? codigo : null;
}

/** Guarda el código ?v= de la página de entrada, para no perderlo al cambiar de página. */
export function guardarVideo(): void {
  const codigo = codigoVideo(window.location.search);
  if (!codigo) return;
  try {
    window.sessionStorage.setItem(LLAVE, codigo);
  } catch {
    // Sin almacenamiento disponible solo se pierde el origen, no el formulario.
  }
}

export function videoDeOrigen(): string | null {
  const actual = codigoVideo(window.location.search);
  if (actual) return actual;
  try {
    const guardado = window.sessionStorage.getItem(LLAVE);
    return guardado ? codigoVideo("?v=" + encodeURIComponent(guardado)) : null;
  } catch {
    return null;
  }
}
