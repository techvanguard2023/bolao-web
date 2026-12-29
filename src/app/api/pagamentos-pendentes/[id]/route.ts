import { NextRequest, NextResponse } from "next/server";
import { confirmarPagamento, recusarPagamento } from "@/entities/cota/api/cota-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  try {
    return NextResponse.json(await confirmarPagamento(Number(id)));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  try {
    await recusarPagamento(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
