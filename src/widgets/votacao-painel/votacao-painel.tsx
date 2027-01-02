"use client";

import { useRouter } from "next/navigation";
import { CalendarClock, RefreshCw, Trash2, Vote } from "lucide-react";
import { formatarPrazo } from "@/shared/lib/formatar-data";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { useManageVotacao } from "@/features/manage-votacao/model/use-manage-votacao";
import { SalvarVotacaoDialog } from "@/features/manage-votacao/ui/salvar-votacao-dialog";
import { NumerosVotados } from "@/entities/votacao/ui/numeros-votados";
import type { Bolao } from "@/entities/bolao/model/types";
import type { Aposta } from "@/entities/loteria/model/types";
import type { Votacao } from "@/entities/votacao/model/types";
import { AvisosNoGrupo } from "./avisos-no-grupo";
import { MontarJogo } from "./montar-jogo";

type VotacaoPainelProps = {
  bolao: Bolao;
  votacao: Votacao | null;
  apostas: Aposta[];
};

export function VotacaoPainel({ bolao, votacao, apostas }: VotacaoPainelProps) {
  const router = useRouter();
  const { enviando, erro, encerrar, cancelar } = useManageVotacao(bolao.id);
  const sorteado = Boolean(bolao.resultado_atual);
  const grupo = bolao.whatsapp_group_id === null ? null : (bolao.whatsapp_group_name ?? "do WhatsApp");
  const opcoes = {
    minimo: apostas[0]?.quantidade_numeros ?? 1,
    maximo: apostas.at(-1)?.quantidade_numeros ?? 1,
    grupo,
  };

  if (!votacao) {
    return (
      <section className="painel flex flex-col items-center px-5 py-14 text-center" aria-labelledby="titulo-votacao">
        <h2 id="titulo-votacao" className="font-titulo text-2xl font-bold">
          Deixe o grupo escolher os números
        </h2>
        <p className="mb-6 mt-2 max-w-md text-muted-foreground">
          {bolao.concurso_atual === null
            ? "Defina o número do concurso para abrir a votação."
            : sorteado
              ? "Este concurso já foi sorteado. A votação pode ser aberta no próximo."
              : "Cada participante vota pelo link dele. No fim, você monta o jogo com os mais votados."}
        </p>
        {bolao.concurso_atual !== null && !sorteado ? (
          <SalvarVotacaoDialog bolaoId={bolao.id} votacao={null} {...opcoes}>
            <Button size="lg">
              <Vote />
              Abrir votação
            </Button>
          </SalvarVotacaoDialog>
        ) : null}
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="painel p-5 sm:p-6" aria-labelledby="titulo-votacao">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id="titulo-votacao" className="flex flex-wrap items-center gap-3 font-titulo text-2xl font-bold">
              {votacao.votos} de {votacao.participantes} votaram
              <Badge variant={votacao.aberta ? "default" : "secondary"}>
                {votacao.aberta ? "Aberta" : "Encerrada"}
              </Badge>
            </h2>
            <p className="mt-1 text-muted-foreground">
              {votacao.aberta
                ? `Até ${formatarPrazo(votacao.encerra_em)}. Cada um marca ${votacao.quantidade_numeros}.`
                : `Cada um marcou ${votacao.quantidade_numeros}.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {votacao.aberta ? (
              <Button size="sm" variant="outline" onClick={() => router.refresh()}>
                <RefreshCw />
                Atualizar
              </Button>
            ) : null}
            {sorteado ? null : (
              <SalvarVotacaoDialog bolaoId={bolao.id} votacao={votacao} {...opcoes}>
                <Button size="sm" variant="outline">
                  <CalendarClock />
                  {votacao.aberta ? "Mudar prazo" : "Reabrir"}
                </Button>
              </SalvarVotacaoDialog>
            )}
            <ConfirmarExclusaoDialog
              titulo="Cancelar esta votação?"
              descricao="Todos os votos deste concurso são apagados. Os jogos já salvos continuam. Não dá para desfazer."
              acao="Cancelar votação"
              erro={erro}
              onConfirmar={cancelar}
            >
              <Button size="sm" variant="perigo">
                <Trash2 />
                Cancelar votação
              </Button>
            </ConfirmarExclusaoDialog>
          </div>
        </div>

        {votacao.faltam.length > 0 ? (
          <p className="mt-5 border-t pt-5">
            <span className="font-semibold">{votacao.aberta ? "Ainda não votaram: " : "Não votaram: "}</span>
            {votacao.faltam.join(", ")}.
            {votacao.aberta ? (
              <span className="block text-sm text-muted-foreground">
                O link de cada pessoa está na aba Participantes, no botão Link.
              </span>
            ) : null}
          </p>
        ) : null}

        {votacao.aberta && grupo !== null ? (
          <AvisosNoGrupo bolaoId={bolao.id} grupo={grupo} votacao={votacao} />
        ) : null}
      </section>

      {sorteado ? null : (
        <section className="painel p-5 sm:p-6" aria-labelledby="titulo-montar">
          <h2 id="titulo-montar" className="mb-4 font-titulo text-2xl font-bold">
            Montar o jogo
          </h2>
          {votacao.aberta ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground">Encerre a votação, ou espere o prazo, para montar o jogo.</p>
              <Button variant="outline" onClick={() => void encerrar()} disabled={enviando}>
                {enviando ? "Encerrando..." : "Encerrar agora"}
              </Button>
              {erro ? (
                <p className="w-full text-sm font-medium text-destructive" role="alert">
                  {erro}
                </p>
              ) : null}
            </div>
          ) : votacao.numeros.length === 0 ? (
            <p className="text-muted-foreground">Ninguém votou. Reabra com um novo prazo.</p>
          ) : (
            <MontarJogo bolaoId={bolao.id} apostas={apostas} regra={bolao.regra_da_cota ?? null} />
          )}
        </section>
      )}

      {votacao.numeros.length > 0 ? (
        <section className="painel p-5 sm:p-6" aria-labelledby="titulo-votados">
          <h2 id="titulo-votados" className="mb-4 font-titulo text-2xl font-bold">
            Mais votados
          </h2>
          <NumerosVotados numeros={votacao.numeros} />
        </section>
      ) : null}
    </div>
  );
}
