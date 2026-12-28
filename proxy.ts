import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_CODES, type AppLocale } from "@/i18n/locales";
import { LOCALE_COOKIE, routing } from "@/i18n/routing";
import { ROUTES } from "@/lib/routes";

const intlProxy = createMiddleware(routing);

const isLocale = (value: string | undefined): value is AppLocale => LOCALE_CODES.includes(value as AppLocale);

/** Adds the language to the URL: the saved choice, else the default. "/" and "/dashboard" open the orders page. */
export default function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const hasLocale = isLocale(segments[0]);
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = hasLocale ? segments[0] : isLocale(saved) ? saved : routing.defaultLocale;
  const path = `/${(hasLocale ? segments.slice(1) : segments).join("/")}`;

  if (path === "/" || path === ROUTES.dashboard.root) return redirectTo(request, `/${locale}${ROUTES.dashboard.orders}`);
  if (!hasLocale) return redirectTo(request, `/${locale}${path}`);
  return intlProxy(request);
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
