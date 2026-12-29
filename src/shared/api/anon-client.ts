import "server-only";
import { getApiBaseUrl } from "@/shared/config/api-base-url";
import { ApiError, extractErrorMessage } from "./api-error";

/**
 * Cliente HTTP para chamadas sem autenticação prévia (login, registro),
 * usado antes de existir um token de sessão.
 */
export async function anonApiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/json");
  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  const text = await response.text();
  const body: unknown = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(body, `Erro ao chamar ${path} (${response.status})`),
      response.status,
      body,
    );
  }

  return body as T;
}
