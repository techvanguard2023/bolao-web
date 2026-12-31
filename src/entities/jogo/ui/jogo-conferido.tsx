import { Badge } from "@/shared/ui/badge";
import { Bola } from "@/shared/ui/bola";
import { cn } from "@/shared/lib/cn";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { Jogo } from "../model/types";

export function NumerosDoJogo({ jogo, chegando = false }: { jogo: Jogo; chegando?: boolean }) {
  const acertos = new Set(jogo.conferencia?.flatMap((sorteio) => sorteio.acertos));

  return (
    <span className="flex flex-wrap gap-1.5">
      {jogo.numeros.split(", ").map((numero, index) => (
        <Bola
          key={`${numero}-${index}`}
          numero={numero}
          size="sm"
          variant={acertos.has(numero) ? "acerto" : "plana"}
          ordem={chegando ? index : undefined}
          className={cn(numero.length > 2 && "w-auto px-2.5")}
        />
      ))}
    </span>
  );
}

export function PontosDoJogo({ jogo }: { jogo: Jogo }) {
  if (jogo.conferencia === null) return null;

  return (
    <span className="flex flex-wrap items-center gap-2 whitespace-nowrap">
      {jogo.conferencia.map(({ pontos, premiado }, index) => (
        <Badge key={index} variant={premiado ? "sol" : "secondary"}>
          {jogo.conferencia!.length > 1 ? `${index + 1}º sorteio: ` : ""}
          {pontos} {pontos === 1 ? "ponto" : "pontos"}
          {premiado ? ", prêmio" : ""}
        </Badge>
      ))}
    </span>
  );
}

/** O valor pago quando o jogo já foi feito; antes disso, o preço da aposta. */
export function ValorDoJogo({ jogo }: { jogo: Jogo }) {
  const valor = jogo.valor_pago ?? jogo.valor;
  return <>{valor === null ? "Sem preço" : formatarMoeda(valor)}</>;
}

/** Carimbo de lotérica para a aposta que já foi paga. */
export function CarimboFeito({ batendo }: { batendo: boolean }) {
  return (
    <span
      className={cn(
        "inline-block -rotate-6 rounded-md border-2 border-primary px-2 py-0.5 font-titulo text-sm font-extrabold text-primary",
        batendo && "carimbo-bate",
      )}
    >
      Feito
    </span>
  );
}
