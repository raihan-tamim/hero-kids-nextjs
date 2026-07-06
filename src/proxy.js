import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'

const privateRoute = ["/cart", "/contact", "/dashboard", "/checkout"]
export async function proxy(req) {
    const token = await getToken({req, secret: process.env.NEXTAUTH_SECRET })
    const reqPath = req.nextUrl.pathname
    const isAuthenticated = Boolean(token);
    const isPrivateReq = privateRoute.some((route)=>reqPath.startsWith(route))

    console.log({token,reqPath, isAuthenticated, isPrivateReq})
    if(!isAuthenticated && isPrivateReq){
        return NextResponse.redirect(new URL(`/login?callbackUrl=${reqPath}`, req.url))
    }

    return NextResponse.next()
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
    matcher: ["/cart/:path*", "/contact/:path*", "/dashboard/:path*", "/checkout/:path*"],
}