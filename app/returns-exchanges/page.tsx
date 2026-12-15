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
    title: 'Our approach',
    content: "If your Northern Fishers gear isn't right, this page explains how to fix it.",
  },
  {
    id: '02',
    title: 'Return window',
    content: 'You may return an item within 30 days of the delivery date for a refund or exchange if it is unused, in its original condition and packaging, and has all its parts. Returned items showing signs of use, wear, damage, or modification may be refused or refunded only in part.',
  },
  {
    id: '03',
    title: 'How to start a return',
    content: 'Email customer-service@northernfisher.com with your order number, the email used at checkout, and your reason for returning.\n\nWe will reply within 2 business days with a return authorization number and the return address. Please don\'t send items back without this number, since we may not be able to match them to your order.\n\nPack the item securely, write the authorization number on the outside, and use a trackable shipping service. We recommend insuring the parcel.\n\nAfter we receive and inspect the item, we will email you to confirm your refund or exchange.',
  },
  {
    id: '04',
    title: 'Who pays return shipping',
    content: "If you're returning an item because you changed your mind or ordered the wrong item, you pay the return shipping cost. If the item arrived defective, damaged, or incorrect because of our error, we pay for the return and the replacement.",
  },
  {
    id: '05',
    title: 'Refunds',
    content: 'Approved refunds go back to your original payment method and usually appear within 5 to 10 business days, depending on your bank or card issuer.\n\nYou are refunded the price of the product and the taxes you paid on it. Original shipping charges are refunded only if the return is due to our error or a defective product.',
  },
  {
    id: '06',
    title: 'Exchanges',
    content: "An exchange means swapping for another unit of the same product, or a different available colour or size, subject to stock. If your preferred option isn't available, we will refund you instead.",
  },
  {
    id: '07',
    title: 'Defective or damaged items',
    content: 'Email us within 7 days of delivery with your order number and clear photos. We will replace the item or refund you, at our choice, and we pay for the return and replacement shipping.',
  },
  {
    id: '08',
    title: 'Limited warranty',
    content: 'Northern Fishers products are warrantied against defects in materials and workmanship for 12 months from the delivery date, under normal ice-fishing use. The warranty does not cover:\n\n• normal wear and tear, UV fading, or cosmetic changes from outdoor use\n• damage from misuse, accidents, extreme force, or modification\n• loss or theft\n• use for anything other than the product\'s intended purpose\n\nTo make a claim, email us with your order number and photos. We may ask you to send the item back for inspection. This warranty is in addition to, and does not replace, any rights you have under Ontario law, including the implied conditions and warranties under the Sale of Goods Act.',
  },
  {
    id: '09',
    title: 'Cancelling an order',
    content: 'You can cancel an order before it ships for a full refund. Email us as soon as possible.',
  },
  {
    id: '10',
    title: 'Chargebacks',
    content: 'Please contact us before disputing a charge with your bank. We resolve most problems within a few days, and disputes can take weeks and delay your refund.',
  },
  {
    id: '11',
    title: 'Your legal rights',
    content: 'Nothing in this policy limits your rights under Ontario or federal consumer-protection law.',
  },
]

export default function ReturnsExchangesPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          Returns &amp; Exchanges
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          A little guidance for your next steps.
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
              const isActive = item.href === '/returns-exchanges'
              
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