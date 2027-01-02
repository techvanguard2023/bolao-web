import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS } from "@/shared/config/constants";

export function middleware(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  // Cada visita renova o prazo. Só ao abrir a página: uma busca em segundo plano que terminasse
  // depois do "Sair" traria o cookie de volta.
  if (request.headers.get("sec-fetch-mode") === "navigate") {
    response.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
  }
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
