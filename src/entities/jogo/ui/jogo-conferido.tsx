import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/cn";
import type { Jogo } from "../model/types";

export function NumerosDoJogo({ jogo }: { jogo: Jogo }) {
  if (jogo.conferencia === null) {
    return <span className="font-mono">{jogo.numeros}</span>;
  }

  const acertos = new Set(jogo.conferencia.flatMap((sorteio) => sorteio.acertos));

  return (
    <span className="flex flex-wrap gap-1 font-mono">
      {jogo.numeros.split(", ").map((numero) => (
        <span
          key={numero}
          className={cn(
            "rounded px-1",
            acertos.has(numero) && "bg-primary font-semibold text-primary-foreground",
          )}
        >
          {numero}
        </span>
      ))}
    </span>
  );
}

export function PontosDoJogo({ jogo }: { jogo: Jogo }) {
  if (jogo.conferencia === null) return <>—</>;

  return (
    <span className="flex flex-wrap items-center gap-2 whitespace-nowrap">
      {jogo.conferencia.map(({ pontos, premiado }, index) => (
        <Badge key={index} variant={premiado ? "default" : "secondary"}>
          {jogo.conferencia!.length > 1 ? `${index + 1}º sorteio: ` : ""}
          {pontos} {pontos === 1 ? "ponto" : "pontos"}
          {premiado ? " · prêmio" : ""}
        </Badge>
      ))}
    </span>
  );
}
