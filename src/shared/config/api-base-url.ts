import "server-only";

/** Endereço da API Laravel: o local em `next dev` e o publicado em `next build`/`next start`. */
export function getApiBaseUrl(): string {
  const [nome, baseUrl] =
    process.env.NODE_ENV === "production"
      ? ["API_BASE_URL_PROD", process.env.API_BASE_URL_PROD]
      : ["API_BASE_URL_LOCAL", process.env.API_BASE_URL_LOCAL];

  if (!baseUrl) {
    throw new Error(`${nome} não está configurada no arquivo .env.`);
  }
  return baseUrl;
}
