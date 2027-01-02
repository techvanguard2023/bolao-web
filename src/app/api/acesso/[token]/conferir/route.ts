import { NextResponse } from "next/server";
import { conferirPeloAcesso } from "@/entities/acesso/api/acesso-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ token: string }> };

export async function POST(_request: Request, { params }: RouteParams) {
  const { token } = await params;
  try {
    return NextResponse.json(await conferirPeloAcesso(token));
  } catch (error) {
    return handleRouteError(error);
  }
}
