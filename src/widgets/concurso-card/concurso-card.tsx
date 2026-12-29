"use client";

import { useEffect, useRef } from "react";
import { RefreshCw, Trophy } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";
import { DefinirConcursoDialog } from "@/features/manage-concurso/ui/definir-concurso-dialog";
import { NovoConcursoDialog } from "@/features/manage-concurso/ui/novo-concurso-dialog";
import { useManageConcurso } from "@/features/manage-concurso/model/use-manage-concurso";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import type { Bolao } from "@/entities/bolao/model/types";
import type { Jogo } from "@/entities/jogo/model/types";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

type ConcursoCardProps = {
  bolao: Bolao;
  jogos: Jogo[];
  ultimoResultado: ResultadoLoteria | null;
  avisosAbertos: number;
  conferenciaDisponivel: boolean;
  historicoSemResultado: boolean;
};

export function ConcursoCard({
  bolao,
  jogos,
  ultimoResultado,
  avisosAbertos,
  conferenciaDisponivel,
  historicoSemResultado,
}: ConcursoCardProps) {
  const { state, conferir } = useManageConcurso(bolao.id);
  const jaVerificou = useRef(false);

  const concurso = bolao.concurso_atual;
  const resultado = bolao.resultado_atual ?? null;
  const resumo = resumirConferencia(jogos);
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

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold">
              {concurso === null ? "Concurso não definido" : `Concurso ${concurso}`}
            </h2>
            <span className="text-sm text-muted-foreground">
              {descreverSituacao(resultado, dataPrevista)}
            </span>
            {resultado === null ? (
              <DefinirConcursoDialog bolaoId={bolao.id} concursoAtual={concurso} />
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {resultado === null ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => void conferir()}
                disabled={state.status === "loading"}
              >
                <RefreshCw />
                {state.status === "loading" ? "Conferindo..." : "Conferir resultado"}
              </Button>
            ) : null}
            {concurso !== null ? (
              <NovoConcursoDialog
                bolaoId={bolao.id}
                concursoAtual={concurso}
                sugestao={Math.max(ultimoResultado?.numero_concurso_proximo ?? 0, concurso + 1)}
                sorteado={resultado !== null}
                totalArrecadado={bolao.total_arrecadado}
                avisosAbertos={avisosAbertos}
              />
            ) : null}
          </div>
        </div>

        {resultado ? <DezenasSorteadas resultado={resultado} /> : null}
        {resultado ? (
          <p className="flex items-center gap-2 text-sm font-medium" role="status">
            {resumo && resumo.premiados > 0 ? <Trophy className="h-4 w-4 text-primary" /> : null}
            {resumo?.texto ??
              (conferenciaDisponivel
                ? "Nenhum jogo ativo neste concurso."
                : "A conferência automática não está disponível para esta modalidade.")}
          </p>
        ) : null}
        {state.status === "error" ? (
          <p className="text-sm text-destructive">{state.error}</p>
        ) : null}
      </CardContent>
    </Card>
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

function formatarData(data: string): string {
  return new Date(data).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}
