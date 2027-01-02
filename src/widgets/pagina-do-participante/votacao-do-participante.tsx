"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/shared/api/api-error";
import { clientFetch } from "@/shared/api/client-fetch";
import type { Volante } from "@/shared/config/modalidades";
import { formatarPrazo } from "@/shared/lib/formatar-data";
import { Button } from "@/shared/ui/button";
import { MarcarDezenas } from "@/shared/ui/marcar-dezenas";
import { NumerosVotados } from "@/entities/votacao/ui/numeros-votados";
import type { VotacaoDoAcesso } from "@/entities/acesso/model/types";

type VotacaoDoParticipanteProps = { token: string; votacao: VotacaoDoAcesso; volante: Volante };

export function VotacaoDoParticipante({ token, votacao, volante }: VotacaoDoParticipanteProps) {
  const router = useRouter();
  const salvos = votacao.meus_numeros;
  const [marcadas, setMarcadas] = useState<string[]>(salvos ?? []);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const mudou = marcadas.join() !== (salvos ?? []).join();
  const completo = marcadas.length === votacao.quantidade_numeros;

  async function handleVotar(): Promise<void> {
    setEnviando(true);
    setErro(null);
    try {
      await clientFetch(`/api/acesso/${token}/voto`, {
        method: "PUT",
        body: JSON.stringify({ numeros: marcadas.join(", ") }),
      });
      router.refresh();
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Não foi possível salvar o voto. Tente de novo.");
      // O prazo pode ter vencido com a página aberta.
      if (error instanceof ApiError && error.status === 409) router.refresh();
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="painel p-5 sm:p-6" aria-labelledby="titulo-votacao">
      <h2 id="titulo-votacao" className="font-titulo text-2xl font-bold">
        {votacao.aberta ? "Escolha os números" : "Votação encerrada"}
      </h2>
      {votacao.aberta ? (
        <>
          <p className="mb-5 mt-1 text-muted-foreground">
            Marque {votacao.quantidade_numeros} {votacao.quantidade_numeros === 1 ? "número" : "números"}. Dá
            para mudar até {formatarPrazo(votacao.encerra_em)}.
          </p>
          <div className="max-w-xl">
            <MarcarDezenas
              titulo="Seu voto"
              rotulo="Números do seu voto"
              volante={volante}
              quantidade={votacao.quantidade_numeros}
              marcadas={marcadas}
              onChange={setMarcadas}
            />
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Button size="lg" onClick={() => void handleVotar()} disabled={!completo || !mudou || enviando}>
                {enviando ? "Salvando..." : salvos ? "Mudar voto" : "Votar"}
              </Button>
              {salvos && !mudou ? (
                <p className="font-semibold text-primary" role="status">
                  Seu voto está salvo.
                </p>
              ) : null}
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="mb-5 mt-1 text-muted-foreground">
            {salvos ? `Você votou em ${salvos.join(", ")}.` : "Você não votou."}
          </p>
          {votacao.numeros && votacao.numeros.length > 0 ? <NumerosVotados numeros={votacao.numeros} /> : null}
        </>
      )}
      {erro ? (
        <p className="mt-4 text-sm font-medium text-destructive" role="alert">
          {erro}
        </p>
      ) : null}
    </section>
  );
}
