import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { triggerCartRecovery, getAnalytics } from "../actions"
import { clearMessages } from "../actions/messageActions"
import PhoneSimulator from "./PhoneSimulator"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export default async function Home() {
  const analytics = await getAnalytics()
  const messages = await prisma.messageLog.findMany({
    orderBy: { createdAt: 'asc' },
    take: 20
  })

  // Fetch the mock user to display their generated Persona
  const user = await prisma.user.findFirst()

  // Group messages by channel
  const waMessages = messages.filter(m => m.channel === "WHATSAPP")
  
  return (
    <div className="flex h-[100dvh] bg-[#0A0A0B] text-slate-100 overflow-hidden font-sans relative selection:bg-purple-500/30">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      
      {/* LEFT: E-commerce Mock Store Admin */}
      <div className="flex-1 overflow-y-auto p-12 z-10 flex flex-col border-r border-white/5 relative">
        <header className="mb-14 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">Nexa<span className="text-purple-500">Chat</span> Admin</h1>
            <p className="text-slate-400 mt-3 text-lg font-light tracking-wide">Command center for intelligent business messaging.</p>
          </div>
          <Badge className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-4 py-1.5 text-sm font-medium tracking-wide">✨ Live MVP</Badge>
        </header>

        {/* Analytics Matrix */}
        <div className="grid grid-cols-3 gap-6 mb-10 max-w-3xl">
           <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 shadow-lg">
              <p className="text-slate-400 text-sm font-medium tracking-wide">Outbound AI volume</p>
              <h4 className="text-4xl font-extrabold text-white mt-2">{analytics.sent}</h4>
           </div>
           <div className="bg-purple-900/10 border border-purple-500/30 rounded-2xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-purple-500/20 blur-2xl rounded-full pointer-events-none" />
              <p className="text-purple-300 text-sm font-medium tracking-wide relative z-10">Carts Recovered</p>
              <h4 className="text-4xl font-extrabold text-white mt-2 relative z-10">{analytics.recovered}</h4>
           </div>
           <div className="bg-blue-900/10 border border-blue-500/30 rounded-2xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full pointer-events-none" />
              <p className="text-blue-300 text-sm font-medium tracking-wide relative z-10">Fatigue Blocker</p>
              <h4 className="text-4xl font-extrabold text-white mt-2 relative z-10">{analytics.fatigueSaved}</h4>
           </div>
        </div>

        <section className="space-y-6 flex-1 max-w-3xl">
          <Card className="bg-white/[0.03] border-white/10 shadow-2xl backdrop-blur-xl rounded-2xl overflow-hidden relative">
            {/* Soft inner glow on card top */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <CardHeader className="pb-5 border-b border-white/5 bg-white/[0.01]">
              <CardTitle className="text-xl text-white flex items-center gap-3 font-semibold tracking-wide">
                 <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                 </div>
                 Event Triggers
              </CardTitle>
              <CardDescription className="text-slate-400 mt-2 text-[15px]">Simulate real-time commerce scenarios to trigger AI messaging.</CardDescription>
            </CardHeader>
            
            <CardContent className="pt-8 space-y-6">
              {/* Trigger 1 */}
              <div className="group flex items-center justify-between p-6 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/30 transition-all duration-300 shadow-sm hover:shadow-purple-500/10 hover:-translate-y-0.5">
                <div className="pr-6">
                  <div className="flex items-center gap-3">
                     <h3 className="font-semibold text-slate-100 text-lg">Cart Abandonment</h3>
                     <Badge variant="outline" className="text-xs font-bold leading-none py-1 bg-red-500/10 text-red-400 border-red-500/20">High Priority</Badge>
                  </div>
                  <p className="text-[15px] text-slate-400 mt-2">User drops "Neon Cyber Sneakers" from cart. Triggers loyalty-aware gamified recovery ping.</p>
                </div>
                <form action={triggerCartRecovery}>
                   <Button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white rounded-full px-7 py-6 text-md font-medium shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all group-hover:scale-105 active:scale-95 shrink-0">
                      Trigger Event
                   </Button>
                </form>
              </div>

              {/* Persona Display */}
              <div className="p-5 rounded-xl bg-purple-900/10 border border-purple-500/20 font-mono text-[13px] text-purple-200">
                 <div className="flex items-center gap-2 mb-2 font-semibold text-purple-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                    Live AI Customer Profile (Alex)
                 </div>
                 {user?.persona ? (
                    <pre className="whitespace-pre-wrap">{JSON.stringify(JSON.parse(user.persona as string), null, 2)}</pre>
                 ) : (
                    <span className="opacity-50">No persona extracted yet... Talk to the chatbot on the Storefront to generate tone.</span>
                 )}
              </div>

              {/* Trigger 2 */}
              <div className="flex items-center justify-between p-6 rounded-xl bg-black/30 border border-white/5 opacity-50">
                <div className="pr-6">
                  <h3 className="font-semibold text-slate-300 text-lg">New Product Drop</h3>
                  <p className="text-[15px] text-slate-500 mt-2">Broadcast VIP early access to top segments on Instagram/WhatsApp.</p>
                </div>
                <Button variant="outline" className="border-white/10 text-slate-400 bg-white/5 rounded-full px-7 py-6 font-medium shrink-0" disabled>Coming Day 2</Button>
              </div>
            </CardContent>
          </Card>
        </section>
        
        <div className="mt-8 pt-8 flex items-center gap-4">
           <form action={clearMessages}>
              <Button variant="ghost" type="submit" className="text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                Clear All Logs
              </Button>
           </form>
        </div>
      </div>

      {/* RIGHT: Omnichannel Screen Mockup */}
      <div className="w-[600px] z-10 flex flex-col justify-center items-center relative overflow-hidden flex-shrink-0 bg-black/20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[700px] bg-gradient-to-tr from-purple-500/30 to-blue-500/30 blur-[100px] rounded-full z-0 pointer-events-none" />
        <PhoneSimulator initialMessages={waMessages} />
      </div>
    </div>
  )
}
