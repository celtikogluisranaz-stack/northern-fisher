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
    title: 'Overview',
    content: 'Effective date: [DATE]. This policy explains how Isranaz Celtikoglu, operating as Northern Fishers ("we", "us"), handles your personal information when you visit northernfisher.com or buy from us. We follow Canada\'s Personal Information Protection and Electronic Documents Act (PIPEDA), which applies to private-sector businesses in Ontario.',
  },
  {
    id: '02',
    title: 'Who is accountable',
    content: 'Isranaz Celtikoglu is responsible for the personal information we hold. Contact: customer-service@northernfisher.com, (437) 429-6577, 489 Kleinberg Summit Way, Kleinburg, Ontario L4H 4T5.',
  },
  {
    id: '03',
    title: 'What we collect',
    content: 'Order information: your name, email address, shipping address, and the items and amount of your order.\n\nPayment: payments are processed by Stripe on Stripe\'s checkout page. We do not receive or store your full card number or security code.\n\nCommunications: messages you send us by email or through a contact form, and our replies.\n\nTechnical information: basic data such as IP address, browser, device type, and pages visited, collected by our hosting and analytics tools to keep the site secure and understand how it\'s used.\n\nYour cart: your cart is saved in your browser (local storage) so it persists between visits. It stays on your device until you check out.\n\nWe do not knowingly collect personal information from anyone under 18. If you believe a minor has given us information, contact us and we will delete it.',
  },
  {
    id: '04',
    title: 'Why we collect it, and your consent',
    content: 'We use your information to: process and ship your order; send order confirmations and shipping updates; respond to questions, returns, and warranty claims; prevent fraud and keep our systems secure; meet tax and legal obligations; and improve our website. By placing an order or contacting us, you consent to these uses. You can withdraw consent at any time (see section 9), subject to legal and contractual limits. Withdrawing consent may mean we cannot complete an order.',
  },
  {
    id: '05',
    title: 'Marketing emails',
    content: 'Order confirmations and shipping updates are sent because you bought from us. We do not send marketing emails unless you separately opt in, and every marketing email will identify us and include an unsubscribe link, as Canada\'s anti-spam law (CASL) requires.',
  },
  {
    id: '06',
    title: 'Who we share it with',
    content: 'We do not sell your personal information. We share it only with service providers who help us run the business, and only as needed:\n\n• Stripe, to process payments\n• Resend, to send order emails\n• Neon, our database provider, which stores order records\n• Vercel, which hosts our website and may provide analytics and file storage\n• Canada Post, to deliver your order\n• our accountant, lawyer, or insurer, when needed\n• authorities, when required by law, a court order, or to protect our rights\n\nIf the business is sold or reorganized, your information may be transferred to the new owner under the same protections.',
  },
  {
    id: '07',
    title: 'Where it\'s stored',
    content: 'Our providers may store or process information in Canada or the United States, where it may be accessible to courts and authorities under local law. We restrict providers to using it only for the services they provide to us.',
  },
  {
    id: '08',
    title: 'How long we keep it',
    content: 'We keep order records for 6 years, because Canadian tax law requires businesses to keep financial records for that period. Other information, such as emails and contact-form messages, is kept only as long as needed for the purposes above, then deleted or anonymized.',
  },
  {
    id: '09',
    title: 'How we protect it',
    content: 'We use reasonable safeguards, including encrypted connections (HTTPS), restricted administrative access to our order system, and reputable providers. No system is completely secure. If a breach creates a real risk of significant harm to you, we will notify you and the Privacy Commissioner as the law requires, and we keep records of breaches.',
  },
  {
    id: '10',
    title: 'Your rights',
    content: 'You may:\n\n• ask what personal information we hold about you and how it has been used\n• ask us to correct inaccurate information\n• withdraw consent or ask us to delete your information (subject to our legal retention duties)\n• challenge our compliance with this policy\n\nEmail customer-service@northernfisher.com. We may need to verify your identity. We will respond within 30 days, and if we refuse a request we will explain why.',
  },
  {
    id: '11',
    title: 'Complaints',
    content: 'If we haven\'t resolved your concern, you can contact the Office of the Privacy Commissioner of Canada at priv.gc.ca.',
  },
  {
    id: '12',
    title: 'Cookies and similar technologies',
    content: 'Our site uses essential browser storage (your cart) and may use privacy-friendly analytics. If we add advertising or marketing cookies later, we will update this policy and ask for your consent first.',
  },
  {
    id: '13',
    title: 'Third-party links',
    content: 'Our site may link to other sites (for example, social media). We are not responsible for their privacy practices.',
  },
  {
    id: '14',
    title: 'Customers outside Ontario',
    content: 'If you live in Québec, British Columbia, or Alberta, you may have additional rights under your province\'s privacy law. Contact us to exercise them.',
  },
  {
    id: '15',
    title: 'Changes',
    content: 'We may update this policy. The effective date shows the latest version, and material changes will be posted here.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans pt-32 pb-24">
      
      {/* ── Page Header ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-16">
        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-xl">
          How we handle your data.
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
              const isActive = item.href === '/privacy-policy'
              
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