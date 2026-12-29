"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type { Bolao, CriarBolaoInput } from "@/entities/bolao/model/types";

export type CreateBolaoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success"; data: Bolao };

export function useCreateBolao() {
  const router = useRouter();
  const [state, setState] = useState<CreateBolaoState>({ status: "idle" });

  async function createBolao(input: CriarBolaoInput): Promise<Bolao | null> {
    setState({ status: "loading" });
    try {
      const bolao = await clientFetch<Bolao>("/api/boloes", {
        method: "POST",
        body: JSON.stringify(input),
      });
      setState({ status: "success", data: bolao });
      router.refresh();
      return bolao;
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Erro ao criar o bolão.";
      setState({ status: "error", error: message });
      return null;
    }
  }

  function reset(): void {
    setState({ status: "idle" });
  }

  return { state, createBolao, reset };
}
