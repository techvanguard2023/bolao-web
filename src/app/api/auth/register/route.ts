import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { anonApiFetch } from "@/shared/api/anon-client";
import { ApiError, extractErrorMessage } from "@/shared/api/api-error";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";
import type { User } from "@/entities/user/model/types";

type RegisterResponse = { user: User; token: string };

// Alternativa documentada: route handler BFF equivalente à Server Action em
// `features/auth-register/model/register-action.ts`.
export async function POST(request: NextRequest) {
  const payload: unknown = await request.json();

  try {
    const { user, token } = await anonApiFetch<RegisterResponse>("/register", {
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
      { message: extractErrorMessage(null, "Erro ao registrar.") },
      { status: 500 },
    );
  }
}
