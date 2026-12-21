import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import GrassHillHero from '../../GrassHillHero'

export default function HeroGrassSection() {
  const [payMonthly, setPayMonthly] = useState(false)

  return (
    <section id="pricing" data-section="hero-grass" className="relative min-h-screen pt-28 pb-16 px-4 md:px-8 overflow-hidden flex flex-col items-center">
      {/* 3D Grass Hill Background */}
      <GrassHillHero />

      {/* Hero Content Wrapper */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Main H1 Headline */}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#0C2233] tracking-tight max-w-3xl mb-4 leading-tight">
          Casey Consolidated Media
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-[#0C2233]/90 font-medium max-w-2xl mb-8 leading-relaxed">
          We build your website, your app and your video ads. See yours free before you pay, ready in 7 days.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <Link
            to="/book"
            className="bg-[#0B6BCB] text-white font-semibold text-base px-7 py-3 rounded-full hover:bg-[#0957a5] transition-all shadow-md hover:shadow-lg"
          >
            Book a free call
          </Link>
          <Link
            to="/start"
            className="bg-white text-[#0C2233] font-semibold text-base px-7 py-3 rounded-full hover:bg-slate-50 transition-all shadow-md hover:shadow-lg border border-slate-200"
          >
            Get my free mockup
          </Link>
        </div>

        {/* Pay once / 12 months toggle switch */}
        <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-slate-200/90 shadow-sm flex items-center gap-2 mb-10">
          <button
            onClick={() => setPayMonthly(false)}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${
              !payMonthly
                ? 'bg-[#0B6BCB] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0C2233]'
            }`}
          >
            Pay once
          </button>
          <button
            onClick={() => setPayMonthly(true)}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${
              payMonthly
                ? 'bg-[#0B6BCB] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0C2233]'
            }`}
          >
            12 months
          </button>
        </div>

        {/* Pricing Cards Grid (Launch & Pro) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl text-left">
          {/* LAUNCH Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-shadow">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] tracking-tight mb-2">
                LAUNCH
              </h3>
              <p className="text-sm text-slate-600 font-medium mb-6">
                For a business that needs to look right and be found.
              </p>

              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-4xl text-[#0C2233]">
                  {payMonthly ? '$199' : '$1,999'}
                </span>
                <span className="text-sm text-slate-500 font-medium">
                  {payMonthly ? '/mo for 12 months ($2,388 total)' : 'once'}
                </span>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-[#0C2233]/90 font-medium">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Custom fast website, up to 5 pages</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Mobile app version for every phone</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>One promotional video ad</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Ready in 7 days</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>100% money back if we are late</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Reviewed by a person before launch</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Consultation call with Zach</span>
                </li>
              </ul>
            </div>

            <Link
              to="/book"
              className="w-full bg-[#0B6BCB] text-white text-center font-semibold text-base py-3.5 rounded-full hover:bg-[#0957a5] transition-colors shadow-sm block"
            >
              Book a Launch call
            </Link>
          </div>

          {/* PRO Card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-shadow">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] tracking-tight mb-2">
                PRO
              </h3>
              <p className="text-sm text-slate-600 font-medium mb-6">
                For a business that wants to stand out and sell everywhere.
              </p>

              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-4xl text-[#0C2233]">
                  {payMonthly ? '$349' : '$3,499'}
                </span>
                <span className="text-sm text-slate-500 font-medium">
                  {payMonthly ? '/mo for 12 months ($4,188 total)' : 'once'}
                </span>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-[#0C2233]/90 font-medium">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Custom website with 3D and motion, up to 10 pages</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Native iPhone and Android apps</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>12 new video ads a month for 3 months</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Ready in 7 days</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>100% money back if we are late</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Reviewed by a person before launch</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Strategy session with Zach</span>
                </li>
              </ul>
            </div>

            <Link
              to="/book30"
              className="w-full bg-[#1E7F3E] text-white text-center font-semibold text-base py-3.5 rounded-full hover:bg-[#186832] transition-colors shadow-sm block"
            >
              Book a Pro call
            </Link>
          </div>
        </div>

        {/* Agreement Pill Banner */}
        <div className="mt-8 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200/80 shadow-sm text-xs sm:text-sm text-slate-600 font-medium">
          You own your website. Hosting and SSL are included for the first year.{' '}
          <Link to="/agreement" className="text-[#0B6BCB] font-semibold underline hover:text-[#0957a5]">
            Read the full agreement.
          </Link>
        </div>
      </div>
    </section>
  )
}
