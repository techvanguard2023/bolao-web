"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { anonApiFetch } from "@/shared/api/anon-client";
import { ApiError, extractErrorMessage } from "@/shared/api/api-error";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import type { User } from "@/entities/user/model/types";
import { loginSchema } from "./login-schema";

type LoginResponse = { user: User; token: string };

export type LoginActionState =
  | { status: "idle" }
  | { status: "error"; error: string };

// Alternativa: em vez de montar a lógica aqui, esta Server Action poderia
// simplesmente chamar `fetch('/api/auth/login', ...)` (ver
// `app/api/auth/login/route.ts`). Optou-se por repetir a chamada direta à API
// Laravel e setar o cookie aqui mesmo, para simplificar o fluxo.
export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { status: "error", error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  let redirectTo = "/dashboard";
  try {
    const { token } = await anonApiFetch<LoginResponse>("/login", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });

    const redirectParam = formData.get("redirect");
    if (typeof redirectParam === "string" && redirectParam.startsWith("/")) {
      redirectTo = redirectParam;
    }
  } catch (error) {
    if (error instanceof ApiError) {
      return { status: "error", error: error.message };
    }
    return { status: "error", error: extractErrorMessage(null, "Erro ao fazer login.") };
  }

  redirect(redirectTo);
}
