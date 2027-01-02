import { NextResponse } from "next/server";
import { getLinkParticipante, trocarLinkParticipante } from "@/entities/participante/api/participante-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  try {
    return NextResponse.json(await getLinkParticipante(Number(id)));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  try {
    return NextResponse.json(await trocarLinkParticipante(Number(id)));
  } catch (error) {
    return handleRouteError(error);
  }
}
