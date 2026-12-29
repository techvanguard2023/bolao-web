import Link from "next/link";
import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import { labelModalidade } from "@/shared/config/modalidades";
import type { Bolao } from "@/entities/bolao/model/types";
import { CreateBolaoDialog } from "@/widgets/bolao-form/create-bolao-dialog";

function resumoPagantes({ pagantes_count, participantes_count }: Bolao): string {
  if (participantes_count === 0) return "Sem participantes";
  return `${pagantes_count} de ${participantes_count} ${pagantes_count === 1 ? "pagou" : "pagaram"}`;
}

export function BolaoList({ boloes }: { boloes: Bolao[] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Meus bolões</h1>
        <CreateBolaoDialog />
      </div>

      {boloes.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            Você ainda não criou nenhum bolão. Clique em &ldquo;Novo bolão&rdquo; para começar.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boloes.map((bolao) => (
            <Link key={bolao.id} href={`/dashboard/boloes/${bolao.id}`}>
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="truncate">{bolao.nome}</CardTitle>
                    <Badge variant={bolao.ativo ? "default" : "secondary"}>
                      {bolao.ativo ? "Ativo" : "Inativo"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-1 text-sm text-muted-foreground">
                  <span>
                    {labelModalidade(bolao.modalidade)}
                    {bolao.concurso_atual !== null ? ` · Concurso ${bolao.concurso_atual}` : ""}
                  </span>
                  <span>Cota base: {formatarMoeda(bolao.cota_base)}</span>
                  {bolao.whatsapp_group_id ? (
                    <span className="truncate">
                      Grupo: {bolao.whatsapp_group_name ?? "WhatsApp"}
                    </span>
                  ) : null}
                  <div className="mt-3 flex items-end justify-between gap-2 border-t pt-3">
                    <div className="flex flex-col">
                      <span>Arrecadado</span>
                      <span className="text-xl font-semibold text-foreground">
                        {formatarMoeda(bolao.total_arrecadado)}
                      </span>
                    </div>
                    <span className="text-right">{resumoPagantes(bolao)}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
