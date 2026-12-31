import { NextRequest, NextResponse } from "next/server";
import { marcarJogosFeitos } from "@/entities/jogo/api/jogo-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    const jogos = await marcarJogosFeitos(Number(bolaoId));
    return NextResponse.json(jogos);
  } catch (error) {
    return handleRouteError(error);
  }
}
