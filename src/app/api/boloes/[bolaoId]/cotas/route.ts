import { NextRequest, NextResponse } from "next/server";
import { createCota, listCotas } from "@/entities/cota/api/cota-api";
import type { CriarCotaInput } from "@/entities/cota/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    const cotas = await listCotas(Number(bolaoId));
    return NextResponse.json(cotas);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as CriarCotaInput;
  try {
    const cota = await createCota(Number(bolaoId), payload);
    return NextResponse.json(cota, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
