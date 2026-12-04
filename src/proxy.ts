import { NextResponse, type NextRequest } from "next/server";

export const config = { matcher: ["/admin/:path*"] };

const encoder = new TextEncoder();

/** Compares two byte strings without exiting early on the first difference. */
function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

function decodeBasic(header: string | null): Uint8Array | null {
  if (!header?.startsWith("Basic ")) return null;
  try {
    return Uint8Array.from(atob(header.slice(6).trim()), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

export function proxy(req: NextRequest) {
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;
  const noIndex = { "X-Robots-Tag": "noindex, nofollow" };

  if (!user || !password) {
    return new NextResponse("Admin is not configured.", { status: 503, headers: noIndex });
  }

  const given = decodeBasic(req.headers.get("authorization"));
  if (given && safeEqual(given, encoder.encode(`${user}:${password}`))) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { ...noIndex, "WWW-Authenticate": 'Basic realm="Leads", charset="UTF-8"' },
  });
}
