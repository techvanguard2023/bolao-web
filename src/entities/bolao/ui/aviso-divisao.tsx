import { CircleCheck, TriangleAlert } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { DivisaoDeCotas } from "../model/types";

/** Quanto de jogo cabe a cada cota e se isso alcança o preço de uma aposta simples. */
export function AvisoDivisao({ divisao }: { divisao: DivisaoDeCotas }) {
  const { total_jogos, cotas, valor_por_cota, valor_minimo, maximo_cotas, permitida } = divisao;
  const Icone = permitida ? CircleCheck : TriangleAlert;

  return (
    <div
      role="status"
      className={cn(
        "mt-5 flex items-start gap-3 rounded-xl px-4 py-3.5 text-sm",
        permitida ? "bg-muted" : "bg-destructive/10 text-destructive",
      )}
    >
      <Icone className={cn("mt-0.5 size-5 shrink-0", permitida && "text-primary")} />
      <p className="max-w-[75ch] leading-relaxed">
        <strong className="font-semibold">
          {permitida ? "Divisão permitida: " : "Divisão não permitida: "}
          {formatarMoeda(total_jogos)} em jogos ÷ {cotas} {cotas === 1 ? "cota" : "cotas"} ={" "}
          {formatarMoeda(valor_por_cota)} por cota.
        </strong>{" "}
        {permitida
          ? `O mínimo é ${formatarMoeda(valor_minimo)}, então ${maximo_cotas === 1 ? "cabe 1 cota" : `cabem até ${maximo_cotas} cotas`}.`
          : `O mínimo é ${formatarMoeda(valor_minimo)}, o preço de uma aposta simples. Aumente os jogos ou fique com até ${maximo_cotas} ${maximo_cotas === 1 ? "cota" : "cotas"} para poder apostar.`}
      </p>
    </div>
  );
}
