"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type {
  AtualizarJogoInput,
  CriarJogoInput,
  GerarJogosInput,
  Jogo,
} from "@/entities/jogo/model/types";

export type ManageJogoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success" };

export function useManageJogo(bolaoId: number) {
  const router = useRouter();
  const [state, setState] = useState<ManageJogoState>({ status: "idle" });

  async function createJogo(input: CriarJogoInput): Promise<Jogo | null> {
    setState({ status: "loading" });
    try {
      const jogo = await clientFetch<Jogo>(`/api/boloes/${bolaoId}/jogos`, {
        method: "POST",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return jogo;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao adicionar jogo.",
      });
      return null;
    }
  }

  async function gerarJogos(input: GerarJogosInput): Promise<Jogo[] | null> {
    setState({ status: "loading" });
    try {
      const jogos = await clientFetch<Jogo[]>(`/api/boloes/${bolaoId}/jogos/gerar`, {
        method: "POST",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return jogos;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao gerar os jogos.",
      });
      return null;
    }
  }

  async function updateJogo(id: number, input: AtualizarJogoInput): Promise<Jogo | null> {
    setState({ status: "loading" });
    try {
      const jogo = await clientFetch<Jogo>(`/api/jogos/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
      });
      setState({ status: "success" });
      router.refresh();
      return jogo;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao atualizar jogo.",
      });
      return null;
    }
  }

  async function marcarTodosFeitos(): Promise<Jogo[] | null> {
    setState({ status: "loading" });
    try {
      const jogos = await clientFetch<Jogo[]>(`/api/boloes/${bolaoId}/jogos/marcar-feitos`, {
        method: "POST",
      });
      setState({ status: "success" });
      router.refresh();
      return jogos;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao marcar os jogos.",
      });
      return null;
    }
  }

  async function deleteJogo(id: number): Promise<boolean> {
    setState({ status: "loading" });
    try {
      await clientFetch<{ ok: true }>(`/api/jogos/${id}`, { method: "DELETE" });
      setState({ status: "success" });
      router.refresh();
      return true;
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof ApiError ? error.message : "Erro ao remover jogo.",
      });
      return false;
    }
  }

  return { state, createJogo, gerarJogos, updateJogo, marcarTodosFeitos, deleteJogo };
}
