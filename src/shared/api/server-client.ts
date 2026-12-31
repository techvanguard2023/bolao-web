import "server-only";
import { cookies } from "next/headers";
import { getApiBaseUrl } from "@/shared/config/api-base-url";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import { ApiError, extractErrorMessage, lerCorpo } from "./api-error";

export { SESSION_COOKIE_NAME };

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

  const body = await lerCorpo(response);

  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(body, `O servidor não respondeu como esperado (erro ${response.status}). Tente de novo em instantes.`),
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
