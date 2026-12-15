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
    title: 'Where we ship',
    content: 'Northern Fishers ships to addresses in Canada and the United States. We do not currently ship to other countries.',
  },
  {
    id: '02',
    title: 'Processing time',
    content: 'Orders are processed within 1 to 3 business days (Monday to Friday, excluding statutory holidays) after payment is confirmed. Ice fishing is seasonal, so from November through January processing can take up to 5 business days. We will post a notice on our site when that applies.',
  },
  {
    id: '03',
    title: 'Carriers and shipping cost',
    content: 'We ship with Canada Post. Shipping charges, if any, are shown as a separate line at checkout before you pay. All prices are in Canadian dollars (CAD).',
  },
  {
    id: '04',
    title: 'Delivery estimates',
    content: 'After shipment, typical delivery is 3 to 7 business days within Canada and 5 to 12 business days to the United States. These are estimates, not guarantees. Winter weather, carrier delays, holidays, and rural or remote delivery areas can add time.',
  },
  {
    id: '05',
    title: 'Taxes',
    content: 'Applicable GST/HST is calculated at checkout based on your delivery address (for Ontario deliveries, 13% HST) and shown on your order confirmation. Our GST/HST number is [NUMBER].',
  },
  {
    id: '06',
    title: 'U.S. orders: customs, duties and fees',
    content: 'Orders shipped to the U.S. may be subject to import duties, taxes, or carrier brokerage fees charged by the destination country or carrier. These are not included in our prices or shipping charges and are the recipient\'s responsibility. We do not control their amount.',
  },
  {
    id: '07',
    title: 'Tracking',
    content: 'When your order ships, we will email you a tracking number so you can follow it on Canada Post\'s website.',
  },
  {
    id: '08',
    title: 'Address accuracy',
    content: 'Please check your shipping address carefully at checkout. We ship to the address you provide. If a package is returned to us because the address was wrong or incomplete, or because it was not collected, we will contact you. Re-sending it will require you to pay the shipping cost again.',
  },
  {
    id: '09',
    title: 'Changes and cancellations before shipping',
    content: 'Email customer-service@northernfisher.com with your order number as soon as possible. We can change an address or cancel only if your order has not yet shipped. If we cancel, we refund you in full.',
  },
  {
    id: '10',
    title: 'Lost, delayed, or damaged packages',
    content: 'Lost: if tracking shows no movement for 10 business days within Canada or 20 business days to the U.S., contact us. We will open a claim with the carrier and send a replacement or refund your order.\n\nDamaged: email us within 7 days of delivery with your order number and photos of the product and packaging. We will send a replacement or refund your order.\n\nWe are responsible for the order until it is delivered to the address you provided.',
  },
  {
    id: '11',
    title: 'Out-of-stock items',
    content: 'If an item you ordered becomes unavailable, we will tell you promptly and offer a full refund or a wait for restock, your choice.',
  },
  {
    id: '12',
    title: 'Questions',
    content: 'customer-service@northernfisher.com or (437) 429-6577.',
  },
]

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          Shipping &amp; Delivery
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          Everything you need to know about how we get your gear to the ice.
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
              const isActive = item.href === '/support/shipping-policy'
              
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
                      <p key={i}>{paragraph}</p>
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