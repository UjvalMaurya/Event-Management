import prisma from "../../../../../lib/prisma"
import { getUserFromRequest } from "../../../../../lib/getUserFromRequest"
import { NextResponse } from "next/server"
export async function GET(req: any) {
  const user: any = getUserFromRequest(req)

  const totalEvents = await prisma.event.count({
    where: { organizerId: user.id }
  })

  const totalRegistrations = await prisma.attendance.count({
    where: {
      event: { organizerId: user.id }
    }
  })

  const present = await prisma.attendance.count({
    where: {
      event: { organizerId: user.id },
      status: "PRESENT"
    }
  })

  const absent = await prisma.attendance.count({
    where: {
      event: { organizerId: user.id },
      status: "ABSENT"
    }
  })

  return NextResponse.json({
    totalEvents,
    totalRegistrations,
    present,
    absent
  })
}