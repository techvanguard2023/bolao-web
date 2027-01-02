import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBolao } from "@/entities/bolao/api/bolao-api";
import { listParticipantes } from "@/entities/participante/api/participante-api";
import { listCotas, listPagamentosPendentes } from "@/entities/cota/api/cota-api";
import { listJogos } from "@/entities/jogo/api/jogo-api";
import { getResultadoLoteria, listApostas } from "@/entities/loteria/api/loteria-api";
import { listConcursosEncerrados } from "@/entities/concurso/api/concurso-api";
import { getVotacao } from "@/entities/votacao/api/votacao-api";
import { ApiError } from "@/shared/api/api-error";
import { Badge } from "@/shared/ui/badge";
import { Faixa } from "@/shared/ui/faixa";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { getModalidade, labelModalidade } from "@/shared/config/modalidades";
import { VincularGrupoDialog } from "@/features/manage-whatsapp/ui/vincular-grupo-dialog";
import { AvisoRegraDaCota } from "@/entities/bolao/ui/aviso-regra-da-cota";
import { ResumoFinanceiro } from "@/entities/bolao/ui/resumo-financeiro";
import { ConcursoCard } from "@/widgets/concurso-card/concurso-card";
import { HistoricoConcursos } from "@/widgets/historico-concursos/historico-concursos";
import { ParticipanteTable } from "@/widgets/participante-table/participante-table";
import { CotaTable } from "@/widgets/cota-table/cota-table";
import { JogoTable } from "@/widgets/jogo-table/jogo-table";
import { ResultadoCard } from "@/widgets/resultado-card/resultado-card";
import { VotacaoPainel } from "@/widgets/votacao-painel/votacao-painel";

type BolaoDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BolaoDetailPage({ params }: BolaoDetailPageProps) {
  const { id } = await params;
  const bolaoId = Number(id);

  let bolao;
  try {
    bolao = await getBolao(bolaoId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  const [participantes, cotas, pendentes, jogos, resultado, apostas, historico, votacao] = await Promise.all([
    listParticipantes(bolaoId),
    listCotas(bolaoId),
    listPagamentosPendentes(bolaoId),
    listJogos(bolaoId),
    getResultadoLoteria(bolao.modalidade),
    listApostas(bolao.modalidade),
    listConcursosEncerrados(bolaoId),
    getVotacao(bolaoId),
  ]);

  const temVotacao = Boolean(getModalidade(bolao.modalidade)?.volante) && apostas.length > 0;

  return (
    <div data-tema={bolao.modalidade}>
      <Faixa>
        <div className="mb-9 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <Link
              href="/dashboard/boloes"
              className="mb-3 inline-flex items-center gap-1.5 rounded text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowLeft className="size-4" />
              Meus bolões
            </Link>
            <h1 className="break-words font-titulo text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
              {bolao.nome}
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-2 font-medium">
              {labelModalidade(bolao.modalidade)}, cota de {formatarMoeda(bolao.cota_base)}
              {bolao.ativo ? null : <Badge variant="tinta">Inativo</Badge>}
            </p>
          </div>
          <VincularGrupoDialog bolao={bolao} />
        </div>

        <ConcursoCard
          key={bolao.concurso_atual}
          bolao={bolao}
          jogos={jogos}
          ultimoResultado={resultado}
          avisosAbertos={pendentes.length}
          cotasAtivas={participantes.reduce(
            (soma, { ativo, quantidade_cotas }) => soma + (ativo ? quantidade_cotas : 0),
            0,
          )}
          apostas={apostas}
          conferenciaDisponivel={apostas.length > 0}
          historicoSemResultado={historico
            .slice(0, 5)
            .some(({ resultado }) => resultado === null || resultado.manual)}
        />
      </Faixa>

      <div className="conteudo relative -mt-14">
        <section className="painel mb-8 p-5 sm:p-6" aria-label="Dinheiro do concurso atual">
          <ResumoFinanceiro
            arrecadado={bolao.total_arrecadado}
            saldoAnterior={bolao.saldo_anterior}
            gasto={bolao.total_gasto}
            saldo={bolao.saldo}
          />
          {bolao.regra_da_cota ? <AvisoRegraDaCota regra={bolao.regra_da_cota} /> : null}
        </section>

        <Tabs defaultValue="participantes">
          <TabsList aria-label="Partes do bolão">
            <TabsTrigger value="participantes">Participantes</TabsTrigger>
            <TabsTrigger value="cotas">
              Cotas/Pagamentos
              {pendentes.length > 0 ? (
                <Badge variant="sol" className="ml-2" title="Avisos de pagamento para conferir">
                  {pendentes.length}
                </Badge>
              ) : null}
            </TabsTrigger>
            {temVotacao ? <TabsTrigger value="votacao">Votação</TabsTrigger> : null}
            <TabsTrigger value="jogos">Jogos</TabsTrigger>
            <TabsTrigger value="resultado">Resultado da Loteria</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>
          <TabsContent value="participantes">
            <ParticipanteTable
              bolaoId={bolaoId}
              temGrupo={bolao.whatsapp_group_id !== null}
              participantes={participantes}
            />
          </TabsContent>
          <TabsContent value="cotas">
            <CotaTable
              key={bolao.concurso_atual}
              bolaoId={bolaoId}
              cotaBase={bolao.cota_base}
              cotas={cotas}
              participantes={participantes}
              pendentes={pendentes}
            />
          </TabsContent>
          {temVotacao ? (
            <TabsContent value="votacao">
              <VotacaoPainel key={bolao.concurso_atual} bolao={bolao} votacao={votacao} apostas={apostas} />
            </TabsContent>
          ) : null}
          <TabsContent value="jogos">
            <JogoTable
              key={`${bolao.concurso_atual}-${bolao.resultado_atual?.dezenas}-${bolao.resultado_atual?.dezenas_segundo_sorteio}`}
              bolaoId={bolaoId}
              modalidade={bolao.modalidade}
              jogos={jogos}
              apostas={apostas}
              regra={bolao.regra_da_cota ?? null}
            />
          </TabsContent>
          <TabsContent value="resultado">
            <ResultadoCard
              key={resultado?.concurso}
              modalidade={bolao.modalidade}
              resultado={resultado}
            />
          </TabsContent>
          <TabsContent value="historico">
            <HistoricoConcursos bolaoId={bolaoId} concursos={historico} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
