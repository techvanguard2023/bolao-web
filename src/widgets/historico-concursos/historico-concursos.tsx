import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { NumerosDoJogo, PontosDoJogo } from "@/entities/jogo/ui/jogo-conferido";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import type { ConcursoEncerrado } from "@/entities/concurso/model/types";

export function HistoricoConcursos({ concursos }: { concursos: ConcursoEncerrado[] }) {
  if (concursos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Nenhum concurso encerrado ainda. Ao abrir um novo concurso, o atual aparece aqui.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {concursos.map((concurso) => (
        <Card key={concurso.concurso}>
          <CardHeader>
            <CardTitle>Concurso {concurso.concurso}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Arrecadado: {formatarMoeda(concurso.total_arrecadado)} · Encerrado em{" "}
              {new Date(concurso.encerrado_em).toLocaleDateString("pt-BR", {
                timeZone: "America/Sao_Paulo",
              })}
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {concurso.resultado ? (
              <DezenasSorteadas resultado={concurso.resultado} />
            ) : (
              <p className="text-sm text-muted-foreground">Resultado ainda não disponível.</p>
            )}
            <p className="text-sm font-medium">{resumirConferencia(concurso.jogos)?.texto}</p>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Jogo</TableHead>
                  <TableHead>Pontos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {concurso.jogos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center text-muted-foreground">
                      Nenhum jogo neste concurso.
                    </TableCell>
                  </TableRow>
                ) : (
                  concurso.jogos.map((jogo) => (
                    <TableRow key={jogo.id}>
                      <TableCell>
                        <NumerosDoJogo jogo={jogo} />
                      </TableCell>
                      <TableCell>{jogo.ativo ? <PontosDoJogo jogo={jogo} /> : "Inativo"}</TableCell>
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
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
