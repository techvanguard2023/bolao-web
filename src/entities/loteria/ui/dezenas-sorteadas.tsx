import { Bola } from "@/shared/ui/bola";
import type { ResultadoLoteria } from "../model/types";

type DezenasSorteadasProps = {
  resultado: ResultadoLoteria;
  size?: "sm" | "md" | "lg";
  /** As bolas chegam uma a uma; só para o momento em que o resultado acaba de sair. */
  chegando?: boolean;
};

export function DezenasSorteadas({ resultado, size = "md", chegando = false }: DezenasSorteadasProps) {
  const sorteios = [resultado.dezenas, resultado.dezenas_segundo_sorteio ?? []].filter(
    (dezenas) => dezenas.length > 0,
  );

  return (
    <div className="flex flex-col gap-3">
      {sorteios.map((dezenas, sorteio) => (
        <div key={sorteio} className="flex flex-wrap items-center gap-2">
          {sorteios.length > 1 ? (
            <span className="w-20 text-sm font-medium">{sorteio + 1}º sorteio</span>
          ) : null}
          {dezenas.map((dezena, index) => (
            <Bola
              key={`${dezena}-${index}`}
              numero={dezena}
              size={dezenas.length > 8 && size === "lg" ? "md" : size}
              ordem={chegando ? index : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
