"use client";

import { ApiError, extractErrorMessage, lerCorpo } from "./api-error";

/**
 * Cliente HTTP para uso em Client Components. Chama as rotas BFF do próprio
 * Next.js (`/api/...`), que repassam a requisição para a API Laravel já
 * injetando o Bearer token lido do cookie httpOnly — o client nunca manipula
 * o token diretamente.
 */
export async function clientFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/json");
  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...init,
    headers,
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
