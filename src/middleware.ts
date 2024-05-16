import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const restrictedRoutes = ["/login", "/register"];
const publicRoutes = [
    "/api",
    "/_next/static",
    "/_next/image",
    "/.*svg",
    "/.*png",
    "/.*jpg",
    "/.*jpeg",
    "/.*gif",
    "/.*webp",
    "/favicon.ico",
];
const baseUrl = "/";

export async function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname;
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    // CHECK IF THE ROUTE IS NOT PUBLIC
    if (!publicRoutes.some((route) => pathname.startsWith(route))) {
        // CHECK IF THE USER IS LOGGED IN, AND THE URL IS NOT THE AUTH
        if (
            pathname.startsWith(baseUrl) &&
            !restrictedRoutes.includes(pathname) &&
            !token
        ) {
            const url = new URL("/login", req.url);
            url.searchParams.set("callbackUrl", encodeURI(req.url));
            return NextResponse.redirect(url);
        } else if (restrictedRoutes.includes(pathname)) {
            // IF THE URL IS AUTH, THEN CHECK IF THE USER IS LOGGED IN?
            if (token) {
                const url = new URL("/", req.url);
                return NextResponse.redirect(url);
            }
        }
    }
}
