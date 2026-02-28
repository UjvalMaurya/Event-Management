import prisma from "../../../../../lib/prisma"
import { getUserFromRequest } from "../../../../../lib/getUserFromRequest"
import { NextResponse } from "next/server"
export async function GET(req: any) {
  const user: any = getUserFromRequest(req)

  const events = await prisma.event.findMany({
    where: { organizerId: user.id }
  })
  

  return NextResponse.json(events)
}