import { NextRequest, NextResponse } from "next/server";
import { sugerirJogo } from "@/entities/votacao/api/votacao-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const { quantidade_numeros } = (await request.json()) as { quantidade_numeros: number };
  try {
    return NextResponse.json(await sugerirJogo(Number(bolaoId), quantidade_numeros));
  } catch (error) {
    return handleRouteError(error);
  }
}
