import  prisma  from "../../../../../lib/prisma"
import { getUserFromRequest } from "../../../../../lib/getUserFromRequest"
import { NextResponse } from "next/server"

export async function POST(req: any) {
  const user: any = getUserFromRequest(req)
  if (user.role !== "ORGANIZER")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { title, description, date, location, isPrivate } = await req.json()

  const privateCode = isPrivate
    ? Math.random().toString(36).substring(2, 8).toUpperCase()
    : null

  const event = await prisma.event.create({
    data: {
      title,
      description,
      date: new Date(date),
      location,
      isPrivate,
      privateCode,
      organizerId: user.id
    }
  })

  return NextResponse.json(event)
}