import prisma from "../../../../../lib/prisma"
import { getUserFromRequest } from "../../../../../lib/getUserFromRequest"
import { NextResponse } from "next/server"

export async function POST(req: any) {
  const user: any = getUserFromRequest(req)
  if (user.role !== "ORGANIZER")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })

  const { attendanceId, status } = await req.json()

  const updated = await prisma.attendance.update({
    where: { id: attendanceId },
    data: { status }
  })

  return NextResponse.json(updated)
}