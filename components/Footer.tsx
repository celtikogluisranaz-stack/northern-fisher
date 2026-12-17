import Link from 'next/link'

// Custom SVG Icons for Brand accuracy
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
  </svg>
)

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-[#212530] text-[#cbcbcc] py-16 px-6 border-t border-[#cbcbcc]/10 text-sm font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="md:col-span-2">
          <span className="font-sans font-black text-xl tracking-[0.15em] uppercase text-[#cbcbcc]">
            Northern Fishers
          </span>
          <p className="mt-4 max-w-xs font-light leading-relaxed text-[#cbcbcc]/70">
            Precision hardwater equipment. Built in Canada for the serious ice angler.
          </p>
          
          {/* Social Icons */}
          <div className="flex gap-3 mt-8">
            <a 
              href="https://instagram.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#cbcbcc]/10 rounded-full text-[#cbcbcc]/70 hover:bg-orange-500 hover:text-white transition-all duration-300" 
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a 
              href="https://tiktok.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#cbcbcc]/10 rounded-full text-[#cbcbcc]/70 hover:bg-orange-500 hover:text-white transition-all duration-300" 
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#cbcbcc]/10 rounded-full text-[#cbcbcc]/70 hover:bg-orange-500 hover:text-white transition-all duration-300" 
              aria-label="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Explore / Company */}
        <div>
          <h4 className="text-[#cbcbcc] font-bold tracking-widest uppercase mb-4 text-xs">Company</h4>
          <ul className="space-y-3 text-[#cbcbcc]/70">
            <li><Link href="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
            <li><Link href="/#product" className="hover:text-orange-500 transition-colors">Shop the Flag</Link></li>
            <li><Link href="/contact-us" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-[#cbcbcc] font-bold tracking-widest uppercase mb-4 text-xs">Support</h4>
          <ul className="space-y-3 text-[#cbcbcc]/70">
            <li><Link href="/shipping-policy" className="hover:text-orange-500 transition-colors">Shipping & Delivery</Link></li>
            <li><Link href="/returns-exchanges" className="hover:text-orange-500 transition-colors">Returns & Exchanges</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#cbcbcc]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#cbcbcc]/50">
        <p>&copy; {new Date().getFullYear()} Northern Fishers. All rights reserved.</p>
        <p>Made in Canada 🇨🇦</p>
      </div>
    </footer>
  )
}