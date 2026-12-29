import { ApiError } from "@/shared/api/api-error";
import { apiFetch } from "@/shared/api/server-client";
import type { Aposta, EstatisticasLoteria, ResultadoLoteria } from "../model/types";

export function listApostas(modalidade: string): Promise<Aposta[]> {
  return apiFetch<Aposta[]>(`/loterias/${modalidade}/apostas`);
}

export function getResultadoLoteria(modalidade: string): Promise<ResultadoLoteria | null> {
  return buscarOuNull<ResultadoLoteria>(`/loterias/${modalidade}/resultado`);
}

/** Null quando ainda não há histórico importado para a modalidade. */
export function getEstatisticasLoteria(
  modalidade: string,
  ultimos: number | null,
): Promise<EstatisticasLoteria | null> {
  const filtro = ultimos === null ? "" : `?ultimos=${ultimos}`;
  return buscarOuNull<EstatisticasLoteria>(`/loterias/${modalidade}/estatisticas${filtro}`);
}

async function buscarOuNull<T>(caminho: string): Promise<T | null> {
  try {
    return await apiFetch<T>(caminho);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export function atualizarResultadoLoteria(modalidade: string): Promise<ResultadoLoteria> {
  return apiFetch<ResultadoLoteria>(`/loterias/${modalidade}/resultado/atualizar`, {
    method: "POST",
  });
}
