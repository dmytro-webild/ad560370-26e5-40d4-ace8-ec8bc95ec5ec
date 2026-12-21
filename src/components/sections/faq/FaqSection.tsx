import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

interface FaqItem {
  num: string
  q: string
  a: ReactNode
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FaqItem[] = [
    {
      num: '01',
      q: 'Is there a subscription?',
      a: 'No. Pay once, or split it into 12 or 24 monthly payments that stop after the last one. The website is yours. On a monthly plan, final files and full rights are handed over after your last payment.',
    },
    {
      num: '02',
      q: 'What if you are late?',
      a: (
        <span>
          If your website isn't ready for your review within 7 days of getting everything we need, you can take back 100% of what you paid. On Pro, this covers the website, not the app or video ads. See the{' '}
          <Link to="/agreement" className="text-[#0B6BCB] font-semibold underline hover:text-[#0957a5]">
            agreement
          </Link>{' '}
          for details.
        </span>
      ),
    },
    {
      num: '03',
      q: 'When do the 7 days start?',
      a: 'When we have your payment, signed agreement and content. They pause while we wait on you. App store review and domain changes are not counted.',
    },
    {
      num: '04',
      q: 'Do you use AI?',
      a: 'Yes, as a tool. A person reviews the work before launch.',
    },
    {
      num: '05',
      q: 'Can I see it before I pay?',
      a: "Yes. We build a free custom mockup of your website first. You owe nothing and no credit card is required.",
    },
    {
      num: '06',
      q: 'Do I pay for hosting?',
      a: 'Hosting and SSL are included for the first year.',
    },
  ]

  return (
    <section id="faq" data-section="faq" className="py-24 px-4 md:px-8 bg-[#F5FAFE] scroll-mt-28">
      <div className="max-w-4xl mx-auto">
        {/* Section Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] tracking-tight mb-12 text-center md:text-left scroll-mt-28">
          Questions people ask.
        </h2>

        {/* FAQ Accordion List */}
        <div className="flex flex-col divide-y divide-slate-200/80 border-y border-slate-200/80">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.num} className="py-6 transition-colors">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left gap-4 group min-h-[44px]"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#0B6BCB]/80">
                      {faq.num}
                    </span>
                    <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#0C2233] group-hover:text-[#0B6BCB] transition-colors">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-[#0B6BCB] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-4 pl-12 pr-6 text-base text-slate-700 font-medium leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
