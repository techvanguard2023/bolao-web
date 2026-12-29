import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import { ApiError, extractErrorMessage } from "./api-error";

export { SESSION_COOKIE_NAME };

function getApiBaseUrl(): string {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL não está configurada no ambiente.");
  }
  return baseUrl;
}

/**
 * Cliente HTTP para uso em Server Components, Route Handlers e Server Actions.
 * Lê o token da sessão do cookie httpOnly e injeta o header Authorization.
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/json");
  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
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

export async function getSessionToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value;
}
