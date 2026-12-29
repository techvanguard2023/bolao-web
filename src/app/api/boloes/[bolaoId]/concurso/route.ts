import { NextRequest, NextResponse } from "next/server";
import { definirConcurso } from "@/entities/concurso/api/concurso-api";
import type { DefinirConcursoInput } from "@/entities/concurso/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as DefinirConcursoInput;
  try {
    return NextResponse.json(await definirConcurso(Number(bolaoId), payload));
  } catch (error) {
    return handleRouteError(error);
  }
}
