import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import GrassHillHero from '../../GrassHillHero'

export default function HeroGrassSection() {
  const [payOption, setPayOption] = useState<'once' | '12' | '24'>('once')

  return (
    <section id="pricing" data-section="hero-grass" className="relative min-h-screen pt-28 pb-16 px-4 md:px-8 overflow-hidden flex flex-col items-center scroll-mt-28">
      {/* 3D Grass Hill Background */}
      <GrassHillHero />

      {/* Hero Content Wrapper */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Main H1 Headline - Only H1 on home page */}
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0C2233] tracking-tight max-w-3xl mb-4 leading-tight">
          Your new website, ready for your review in 7 days.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-[#0C2233]/90 font-medium max-w-2xl mb-8 leading-relaxed">
          We build your website, your app and your video ads. See a free mockup before you pay.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
          <Link
            to="/book"
            className="bg-[#0B6BCB] text-white font-semibold text-base px-7 py-3 rounded-full hover:bg-[#0957a5] transition-all shadow-md hover:shadow-lg min-h-[44px] flex items-center justify-center"
          >
            Book a free call
          </Link>
          <Link
            to="/start"
            className="bg-white text-[#0C2233] font-semibold text-base px-7 py-3 rounded-full hover:bg-slate-50 transition-all shadow-md hover:shadow-lg border border-slate-200 min-h-[44px] flex items-center justify-center"
          >
            Get my free mockup
          </Link>
        </div>

        {/* Small line under the buttons */}
        <p className="text-sm text-[#0C2233]/80 font-medium max-w-2xl mb-10 leading-normal">
          The 7 days start when we have your payment, signed agreement and content, and pause while we wait on you. App store review and domain changes are not counted.
        </p>

        {/* Pay once / 12 months / 24 months toggle switch */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
          <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-slate-200/90 shadow-sm flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPayOption('once')}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all min-h-[44px] flex items-center justify-center ${
                payOption === 'once'
                  ? 'bg-[#0B6BCB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0C2233]'
              }`}
            >
              Pay once
            </button>
            <button
              type="button"
              onClick={() => setPayOption('12')}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all min-h-[44px] flex items-center justify-center ${
                payOption === '12'
                  ? 'bg-[#0B6BCB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0C2233]'
              }`}
            >
              12 months
            </button>
            <button
              type="button"
              onClick={() => setPayOption('24')}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all min-h-[44px] flex items-center justify-center ${
                payOption === '24'
                  ? 'bg-[#0B6BCB] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0C2233]'
              }`}
            >
              24 months
            </button>
          </div>
          {payOption === '24' && (
            <span className="text-xs sm:text-sm font-medium text-slate-700 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/90 shadow-sm">
              Hosting is included for the first year.
            </span>
          )}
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

              <div className="mb-6 flex flex-col">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233]">
                  {payOption === 'once' && '$1,999'}
                  {payOption === '12' && '$2,004 total'}
                  {payOption === '24' && '$2,016 total'}
                </span>
                <span className="text-sm text-slate-500 font-medium mt-1">
                  {payOption === 'once' && 'paid once'}
                  {payOption === '12' && 'paid as 12 payments of $167'}
                  {payOption === '24' && 'paid as 24 payments of $84'}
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
                  <span>Ready for your review in 7 days</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>100% money back if your website is late</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>A person reviews the work before launch</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Consultation call with Zach</span>
                </li>
              </ul>
            </div>

            <Link
              to="/book"
              className="w-full bg-[#0B6BCB] text-white text-center font-semibold text-base py-3.5 rounded-full hover:bg-[#0957a5] transition-colors shadow-sm block min-h-[44px] flex items-center justify-center"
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

              <div className="mb-6 flex flex-col">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233]">
                  {payOption === 'once' && '$3,499'}
                  {payOption === '12' && '$3,504 total'}
                  {payOption === '24' && '$3,504 total'}
                </span>
                <span className="text-sm text-slate-500 font-medium mt-1">
                  {payOption === 'once' && 'paid once'}
                  {payOption === '12' && 'paid as 12 payments of $292'}
                  {payOption === '24' && 'paid as 24 payments of $146'}
                </span>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-[#0C2233]/90 font-medium">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Custom website with 3D and motion, up to 10 pages</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <div>
                    <div>Native iPhone and Android apps</div>
                    <div className="text-sm text-slate-500 font-normal mt-0.5">
                      Ready to submit to the app stores. Apple and Google decide when it goes live.
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>12 new video ads a month for 3 months</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Website in 7 days, guaranteed</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>100% money back if your website is late. On Pro, this covers the website, not the app or video ads.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>A person reviews the work before launch</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0 mt-0.5" />
                  <span>Strategy session with Zach</span>
                </li>
              </ul>
            </div>

            <Link
              to="/book30"
              className="w-full bg-[#1E7F3E] text-white text-center font-semibold text-base py-3.5 rounded-full hover:bg-[#186832] transition-colors shadow-sm block min-h-[44px] flex items-center justify-center"
            >
              Book a Pro call
            </Link>
          </div>
        </div>

        {/* Text Under Both Cards */}
        <div className="mt-10 bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-sm text-slate-700 font-medium text-left max-w-4xl flex flex-col gap-3 leading-relaxed">
          <p>
            The website is yours. On a monthly plan, final files and full rights are handed over after your last payment. Hosting and SSL are included for the first year.
          </p>
          <p>
            Not included: your domain, Apple's developer account ($99 a year) and Google's one-time developer fee. You pay those companies directly.
          </p>
          <p>
            If your website isn't ready for your review within 7 days of getting everything we need, you can take back 100% of what you paid. On Pro, this covers the website, not the app or video ads. See the{' '}
            <Link to="/agreement" className="text-[#0B6BCB] font-semibold underline hover:text-[#0957a5]">
              agreement
            </Link>{' '}
            for details.
          </p>
        </div>
      </div>
    </section>
  )
}
