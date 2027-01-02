import { NextRequest, NextResponse } from "next/server";
import { votarPeloAcesso } from "@/entities/acesso/api/acesso-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ token: string }> };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { token } = await params;
  const { numeros } = (await request.json()) as { numeros: string };
  try {
    await votarPeloAcesso(token, numeros);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
