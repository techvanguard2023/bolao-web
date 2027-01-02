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

/** Ex.: domingo, 03/01 às 18:00. */
export function formatarPrazo(data: string): string {
  const opcoes = { timeZone: "America/Sao_Paulo" } as const;
  const dia = new Date(data).toLocaleDateString("pt-BR", {
    ...opcoes,
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
  });
  const hora = new Date(data).toLocaleTimeString("pt-BR", { ...opcoes, hour: "2-digit", minute: "2-digit" });
  return `${dia} às ${hora}`;
}

/** Valor de um campo `datetime-local` no horário de Brasília, ex.: 2027-01-03T18:00. */
export function paraCampoDeDataHora(data: Date): string {
  return data.toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" }).slice(0, 16).replace(" ", "T");
}

/** O contrário: o que foi digitado é horário de Brasília, seja qual for o fuso do aparelho. */
export function deCampoDeDataHora(valor: string): string {
  return `${valor}:00-03:00`;
}
