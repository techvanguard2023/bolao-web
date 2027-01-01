import { ChevronDown } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { formatarData } from "@/shared/lib/formatar-data";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { ResumoFinanceiro } from "@/entities/bolao/ui/resumo-financeiro";
import { BaixarPdfButton } from "@/features/baixar-pdf/ui/baixar-pdf-button";
import { NumerosDoJogo, PontosDoJogo } from "@/entities/jogo/ui/jogo-conferido";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import type { ConcursoEncerrado } from "@/entities/concurso/model/types";

export function HistoricoConcursos({
  bolaoId,
  concursos,
}: {
  bolaoId: number;
  concursos: ConcursoEncerrado[];
}) {
  if (concursos.length === 0) {
    return (
      <p className="painel px-6 py-14 text-center text-muted-foreground">
        Nenhum concurso encerrado ainda. Ao abrir um novo concurso, o atual aparece aqui.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-titulo text-2xl font-bold">
          {concursos.length} {concursos.length === 1 ? "concurso encerrado" : "concursos encerrados"}
        </h2>
        <BaixarPdfButton bolaoId={bolaoId} relatorio="historico" descricao="do histórico" />
      </div>
      {concursos.map((concurso, posicao) => (
        <details key={concurso.concurso} className="painel group" open={posicao === 0}>
          <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring sm:px-6 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1 basis-52">
              <span className="block font-titulo text-xl font-bold">Concurso {concurso.concurso}</span>
              <span className="block text-sm text-muted-foreground">
                Encerrado em {formatarData(concurso.encerrado_em)}
              </span>
            </span>
            <span className="text-sm font-medium">
              {concurso.saldo === null
                ? `Arrecadado: ${formatarMoeda(concurso.total_arrecadado)}`
                : `${concurso.saldo < 0 ? "Faltou" : "Sobrou"} ${formatarMoeda(Math.abs(concurso.saldo))}`}
            </span>
            <ChevronDown className="size-5 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none" />
          </summary>

          <div className="flex flex-col gap-6 border-t p-5 sm:p-6">
            {concurso.total_gasto !== null && concurso.saldo !== null ? (
              <ResumoFinanceiro
                arrecadado={concurso.total_arrecadado}
                saldoAnterior={concurso.saldo_anterior}
                gasto={concurso.total_gasto}
                saldo={concurso.saldo}
              />
            ) : null}
            <div>
              {concurso.resultado ? (
                <DezenasSorteadas resultado={concurso.resultado} />
              ) : (
                <p className="text-sm text-muted-foreground">Resultado ainda não disponível.</p>
              )}
              <p className="mt-3 font-medium">{resumirConferencia(concurso.jogos)?.texto}</p>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jogo</TableHead>
                  <TableHead>Valor pago</TableHead>
                  <TableHead>Pontos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {concurso.jogos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      Nenhum jogo neste concurso.
                    </TableCell>
                  </TableRow>
                ) : (
                  concurso.jogos.map((jogo) => (
                    <TableRow key={jogo.id}>
                      <TableCell>
                        <NumerosDoJogo jogo={jogo} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {jogo.valor_pago === null ? "—" : formatarMoeda(jogo.valor_pago)}
                      </TableCell>
                      <TableCell>{jogo.ativo ? (jogo.conferencia ? <PontosDoJogo jogo={jogo} /> : "—") : "Inativo"}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Participante</TableHead>
                  <TableHead>Cotas</TableHead>
                  <TableHead>Valor a pagar</TableHead>
                  <TableHead>Pago</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {concurso.participantes.map((participante, index) => (
                  <TableRow key={index}>
                    <TableCell>{participante.nome}</TableCell>
                    <TableCell>{participante.quantidade_cotas}</TableCell>
                    <TableCell>{formatarMoeda(participante.valor_devido)}</TableCell>
                    <TableCell>{formatarMoeda(participante.total_pago)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </details>
      ))}
    </div>
  );
}
