import type { ResultadoLoteria } from "../model/types";

export function DezenasSorteadas({ resultado }: { resultado: ResultadoLoteria }) {
  const sorteios = [resultado.dezenas, resultado.dezenas_segundo_sorteio ?? []].filter(
    (dezenas) => dezenas.length > 0,
  );

  return (
    <div className="flex flex-col gap-2">
      {sorteios.map((dezenas, sorteio) => (
        <div key={sorteio} className="flex flex-wrap items-center gap-1.5">
          {sorteios.length > 1 ? (
            <span className="text-sm text-muted-foreground">{sorteio + 1}º sorteio</span>
          ) : null}
          {dezenas.map((dezena, index) => (
            <span
              key={`${dezena}-${index}`}
              className="flex h-8 min-w-8 items-center justify-center rounded-full bg-primary px-2 text-sm font-semibold text-primary-foreground"
            >
              {dezena}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
