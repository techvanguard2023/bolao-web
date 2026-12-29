"use client";

import { useEffect } from "react";
import { Button } from "@/shared/ui/button";
import { useRefreshResultado } from "../model/use-refresh-resultado";
import type { ResultadoLoteria } from "@/entities/loteria/model/types";

export function RefreshResultadoButton({
  modalidade,
  onUpdated,
}: {
  modalidade: string;
  onUpdated: (resultado: ResultadoLoteria) => void;
}) {
  const { state, refresh } = useRefreshResultado(modalidade);

  useEffect(() => {
    if (state.status === "success") {
      onUpdated(state.data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  async function handleClick(): Promise<void> {
    await refresh();
  }

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={handleClick} disabled={state.status === "loading"} variant="outline">
        {state.status === "loading" ? "Atualizando..." : "Atualizar resultado agora"}
      </Button>
      {state.status === "error" ? <p className="text-sm text-destructive">{state.error}</p> : null}
    </div>
  );
}
