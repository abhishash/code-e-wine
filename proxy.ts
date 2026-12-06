import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    // Change this cookie name according to your login implementation
    const adminToken = request.cookies.get('adminToken')?.value;

    // Protect admin dashboard and all nested routes
    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
        if (!adminToken) {
            const loginUrl = new URL('/admin/login', request.url)
            loginUrl.searchParams.set('callbackUrl', pathname)

            return NextResponse.redirect(loginUrl)
        }
    }

    // Prevent logged-in users from opening the login page
    if (pathname === '/admin/login' && adminToken) {
        return NextResponse.redirect(new URL('/admin', request.url))
    }

    return NextResponse.next()


}

export const config = {
    matcher: ['/admin/:path*']
}