import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { PrevisaoConcurso } from "../model/prever-concurso";

/** Quanto o próximo concurso arrecada com o valor escolhido e que jogo isso paga. */
export function PrevisaoDoConcurso({ previsao }: { previsao: PrevisaoConcurso }) {
  const { cotas, valorCota, saldo, total, maiorJogo, temPreco } = previsao;
  const bloqueado = temPreco && maiorJogo === null;

  return (
    <div
      aria-live="polite"
      className={cn(
        "rounded-xl p-3.5 text-sm leading-relaxed",
        bloqueado ? "bg-destructive/10 text-destructive" : "bg-muted",
      )}
    >
      <p className="font-semibold">
        {cotas} {cotas === 1 ? "cota" : "cotas"} × {formatarMoeda(valorCota)}
        {saldo === 0 ? "" : ` ${saldo > 0 ? "+" : "−"} ${formatarMoeda(Math.abs(saldo))} ${saldo > 0 ? "de sobra" : "que faltaram"}`}{" "}
        = {formatarMoeda(total)}
      </p>
      {temPreco ? <p>{descreverJogo(previsao)}</p> : null}
    </div>
  );
}

function descreverJogo({ cotas, maiorJogo, menorJogo, cotaNecessaria }: PrevisaoConcurso): string {
  if (maiorJogo) {
    return `Se todos pagarem, dá para fazer um jogo de até ${maiorJogo.quantidade_numeros} números, que custa ${formatarMoeda(maiorJogo.valor)}.`;
  }
  if (menorJogo === null || cotaNecessaria === null) {
    return `Nenhum jogo desta loteria pode ser dividido por ${cotas} cotas. Diminua as cotas.`;
  }
  return `Não paga nenhum jogo permitido. O menor tem ${menorJogo.quantidade_numeros} números e custa ${formatarMoeda(menorJogo.valor)}: a cota precisa ser de pelo menos ${formatarMoeda(cotaNecessaria)}, ou mude a quantidade de cotas.`;
}
