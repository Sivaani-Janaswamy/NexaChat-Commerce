import { PrismaClient } from "@prisma/client"
import { notFound } from "next/navigation"
import { addToCartAction } from "../../../../actions"

const prisma = new PrismaClient()

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id }
  })
  
  if (!product) return notFound()

  const addAction = addToCartAction.bind(null, product.id)

  return (
     <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <div className="flex flex-col lg:flex-row gap-10">
           
           {/* LEFT: Image Gallery Mock */}
           <div className="lg:w-[45%] shrink-0">
              <div className="aspect-square bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-4 sticky top-24 relative group cursor-crosshair">
                 {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-125 transition-transform duration-500 origin-center" />
                 ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                       <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                       <p className="mt-4 text-sm font-medium">No Image Provided</p>
                    </div>
                 )}
                 <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />
              </div>
           </div>

           {/* MIDDLE: Product Details */}
           <div className="flex-1 min-w-0">
              <p className="text-blue-600 font-semibold tracking-wide text-sm uppercase mb-2">{product.category}</p>
              <h1 className="text-3xl font-extrabold text-slate-900 leading-tight mb-4 tracking-tight">{product.name}</h1>
              
              <div className="flex items-center gap-2 mb-6">
                 <div className="flex text-[#FFA41C]">
                    {"★★★★☆".split("").map((star, i) => (
                       <span key={i} className="text-xl drop-shadow-sm">{star}</span>
                    ))}
                 </div>
                 <span className="text-sm text-blue-600 hover:text-orange-600 hover:underline cursor-pointer font-medium transition-colors">1,204 ratings &middot; 42 answered questions</span>
              </div>

              <div className="border-t border-b border-slate-200 py-4 mb-6 bg-slate-50/50 -mx-4 px-4 sm:mx-0 sm:px-0 sm:bg-transparent">
                 <div className="flex items-start gap-3">
                    <span className="text-sm font-medium text-slate-500 mt-2">Price:</span>
                    <div>
                       <span className="text-4xl font-black text-slate-900 tracking-tighter">${product.price}</span>
                       <p className="text-sm text-slate-600 mt-1 font-medium"><span className="text-blue-600 font-bold">FREE Returns</span> & FREE Delivery</p>
                    </div>
                 </div>
              </div>

              <h3 className="font-bold text-slate-900 text-lg mb-3">About this item</h3>
              <ul className="list-disc pl-5 space-y-2.5 text-sm text-slate-700 font-medium">
                 <li>{product.description}</li>
                 <li>Premium build quality engineered for high durability and performance.</li>
                 <li>Includes 1-year NexaBuy manufacturer warranty backed by award-winning support.</li>
              </ul>
           </div>

           {/* RIGHT: Amazon Buy Box */}
           <div className="lg:w-72 shrink-0">
              <div className="border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-24 bg-white/80 backdrop-blur-sm">
                 <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-4">${product.price}</h2>
                 <p className="text-sm text-slate-600 mb-5 flex items-center gap-2 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Secure transaction
                 </p>
                 <p className="text-[#007600] font-bold text-lg mb-6 tracking-wide">In Stock.</p>
                 
                 <form action={addAction}>
                    <button type="submit" className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-slate-900 font-bold py-3.5 px-4 rounded-full shadow-sm transition-all focus:ring-2 focus:ring-[#FFD814] focus:ring-offset-2 mb-3 cursor-pointer">
                       Add to Cart
                    </button>
                 </form>
                 <button className="w-full bg-[#FFA41C] hover:bg-[#FA8900] border border-[#FF8F00] text-slate-900 font-bold py-3.5 px-4 rounded-full shadow-sm transition-all focus:ring-2 focus:ring-[#FFA41C] focus:ring-offset-2 cursor-pointer">
                    Buy Now
                 </button>
              </div>
           </div>

        </div>
     </main>
  )
}
