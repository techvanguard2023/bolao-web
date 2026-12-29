import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { anonApiFetch } from "@/shared/api/anon-client";
import { ApiError, extractErrorMessage } from "@/shared/api/api-error";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import type { User } from "@/entities/user/model/types";

type LoginResponse = { user: User; token: string };

// Alternativa documentada: esta route handler existe como endpoint BFF puro,
// caso prefira chamar `/api/auth/login` via fetch client-side em vez da
// Server Action em `features/auth-login/model/login-action.ts` (que seta o
// cookie diretamente, sem passar por aqui).
export async function POST(request: NextRequest) {
  const payload: unknown = await request.json();

  try {
    const { user, token } = await anonApiFetch<LoginResponse>("/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({ user });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    return NextResponse.json(
      { message: extractErrorMessage(null, "Erro ao fazer login.") },
      { status: 500 },
    );
  }
}
