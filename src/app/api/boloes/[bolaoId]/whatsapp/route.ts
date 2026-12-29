import { NextRequest, NextResponse } from "next/server";
import { desvincularGrupo, vincularGrupo } from "@/entities/whatsapp/api/whatsapp-api";
import type { VincularGrupoInput } from "@/entities/whatsapp/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as VincularGrupoInput;
  try {
    return NextResponse.json(await vincularGrupo(Number(bolaoId), payload));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    await desvincularGrupo(Number(bolaoId));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
