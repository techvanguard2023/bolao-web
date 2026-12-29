import { NextRequest, NextResponse } from "next/server";
import { createParticipante, listParticipantes } from "@/entities/participante/api/participante-api";
import type { CriarParticipanteInput } from "@/entities/participante/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    const participantes = await listParticipantes(Number(bolaoId));
    return NextResponse.json(participantes);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as CriarParticipanteInput;
  try {
    const participante = await createParticipante(Number(bolaoId), payload);
    return NextResponse.json(participante, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
