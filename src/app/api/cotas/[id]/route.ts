import { NextRequest, NextResponse } from "next/server";
import { deleteCota, updateCota } from "@/entities/cota/api/cota-api";
import type { AtualizarCotaInput } from "@/entities/cota/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const payload = (await request.json()) as AtualizarCotaInput;
  try {
    const cota = await updateCota(Number(id), payload);
    return NextResponse.json(cota);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  try {
    await deleteCota(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
