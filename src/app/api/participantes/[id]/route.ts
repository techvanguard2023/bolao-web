import { NextRequest, NextResponse } from "next/server";
import { deleteParticipante, updateParticipante } from "@/entities/participante/api/participante-api";
import type { AtualizarParticipanteInput } from "@/entities/participante/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const payload = (await request.json()) as AtualizarParticipanteInput;
  try {
    const participante = await updateParticipante(Number(id), payload);
    return NextResponse.json(participante);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  try {
    await deleteParticipante(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
