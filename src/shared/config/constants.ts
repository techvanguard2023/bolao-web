export const SESSION_COOKIE_NAME = "session_token";

/** Sem maxAge, o celular apaga o cookie ao fechar o app e a pessoa precisa entrar de novo. */
export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 90,
} as const;

/** O verde da Mega-Sena, igual ao --primary do globals.css. Pinta a barra do celular e a abertura do app. */
export const COR_DO_TEMA = "#066a42";
