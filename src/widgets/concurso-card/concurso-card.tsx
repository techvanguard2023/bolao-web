"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, Trash2, Trophy } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Bola } from "@/shared/ui/bola";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
import { getModalidade } from "@/shared/config/modalidades";
import { cn } from "@/shared/lib/cn";
import { formatarData } from "@/shared/lib/formatar-data";
import { DefinirConcursoDialog } from "@/features/manage-concurso/ui/definir-concurso-dialog";
import { InformarResultadoDialog } from "@/features/manage-concurso/ui/informar-resultado-dialog";
import { NovoConcursoDialog } from "@/features/manage-concurso/ui/novo-concurso-dialog";
import { useManageConcurso } from "@/features/manage-concurso/model/use-manage-concurso";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import { useComemorarPremio } from "@/entities/jogo/model/use-comemorar-premio";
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
  const { state, conferir, apagarResultado } = useManageConcurso(bolao.id);
  const jaVerificou = useRef(false);

  const concurso = bolao.concurso_atual;
  const resultado = bolao.resultado_atual ?? null;
  const resumo = resumirConferencia(jogos);
  const manual = resultado?.manual === true;
  useComemorarPremio(
    resultado && resumo && resumo.premiados > 0 ? identificarResultado(bolao.id, resultado) : null,
  );
  // Guarda se já havia resultado manual na conferência: informar ou apagar depois dispensa o aviso.
  const [esperaConferida, setEsperaConferida] = useState<boolean | null>(null);
  const semOficialAinda = resultado === null || manual;
  const modalidade = getModalidade(bolao.modalidade);
  const sorteiaMuitas = (modalidade?.sorteadas ?? 0) > 8;
  const dataPrevista =
    ultimoResultado?.numero_concurso_proximo === concurso
      ? (ultimoResultado?.data_proximo_concurso ?? null)
      : null;

  const antesDoSorteio = dataPrevista !== null && aindaNaoChegou(dataPrevista);

  async function handleConferir(): Promise<void> {
    setEsperaConferida(null);
    const conferencia = await conferir();
    setEsperaConferida(conferencia?.sorteado === false ? manual : null);
  }

  useEffect(() => {
    if (jaVerificou.current) return;
    jaVerificou.current = true;
    if ((semOficialAinda && !antesDoSorteio) || historicoSemResultado) {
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
            {Array.from({ length: modalidade?.sorteadas ?? 0 }, (_, indice) => (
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
        {esperaConferida === manual && semOficialAinda && concurso !== null ? (
          <p className="mt-4 max-w-[60ch] font-medium" role="status">
            {descreverEspera(concurso, antesDoSorteio ? dataPrevista : null, manual, modalidade?.volante != null)}
          </p>
        ) : null}
        {state.status === "error" ? (
          <p className="mt-4 text-sm font-medium" role="alert">
            {state.error}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
        {semOficialAinda ? (
          <Button
            variant="tinta"
            onClick={() => void handleConferir()}
            disabled={state.status === "loading"}
          >
            <RefreshCw className={cn(state.status === "loading" && "animate-spin")} />
            {state.status === "loading" ? "Conferindo..." : "Conferir resultado"}
          </Button>
        ) : null}
        {semOficialAinda && !antesDoSorteio && concurso !== null && modalidade?.volante ? (
          <InformarResultadoDialog
            bolaoId={bolao.id}
            concurso={concurso}
            volante={modalidade.volante}
            sorteadas={modalidade.sorteadas}
            doisSorteios={modalidade.value === "duplasena"}
            informado={resultado}
          />
        ) : null}
        {manual ? (
          <ConfirmarExclusaoDialog
            titulo="Apagar o resultado informado?"
            descricao="Os jogos voltam a ficar sem conferência até sair o resultado da Caixa ou você informar outro."
            acao="Apagar resultado"
            erro={state.status === "error" ? state.error : null}
            onConfirmar={async () => (await apagarResultado()) !== null}
          >
            <Button variant="tinta">
              <Trash2 />
              Apagar resultado
            </Button>
          </ConfirmarExclusaoDialog>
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

/** Em ordem crescente, para o oficial igual ao informado à mão não contar como outro resultado. */
function identificarResultado(bolaoId: number, resultado: ResultadoLoteria): string {
  const sorteios = [resultado.dezenas, resultado.dezenas_segundo_sorteio ?? []];
  return [bolaoId, resultado.concurso, ...sorteios.map((dezenas) => [...dezenas].sort().join("-"))].join(":");
}

function descreverSituacao(resultado: ResultadoLoteria | null, dataPrevista: string | null): string {
  if (resultado?.manual) {
    return "Resultado informado por você, ainda sem o oficial da Caixa";
  }
  if (resultado) {
    return resultado.data_apuracao
      ? `Sorteado em ${formatarData(resultado.data_apuracao)}`
      : "Sorteado";
  }
  return dataPrevista ? `Sorteio em ${formatarData(dataPrevista)}` : "Aguardando sorteio";
}

function descreverEspera(
  concurso: number,
  dataPrevista: string | null,
  manual: boolean,
  aceitaManual: boolean,
): string {
  if (dataPrevista) {
    return `O concurso ${concurso} ainda não foi sorteado. O sorteio está marcado para ${formatarData(dataPrevista)}.`;
  }
  const aviso = `A Caixa ainda não publicou o resultado do concurso ${concurso}.`;
  if (manual) return `${aviso} Os jogos continuam conferidos com o que você informou.`;
  return aceitaManual
    ? `${aviso} Tente de novo mais tarde ou informe os números sorteados.`
    : `${aviso} Tente de novo mais tarde.`;
}

/** A API manda as datas ao meio-dia de Brasília; o sorteio pode ser a qualquer hora desse dia. */
function aindaNaoChegou(data: string): boolean {
  return new Date(data).getTime() - 12 * 60 * 60 * 1000 > Date.now();
}
