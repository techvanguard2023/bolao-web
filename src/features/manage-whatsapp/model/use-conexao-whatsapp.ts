"use client";

import { useCallback, useEffect, useState } from "react";
import { clientFetch } from "@/shared/api/client-fetch";
import { ApiError } from "@/shared/api/api-error";
import type { ConexaoWhatsapp } from "@/entities/whatsapp/model/types";

const INTERVALO_MS = 3000;

const DESCONECTADO: ConexaoWhatsapp = {
  status: "desconectado",
  nome: null,
  telefone: null,
  qr_code: null,
};

/** Acompanha a conexão e, enquanto o QR code não é lido, consulta de novo a cada poucos segundos. */
export function useConexaoWhatsapp() {
  const [conexao, setConexao] = useState<ConexaoWhatsapp | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const executar = useCallback(async (method: "GET" | "POST" | "DELETE"): Promise<boolean> => {
    try {
      const resposta = await clientFetch<ConexaoWhatsapp>("/api/whatsapp", { method });
      setConexao(method === "DELETE" ? DESCONECTADO : resposta);
      setErro(null);
      return true;
    } catch (error) {
      setErro(error instanceof ApiError ? error.message : "Erro ao falar com o WhatsApp.");
      return false;
    }
  }, []);

  useEffect(() => {
    void executar("GET");
  }, [executar]);

  const esperando = conexao?.status === "iniciando" || conexao?.status === "aguardando_qr";

  useEffect(() => {
    if (!esperando || enviando) return;
    // Cada resposta gera um novo objeto em `conexao`, o que agenda a consulta seguinte.
    const timer = setTimeout(() => void executar("GET"), INTERVALO_MS);
    return () => clearTimeout(timer);
  }, [conexao, erro, esperando, enviando, executar]);

  async function enviar(method: "GET" | "POST" | "DELETE"): Promise<boolean> {
    setEnviando(true);
    const deuCerto = await executar(method);
    setEnviando(false);
    return deuCerto;
  }

  return {
    conexao,
    erro,
    enviando,
    recarregar: () => enviar("GET"),
    conectar: () => enviar("POST"),
    desconectar: () => enviar("DELETE"),
  };
}
