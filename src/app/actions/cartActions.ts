
import { PrismaClient, CartStatus } from "@prisma/client"
import { logInteraction } from "./userActions"
import { revalidatePath } from "next/cache"

const prisma = new PrismaClient()

  const user = await prisma.user.findFirst()
  if (!user) return

  await logInteraction(productId, "ADD_TO_CART")

  let cart = await prisma.cart.findFirst({
    where: { customerId: user.id, status: CartStatus.ACTIVE },
    include: { items: true }
  })

  if (!cart) {
    cart = await prisma.cart.create({
      data: { customerId: user.id, status: CartStatus.ACTIVE }
    })
  }

  let cartItem = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId }
  })
  if (cartItem) {
    await prisma.cartItem.update({
      where: { id: cartItem.id },
      data: { quantity: cartItem.quantity + 1 }
    })
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity: 1 }
    })
  }

  revalidatePath("/")
}
