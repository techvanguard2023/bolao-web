import { NextRequest, NextResponse } from "next/server";
import { encerrarConcurso } from "@/entities/concurso/api/concurso-api";
import type { EncerrarConcursoInput } from "@/entities/concurso/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as EncerrarConcursoInput;
  try {
    return NextResponse.json(await encerrarConcurso(Number(bolaoId), payload));
  } catch (error) {
    return handleRouteError(error);
  }
}
