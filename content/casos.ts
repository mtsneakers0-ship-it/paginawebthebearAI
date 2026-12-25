export type Caso = {
  clinica: string;
  giro: string;
  problema: string;
  queHicimos: string;
  resultado: string;
};

// Publicar solo resultados autorizados por cada clínica.
export const casos: Caso[] = [];