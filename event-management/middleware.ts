import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyToken } from "./lib/auth"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("token")?.value

  // If no token → redirect
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  try {
    const user: any = await verifyToken(token)

    // Organizer-only routes
    if (
      ["/create-event", "/dashboard", "/my-events"].some(path =>
        pathname.startsWith(path)
      ) &&
      user.role !== "ORGANIZER"
    ) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // User-only routes
    if (
      pathname.startsWith("/registered-events") &&
      user.role !== "USER"
    ) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    return NextResponse.next()

  } catch (error) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/create-event/:path*",
    "/dashboard/:path*",
    "/my-events/:path*",
    "/registered-events/:path*",
  ],
}