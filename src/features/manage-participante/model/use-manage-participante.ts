"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type {
  AtualizarParticipanteInput,
  CriarParticipanteInput,
  Participante,
} from "@/entities/participante/model/types";

export type ManageParticipanteState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success" };

export function useManageParticipante(bolaoId: number) {
  const router = useRouter();
  const [state, setState] = useState<ManageParticipanteState>({ status: "idle" });

  async function createParticipante(input: CriarParticipanteInput): Promise<Participante | null> {
    setState({ status: "loading" });
    try {
      const participante = await clientFetch<Participante>(`/api/boloes/${bolaoId}/participantes`, {
        method: "POST",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return participante;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao adicionar participante.",
      });
      return null;
    }
  }

  async function updateParticipante(
    id: number,
    input: AtualizarParticipanteInput,
  ): Promise<Participante | null> {
    setState({ status: "loading" });
    try {
      const participante = await clientFetch<Participante>(`/api/participantes/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return participante;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao atualizar participante.",
      });
      return null;
    }
  }

  async function deleteParticipante(id: number): Promise<boolean> {
    setState({ status: "loading" });
    try {
      await clientFetch<{ ok: true }>(`/api/participantes/${id}`, { method: "DELETE" });
      setState({ status: "success" });
      router.refresh();
      return true;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao remover participante.",
      });
      return false;
    }
  }

  return { state, createParticipante, updateParticipante, deleteParticipante };
}
