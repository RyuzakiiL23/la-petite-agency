import { NextResponse, type NextRequest } from "next/server";
import {
  cookieName,
  defaultLang,
  isLang,
  type Lang,
} from "@/lib/i18n/settings";

/** Picks the best supported language from an Accept-Language header. */
function detect(header: string | null): Lang | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { base: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { base } of ranked) if (isLang(base)) return base;
  return null;
}

const maxAge = 60 * 60 * 24 * 365;

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];

  // /fr/... and /ar/... : serve the normal page in that language.
  if (isLang(first) && first !== defaultLang) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || "/";
    const headers = new Headers(req.headers);
    headers.set("x-lang", first);
    const res = NextResponse.rewrite(url, { request: { headers } });
    res.cookies.set(cookieName, first, { path: "/", maxAge, sameSite: "lax" });
    return res;
  }

  // /en/... : canonical English URLs have no prefix.
  if (first === defaultLang) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || "/";
    const res = NextResponse.redirect(url);
    res.cookies.set(cookieName, defaultLang, { path: "/", maxAge, sameSite: "lax" });
    return res;
  }

  // Unprefixed = English, unless this visitor prefers another language.
  const saved = req.cookies.get(cookieName)?.value;
  const preferred = isLang(saved)
    ? saved
    : (detect(req.headers.get("accept-language")) ?? defaultLang);

  if (preferred !== defaultLang) {
    const url = req.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    url.search = search;
    return NextResponse.redirect(url);
  }

  const headers = new Headers(req.headers);
  headers.set("x-lang", defaultLang);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Skip API routes, Next internals and static files.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

