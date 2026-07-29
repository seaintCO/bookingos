import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { resolveTenantHost } from "@/lib/platform";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPlatformAsset =
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/site") ||
    pathname === "/favicon.ico" ||
    /\.[a-z0-9]+$/i.test(pathname);
  if (!isPlatformAsset) {
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
    const resolved = resolveTenantHost(host, process.env.NEXT_PUBLIC_ROOT_DOMAIN || "seaintbooking.com");
    if (resolved.kind === "subdomain" || resolved.kind === "custom-domain") {
      const url = request.nextUrl.clone();
      url.pathname = `/site/${encodeURIComponent(resolved.hostname)}${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }
  const protectedPath =
    pathname.startsWith("/portal") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin");

  if (!protectedPath) return NextResponse.next();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.redirect(new URL("/login?error=not-connected", request.url));
  }

  let response = NextResponse.next({ request });
  const client = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values) {
        values.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        values.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await client.auth.getUser();
  if (!user) {
    return NextResponse.redirect(
      new URL(`/login?next=${encodeURIComponent(request.nextUrl.pathname)}`, request.url),
    );
  }

  if (pathname.startsWith("/admin")) {
    const { data } = await client
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    if (!data || !["staff", "administrator"].includes(data.role)) {
      return NextResponse.redirect(new URL("/portal", request.url));
    }
  }

  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
