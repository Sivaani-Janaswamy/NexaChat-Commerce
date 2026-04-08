import { NextRequest, NextResponse } from "next/server"
import { addToCartAction } from "../../actions/cartActions"

export async function POST(req: NextRequest) {
  const { productId } = await req.json()
  if (!productId) return NextResponse.json({ error: "Missing productId" }, { status: 400 })
  await addToCartAction(productId)
  return NextResponse.json({ success: true })
}
