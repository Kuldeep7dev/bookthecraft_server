import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(){
        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ({token, req}) => {
                const {pathname} = req.nextUrl;

                // Allow auth related routes
                if (
                    pathname === "/dashboard/login"
                ) {
                    return true
                }

                return !!token;
            }
        }
    }
);

export const config = {
    matcher: ['/dashboard/:path*']
}