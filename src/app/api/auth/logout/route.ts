import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { apiFetch } from "@/shared/api/server-client";
import { SESSION_COOKIE_NAME } from "@/shared/config/constants";

export async function POST() {
  try {
    await apiFetch<void>("/logout", { method: "POST" });
  } finally {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
  }

  return NextResponse.json({ ok: true });
}
