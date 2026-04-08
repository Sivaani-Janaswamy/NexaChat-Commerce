import { PrismaClient } from "@prisma/client"
import Link from "next/link"

const prisma = new PrismaClient()

export default async function CartPage() {
  const user = await prisma.user.findFirst()
  let cartItems: any[] = []
  let total = 0

  if (user) {
     const cart = await prisma.cart.findFirst({ where: { customerId: user.id, status: "ACTIVE" } })
     if (cart) {
        const items = typeof cart.items === 'string' ? JSON.parse(cart.items) : (cart.items || [])
        
        // Match items with real products to get details
        for (const item of items) {
           const pId = typeof item === 'string' ? item : item.productId
           const qty = typeof item === 'string' ? 1 : (item.quantity || 1)
           
           if (!pId) continue
           const product = await prisma.product.findUnique({ where: { id: pId } })
           if (product) {
              cartItems.push({ ...product, quantity: qty })
              total += product.price * qty
           }
        }
     }
  }

  return (
     <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 bg-slate-50/50">
        <div className="flex flex-col lg:flex-row gap-8">
           
           {/* LEFT: Cart List */}
           <div className="lg:flex-grow bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-6 border-b border-slate-200 pb-4 tracking-tight">Shopping Cart</h1>
              
              {cartItems.length === 0 ? (
                 <div className="py-16 text-center text-slate-500">
                    <p className="text-xl font-medium tracking-wide text-slate-700">Your NexaBuy Cart is empty.</p>
                    <Link href="/" className="text-blue-600 font-bold hover:text-orange-600 hover:underline mt-4 inline-block transition-colors">Shop today's deals &rarr;</Link>
                 </div>
              ) : (
                 <div className="space-y-6">
                    {cartItems.map((item, idx) => (
                       <div key={idx} className="flex flex-col sm:flex-row gap-6 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                          <div className="w-full sm:w-40 h-40 bg-white border border-slate-100 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
                             {item.imageUrl ? (
                                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                             ) : (
                                <div className="w-full h-full bg-slate-200" />
                             )}
                          </div>
                          <div className="flex-1 flex flex-col pt-2">
                             <div className="flex justify-between items-start gap-4">
                                <Link href={`/product/${item.id}`} className="text-xl font-bold text-slate-900 hover:text-blue-600 hover:underline transition-colors leading-tight">
                                   {item.name}
                                </Link>
                                <span className="text-2xl font-black text-slate-900 tracking-tighter shrink-0">${item.price}</span>
                             </div>
                             <p className="text-sm text-[#007600] font-bold mt-2">In Stock</p>
                             <div className="mt-auto flex items-center gap-4 text-sm pt-4">
                                <span className="bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 font-bold shadow-sm">Qty: {item.quantity}</span>
                                <span className="w-px h-4 bg-slate-300"></span>
                                <button className="text-blue-600 hover:text-orange-600 hover:underline font-medium transition-colors">Delete</button>
                                <span className="w-px h-4 bg-slate-300 hidden sm:block"></span>
                                <button className="text-blue-600 hover:text-orange-600 hover:underline font-medium transition-colors hidden sm:block">Save for later</button>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              )}
           </div>

           {/* RIGHT: Checkout Box */}
           <div className="lg:w-80 shrink-0">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
                 <p className="flex items-center gap-2 text-sm text-[#007600] mb-6 font-bold bg-green-50 p-3 rounded-lg border border-green-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                    Order qualifies for FREE Delivery
                 </p>
                 <div className="text-xl mb-6">
                    Subtotal ({cartItems.length} items): <br /><span className="text-3xl font-black text-slate-900 tracking-tighter block mt-1">${total.toFixed(2)}</span>
                 </div>
                 
                 <button 
                    disabled={cartItems.length === 0}
                    className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-slate-900 font-bold py-3.5 px-4 rounded-full shadow-sm transition-all focus:ring-2 focus:ring-[#FFD814] focus:ring-offset-2 mb-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    Proceed to Checkout
                 </button>
                 
                 <p className="text-xs text-slate-500 mt-4 text-center font-medium">
                    Simulate abandoning this cart to trigger the NexaChat Recovery AI!
                 </p>
              </div>
           </div>

        </div>
     </main>
  )
}
