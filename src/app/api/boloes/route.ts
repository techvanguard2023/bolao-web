import { NextRequest, NextResponse } from "next/server";
import { createBolao, listBoloes } from "@/entities/bolao/api/bolao-api";
import type { CriarBolaoInput } from "@/entities/bolao/model/types";
import { handleRouteError } from "@/shared/api/handle-route-error";

export async function GET() {
  try {
    const boloes = await listBoloes();
    return NextResponse.json(boloes);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as CriarBolaoInput;
  try {
    const bolao = await createBolao(payload);
    return NextResponse.json(bolao, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
