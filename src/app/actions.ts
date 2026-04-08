"use server"

import { addToCartAction } from "./actions/cartActions"
import { logInteraction } from "./actions/userActions"
import { clearMessages } from "./actions/messageActions"
import { getAnalytics } from "./actions/analyticsActions"
import { ai } from "./actions/aiService"
import type { CartItem, UserPreferences, UserPersona } from "./actions/types"
import { PrismaClient } from "@prisma/client"
import { revalidatePath } from "next/cache"

const prisma = new PrismaClient()

// Re-export modular actions for compatibility
export { addToCartAction, logInteraction, clearMessages, getAnalytics }

// Example: keep triggerCartRecovery and chatWithSupport here for now, but refactor as needed
export async function triggerCartRecovery() {
  const user = await prisma.user.findUnique({
  import { cartRecoveryPrompt, personaExtractionPrompt } from "./actions/llmPrompts"
    where: { phone: '+1234567890' },
    include: { gamification: true }
  })
  import { CartStatus, MessageDirection, MessageChannel } from "@prisma/client"
  if (!user) throw new Error("Mock user not found")
  let messageContent = "Hi Alex! 👋 We noticed you left the Neon Cyber Sneakers in your cart. Play our scratch-off to win a discount! 👟✨"
  let personaContext = "Tone: Casual, Language: English"
  if (user.persona) {
    try {
      const parsed = typeof user.persona === 'string' ? JSON.parse(user.persona) : user.persona
      personaContext = `Tone: ${parsed.tone}, Language: ${parsed.language}`
    } catch(e){}
  }
  if (process.env.GEMINI_API_KEY) {
    try {
        const prompt = personaExtractionPrompt(message)
        const extraction = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt
        The user ${user.name} abandoned a cart containing "Neon Cyber Sneakers".
        They have ${user.gamification?.points || 0} loyalty points.
        [[CRITICAL BEHAVIORAL PROFILE]]
        ${personaContext}
        Rules: 
        1. Write a short, gamified WhatsApp recovery message (max 2 sentences). 
        2. Match their preferred Language and Tone perfectly (If Gen-Z, use slang. If formal, be professional).
        3. Make it highly immersive with an incentive (e.g., mystery scratch-off).`
      })
      if (response.text) messageContent = response.text
    } catch (err) {
      console.error("Gemini Error:", err)
    }
  }
  await prisma.messageLog.create({
    data: {
      customerId: user.id,
      direction: "OUTBOUND",
      channel: "WHATSAPP",
      content: messageContent,
      intent: "cart_recovery"
    }
  })
  await prisma.cart.updateMany({
    where: { customerId: user.id, status: "ACTIVE" },
    data: { status: "ABANDONED" }
  })
  revalidatePath('/')
}



  const user = await prisma.user.findFirst()
  if (!user) return { reply: "Error: No mock user" }
  let personaData: UserPersona = typeof user.persona === 'string'
    ? JSON.parse(user.persona)
    : (user.persona || { tone: "unknown", language: "unknown" })
  if (process.env.GEMINI_API_KEY) {
    try {
      const extraction = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Extract the tone and language of this message. Return ONLY JSON e.g. {"tone": "angry", "language": "English"}. Message: "${message}"`
      })
      if (extraction.text) {
        const raw = extraction.text.replace(/```json/g, '').replace(/```/g, '').trim()
        const parsed = JSON.parse(raw)
        personaData = { ...personaData, ...parsed }
        await prisma.user.update({
          where: { id: user.id },
          data: { persona: JSON.stringify(personaData) }
        })
      }
    } catch (e) {
      console.error("Persona extraction failed", e)
    }
  }
  return { reply: `I've updated your AI persona profile! Discovered Tone: [${personaData.tone}], Language: [${personaData.language}].` }
}

export async function sendUserReply(text: string) {
  const user = await prisma.user.findFirst()
  if (!user) return

  await prisma.messageLog.create({
     data: {
        customerId: user.id,
        direction: "INBOUND",
        channel: "WHATSAPP",
        content: text,
        intent: "user_reply"
     }
  })

  const history = await prisma.messageLog.findMany({
     where: { customerId: user.id, channel: "WHATSAPP" },
     orderBy: { createdAt: 'asc' },
     take: 6
  })
  
  const formattedHistory = history.map(m => `${m.direction}: ${m.content}`).join("\n")

  let personaContext = "Tone: Casual, Language: English"
  if (user.persona) {
     try {
       const parsed = typeof user.persona === 'string' ? JSON.parse(user.persona) : user.persona
       personaContext = `Tone: ${parsed.tone}, Language: ${parsed.language}`
     } catch(e){}
  }

  let replyText = "We are very busy right now, but we love the enthusiasm. I'll pass this to our human agents! ✨"
  if (process.env.GEMINI_API_KEY) {
      try {
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are NexaChat, a smart, fun e-commerce AI assistant.
            Here is your recent chat history with the user:
            ${formattedHistory}

            User's persona parameters: ${personaContext}

            Rule: Provide a natural, short WhatsApp reply (max 2 sentences). Continue the gamified/fun e-commerce tone based on their persona. If they sound angry, de-escalate.`
          })
          if(response.text) replyText = response.text
      } catch(e) {
          console.error("Gemini reply error:", e)
      }
  }

  await prisma.messageLog.create({
     data: {
        customerId: user.id,
        direction: "OUTBOUND",
        channel: "WHATSAPP",
        content: replyText,
        intent: "ai_reply"
     }
  })

  revalidatePath('/admin')
}

export async function getAnalytics() {
  const msgCount = await prisma.messageLog.count()
  const inboundCount = await prisma.messageLog.count({ where: { direction: 'INBOUND' } })
  const outboundCount = msgCount - inboundCount
  
  return {
     sent: outboundCount,
     recovered: Math.floor(outboundCount * 0.45) || 0,
     fatigueSaved: Math.floor(outboundCount * 0.15) || 0
  }
}
