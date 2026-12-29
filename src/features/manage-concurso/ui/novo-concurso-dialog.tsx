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
import { useManageConcurso } from "../model/use-manage-concurso";

type NovoConcursoDialogProps = {
  bolaoId: number;
  concursoAtual: number;
  sugestao: number;
  sorteado: boolean;
  totalArrecadado: number;
  avisosAbertos: number;
};

export function NovoConcursoDialog({
  bolaoId,
  concursoAtual,
  sugestao,
  sorteado,
  totalArrecadado,
  avisosAbertos,
}: NovoConcursoDialogProps) {
  const { state, encerrar } = useManageConcurso(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [proximo, setProximo] = useState("");
  const [copiarJogos, setCopiarJogos] = useState(false);

  function handleOpenChange(abrir: boolean): void {
    setProximo(sugestao.toString());
    setCopiarJogos(false);
    setAberto(abrir);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const aberturaOk = await encerrar({
      concurso: concursoAtual,
      proximo_concurso: Number(proximo),
      copiar_jogos: copiarJogos,
    });
    if (aberturaOk) {
      setAberto(false);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant={sorteado ? "default" : "outline"}>
          <CalendarPlus />
          Novo concurso
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Encerrar o concurso {concursoAtual} e abrir o próximo</DialogTitle>
          <DialogDescription>
            Os {formatarMoeda(totalArrecadado)} arrecadados e os jogos vão para o histórico. O saldo
            volta a R$ 0,00 e os participantes continuam com as mesmas cotas.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {avisosAbertos > 0 ? (
            <p className="rounded-md border border-destructive p-3 text-sm text-destructive">
              {avisosAbertos === 1
                ? "Há 1 aviso de pagamento do WhatsApp esperando. Confirme ou recuse"
                : `Há ${avisosAbertos} avisos de pagamento do WhatsApp esperando. Confirme ou recuse todos`}{" "}
              na aba Cotas/Pagamentos antes de encerrar.
            </p>
          ) : null}
          {!sorteado ? (
            <p className="rounded-md border border-destructive p-3 text-sm text-destructive">
              O concurso {concursoAtual} ainda não tem resultado. Depois de encerrado, não dá para
              reabrir nem registrar mais pagamentos nele.
            </p>
          ) : null}
          <div className="flex flex-col gap-2">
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
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={copiarJogos}
              onChange={(event) => setCopiarJogos(event.target.checked)}
            />
            Repetir os jogos ativos no próximo concurso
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
