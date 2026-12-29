import { NextRequest, NextResponse } from "next/server";
import { gerarJogos } from "@/entities/jogo/api/jogo-api";
import type { GerarJogosInput } from "@/entities/jogo/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as GerarJogosInput;
  try {
    const jogos = await gerarJogos(Number(bolaoId), payload);
    return NextResponse.json(jogos, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
