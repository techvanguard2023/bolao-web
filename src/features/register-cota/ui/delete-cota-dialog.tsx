"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { ConfirmarExclusaoDialog } from "@/shared/ui/confirmar-exclusao-dialog";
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

  async function handleDelete(): Promise<boolean> {
    const ok = await deleteCota(cota.id);
    if (ok) onDeleted(cota.id);
    return ok;
  }

  return (
    <ConfirmarExclusaoDialog
      titulo={`Excluir pagamento de ${formatarMoeda(cota.valor)}?`}
      descricao={`Participante: ${nomeParticipante}. O valor sai do total arrecadado. Não dá para desfazer.`}
      acao="Excluir pagamento"
      erro={state.status === "error" ? state.error : null}
      onConfirmar={handleDelete}
    >
      <Button size="sm" variant="perigo">
        <Trash2 />
        Excluir
      </Button>
    </ConfirmarExclusaoDialog>
  );
}
