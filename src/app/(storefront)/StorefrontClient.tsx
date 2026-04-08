"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"


export default function StorefrontClient({ products }: { products: any[] }) {
  const router = useRouter()
  const [addingId, setAddingId] = useState<string | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [msg, setMsg] = useState("")
  const [reply, setReply] = useState("")
  
  // Filtering state
  const [selectedCats, setSelectedCats] = useState<string[]>([])

   const handleProductView = async (productId: string) => {
      await fetch("/api/logInteraction", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ productId, actionType: "VIEW" })
      })
   }

   const handleAddToCart = async (productId: string) => {
      setAddingId(productId)
      await fetch("/api/addToCart", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ productId })
      })
      setAddingId(null)
   }

   const handleSendChat = async () => {
      if (!msg) return
      setReply("Thinking...")
      const res = await fetch("/api/chatWithSupport", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ message: msg })
      })
      const data = await res.json()
      setReply(data.reply)
      setMsg("")
   }

  const toggleCat = (cat: string) => {
     setSelectedCats(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])
  }

  const filteredProducts = selectedCats.length > 0 
     ? products.filter(p => selectedCats.includes(p.category))
     : products

  // Unique categories for sidebar
  const uniqueCats = Array.from(new Set(products.map(p => p.category)))

  return (
    <div className="flex flex-col md:flex-row gap-8">
      
      {/* LEFT SIDEBAR: FILTERS */}
      <aside className="w-full md:w-64 shrink-0">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
            <h3 className="font-extrabold text-slate-900 mb-4 text-lg tracking-tight">Departments</h3>
            <ul className="space-y-3 mb-8">
               {uniqueCats.map(cat => (
                  <li key={cat} className="flex items-center gap-3 group">
                     <input 
                        type="checkbox" 
                        id={`cat-${cat}`}
                        checked={selectedCats.includes(cat)}
                        onChange={() => toggleCat(cat)}
                        className="w-4 h-4 rounded border-slate-300 text-[#FFD814] focus:ring-[#FFD814] cursor-pointer"
                     />
                     <label htmlFor={`cat-${cat}`} className="text-sm font-medium text-slate-700 cursor-pointer group-hover:text-[#FFA41C] transition-colors">
                        {cat as string}
                     </label>
                  </li>
               ))}
            </ul>

            <h3 className="font-extrabold text-slate-900 mb-4 text-lg tracking-tight">Customer Reviews</h3>
            <ul className="space-y-2 mb-8">
               {["★★★★★ & Up", "★★★★☆ & Up", "★★★☆☆ & Up"].map((text, i) => (
                  <li key={i} className="text-sm font-medium text-[#FFA41C] cursor-pointer hover:underline">{text}</li>
               ))}
            </ul>

            <h3 className="font-extrabold text-slate-900 mb-4 text-lg tracking-tight">Deals & Discounts</h3>
            <p className="text-sm text-slate-600 hover:text-[#FFA41C] cursor-pointer mb-2 font-medium">All Deals</p>
            <p className="text-sm text-slate-600 hover:text-[#FFA41C] cursor-pointer font-medium">Lightning Deals</p>
         </div>
      </aside>

      {/* RIGHT: PRODUCT GRID */}
      <div className="flex-1 min-w-0">
          <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
             <span className="text-sm font-medium text-slate-600">Showing {filteredProducts.length} results</span>
             <select className="text-sm border-slate-200 rounded-lg shadow-sm font-bold text-slate-700 focus:ring-blue-500 focus:border-blue-500 py-2 pl-4 pr-10 border bg-slate-50 cursor-pointer">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Avg. Customer Review</option>
             </select>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
               <div 
                 key={p.id} 
                 onClick={() => {
                   handleProductView(p.id)
                   router.push(`/product/${p.id}`)
                 }}
                 className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all flex flex-col group cursor-pointer"
               >
                 <div className="h-48 bg-white flex items-center justify-center relative overflow-hidden group-hover:bg-slate-50 p-4 transition-colors shrink-0">
                    {p.imageUrl ? (
                       <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500 origin-center mix-blend-multiply" />
                    ) : (
                       <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-xs uppercase tracking-widest">No Image</div>
                    )}
                 </div>
                 
                 <div className="p-5 flex-1 flex flex-col border-t border-slate-100">
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight mb-1">{p.name}</h3>
                    <div className="flex text-[#FFA41C] text-sm mb-2 drop-shadow-sm">★★★★☆ <span className="text-blue-600 font-medium ml-1">{p.reviewCount}</span></div>
                    
                    <div className="mt-auto pt-4">
                       <span className="text-2xl font-black text-slate-900 tracking-tighter">${p.price}</span>
                       <p className="text-xs text-slate-500 mb-4 font-medium"><span className="text-blue-600 font-bold">FREE</span> Delivery</p>
                       
                       <button 
                         onClick={(e) => {
                           e.stopPropagation()
                           handleAddToCart(p.id)
                         }}
                         disabled={addingId === p.id}
                         className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-slate-900 font-bold py-2.5 px-4 rounded-full text-sm shadow-sm transition-all focus:ring-2 focus:ring-[#FFD814] focus:ring-offset-2 active:scale-95 disabled:opacity-50"
                       >
                         {addingId === p.id ? "Adding..." : "Add to Cart"}
                       </button>
                    </div>
                 </div>
               </div>
            ))}
          </div>
      </div>

      {/* Floating Chatbot for Persona Profiling */}
      <div className="fixed bottom-6 right-6 z-50">
         {chatOpen ? (
            <div className="w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
               <div className="bg-blue-600 p-4 text-white flex justify-between items-center hover:bg-blue-700 cursor-pointer transition-colors" onClick={() => setChatOpen(false)}>
                  <span className="font-bold">NexaSupport Chat</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
               </div>
               <div className="h-64 p-4 overflow-y-auto bg-slate-50 text-sm space-y-4">
                  <div className="bg-slate-200 p-3 rounded-lg rounded-tl-none self-start max-w-[80%] text-slate-800 font-medium shadow-sm">
                     Hi Alex! How can I help you today?
                  </div>
                  {reply && (
                     <div className="bg-slate-200 p-3 rounded-lg rounded-tl-none self-start max-w-[80%] text-slate-800 border border-blue-200 font-medium shadow-sm">
                        <span className="text-[10px] font-black text-blue-600 block mb-1 uppercase tracking-wider">System Action</span>
                        {reply}
                     </div>
                  )}
               </div>
               <div className="p-3 border-t bg-white flex gap-2">
                  <input type="text" value={msg} onChange={e=>setMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendChat()} placeholder="Type something..." className="flex-1 text-sm border border-slate-300 rounded-full px-4 py-2 outline-none focus:border-blue-500 font-medium text-slate-800 shadow-inner" />
                  <button onClick={handleSendChat} className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-blue-700 transition-colors shrink-0 shadow-md">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  </button>
               </div>
            </div>
         ) : (
            <button onClick={() => setChatOpen(true)} className="w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95">
               <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
            </button>
         )}
      </div>

    </div>
  )
}
