import { BilheteBolao } from "@/entities/bolao/ui/bilhete-bolao";
import type { Bolao } from "@/entities/bolao/model/types";
import { cn } from "@/shared/lib/cn";
import { Faixa } from "@/shared/ui/faixa";
import { CreateBolaoDialog } from "@/widgets/bolao-form/create-bolao-dialog";

export function BolaoList({ boloes }: { boloes: Bolao[] }) {
  return (
    <>
      <Faixa rasa className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-titulo text-4xl font-extrabold tracking-tight sm:text-5xl">Meus bolões</h1>
        <CreateBolaoDialog />
      </Faixa>

      <div className="conteudo mt-8">
        {boloes.length === 0 ? (
          <div className="painel flex flex-col items-center px-6 py-16 text-center">
            <h2 className="font-titulo text-2xl font-bold">Seu primeiro bolão começa aqui</h2>
            <p className="mt-2 max-w-md text-muted-foreground">
              Clique em &ldquo;Novo bolão&rdquo;, escolha a loteria e o valor da cota. Depois é só
              adicionar os participantes e marcar os jogos.
            </p>
          </div>
        ) : (
          <ul className={cn("grid gap-5 sm:grid-cols-2", boloes.length > 2 && "lg:grid-cols-3")}>
            {boloes.map((bolao) => (
              <li key={bolao.id}>
                <BilheteBolao bolao={bolao} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
