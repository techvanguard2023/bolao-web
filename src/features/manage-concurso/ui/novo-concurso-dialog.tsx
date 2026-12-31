"use client";

import { useState, type FormEvent } from "react";
import { CalendarPlus } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { Aposta } from "@/entities/loteria/model/types";
import { preverConcurso } from "../model/prever-concurso";
import { useManageConcurso } from "../model/use-manage-concurso";
import { PrevisaoDoConcurso } from "./previsao-do-concurso";

type NovoConcursoDialogProps = {
  bolaoId: number;
  concursoAtual: number;
  sugestao: number;
  sorteado: boolean;
  saldo: number;
  jogosPorFazer: number;
  avisosAbertos: number;
  cotaBase: number;
  cotasAtivas: number;
  apostas: Aposta[];
};

export function NovoConcursoDialog({
  bolaoId,
  concursoAtual,
  sugestao,
  sorteado,
  saldo,
  jogosPorFazer,
  avisosAbertos,
  cotaBase,
  cotasAtivas,
  apostas,
}: NovoConcursoDialogProps) {
  const { state, encerrar } = useManageConcurso(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [proximo, setProximo] = useState("");
  const [valorCota, setValorCota] = useState("");
  const [copiarJogos, setCopiarJogos] = useState(false);

  function handleOpenChange(abrir: boolean): void {
    setProximo(sugestao.toString());
    setValorCota(cotaBase.toFixed(2));
    setCopiarJogos(false);
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const aberturaOk = await encerrar({
      concurso: concursoAtual,
      proximo_concurso: Number(proximo),
      copiar_jogos: copiarJogos,
      cota_base: Number(valorCota),
    });
    if (aberturaOk) {
      setAberto(false);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant={sorteado ? "papel" : "tinta"}>
          <CalendarPlus />
          Novo concurso
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Encerrar o concurso {concursoAtual} e abrir o próximo</DialogTitle>
          <DialogDescription>
            Os pagamentos e os jogos vão para o histórico, e os participantes continuam com as mesmas
            cotas. {descreverSaldo(saldo)}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {avisosAbertos > 0 ? (
            <p className="rounded-xl bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
              {avisosAbertos === 1
                ? "Há 1 aviso de pagamento do WhatsApp esperando. Confirme ou recuse"
                : `Há ${avisosAbertos} avisos de pagamento do WhatsApp esperando. Confirme ou recuse todos`}{" "}
              na aba Cotas/Pagamentos antes de encerrar.
            </p>
          ) : null}
          {jogosPorFazer > 0 ? (
            <p className="rounded-xl bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
              {jogosPorFazer === 1
                ? "1 jogo ativo não foi marcado como feito, e o valor dele não será descontado."
                : `${jogosPorFazer} jogos ativos não foram marcados como feitos, e o valor deles não será descontado.`}{" "}
              Se você já apostou, marque na aba Jogos antes de encerrar.
            </p>
          ) : null}
          {!sorteado ? (
            <p className="rounded-xl bg-destructive/10 p-3.5 text-sm font-medium text-destructive">
              O concurso {concursoAtual} ainda não tem resultado. Depois de encerrado, não dá para
              reabrir nem registrar mais pagamentos nele.
            </p>
          ) : null}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="proximo_concurso">Próximo concurso</Label>
              <Input
                id="proximo_concurso"
                type="number"
                min={concursoAtual + 1}
                value={proximo}
                onChange={(event) => setProximo(event.target.value)}
                required
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="valor_da_cota">Valor da cota (R$)</Label>
              <Input
                id="valor_da_cota"
                type="number"
                min={apostas[0]?.valor ?? 0.01}
                step="0.01"
                value={valorCota}
                onChange={(event) => setValorCota(event.target.value)}
                required
              />
            </div>
          </div>
          {cotasAtivas > 0 && Number(valorCota) > 0 ? (
            <PrevisaoDoConcurso
              previsao={preverConcurso({ valorCota: Number(valorCota), cotas: cotasAtivas, saldo, apostas })}
            />
          ) : null}
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={copiarJogos}
              onChange={(event) => setCopiarJogos(event.target.checked)}
            />
            Repetir os jogos ativos que respeitam o mínimo por cota
          </label>
          {state.status === "error" ? (
            <p className="text-sm text-destructive">{state.error}</p>
          ) : null}
          <DialogFooter>
            <Button type="submit" disabled={state.status === "loading" || avisosAbertos > 0}>
              {state.status === "loading" ? "Abrindo..." : "Encerrar e abrir"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function descreverSaldo(saldo: number): string {
  if (saldo < 0) {
    return `Os ${formatarMoeda(-saldo)} que faltaram serão descontados do próximo concurso.`;
  }
  return saldo > 0
    ? `A sobra de ${formatarMoeda(saldo)} passa para o próximo concurso.`
    : "Não há sobra para o próximo concurso.";
}
