const DIAS_POR_MES = 30;

function limitar(valor: number, minimo: number, maximo: number): number {
  if (!Number.isFinite(valor)) return minimo;
  return Math.min(Math.max(valor, minimo), maximo);
}

export function calcularSinRespuesta(mensajes: string | number, tarde: string | number): number {
  const porDia = limitar(Number(mensajes), 0, Infinity);
  const deCadaDiez = limitar(Number(tarde), 0, 10);
  if (!porDia || !deCadaDiez) return 0;
  return Math.round(porDia * DIAS_POR_MES * deCadaDiez / 10);
}
