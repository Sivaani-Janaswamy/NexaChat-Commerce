import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#232F3E] text-white pt-12 pb-8 mt-auto text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-b border-slate-600 pb-12">
          
          <div>
            <h4 className="font-extrabold mb-4 text-base tracking-tight">Get to Know Us</h4>
            <ul className="space-y-3 text-slate-300 font-medium tracking-wide">
              <li><Link href="#" className="hover:underline">Careers</Link></li>
              <li><Link href="#" className="hover:underline">Blog</Link></li>
              <li><Link href="#" className="hover:underline">About NexaBuy</Link></li>
              <li><Link href="#" className="hover:underline">Investor Relations</Link></li>
              <li><Link href="#" className="hover:underline">NexaBuy Devices</Link></li>
              <li><Link href="#" className="hover:underline">NexaBuy Science</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-extrabold mb-4 text-base tracking-tight">Make Money with Us</h4>
            <ul className="space-y-3 text-slate-300 font-medium tracking-wide">
              <li><Link href="#" className="hover:underline">Sell products on NexaBuy</Link></li>
              <li><Link href="#" className="hover:underline">Sell on NexaBuy Business</Link></li>
              <li><Link href="#" className="hover:underline">Sell apps on NexaBuy</Link></li>
              <li><Link href="#" className="hover:underline">Become an Affiliate</Link></li>
              <li><Link href="#" className="hover:underline">Host an NexaBuy Hub</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-extrabold mb-4 text-base tracking-tight">NexaBuy Payment Products</h4>
            <ul className="space-y-3 text-slate-300 font-medium tracking-wide">
              <li><Link href="#" className="hover:underline">NexaBuy Business Card</Link></li>
              <li><Link href="#" className="hover:underline">Shop with Points</Link></li>
              <li><Link href="#" className="hover:underline">Reload Your Balance</Link></li>
              <li><Link href="#" className="hover:underline">NexaBuy Currency Converter</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-extrabold mb-4 text-base tracking-tight">Let Us Help You</h4>
            <ul className="space-y-3 text-slate-300 font-medium tracking-wide">
              <li><Link href="#" className="hover:underline">NexaBuy and COVID-19</Link></li>
              <li><Link href="#" className="hover:underline">Your Account</Link></li>
              <li><Link href="#" className="hover:underline">Your Orders</Link></li>
              <li><Link href="#" className="hover:underline">Shipping Rates & Policies</Link></li>
              <li><Link href="#" className="hover:underline">Returns & Replacements</Link></li>
              <li><Link href="#" className="hover:underline">Manage Your Content and Devices</Link></li>
              <li><Link href="#" className="hover:underline">NexaBuy Assistant</Link></li>
              <li><Link href="#" className="hover:underline">Help</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="flex flex-col items-center justify-center space-y-4">
           <div className="flex items-center text-2xl font-extrabold tracking-tighter">
              Nexa<span className="text-blue-400">Buy</span>
           </div>
           <ul className="flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-medium">
              <li><Link href="#" className="hover:underline">Conditions of Use</Link></li>
              <li><Link href="#" className="hover:underline">Privacy Notice</Link></li>
              <li><Link href="#" className="hover:underline">Consumer Health Data Privacy Disclosure</Link></li>
              <li><Link href="#" className="hover:underline">Your Ads Privacy Choices</Link></li>
           </ul>
           <p className="text-xs text-slate-500">&copy; 1996-2026, NexaBuy.com, Inc. or its affiliates</p>
        </div>
      </div>
    </footer>
  )
}
