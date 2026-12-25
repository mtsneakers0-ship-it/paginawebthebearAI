export const LUGARES_DISPONIBLES = 2;
export const LUGARES_TOTALES = 3;

export function textoCupos(disponibles: number = LUGARES_DISPONIBLES, total?: number): string {
  if (disponibles === 0) return "Este mes ya no quedan lugares";
  if (disponibles === 1) return `Queda 1 lugar${total === undefined ? "" : ` de ${total}`} este mes`;

  return `Quedan ${disponibles}${total === undefined ? "" : ` de ${total}`} lugares este mes`;
}
