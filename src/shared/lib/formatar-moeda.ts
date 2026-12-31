export function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Ex.: R$ 45 milhões. O formato compacto do navegador abrevia para "mi" quando há moeda. */
export function formatarMoedaPorExtenso(valor: number): string {
  const [divisor, singular, plural] =
    valor >= 1e9 ? [1e9, "bilhão", "bilhões"] : [1e6, "milhão", "milhões"];
  if (valor < 1e6) return formatarMoeda(valor);

  const quantia = Math.floor((valor / divisor) * 10) / 10;
  return `R$ ${quantia.toLocaleString("pt-BR")} ${quantia < 2 ? singular : plural}`;
}

/** Ex.: R$ 1,2 bi. Para eixos e destaques, onde os centavos atrapalham. */
export function formatarMoedaCompacta(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    notation: "compact",
    maximumFractionDigits: 1,
  });
}
