import { Info } from "lucide-react";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { RegraDaCota } from "../model/types";

/** O menor jogo que as cotas permitem e o maior que o dinheiro do bolão paga. */
export function AvisoRegraDaCota({ regra }: { regra: RegraDaCota }) {
  const { cotas, valor_minimo_cota, menor_jogo } = regra;
  const rotuloCotas = cotas === 1 ? "1 cota" : `${cotas} cotas`;

  return (
    <div className="mt-5 flex items-start gap-3 rounded-xl bg-muted px-4 py-3.5 text-sm">
      <Info className="mt-0.5 size-5 shrink-0 text-primary" />
      <p className="max-w-[75ch] leading-relaxed">
        <strong className="font-semibold">
          {menor_jogo
            ? `Com ${rotuloCotas}, cada jogo precisa ter pelo menos ${menor_jogo.quantidade_numeros} números.`
            : `Com ${rotuloCotas}, nenhum jogo desta loteria alcança o mínimo.`}
        </strong>{" "}
        O valor de cada jogo dividido pelas cotas deve dar no mínimo{" "}
        {formatarMoeda(valor_minimo_cota)}, o preço de uma aposta simples. {descreverSugestao(regra)}
      </p>
    </div>
  );
}

function descreverSugestao({ cotas, menor_jogo, dinheiro_livre, sugestao }: RegraDaCota): string {
  if (sugestao) {
    return `Os ${formatarMoeda(dinheiro_livre)} livres pagam um jogo de até ${sugestao.quantidade_numeros} números, que custa ${formatarMoeda(sugestao.valor)} (${formatarMoeda(sugestao.valor / cotas)} por cota).`;
  }
  if (menor_jogo) {
    return `Há ${formatarMoeda(dinheiro_livre)} livres, e faltam ${formatarMoeda(menor_jogo.valor - dinheiro_livre)} para mais um jogo de ${menor_jogo.quantidade_numeros} números.`;
  }
  return "Diminua as cotas para poder jogar.";
}
