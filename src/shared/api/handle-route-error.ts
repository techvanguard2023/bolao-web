import { NextResponse } from "next/server";
import { ApiError } from "./api-error";

export function handleRouteError(error: unknown): NextResponse {
  if (error instanceof ApiError) {
    return NextResponse.json({ message: error.message, body: error.body }, { status: error.status });
  }
  console.error("Falha ao chamar a API", error);
  return NextResponse.json(
    { message: "Não foi possível falar com o servidor. Tente de novo em instantes." },
    { status: 500 },
  );
}
