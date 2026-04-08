import { NextRequest, NextResponse } from "next/server"
import { logInteraction } from "../../actions/userActions"

export async function POST(req: NextRequest) {
  const { productId, actionType } = await req.json()
  if (!productId || !actionType) return NextResponse.json({ error: "Missing productId or actionType" }, { status: 400 })
  await logInteraction(productId, actionType)
  return NextResponse.json({ success: true })
}
