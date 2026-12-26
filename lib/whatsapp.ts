export function buildWhatsAppUrl(numero: string, mensaje?: string): string {
  const digitos = numero.replace(/\D/g, "");
  const texto = mensaje ? encodeURIComponent(mensaje) : "";

  if (!digitos) {
    // Sin número configurado, la persona elige el contacto dentro de WhatsApp.
    return `https://api.whatsapp.com/send${texto ? `?text=${texto}` : ""}`;
  }
  return `https://wa.me/${digitos}${texto ? `?text=${texto}` : ""}`;
}

/** Número en formato internacional. Diez dígitos se toman como de México. */
export function telefonoInternacional(telefono: string): string {
  const digitos = telefono.replace(/\D/g, "");
  if (digitos.length === 10) return `+52${digitos}`;
  // +52 1 es el formato viejo de celular.
  if (digitos.length === 13 && digitos.startsWith("521")) return `+52${digitos.slice(3)}`;
  return `+${digitos}`;
}
