"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type { AtualizarCotaInput, Cota, CriarCotaInput } from "@/entities/cota/model/types";

export type RegisterCotaState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success" };

export function useRegisterCota(bolaoId: number) {
  const router = useRouter();
  const [state, setState] = useState<RegisterCotaState>({ status: "idle" });

  async function registerCota(input: CriarCotaInput): Promise<Cota | null> {
    setState({ status: "loading" });
    try {
      const cota = await clientFetch<Cota>(`/api/boloes/${bolaoId}/cotas`, {
        method: "POST",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return cota;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao registrar pagamento.",
      });
      return null;
    }
  }

  async function updateCota(id: number, input: AtualizarCotaInput): Promise<Cota | null> {
    setState({ status: "loading" });
    try {
      const cota = await clientFetch<Cota>(`/api/cotas/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return cota;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao atualizar pagamento.",
      });
      return null;
    }
  }

  async function deleteCota(id: number): Promise<boolean> {
    setState({ status: "loading" });
    try {
      await clientFetch<{ ok: true }>(`/api/cotas/${id}`, { method: "DELETE" });
      setState({ status: "success" });
      router.refresh();
      return true;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao excluir pagamento.",
      });
      return false;
    }
  }

  async function confirmarPendente(id: number): Promise<Cota | null> {
    setState({ status: "loading" });
    try {
      const cota = await clientFetch<Cota>(`/api/pagamentos-pendentes/${id}`, { method: "POST" });
      setState({ status: "success" });
      router.refresh();
      return cota;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao confirmar o pagamento.",
      });
      return null;
    }
  }

  async function recusarPendente(id: number): Promise<boolean> {
    setState({ status: "loading" });
    try {
      await clientFetch<{ ok: true }>(`/api/pagamentos-pendentes/${id}`, { method: "DELETE" });
      setState({ status: "success" });
      router.refresh();
      return true;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao recusar o pagamento.",
      });
      return false;
    }
  }

  return { state, registerCota, updateCota, deleteCota, confirmarPendente, recusarPendente };
}
