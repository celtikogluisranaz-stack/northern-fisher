import { Camera, MessageCircle, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0B0E14] text-white/50 py-16 px-6 border-t border-white/5 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="md:col-span-2">
          <span className="font-sans font-black text-xl tracking-[0.15em] uppercase text-white">
            Northern Fishers
          </span>
          <p className="mt-4 max-w-xs font-light leading-relaxed">
            Precision hardwater equipment. Built in Canada for the serious ice angler.
          </p>
          <div className="flex gap-4 mt-8">
            {/* Instagram substitute */}
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 hover:text-white transition-colors" aria-label="Instagram">
              <Camera className="w-4 h-4" />
            </a>
            {/* Twitter / X substitute */}
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 hover:text-white transition-colors" aria-label="Twitter">
              <MessageCircle className="w-4 h-4" />
            </a>
            {/* Facebook substitute */}
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 hover:text-white transition-colors" aria-label="Facebook">
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-white font-bold tracking-widest uppercase mb-4 text-xs">Shop</h4>
          <ul className="space-y-3">
            <li><a href="#product" className="hover:text-white transition-colors">Tip-Up Rods</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-bold tracking-widest uppercase mb-4 text-xs">Support</h4>
          <ul className="space-y-3">
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} Northern Fishers. All rights reserved.</p>
        <p>Made in Canada 🇨🇦</p>
      </div>
    </footer>
  )
}