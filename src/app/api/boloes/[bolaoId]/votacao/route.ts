import { NextRequest, NextResponse } from "next/server";
import { abrirVotacao, atualizarVotacao, cancelarVotacao } from "@/entities/votacao/api/votacao-api";
import type { SalvarVotacaoInput } from "@/entities/votacao/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as SalvarVotacaoInput;
  try {
    return NextResponse.json(await abrirVotacao(Number(bolaoId), payload), { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  const payload = (await request.json()) as SalvarVotacaoInput;
  try {
    return NextResponse.json(await atualizarVotacao(Number(bolaoId), payload));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    await cancelarVotacao(Number(bolaoId));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
