import { NextRequest, NextResponse } from "next/server";
import { createJogo, listJogos } from "@/entities/jogo/api/jogo-api";
import type { CriarJogoInput } from "@/entities/jogo/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    const jogos = await listJogos(Number(bolaoId));
    return NextResponse.json(jogos);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as CriarJogoInput;
  try {
    const jogo = await createJogo(Number(bolaoId), payload);
    return NextResponse.json(jogo, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
