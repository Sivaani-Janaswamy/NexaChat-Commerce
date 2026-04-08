import StorefrontHeader from "./StorefrontHeader"
import Footer from "./Footer"

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col relative pb-0">
       <StorefrontHeader />
       {children}
       <Footer />
    </div>
  )
}
