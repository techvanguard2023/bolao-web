import type { Aposta } from "@/entities/loteria/model/types";

export type PrevisaoConcurso = {
  cotas: number;
  valorCota: number;
  saldo: number;
  /** Dinheiro do próximo concurso se todas as cotas pagarem, já com a sobra. */
  total: number;
  /** O jogo com mais números que o total paga; null quando nenhum permitido cabe. */
  maiorJogo: Aposta | null;
  /** O jogo mais barato que pode ser dividido por todas as cotas; null quando nenhum pode. */
  menorJogo: Aposta | null;
  /** Quanto cada cota precisaria valer para pagar o menor jogo. */
  cotaNecessaria: number | null;
  /** Falso nas loterias sem preço conhecido, em que não dá para prever o jogo. */
  temPreco: boolean;
};

type Entrada = { valorCota: number; cotas: number; saldo: number; apostas: Aposta[] };

/** As contas são em centavos para não errar por arredondamento. */
export function preverConcurso({ valorCota, cotas, saldo, apostas }: Entrada): PrevisaoConcurso {
  const saldoEmCentavos = emCentavos(saldo);
  const total = emCentavos(valorCota) * cotas + saldoEmCentavos;
  const simples = emCentavos(apostas[0]?.valor ?? 0);
  // Onde todo jogo é uma aposta simples, o mínimo por cota não se aplica.
  const minimoDoJogo = apostas.length > 1 ? simples * cotas : 0;
  const permitidas = apostas.filter(({ valor }) => emCentavos(valor) >= minimoDoJogo);
  const menorJogo = permitidas[0] ?? null;

  return {
    cotas,
    valorCota,
    saldo,
    total: total / 100,
    maiorJogo: permitidas.filter(({ valor }) => emCentavos(valor) <= total).at(-1) ?? null,
    menorJogo,
    cotaNecessaria: menorJogo
      ? Math.max(Math.ceil((emCentavos(menorJogo.valor) - saldoEmCentavos) / cotas), simples) / 100
      : null,
    temPreco: apostas.length > 0,
  };
}

function emCentavos(valor: number): number {
  return Math.round(valor * 100);
}
