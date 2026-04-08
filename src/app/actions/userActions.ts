import { PrismaClient } from "@prisma/client"
import type { UserPreferences } from "./types"

const prisma = new PrismaClient()

export async function logInteraction(productId: string, actionType: string) {
  const user = await prisma.user.findFirst()
  if (!user) return

  let prefs: UserPreferences = typeof user.preferences === 'string'
    ? JSON.parse(user.preferences)
    : (user.preferences || { history: [] })

  if (!prefs.history) prefs.history = []
  prefs.history.push({ productId, type: actionType, time: new Date().toISOString() })

  await prisma.user.update({
    where: { id: user.id },
    data: { preferences: prefs }
  })
}
