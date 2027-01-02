import { NextResponse } from "next/server";
import { avisarVotacao } from "@/entities/votacao/api/votacao-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(_request: Request, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    return NextResponse.json(await avisarVotacao(Number(bolaoId)));
  } catch (error) {
    return handleRouteError(error);
  }
}
