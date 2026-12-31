export function formatarData(data: string): string {
  return new Date(data).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}

/** Ex.: sábado, 2 de janeiro. */
export function formatarDataLonga(data: string): string {
  return new Date(data).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "America/Sao_Paulo",
  });
}
