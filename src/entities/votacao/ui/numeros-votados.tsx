import { Bola } from "@/shared/ui/bola";
import type { NumeroVotado } from "../model/types";

export function NumerosVotados({ numeros }: { numeros: NumeroVotado[] }) {
  return (
    <ol className="flex flex-wrap gap-x-3 gap-y-4" aria-label="Números, do mais votado ao menos votado">
      {numeros.map(({ numero, votos }) => (
        <li key={numero} className="flex w-12 flex-col items-center gap-1">
          <Bola numero={numero} variant="plana" />
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {votos} {votos === 1 ? "voto" : "votos"}
          </span>
        </li>
      ))}
    </ol>
  );
}
