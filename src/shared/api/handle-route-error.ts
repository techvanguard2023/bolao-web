import { NextResponse } from "next/server";
import { ApiError, extractErrorMessage } from "./api-error";

export function handleRouteError(error: unknown): NextResponse {
  if (error instanceof ApiError) {
    return NextResponse.json({ message: error.message, body: error.body }, { status: error.status });
  }
  return NextResponse.json(
    { message: extractErrorMessage(null, "Erro inesperado ao chamar a API.") },
    { status: 500 },
  );
}
