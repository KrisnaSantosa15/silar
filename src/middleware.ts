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
    // console.log(`Pathname: ${pathname}`);

    // Try to get the token from the request
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    // console.log(`Token: ${JSON.stringify(token)}`);

    // CHECK IF THE ROUTE IS NOT PUBLIC
    const isPublicRoute = publicRoutes.some((route) =>
        pathname.startsWith(route)
    );
    if (!isPublicRoute) {
        // console.log("Not a public route");

        // CHECK IF THE USER IS LOGGED IN, AND THE URL IS NOT THE AUTH
        if (
            pathname.startsWith(baseUrl) &&
            !restrictedRoutes.includes(pathname) &&
            !token
        ) {
            console.log("User is not logged in, redirecting to login");
            const url = new URL("/login", req.url);
            url.searchParams.set("callbackUrl", encodeURI(req.url));
            return NextResponse.redirect(url);
        } else if (restrictedRoutes.includes(pathname)) {
            // IF THE URL IS AUTH, THEN CHECK IF THE USER IS LOGGED IN?
            if (token) {
                console.log("User is already logged in, redirecting to home");
                const url = new URL("/", req.url);
                return NextResponse.redirect(url);
            }
        }
    } else {
        console.log("Public route, no redirection needed");
    }
}
