import { notFound } from "next/navigation";
import { getBolao } from "@/entities/bolao/api/bolao-api";
import { listParticipantes } from "@/entities/participante/api/participante-api";
import { listCotas, listPagamentosPendentes } from "@/entities/cota/api/cota-api";
import { listJogos } from "@/entities/jogo/api/jogo-api";
import { getResultadoLoteria, listApostas } from "@/entities/loteria/api/loteria-api";
import { listConcursosEncerrados } from "@/entities/concurso/api/concurso-api";
import { ApiError } from "@/shared/api/api-error";
import { Badge } from "@/shared/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { labelModalidade } from "@/shared/config/modalidades";
import { VincularGrupoDialog } from "@/features/manage-whatsapp/ui/vincular-grupo-dialog";
import { ConcursoCard } from "@/widgets/concurso-card/concurso-card";
import { HistoricoConcursos } from "@/widgets/historico-concursos/historico-concursos";
import { ParticipanteTable } from "@/widgets/participante-table/participante-table";
import { CotaTable } from "@/widgets/cota-table/cota-table";
import { JogoTable } from "@/widgets/jogo-table/jogo-table";
import { ResultadoCard } from "@/widgets/resultado-card/resultado-card";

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

  const [participantes, cotas, pendentes, jogos, resultado, apostas, historico] = await Promise.all([
    listParticipantes(bolaoId),
    listCotas(bolaoId),
    listPagamentosPendentes(bolaoId),
    listJogos(bolaoId),
    getResultadoLoteria(bolao.modalidade),
    listApostas(bolao.modalidade),
    listConcursosEncerrados(bolaoId),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">{bolao.nome}</h1>
          <p className="text-sm text-muted-foreground">
            {labelModalidade(bolao.modalidade)} · Cota base:{" "}
            {formatarMoeda(bolao.cota_base)} · Arrecadado:{" "}
            <span className="font-medium text-foreground">
              {formatarMoeda(bolao.total_arrecadado)}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <VincularGrupoDialog bolao={bolao} />
          <Badge variant={bolao.ativo ? "default" : "secondary"}>
            {bolao.ativo ? "Ativo" : "Inativo"}
          </Badge>
        </div>
      </div>

      <ConcursoCard
        key={bolao.concurso_atual}
        bolao={bolao}
        jogos={jogos}
        ultimoResultado={resultado}
        avisosAbertos={pendentes.length}
        conferenciaDisponivel={apostas.length > 0}
        historicoSemResultado={historico.slice(0, 5).some((item) => item.resultado === null)}
      />

      <Tabs defaultValue="participantes">
        <TabsList>
          <TabsTrigger value="participantes">Participantes</TabsTrigger>
          <TabsTrigger value="cotas">
            Cotas/Pagamentos
            {pendentes.length > 0 ? (
              <Badge className="ml-2" title="Avisos de pagamento para conferir">
                {pendentes.length}
              </Badge>
            ) : null}
          </TabsTrigger>
          <TabsTrigger value="jogos">Jogos</TabsTrigger>
          <TabsTrigger value="resultado">Resultado da Loteria</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>
        <TabsContent value="participantes" className="pt-4">
          <ParticipanteTable
            bolaoId={bolaoId}
            temGrupo={bolao.whatsapp_group_id !== null}
            participantes={participantes}
          />
        </TabsContent>
        <TabsContent value="cotas" className="pt-4">
          <CotaTable
            key={bolao.concurso_atual}
            bolaoId={bolaoId}
            cotaBase={bolao.cota_base}
            cotas={cotas}
            participantes={participantes}
            pendentes={pendentes}
          />
        </TabsContent>
        <TabsContent value="jogos" className="pt-4">
          <JogoTable
            key={`${bolao.concurso_atual}-${bolao.resultado_atual?.concurso}`}
            bolaoId={bolaoId}
            jogos={jogos}
            apostas={apostas}
          />
        </TabsContent>
        <TabsContent value="resultado" className="pt-4">
          <ResultadoCard
            key={resultado?.concurso}
            modalidade={bolao.modalidade}
            resultado={resultado}
          />
        </TabsContent>
        <TabsContent value="historico" className="pt-4">
          <HistoricoConcursos concursos={historico} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
