"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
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
import { formatarMoeda } from "@/shared/lib/formatar-moeda";
import type { Cota } from "@/entities/cota/model/types";
import { useRegisterCota } from "../model/use-register-cota";

type DeleteCotaDialogProps = {
  cota: Cota;
  nomeParticipante: string;
  onDeleted: (id: number) => void;
};

export function DeleteCotaDialog({ cota, nomeParticipante, onDeleted }: DeleteCotaDialogProps) {
  const { state, deleteCota } = useRegisterCota(cota.bolao_id);
  const [aberto, setAberto] = useState(false);

  async function handleDelete(): Promise<void> {
    if (await deleteCota(cota.id)) {
      setAberto(false);
      onDeleted(cota.id);
    }
  }

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 />
          Excluir
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Excluir pagamento de {formatarMoeda(cota.valor)}?</DialogTitle>
          <DialogDescription>
            Participante: {nomeParticipante}. O valor sai do total arrecadado. Não dá para desfazer.
          </DialogDescription>
        </DialogHeader>
        {state.status === "error" ? (
          <p className="text-sm text-destructive">{state.error}</p>
        ) : null}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={() => void handleDelete()}
            disabled={state.status === "loading"}
          >
            {state.status === "loading" ? "Excluindo..." : "Excluir pagamento"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
