import { PrismaClient } from "@prisma/client"
import StorefrontClient from "./StorefrontClient"

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function StorefrontPage() {
  const products = await prisma.product.findMany()
  
  return (
     <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="mb-8 p-8 bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl shadow-lg relative overflow-hidden">
           <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none" />
           <h2 className="text-3xl font-bold text-white mb-2 relative z-10">Welcome back, Alex.</h2>
           <p className="text-blue-100 mb-6 max-w-xl relative z-10">Based on your recent interest in tech and gaming, we've curated these exceptional matches just for you.</p>
           <button className="bg-white text-blue-700 px-6 py-2.5 rounded-full font-bold text-sm shadow hover:bg-blue-50 transition-colors relative z-10 hover:shadow-lg">Shop Recommendations</button>
        </div>

        {/* Product Grid */}
        <StorefrontClient products={products} />
     </main>
  )
}
