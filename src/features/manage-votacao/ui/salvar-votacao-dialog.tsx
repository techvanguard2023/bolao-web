"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { deCampoDeDataHora, paraCampoDeDataHora } from "@/shared/lib/formatar-data";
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
import type { Votacao } from "@/entities/votacao/model/types";
import { useManageVotacao } from "../model/use-manage-votacao";

const UM_DIA = 24 * 60 * 60 * 1000;

type SalvarVotacaoDialogProps = {
  /** Botão que abre a janela. */
  children: ReactNode;
  bolaoId: number;
  /** Null para abrir uma votação nova. */
  votacao: Votacao | null;
  /** Tamanho da aposta simples, o valor inicial. */
  minimo: number;
  maximo: number;
  /** Nome do grupo do WhatsApp; null quando o bolão não tem grupo vinculado. */
  grupo: string | null;
};

export function SalvarVotacaoDialog({ children, bolaoId, votacao, minimo, maximo, grupo }: SalvarVotacaoDialogProps) {
  const { enviando, erro, abrir, atualizar } = useManageVotacao(bolaoId);
  const [aberto, setAberto] = useState(false);
  const [quantidade, setQuantidade] = useState("");
  const [prazo, setPrazo] = useState("");
  const [avisar, setAvisar] = useState(true);

  function handleOpenChange(abrirJanela: boolean): void {
    if (abrirJanela) {
      setQuantidade((votacao?.quantidade_numeros ?? minimo).toString());
      setAvisar(votacao?.avisar_grupo ?? true);
      setPrazo(
        votacao?.aberta
          ? paraCampoDeDataHora(new Date(votacao.encerra_em))
          : `${paraCampoDeDataHora(new Date(Date.now() + UM_DIA)).slice(0, 10)}T18:00`,
      );
    }
    setAberto(abrirJanela);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const input = {
      quantidade_numeros: Number(quantidade),
      encerra_em: deCampoDeDataHora(prazo),
      ...(grupo === null ? {} : { avisar_grupo: avisar }),
    };
    const salvou = await (votacao ? atualizar(input) : abrir(input));
    if (salvou) setAberto(false);
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{votacao ? "Mudar o prazo" : "Abrir votação"}</DialogTitle>
          <DialogDescription>
            {votacao
              ? "Até o novo prazo, todos podem votar ou mudar o voto."
              : "Cada participante ativo escolhe os números pelo link dele e pode mudar até o prazo."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {votacao ? null : (
            <div className="flex flex-col gap-2">
              <Label htmlFor="votacao-quantidade">Quantos números cada um marca</Label>
              <Input
                id="votacao-quantidade"
                type="number"
                min={1}
                max={maximo}
                value={quantidade}
                onChange={(event) => setQuantidade(event.target.value)}
                required
              />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Label htmlFor="votacao-prazo">Votar até (horário de Brasília)</Label>
            <Input
              id="votacao-prazo"
              type="datetime-local"
              value={prazo}
              onChange={(event) => setPrazo(event.target.value)}
              required
            />
          </div>
          {grupo === null ? null : (
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={avisar}
                onChange={(event) => setAvisar(event.target.checked)}
              />
              <span className="min-w-0 break-words">
                {votacao?.aberta
                  ? `Lembrar o grupo ${grupo} cerca de 2 horas antes do prazo`
                  : `Avisar o grupo ${grupo} agora e cerca de 2 horas antes do prazo`}
              </span>
            </label>
          )}
          {erro ? (
            <p className="text-sm font-medium text-destructive" role="alert">
              {erro}
            </p>
          ) : null}
          <DialogFooter>
            <Button type="submit" disabled={enviando}>
              {enviando ? "Salvando..." : votacao ? "Salvar prazo" : "Abrir votação"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
