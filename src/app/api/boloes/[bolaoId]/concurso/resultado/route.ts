import { NextRequest, NextResponse } from "next/server";
import { apagarResultado, informarResultado } from "@/entities/concurso/api/concurso-api";
import type { InformarResultadoInput } from "@/entities/concurso/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as InformarResultadoInput;
  try {
    await informarResultado(Number(bolaoId), payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    await apagarResultado(Number(bolaoId));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
