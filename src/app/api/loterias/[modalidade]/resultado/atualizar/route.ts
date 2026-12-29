import { NextRequest, NextResponse } from "next/server";
import { atualizarResultadoLoteria } from "@/entities/loteria/api/loteria-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ modalidade: string }> };

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { modalidade } = await params;
  try {
    const resultado = await atualizarResultadoLoteria(modalidade);
    return NextResponse.json(resultado);
  } catch (error) {
    return handleRouteError(error);
  }
}
