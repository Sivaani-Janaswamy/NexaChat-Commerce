import { PrismaClient } from "@prisma/client"
import Link from "next/link"

const prisma = new PrismaClient()

export default async function StorefrontHeader() {
  const user = await prisma.user.findFirst()
  let cartCount = 0
  if (user) {
     const cart = await prisma.cart.findFirst({ where: { customerId: user.id, status: "ACTIVE" } })
     if (cart) {
        const items = typeof cart.items === 'string' ? JSON.parse(cart.items) : (cart.items || [])
        cartCount = items.length
     }
  }

  return (
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            <div className="flex-shrink-0 flex items-center pr-8 border-r border-slate-200">
               <Link href="/" className="font-extrabold text-2xl tracking-tighter text-slate-900">
                  Nexa<span className="text-blue-600">Buy</span>
               </Link>
            </div>
            
            <div className="flex-1 max-w-2xl px-8 hidden md:block">
               <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  </div>
                  <input type="text" className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all" placeholder="Search for products, brands and more..." />
               </div>
            </div>

            <div className="flex items-center space-x-6 pl-8">
               <div className="flex flex-col text-sm">
                 <span className="text-slate-500 text-xs">Hello, Alex</span>
                 <span className="font-bold cursor-pointer hover:text-blue-600 transition-colors">Account & Lists</span>
               </div>
               
               <Link href="/cart" className="relative cursor-pointer group flex items-center p-2 rounded-lg hover:bg-slate-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700 group-hover:text-blue-600 transition-colors"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                  {cartCount > 0 && (
                     <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full animate-in zoom-in">{cartCount}</span>
                  )}
                  <span className="ml-2 font-bold hidden sm:block">Cart</span>
               </Link>
            </div>
          </div>
        </div>
      </header>
  )
}
