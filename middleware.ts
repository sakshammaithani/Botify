import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const token = request.cookies.get("botify_token")?.value;
    const { pathname } = request.nextUrl;

    const isProtectedAppRoute = pathname === "/app" || pathname.startsWith("/app/");
    const isAuthPage = pathname === "/login" || pathname === "/signup";

    if (isProtectedAppRoute && !token) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        url.searchParams.set("from", pathname);
        return NextResponse.redirect(url);
    }

    if (isAuthPage && token) {
        const url = request.nextUrl.clone();
        url.pathname = "/app";
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
    ],
};
