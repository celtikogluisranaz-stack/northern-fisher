import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'

// 1. Define your content data
const SUPPORT_PAGES = {
  'about': {
    title: 'About Us',
    subtitle: 'Precision hardwater equipment.',
    sections: [
      { id: '01', title: 'Our Story', content: 'Northern Fishers was born on the frozen lakes of Ontario. Frustrated by unreliable tip-ups that froze or failed in the cold, we set out to engineer a better solution for the serious ice angler.' },
      { id: '02', title: 'Our Mission', content: 'We believe that ice fishing shouldn\'t require you to sacrifice warmth for performance. Our flagship tip-up flags are designed to set the hook flawlessly while you keep your hands warm.' },
      { id: '03', title: 'Built in Canada', content: 'Every product is proudly designed and tested in Canada, built to withstand the harshest hardwater conditions the north has to offer.' },
    ],
  },
  'contact-us': {
    title: 'Contact Us',
    subtitle: 'We are here to help.',
    sections: [
      { id: '01', title: 'Email Support', content: 'Reach out to our team at support@northernfishers.com. We aim to respond to all inquiries within 24 hours.' },
      { id: '02', title: 'Phone Support', content: 'Call us at 1-800-555-0199. Our lines are open Monday to Friday, 9am to 5pm EST.' },
      { id: '03', title: 'Mailing Address', content: 'Northern Fishers HQ, 123 Ice Road, Toronto, ON, Canada.' },
    ],
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    subtitle: 'A little guidance for your next steps.',
    sections: [
      { id: '01', title: 'Processing Time', content: 'All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.' },
      { id: '02', title: 'Shipping Rates', content: 'We offer free standard shipping on all orders over $50 CAD within Canada and the US.' },
      { id: '03', title: 'Delivery Estimates', content: 'Standard shipping takes 3-5 business days. Expedited options are available at checkout.' },
    ],
  },
  'returns-exchanges': {
    title: 'Returns & Exchanges',
    subtitle: 'A little guidance for your next steps.',
    sections: [
      { id: '01', title: 'Return Eligibility', content: 'Contact customer care to discuss whether your item is eligible for a return. Have your order number and item name ready. Items must be unused and in original packaging.' },
      { id: '02', title: 'Requesting a Return', content: 'Contact customer care with your order number and the item you would like to return. Keep any relevant photos ready to help explain your request.' },
      { id: '03', title: 'Item Condition', content: 'Share details about the item\'s condition and packaging with customer care. Our team can explain the next steps for your order.' },
      { id: '04', title: 'Refund Updates', content: 'For an update on a return or refund request, contact customer care with your order number and any earlier correspondence.' },
      { id: '05', title: 'Exchanges', content: 'If you would like a different item or colour, contact customer care to discuss an exchange request.' },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'How we handle your data.',
    sections: [
      { id: '01', title: 'Information We Collect', content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact customer support.' },
      { id: '02', title: 'How We Use Information', content: 'We use the information we collect to process transactions, send order confirmations, and improve our products and services.' },
      { id: '03', title: 'Data Security', content: 'We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access.' },
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    subtitle: 'The fine print.',
    sections: [
      { id: '01', title: 'Overview', content: 'This website is operated by Northern Fishers. Throughout the site, the terms “we”, “us” and “our” refer to Northern Fishers.' },
      { id: '02', title: 'Online Store Terms', content: 'By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence.' },
      { id: '03', title: 'Modifications to the Service', content: 'We reserve the right to modify or discontinue the Service without notice at any time. Prices for our products are subject to change without notice.' },
    ],
  },
}

// 2. The Navigation Sidebar Data (Added About at the top)
const NAV_ITEMS = [
  { label: 'About Us', href: '/support/about' },
  { label: 'Shipping & Delivery', href: '/support/shipping-policy' },
  { label: 'Returns & Exchanges', href: '/support/returns-exchanges' },
  { label: 'Contact Us', href: '/support/contact-us' },
  { label: 'Privacy Policy', href: '/support/privacy-policy' },
  { label: 'Terms of Service', href: '/support/terms-of-service' },
]

export default async function SupportPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const pageData = SUPPORT_PAGES[slug as keyof typeof SUPPORT_PAGES]

  if (!pageData) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          {pageData.title}
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          {pageData.subtitle}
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
              const isActive = `/support/${slug}` === item.href
              
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2.5 text-sm transition-all duration-200 border-l-2 ${
                    isActive
                      ? 'border-orange-500 bg-black/5 font-medium text-[#1a1a1a]' // Active state matches reference (bold, background tint)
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
            {pageData.sections.map((section) => (
              <div key={section.id} className="grid grid-cols-1 sm:grid-cols-[50px_1fr] gap-4 sm:gap-8">
                
                {/* Section Number (e.g., 01, 02) */}
                <div className="text-sm font-sans font-light text-[#1a1a1a]/40 pt-1">
                  {section.id}
                </div>
                
                {/* Section Content */}
                <div>
                  <h2 className="text-2xl font-sans font-medium text-[#1a1a1a] mb-3">
                    {section.title}
                  </h2>
                  <p className="text-[#1a1a1a]/70 font-light leading-relaxed text-sm sm:text-base">
                    {section.content}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* "Need a hand?" Footer Box (Matching the reference) */}
          <div className="mt-20 bg-black/5 p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-medium text-[#1a1a1a] mb-1">Need a hand?</h3>
              <p className="text-sm text-[#1a1a1a]/60 font-light">
                Our team can help you understand the next steps for your order.
              </p>
            </div>
            <Link 
              href="/support/contact-us"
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