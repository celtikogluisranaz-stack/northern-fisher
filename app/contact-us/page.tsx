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
    title: 'Northern Fishers',
    content: 'Isranaz Celtikoglu, operating as Northern Fishers\n489 Kleinberg Summit Way, Kleinburg, Ontario L4H 4T5, Canada',
  },
  {
    id: '02',
    title: 'Get in touch',
    content: 'Email: customer-service@northernfisher.com\nPhone: (437) 429-6577\nHours: Monday to Friday, 9 am to 5 pm Eastern Time. We aim to reply within 1 to 2 business days. During our busy season (November to January), it may take up to 3 business days.',
  },
  {
    id: '03',
    title: 'To help us help you faster',
    content: 'Please include:\n\n• your order number (shown in your confirmation email) and the email used at checkout\n• a short description of the issue\n• photos if the item arrived damaged or defective',
  },
  {
    id: '04',
    title: 'Returns',
    content: "Please email us first and wait for a return authorization number. Don't mail items to the address above without it.",
  },
  {
    id: '05',
    title: 'Privacy requests',
    content: 'To access or correct your personal information, or to ask a privacy question, email customer-service@northernfisher.com with "Privacy" in the subject line (see our Privacy Policy).',
  },
  {
    id: '06',
    title: 'Media and wholesale inquiries',
    content: 'customer-service@northernfisher.com',
  },
]

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          Contact Us
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          We are here to help.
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
              const isActive = item.href === '/contact-us'
              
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
                    {section.content.split('\n').map((line, i) => (
                      <p key={i} className="whitespace-pre-line">{line}</p>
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