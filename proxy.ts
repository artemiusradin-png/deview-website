import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, isTranslated, localeForCountry, splitLocale } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/types";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
/** Search and link-preview crawlers always get the page they asked for, so every language can be indexed. */
const CRAWLER = /bot|crawl|spider|slurp|facebookexternalhit|embedly|whatsapp|telegram|preview|lighthouse|google-inspectiontool|chatgpt-user|perplexity-user|claude-user/i;

/** Country of the visitor. `?country=DE` lets us check a language without travelling. */
function detectCountry(request: NextRequest): string | null {
  const country =
    request.nextUrl.searchParams.get("country") ?? request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry");
  if (country) return country.toUpperCase();
  // No country header (local runs): the browser's first language is the best hint.
  const language = request.headers.get("accept-language")?.split(",")[0].trim() ?? "";
  if (/^de\b/i.test(language)) return "DE";
  if (/^zh-(HK|MO|Hant)/i.test(language)) return "HK";
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // French pages stand alone: they are not a translation of the whole site.
  if (pathname.startsWith("/fr/")) return NextResponse.next();
  const { locale, path } = splitLocale(pathname);
  const crawler = CRAWLER.test(request.headers.get("user-agent") ?? "");
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const chosen = saved && isLocale(saved) ? saved : null;
  const local: Locale = crawler ? "en" : (chosen ?? localeForCountry(detectCountry(request)));

  const redirect = (target: Locale, status: 307 | 308) => {
    const url = request.nextUrl.clone();
    url.pathname = `/${target}${path}`;
    const response = NextResponse.redirect(url, status);
    // Remembering it means a later link to /en is opened as asked instead of being redirected again.
    if (!crawler && !chosen) response.cookies.set(LOCALE_COOKIE, target, { maxAge: COOKIE_MAX_AGE, path: "/", sameSite: "lax" });
    return response;
  };

  // No language in the address: people get theirs, crawlers get a permanent link to the English page.
  if (!locale) return redirect(local, crawler ? 308 : 307);
  // Older links used /zh-HK.
  if (!pathname.startsWith(`/${locale}`)) return redirect(locale, 308);
  // First arrival through an English link from a country we have a translation for.
  const opensPage = request.headers.get("sec-fetch-dest") === "document";
  if (locale === "en" && !chosen && !crawler && opensPage && local !== "en" && isTranslated(path)) return redirect(local, 307);
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icon|.*\\.[^/]+$).*)"],
};
