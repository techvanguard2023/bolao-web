import { NextRequest, NextResponse } from "next/server";
import { deleteBolao, getBolao, updateBolao } from "@/entities/bolao/api/bolao-api";
import type { AtualizarBolaoInput } from "@/entities/bolao/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    const bolao = await getBolao(Number(bolaoId));
    return NextResponse.json(bolao);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as AtualizarBolaoInput;
  try {
    const bolao = await updateBolao(Number(bolaoId), payload);
    return NextResponse.json(bolao);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    await deleteBolao(Number(bolaoId));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
