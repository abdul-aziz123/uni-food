import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function middleware(request: NextRequest) {
  // Define public routes that don't require authentication
  const isPublicRoute =
    request.nextUrl.pathname.startsWith("/auth") ||
    request.nextUrl.pathname === "/signup" ||
    request.nextUrl.pathname === "/login";

  // Get the tokens from cookies
  const accessToken = request.cookies.get("sb-access-token")?.value;

  // Initialize a supabase client just for this edge request to validate the token
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false, // We don't need to persist session on the server
    },
  });

  if (!accessToken) {
    if (!isPublicRoute) {
      // No token and trying to access protected route -> redirect to login/signup
      return NextResponse.redirect(new URL("/signup", request.url));
    }
    return NextResponse.next();
  }

  // Validate the token authoritatively on the server
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    if (!isPublicRoute) {
      // Invalid or expired token -> clear cookies and redirect to login
      const response = NextResponse.redirect(new URL("/signup", request.url));
      response.cookies.delete("sb-access-token");
      response.cookies.delete("sb-refresh-token");
      return response;
    }
  } else {
    // Valid token -> if trying to access auth pages, redirect to dashboard
    if (isPublicRoute && request.nextUrl.pathname !== "/auth/callback") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  const response = NextResponse.next();

  if (!isPublicRoute) {
    // Prevent stale access: inform browsers not to cache protected routes
    // This ensures navigating back via browser back button ALWAYS re-validates the session
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate",
    );
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
  }

  return response;
}

export const config = {
  // Apply middleware globally except for static files and api routes
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
