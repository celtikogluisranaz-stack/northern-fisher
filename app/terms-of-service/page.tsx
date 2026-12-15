import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'About Us', href: '/about' },
  { label: 'Shipping & Delivery', href: '/shipping-policy' },
  { label: 'Returns & Exchanges', href: '/returns-exchanges' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
]

const SECTIONS = [
  {
    id: '01',
    title: 'Agreement to Terms',
    content: 'Effective date: [DATE]. These Terms govern your use of the Northern Fishers website (northernfisher.com) and your purchases from Isranaz Celtikoglu, operating as Northern Fishers ("we", "us"), of 489 Kleinberg Summit Way, Kleinburg, Ontario L4H 4T5. By using the site or placing an order, you agree to these Terms and to our Privacy Policy, Shipping & Delivery policy, and Returns & Exchanges policy.',
  },
  {
    id: '02',
    title: 'Eligibility',
    content: 'You must be at least 18, or have a parent or guardian\'s permission, to place an order.',
  },
  {
    id: '03',
    title: 'Products and descriptions',
    content: 'We make reasonable efforts to describe our products accurately. Colours on screens may differ slightly from the actual product, and dimensions are approximate. Don\'t rely on photos or descriptions as a promise of performance in every ice or weather condition.',
  },
  {
    id: '04',
    title: 'Pricing and taxes',
    content: 'Prices are in Canadian dollars. Taxes, if any, are shown at checkout. If we discover a pricing or description error after you order, we may cancel the order and refund you in full, or ask whether you want to proceed at the corrected price.',
  },
  {
    id: '05',
    title: 'Placing an order',
    content: 'Placing an order is an offer to buy. We confirm receipt by email, but an order is accepted only when we ship it. We may refuse or cancel an order, with a full refund, for reasons such as an out-of-stock item, a pricing error, an undeliverable address, or suspected fraud.',
  },
  {
    id: '06',
    title: 'Payment',
    content: 'Payments are processed securely by Stripe. By paying, you confirm you are authorized to use the payment method. We do not store your full card details.',
  },
  {
    id: '07',
    title: 'Shipping, returns, and warranty',
    content: 'These are governed by the separate policies on our site, which are part of these Terms.',
  },
  {
    id: '08',
    title: 'Safety and intended use',
    content: 'Ice fishing carries serious risks, including thin or unstable ice, cold exposure, drowning, hypothermia, and equipment failure. Our products, including tip-up flags, are fishing accessories. They are not safety devices, flotation devices, or ice-thickness indicators. You are responsible for:\n\n• checking ice conditions and using proper safety gear\n• fishing with others where possible and following safety guidance\n• following the fishing regulations, licensing, and tip-up or line limits that apply where you fish\n• using the product only as intended and as described by us',
  },
  {
    id: '09',
    title: 'Website',
    content: 'We provide the website "as is" and do not guarantee it will be uninterrupted or error-free. This paragraph applies to the website only, not to the products you buy.',
  },
  {
    id: '10',
    title: 'Limitation of liability',
    content: 'To the fullest extent permitted by law, we are not liable for indirect or consequential losses (for example, a lost fishing trip or lost time) arising from your use of the site. Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under law, including liability for death or personal injury caused by our negligence, for fraud, or under the conditions and warranties implied by Ontario\'s Sale of Goods Act and consumer protection law, and nothing limits your statutory consumer rights.',
  },
  {
    id: '11',
    title: 'Misuse',
    content: 'You are responsible for losses caused by your misuse of the products or your breach of these Terms.',
  },
  {
    id: '12',
    title: 'Intellectual property',
    content: 'The Northern Fishers name, logo, photographs, text, and website design belong to us or our licensors. You may view and share the site for personal, non-commercial purposes, but may not copy, modify, or use our branding or content commercially without written permission.',
  },
  {
    id: '13',
    title: 'Acceptable use',
    content: 'You agree not to misuse the site, including by attempting unauthorized access, interfering with its operation, scraping it, or using it for unlawful purposes.',
  },
  {
    id: '14',
    title: 'Your feedback',
    content: 'Nothing in these Terms prevents you from posting an honest review of our products or contacting a consumer protection authority.',
  },
  {
    id: '15',
    title: 'Events beyond our control',
    content: 'We are not responsible for delays or failures caused by events beyond our reasonable control, such as severe weather, carrier disruptions, supply-chain issues, or technical outages. If such an event prevents us from fulfilling your order, you can cancel for a refund.',
  },
  {
    id: '16',
    title: 'Electronic communications',
    content: 'You agree that we may communicate with you about your order electronically, such as by email.',
  },
  {
    id: '17',
    title: 'Governing law',
    content: 'These Terms are governed by the laws of Ontario and the federal laws of Canada applicable there. Disputes may be brought in the courts of Ontario.',
  },
  {
    id: '18',
    title: 'General',
    content: 'If any part of these Terms is found unenforceable, the rest remains in effect. These Terms and our policies are the entire agreement between you and us about your purchases. We may update them, and changes apply to orders placed after the update. The effective date shows the current version.',
  },
  {
    id: '19',
    title: 'Contact',
    content: 'customer-service@northernfisher.com, (437) 429-6577, 489 Kleinberg Summit Way, Kleinburg, Ontario L4H 4T5.',
  },
]

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          Terms of Service
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          The fine print.
        </p>
      </div>

      {/* ── Main Content Layout ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-24">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0">
          <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/40 mb-6">
            Customer Care
          </h3>
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === '/terms-of-service'
              
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2.5 text-sm transition-all duration-200 border-l-2 ${
                    isActive
                      ? 'border-orange-500 bg-black/5 font-medium text-[#1a1a1a]'
                      : 'border-transparent text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:bg-black/5'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Right Content Area */}
        <div className="flex-1 max-w-2xl">
          <div className="space-y-12">
            {SECTIONS.map((section) => (
              <div key={section.id} className="grid grid-cols-1 sm:grid-cols-[50px_1fr] gap-4 sm:gap-8">
                
                {/* Section Number */}
                <div className="text-sm font-sans font-light text-[#1a1a1a]/40 pt-1">
                  {section.id}
                </div>
                
                {/* Section Content */}
                <div>
                  <h2 className="text-2xl font-sans font-medium text-[#1a1a1a] mb-3">
                    {section.title}
                  </h2>
                  <div className="text-[#1a1a1a]/70 font-light leading-relaxed text-sm sm:text-base space-y-4">
                    {section.content.split('\n\n').map((paragraph, i) => (
                      <p key={i} className="whitespace-pre-line">{paragraph}</p>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* "Need a hand?" Footer Box */}
          <div className="mt-20 bg-black/5 p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-medium text-[#1a1a1a] mb-1">Need a hand?</h3>
              <p className="text-sm text-[#1a1a1a]/60 font-light">
                Our team can help you understand the next steps for your order.
              </p>
            </div>
            <Link 
              href="/contact-us"
              className="inline-flex items-center text-sm font-medium text-[#1a1a1a] hover:text-orange-600 transition-colors underline underline-offset-4"
            >
              Contact customer care
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>

      </div>
    </main>
  )
}