export function codigoVideo(search: string): string | null {
  const codigo = new URLSearchParams(search).get("v");
  return codigo && /^[A-Za-z0-9_-]{1,32}$/.test(codigo) ? codigo : null;
}
