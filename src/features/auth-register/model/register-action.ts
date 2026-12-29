"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { anonApiFetch } from "@/shared/api/anon-client";
import { ApiError, extractErrorMessage } from "@/shared/api/api-error";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import type { User } from "@/entities/user/model/types";
import { registerSchema } from "./register-schema";

type RegisterResponse = { user: User; token: string };

export type RegisterActionState =
  | { status: "idle" }
  | { status: "error"; error: string };

export async function registerAction(
  _prevState: RegisterActionState,
  formData: FormData,
): Promise<RegisterActionState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    password_confirmation: formData.get("password_confirmation"),
  });

  if (!parsed.success) {
    return { status: "error", error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  try {
    const { token } = await anonApiFetch<RegisterResponse>("/register", {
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
  } catch (error) {
    if (error instanceof ApiError) {
      return { status: "error", error: error.message };
    }
    return { status: "error", error: extractErrorMessage(null, "Erro ao registrar.") };
  }

  redirect("/dashboard");
}
