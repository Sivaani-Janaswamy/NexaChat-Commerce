import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

// Example analytics function
export async function getAnalytics() {
  const sent = await prisma.messageLog.count({ where: { direction: "OUTBOUND" } })
  const recovered = await prisma.cart.count({ where: { status: "COMPLETED" } })
  const fatigueSaved = 0 // Placeholder for fatigue logic
  return { sent, recovered, fatigueSaved }
}
