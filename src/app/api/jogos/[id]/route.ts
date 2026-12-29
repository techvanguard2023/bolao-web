import { NextRequest, NextResponse } from "next/server";
import { deleteJogo, updateJogo } from "@/entities/jogo/api/jogo-api";
import type { AtualizarJogoInput } from "@/entities/jogo/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const payload = (await request.json()) as AtualizarJogoInput;
  try {
    const jogo = await updateJogo(Number(id), payload);
    return NextResponse.json(jogo);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  try {
    await deleteJogo(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
