"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";

type ConfirmarExclusaoDialogProps = {
  /** Botão que abre a janela. */
  children: ReactNode;
  titulo: string;
  descricao: ReactNode;
  /** Texto do botão que confirma, ex.: "Excluir pagamento". */
  acao: string;
  /** Mensagem mostrada quando a última tentativa falhou. */
  erro: string | null;
  /** Faz a exclusão e diz se deu certo; a janela só fecha quando dá. */
  onConfirmar: () => Promise<boolean>;
};

export function ConfirmarExclusaoDialog({
  children,
  titulo,
  descricao,
  acao,
  erro,
  onConfirmar,
}: ConfirmarExclusaoDialogProps) {
  const [aberto, setAberto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [falhou, setFalhou] = useState(false);

  function handleOpenChange(abrir: boolean): void {
    if (enviando) return;
    setAberto(abrir);
    setFalhou(false);
  }

  async function handleConfirmar(): Promise<void> {
    setEnviando(true);
    const deuCerto = await onConfirmar();
    setEnviando(false);
    setFalhou(!deuCerto);
    if (deuCerto) setAberto(false);
  }

  return (
    <Dialog open={aberto} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="break-words">{titulo}</DialogTitle>
          <DialogDescription>{descricao}</DialogDescription>
        </DialogHeader>
        {falhou && erro ? (
          <p className="text-sm font-medium text-destructive" role="alert">
            {erro}
          </p>
        ) : null}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={enviando}>
              Cancelar
            </Button>
          </DialogClose>
          <Button variant="destructive" onClick={() => void handleConfirmar()} disabled={enviando}>
            {enviando ? "Aguarde..." : acao}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
