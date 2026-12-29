import { NextRequest, NextResponse } from "next/server";
import { conferirConcurso } from "@/entities/concurso/api/concurso-api";
import { handleRouteError } from "@/shared/api/handle-route-error";

type RouteParams = { params: Promise<{ bolaoId: string }> };

export async function POST(_request: NextRequest, { params }: RouteParams) {
  const { bolaoId } = await params;
  try {
    return NextResponse.json(await conferirConcurso(Number(bolaoId)));
  } catch (error) {
    return handleRouteError(error);
  }
}
