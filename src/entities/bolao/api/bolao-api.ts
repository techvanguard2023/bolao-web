import { apiFetch } from "@/shared/api/server-client";
import type {
  AtualizarBolaoInput,
  Bolao,
  CriarBolaoInput,
  PaginatedResponse,
} from "../model/types";

export function listBoloes(): Promise<PaginatedResponse<Bolao>> {
  return apiFetch<PaginatedResponse<Bolao>>("/boloes");
}

export function getBolao(id: number): Promise<Bolao> {
  return apiFetch<Bolao>(`/boloes/${id}`);
}

export function createBolao(input: CriarBolaoInput): Promise<Bolao> {
  return apiFetch<Bolao>("/boloes", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateBolao(id: number, input: AtualizarBolaoInput): Promise<Bolao> {
  return apiFetch<Bolao>(`/boloes/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteBolao(id: number): Promise<void> {
  return apiFetch<void>(`/boloes/${id}`, { method: "DELETE" });
}
