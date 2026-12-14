import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();

  const cookie = req.cookies.get("locale")?.value;
  const fromHeader = req.headers.get("accept-language")?.split(",")[0]?.slice(0, 2).toLowerCase() ?? "";
  const pick = isLocale(cookie ?? "") ? cookie! : isLocale(fromHeader) ? fromHeader : DEFAULT_LOCALE;

  const url = req.nextUrl.clone();
  url.pathname = `/${pick}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  res.cookies.set("locale", pick, { maxAge: 31_536_000, sameSite: "lax", path: "/" });
  return res;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\.(?:svg|png|jpg|jpeg|webp|ico|txt|xml|json|woff2)).*)"],
};