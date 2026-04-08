"use client"

import { useState, useRef, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { sendUserReply } from "../actions"

export default function PhoneSimulator({ initialMessages }: { initialMessages: any[] }) {
  const [msg, setMsg] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [initialMessages, isTyping])

  const handleSend = async () => {
    if (!msg.trim()) return
    const textToSend = msg
    setMsg("")
    setIsTyping(true)
    await sendUserReply(textToSend)
    setIsTyping(false)
  }

  return (
    <div className="bg-[#111] p-3 rounded-[3.5rem] shadow-[0_25px_50px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.15)] mx-auto w-full max-w-[400px] h-[820px] max-h-[90vh] relative z-10 overflow-hidden flex flex-col border-[5px] border-[#222]">
      
      {/* Notch */}
      <div className="absolute top-5 inset-x-0 flex justify-center z-30">
         <div className="w-32 h-8 bg-black rounded-full shadow-inner flex items-center justify-between px-3 border border-white/5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0a0a0a] relative overflow-hidden">
               <div className="absolute inset-0 bg-blue-500/10 mix-blend-screen" />
            </div>
            <div className="w-3 h-3 rounded-full bg-[#111] border border-white/10" />
         </div>
      </div>
      
      <div className="bg-[#0A0A0B] rounded-[2.5rem] h-full w-full overflow-hidden flex flex-col relative z-10 border border-[#333]">
        <header className="px-6 pt-16 pb-4 bg-[#111]/80 backdrop-blur-md border-b border-white/5 flex flex-col items-center z-20">
           <h2 className="text-[17px] font-semibold text-white tracking-wide">Alex's Inbox</h2>
        </header>
        
        <Tabs defaultValue="whatsapp" className="w-full flex-1 flex flex-col overflow-hidden">
          <div className="px-2 pt-2 border-b border-white/5 bg-[#111]/50">
            <TabsList className="grid w-full grid-cols-4 bg-[#222]/50 rounded-xl p-1">
              <TabsTrigger value="whatsapp" className="text-xs rounded-lg data-[state=active]:bg-[#25D366]/20 data-[state=active]:text-[#25D366] text-slate-400">WA</TabsTrigger>
              <TabsTrigger value="instagram" className="text-xs rounded-lg data-[state=active]:bg-[#E1306C]/20 data-[state=active]:text-[#E1306C] text-slate-400">IG</TabsTrigger>
              <TabsTrigger value="sms" className="text-xs rounded-lg data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400 text-slate-400">SMS</TabsTrigger>
              <TabsTrigger value="email" className="text-xs rounded-lg data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400">Mail</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="whatsapp" className="flex-1 m-0 overflow-hidden relative w-full h-full bg-[#0b141a] flex flex-col">
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
             
             <div ref={scrollRef} className="flex-1 overflow-y-auto w-full p-4 space-y-4 pb-20 relative z-10 scroll-smooth">
                <div className="flex justify-center mt-2 mb-2">
                   <span className="text-[11px] uppercase font-semibold text-slate-400/80 bg-[#1e2a30] px-3 py-1.5 rounded-lg shadow-sm">Today</span>
                </div>
                
                {initialMessages.length === 0 ? (
                    <div className="text-center pt-24"><p className="text-sm text-slate-500/70">No messages yet. Trigger an event!</p></div>
                ) : (
                    initialMessages.map((msg, idx) => (
                      <div key={idx} className={`flex w-full ${msg.direction === "INBOUND" ? "justify-end" : "justify-start"}`}>
                        <div className={`p-3.5 max-w-[85%] relative shadow-lg ${msg.direction === "INBOUND" ? "bg-[#005c4b] text-white rounded-2xl rounded-tr-sm" : "bg-[#202c33] text-gray-100 rounded-2xl rounded-tl-sm border border-white/5"}`}>
                          {(msg.content.toLowerCase().includes("scratch") || msg.content.includes("✨") || msg.content.includes("🎁")) && (
                             <div className="mb-2.5 px-3 py-1.5 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl">
                               <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 flex items-center gap-1">✨ Gamified Drop</span>
                             </div>
                          )}
                          <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </div>
                    ))
                )}
                {isTyping && (
                  <div className="flex w-full justify-start">
                     <div className="p-3 bg-[#202c33] rounded-2xl rounded-tl-sm border border-white/5 flex items-center gap-1.5">
                       <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                       <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                       <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                     </div>
                  </div>
                )}
             </div>
          </TabsContent>
          {/* Other Tabs omitted for brevity */}
        </Tabs>

        {/* Input Area */}
        <div className="absolute bottom-0 inset-x-0 p-4 bg-[#1e2a30] pb-8 pt-3 flex gap-3 items-center border-t border-white/5 z-20">
           <input 
             type="text" 
             value={msg}
             onChange={e => setMsg(e.target.value)}
             onKeyDown={e => e.key === 'Enter' && handleSend()}
             disabled={isTyping}
             placeholder="Type a reply..." 
             className="flex-1 text-[15px] bg-[#2a3942] text-white border-0 rounded-full px-5 py-2.5 outline-none placeholder:text-slate-500 disabled:opacity-50" 
           />
           <button onClick={handleSend} disabled={isTyping} className="w-10 h-10 rounded-full bg-[#00a884] flex items-center justify-center shrink-0 shadow-lg disabled:opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white ml-0.5"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
           </button>
        </div>
      </div>
    </div>
  )
}
