import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function clearMessages() {
  await prisma.messageLog.deleteMany({})
}
