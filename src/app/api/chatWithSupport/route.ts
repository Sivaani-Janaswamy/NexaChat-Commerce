import { NextRequest, NextResponse } from "next/server"
import { chatWithSupport } from "../../actions"

export async function POST(req: NextRequest) {
  const { message } = await req.json()
  if (!message) return NextResponse.json({ error: "Missing message" }, { status: 400 })
  const reply = await chatWithSupport(message)
  return NextResponse.json(reply)
}
