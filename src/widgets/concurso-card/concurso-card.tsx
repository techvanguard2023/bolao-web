"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, Trophy } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Bola } from "@/shared/ui/bola";
import { getModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarData } from "@/shared/lib/formatar-data";
import { DefinirConcursoDialog } from "@/features/manage-concurso/ui/definir-concurso-dialog";
import { NovoConcursoDialog } from "@/features/manage-concurso/ui/novo-concurso-dialog";
import { useManageConcurso } from "@/features/manage-concurso/model/use-manage-concurso";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import type { Bolao } from "@/entities/bolao/model/types";
import type { Jogo } from "@/entities/jogo/model/types";
import type { Aposta, ResultadoLoteria } from "@/entities/loteria/model/types";

type ConcursoCardProps = {
  bolao: Bolao;
  jogos: Jogo[];
  ultimoResultado: ResultadoLoteria | null;
  avisosAbertos: number;
  /** Cotas de quem continua no próximo concurso. */
  cotasAtivas: number;
  apostas: Aposta[];
  conferenciaDisponivel: boolean;
  historicoSemResultado: boolean;
};

export function ConcursoCard({
  bolao,
  jogos,
  ultimoResultado,
  avisosAbertos,
  cotasAtivas,
  apostas,
  conferenciaDisponivel,
  historicoSemResultado,
}: ConcursoCardProps) {
  const { state, conferir } = useManageConcurso(bolao.id);
  const jaVerificou = useRef(false);

  const concurso = bolao.concurso_atual;
  const resultado = bolao.resultado_atual ?? null;
  const resumo = resumirConferencia(jogos);
  const sorteiaMuitas = (getModalidade(bolao.modalidade)?.sorteadas ?? 0) > 8;
  const dataPrevista =
    ultimoResultado?.numero_concurso_proximo === concurso
      ? (ultimoResultado?.data_proximo_concurso ?? null)
      : null;

  useEffect(() => {
    if (jaVerificou.current) return;
    jaVerificou.current = true;
    const sorteioPendente = dataPrevista !== null && new Date(dataPrevista) > new Date();
    if ((resultado === null && !sorteioPendente) || historicoSemResultado) {
      void conferir();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // O resultado saiu com a página aberta: é a única vez em que as bolas chegam rolando.
  const [semResultadoAoAbrir] = useState(resultado === null);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="font-titulo text-xl font-bold">
            {concurso === null ? "Concurso não definido" : `Concurso ${concurso}`}
          </h2>
          <span className="text-sm font-medium">{descreverSituacao(resultado, dataPrevista)}</span>
          {resultado === null ? (
            <DefinirConcursoDialog bolaoId={bolao.id} concursoAtual={concurso} />
          ) : null}
        </div>

        {resultado ? (
          <DezenasSorteadas resultado={resultado} size="lg" chegando={semResultadoAoAbrir} />
        ) : (
          <div className="flex flex-wrap gap-2" aria-hidden>
            {Array.from({ length: getModalidade(bolao.modalidade)?.sorteadas ?? 0 }, (_, indice) => (
              <Bola key={indice} variant="vazia" size={sorteiaMuitas ? "md" : "lg"} />
            ))}
          </div>
        )}

        {resultado ? (
          <p className="mt-5 font-medium" role="status">
            {resumo && resumo.premiados > 0 ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-sol px-4 py-1.5 font-bold text-foreground">
                <Trophy className="size-5" />
                {resumo.texto}
              </span>
            ) : (
              (resumo?.texto ??
              (conferenciaDisponivel
                ? "Nenhum jogo ativo neste concurso."
                : "A conferência automática não está disponível para esta modalidade."))
            )}
          </p>
        ) : null}
        {state.status === "error" ? (
          <p className="mt-4 text-sm font-medium" role="alert">
            {state.error}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        {resultado === null ? (
          <Button
            variant="tinta"
            onClick={() => void conferir()}
            disabled={state.status === "loading"}
          >
            <RefreshCw className={cn(state.status === "loading" && "animate-spin")} />
            {state.status === "loading" ? "Conferindo..." : "Conferir resultado"}
          </Button>
        ) : null}
        {concurso !== null ? (
          <NovoConcursoDialog
            bolaoId={bolao.id}
            concursoAtual={concurso}
            sugestao={Math.max(ultimoResultado?.numero_concurso_proximo ?? 0, concurso + 1)}
            sorteado={resultado !== null}
            saldo={bolao.saldo}
            jogosPorFazer={jogos.filter((jogo) => jogo.ativo && jogo.valor_pago === null).length}
            avisosAbertos={avisosAbertos}
            cotaBase={bolao.cota_base}
            cotasAtivas={cotasAtivas}
            apostas={apostas}
          />
        ) : null}
      </div>
    </div>
  );
}

function descreverSituacao(resultado: ResultadoLoteria | null, dataPrevista: string | null): string {
  if (resultado) {
    return resultado.data_apuracao
      ? `Sorteado em ${formatarData(resultado.data_apuracao)}`
      : "Sorteado";
  }
  return dataPrevista ? `Sorteio em ${formatarData(dataPrevista)}` : "Aguardando sorteio";
}
