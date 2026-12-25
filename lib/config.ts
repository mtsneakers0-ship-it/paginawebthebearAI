/**
 * Datos de contacto en un solo lugar. Se leen de variables de entorno
 * (ver .env.example). Si falta alguno queda un marcador visible.
 */
export const SITE = {
  nombre: "The Bear AI",
  lema: "El oso que no hiberna",
  titulo: "The Bear AI · IA para clínicas en Guadalajara",
  descripcion:
    "Anuncios, páginas que filtran y chatbots de WhatsApp para clínicas de medicina estética y capilar, dental estética y dermatología en Guadalajara.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thebeartree.com",
} as const;

export const CONTACTO = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "[WHATSAPP]",
  agenda: process.env.NEXT_PUBLIC_CAL_URL ?? "[LINK_CAL]",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "the.bearai",
  correo: process.env.NEXT_PUBLIC_CORREO ?? "[CORREO]",
  webhook: process.env.NEXT_PUBLIC_WEBHOOK_URL ?? "",
} as const;

export function esMarcador(valor: string): boolean {
  return valor.startsWith("[") && valor.endsWith("]");
}

export function urlInstagram(): string {
  const usuario = CONTACTO.instagram.trim().replace(/^@/, "");
  return `https://www.instagram.com/${usuario && !esMarcador(usuario) ? usuario : "the.bearai"}`;
}
