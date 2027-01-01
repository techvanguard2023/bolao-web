import "server-only";
import { apiFetchArquivo } from "@/shared/api/server-client";

export function baixarRelatorio(bolaoId: number, relatorio: string): Promise<Response> {
  return apiFetchArquivo(`/boloes/${bolaoId}/pdf/${encodeURIComponent(relatorio)}`);
}
