import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      num: '01',
      q: 'Can I see it before I pay?',
      a: "Yes. We make a free mockup of your website first. It needs no card and you owe nothing if you don't like it.",
    },
    {
      num: '02',
      q: 'Is there a subscription?',
      a: 'No. You pay once, or over 12 months. Your website, app and video ads are yours.',
    },
    {
      num: '03',
      q: 'What if you are late?',
      a: 'You can take 100% of your money back.',
    },
    {
      num: '04',
      q: 'When do the 7 days start?',
      a: 'When we receive your logo, photos and business details.',
    },
    {
      num: '05',
      q: 'Do I pay for hosting?',
      a: 'Hosting and SSL are included for the first year.',
    },
    {
      num: '06',
      q: 'Do you use AI?',
      a: 'We use AI tools to draft and build faster, and a person reviews and customizes everything.',
    },
  ]

  return (
    <section id="faq" data-section="faq" className="py-24 px-4 md:px-8 bg-[#F5FAFE]">
      <div className="max-w-4xl mx-auto">
        {/* Section Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] tracking-tight mb-12 text-center md:text-left">
          Questionspeopleask.
        </h2>

        {/* FAQ Accordion List */}
        <div className="flex flex-col divide-y divide-slate-200/80 border-y border-slate-200/80">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.num} className="py-6 transition-colors">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left gap-4 group"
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
