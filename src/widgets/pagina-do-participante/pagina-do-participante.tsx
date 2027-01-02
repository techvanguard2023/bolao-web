import { ChevronDown } from "lucide-react";
import { getModalidade, labelModalidade } from "@/shared/config/modalidades";
import { formatarData } from "@/shared/lib/formatar-data";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { Badge } from "@/shared/ui/badge";
import { Faixa } from "@/shared/ui/faixa";
import { Marca } from "@/shared/ui/marca";
import { resumirConferencia } from "@/entities/jogo/model/resumir-conferencia";
import { NumerosDoJogo, PontosDoJogo } from "@/entities/jogo/ui/jogo-conferido";
import { DezenasSorteadas } from "@/entities/loteria/ui/dezenas-sorteadas";
import type { AcessoParticipante } from "@/entities/acesso/model/types";
import type { Jogo } from "@/entities/jogo/model/types";
import { ResultadoDoParticipante } from "./resultado-do-participante";
import { VotacaoDoParticipante } from "./votacao-do-participante";

/** O bolão visto pelo link pessoal: só leitura, fora o voto nos números. */
export function PaginaDoParticipante({ token, acesso }: { token: string; acesso: AcessoParticipante }) {
  const { participante, bolao, votacao, jogos, historico } = acesso;
  const volante = getModalidade(bolao.modalidade)?.volante ?? null;

  return (
    <main data-tema={bolao.modalidade} className="min-h-screen pb-16">
      <div className="bg-primary text-primary-foreground">
        <div className="conteudo flex h-[4.5rem] items-center">
          <Marca />
        </div>
      </div>
      <Faixa>
        <p className="font-medium">Olá, {participante.nome}</p>
        <h1 className="mt-1 break-words font-titulo text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
          {bolao.nome}
        </h1>
        <p className="mb-9 mt-3 font-medium">{labelModalidade(bolao.modalidade)}</p>
        <ResultadoDoParticipante token={token} acesso={acesso} />
      </Faixa>

      <div className="conteudo relative -mt-14 flex flex-col gap-6">
        {votacao && volante ? (
          <VotacaoDoParticipante key={bolao.concurso_atual} token={token} votacao={votacao} volante={volante} />
        ) : null}

        <section className="painel p-5 sm:p-6" aria-labelledby="titulo-sua-parte">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="titulo-sua-parte" className="font-titulo text-2xl font-bold">
              Sua parte
            </h2>
            {participante.falta > 0 ? (
              <span className="font-semibold text-destructive">Falta {formatarMoeda(participante.falta)}</span>
            ) : (
              <Badge>Quitado</Badge>
            )}
          </div>
          <p className="mt-1 text-muted-foreground">
            {participante.quantidade_cotas} {participante.quantidade_cotas === 1 ? "cota" : "cotas"} de{" "}
            {formatarMoeda(bolao.cota_base)}. Pago: {formatarMoeda(participante.total_pago)} de{" "}
            {formatarMoeda(participante.valor_devido)}.
          </p>
        </section>

        <section className="painel p-5 sm:p-6" aria-labelledby="titulo-jogos">
          <h2 id="titulo-jogos" className="font-titulo text-2xl font-bold">
            {jogos.length === 0 ? "Jogos" : `${jogos.length} ${jogos.length === 1 ? "jogo" : "jogos"}`}
          </h2>
          {jogos.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              Os jogos deste concurso ainda não foram escolhidos.
            </p>
          ) : (
            <ListaDeJogos jogos={jogos} semAposta={bolao.resultado_atual ? "Não apostado" : "Ainda não apostado"} />
          )}
        </section>

        {historico.length > 0 ? (
          <section aria-labelledby="titulo-historico">
            <h2 id="titulo-historico" className="mb-3 font-titulo text-2xl font-bold">
              Concursos anteriores
            </h2>
            <div className="flex flex-col gap-3">
              {historico.map((concurso) => (
                <details key={concurso.concurso} className="painel group">
                  <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring sm:px-6 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      <span className="block font-titulo text-xl font-bold">Concurso {concurso.concurso}</span>
                      <span className="block text-sm text-muted-foreground">
                        {resumirConferencia(concurso.jogos)?.texto ??
                          `Encerrado em ${formatarData(concurso.encerrado_em)}`}
                      </span>
                    </span>
                    <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <div className="border-t p-5 sm:p-6">
                    {concurso.resultado ? (
                      <DezenasSorteadas resultado={concurso.resultado} />
                    ) : (
                      <p className="text-sm text-muted-foreground">Resultado ainda não disponível.</p>
                    )}
                    {concurso.jogos.length > 0 ? (
                      <ListaDeJogos jogos={concurso.jogos} />
                    ) : (
                      <p className="mt-4 text-sm text-muted-foreground">Nenhum jogo neste concurso.</p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}

/** Com `semAposta`, cada jogo diz se já foi apostado; o texto é o de quem ainda não foi. */
function ListaDeJogos({ jogos, semAposta }: { jogos: Jogo[]; semAposta?: string }) {
  return (
    <ul className="mt-4 divide-y border-t">
      {jogos.map((jogo) => (
        <li key={jogo.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5">
          <NumerosDoJogo jogo={jogo} />
          <span className="flex flex-wrap items-center gap-2">
            <PontosDoJogo jogo={jogo} />
            {semAposta ? (
              <Badge variant={jogo.valor_pago === null ? "outline" : "default"}>
                {jogo.valor_pago === null ? semAposta : "Aposta feita"}
              </Badge>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
