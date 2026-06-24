import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { env } from "@/env";
import type { Database } from "@/types/database.types";

/**
 * Refresh the Supabase auth session on every request and write any rotated
 * tokens back onto the response. This runs from `proxy.ts` (the Next.js 16
 * replacement for middleware) so that Server Components always see a valid,
 * non-expired session.
 *
 * Keep the logic between `createServerClient` and `getUser()` minimal — running
 * other code there can cause hard-to-debug session bugs.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
          // Prevent CDNs/proxies from caching a response that carries auth
          // cookies — otherwise one user's session could be served to another.
          for (const [key, value] of Object.entries(headers)) {
            response.headers.set(key, value);
          }
        },
      },
    },
  );

  // `getUser()` contacts the Auth server to validate the token and triggers a
  // refresh when needed, which fires the `setAll` handler above.
  await supabase.auth.getUser();

  return response;
}
