import prisma from "../../../../../lib/prisma"
import bcrypt from "bcryptjs"
import { signToken } from "../../../../../lib/auth"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 400 }
      )
    }

    const valid = await bcrypt.compare(password, user.password)

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 400 }
      )
    }

    // ✅ IMPORTANT: await this
    const token = signToken({
      id: user.id,
      role: user.role,
    })

    const res = NextResponse.json({ message: "Success" })

    // ✅ PROPER COOKIE CONFIG
    res.cookies.set("token", token, {
      httpOnly: true,
      path: "/", // 🔥 VERY IMPORTANT
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return res

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    )
  }
}