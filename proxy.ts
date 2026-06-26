import { updateSession } from "@insforge/sdk/ssr/middleware";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Refreshes InsForge sessions on every request to protected routes.
 * Does NOT redirect unauthenticated users — client-side auth handles that
 * via the SDK (localStorage tokens + InsForge cookies on their domain).
 * The proxy can only read cookies from localhost:3000, and InsForge's
 * httpOnly cookies live on urwkid29.us-east.insforge.app (cross-origin).
 */
export default async function proxy(request: NextRequest) {
  const requestCookies = {
    get: (name: string) => {
      const cookie = request.cookies.get(name);
      return cookie ? { value: cookie.value } : undefined;
    },
  } as const;

  const response = NextResponse.next();
  const responseCookies = {
    get: (name: string) => {
      const cookie = response.cookies.get(name);
      return cookie ? { value: cookie.value } : undefined;
    },
    set: (
      nameOrOptions: string | { name: string; value: string },
      value?: string,
      options?: Record<string, unknown>,
    ) => {
      if (typeof nameOrOptions === "string") {
        response.cookies.set(nameOrOptions, value ?? "", options as never);
      } else {
        const { name, ...rest } = nameOrOptions;
        response.cookies.set(name, rest.value, rest as never);
      }
    },
  } as const;

  await updateSession({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    requestCookies,
    responseCookies,
  });

  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/find-jobs/:path*",
  ],
};
