export const girosFiltro = [
  "Clínica de medicina estética o capilar",
  "Clínica dental",
  "Consultorio de dermatología",
  "Consultorio médico con servicios estéticos",
  "Spa o estética sin médico",
  "Otro giro",
] as const;

export const tratamientosFiltro: Partial<Record<string, readonly string[]>> = {
  [girosFiltro[0]]: ["Capilar", "Cirugía plástica", "Inyectables", "Corporal", "Piel y láser"],
  [girosFiltro[1]]: ["Carillas", "Ortodoncia", "Blanqueamiento", "Implantes"],
  [girosFiltro[2]]: ["Acné", "Manchas", "Láser", "Otros tratamientos de piel"],
  [girosFiltro[3]]: ["Capilar", "Inyectables", "Corporal", "Piel y láser"],
};

export const profesionalFiltro = ["Sí", "Está en trámite", "No"] as const;
export const mensajesFiltro = ["Menos de 5", "De 5 a 15", "De 16 a 40", "Más de 40"] as const;
export const anunciosFiltro = ["Ya invierto", "Todavía no, pero quiero empezar", "Por ahora no quiero invertir"] as const;

export const textoPreguntasFiltro = [
  "¿Qué es tu negocio?",
  "¿Qué quieres llenar primero?",
  "¿Hay un médico o dentista con cédula a cargo?",
  "¿Cuántos mensajes te llegan al día?",
  "¿Inviertes en anuncios?",
] as const;
