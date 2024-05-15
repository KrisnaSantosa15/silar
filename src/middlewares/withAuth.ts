import { getToken } from "next-auth/jwt";
import {
    NextFetchEvent,
    NextMiddleware,
    NextRequest,
    NextResponse,
} from "next/server";

// const onlyAadmin = ["/admin"];
const onlyAuth = ["/", "/dashboard"];
const restrictedRoutes = ["/login", "/register"];

export default function withAuth(
    middleware: NextMiddleware,
    requireAuth: string[] = []
) {
    return async function (req: NextRequest, next: NextFetchEvent) {
        const pathname = req.nextUrl.pathname;
        const token = await getToken({
            req,
            secret: process.env.NEXTAUTH_SECRET,
        });

        if (pathname == "/") {
            const path = token ? "/dashboard" : "/login";
            const url = new URL(path, req.url);
            return NextResponse.redirect(url);
        } else if (
            requireAuth.some((reqPath) => pathname.startsWith(reqPath))
        ) {
            if (!token) {
                const url = new URL("/login", req.url);
                url.searchParams.set("callbackUrl", encodeURI(req.url));
                return NextResponse.redirect(url);
            }
            // if (
            //     token.role !== "ADMIN" &&
            //     onlyAdmin.some((adminPath) => pathname.startsWith(adminPath))
            // ) {
            //     const url = new URL("/", req.url);
            //     return NextResponse.redirect(url);
            // }
        } else if (restrictedRoutes.includes(pathname)) {
            if (token) {
                const url = new URL("/dashboard", req.url);
                return NextResponse.redirect(url);
            }
        }

        return middleware(req, next);
    };
}
