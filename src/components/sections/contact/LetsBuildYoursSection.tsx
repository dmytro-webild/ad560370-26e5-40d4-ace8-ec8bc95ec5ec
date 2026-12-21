import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSiteForm } from '../../kit/submitForm'

export default function LetsBuildYoursSection() {
  const form = useSiteForm()

  return (
    <section
      id="contact"
      data-section="lets-build-yours"
      className="relative py-24 px-4 md:px-8 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url('https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644067-60xcvc5i.jpg')`,
      }}
    >
      {/* Light Backdrop Overlay for Readability */}
      <div className="absolute inset-0 bg-[#F5FAFE]/80 backdrop-blur-sm z-0" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] text-center tracking-tight mb-3">
          Let's build yours.
        </h2>
        <p className="text-base sm:text-lg text-slate-700 font-medium mb-12 text-center max-w-2xl">
          Book a call with Zach or get a free custom mockup of your website.
        </p>

        {/* Two Call Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mb-12">
          {/* 15-minute call */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
                15-minute call
              </h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">
                Tell us about your business and ask anything.
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 text-[#0B6BCB] font-heading font-bold text-sm hover:underline"
            >
              Book 15-min call <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 30-minute call */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
                30-minute call
              </h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">
                More time to go through your site, app or ads.
              </p>
            </div>
            <Link
              to="/book30"
              className="inline-flex items-center gap-2 text-[#0B6BCB] font-heading font-bold text-sm hover:underline"
            >
              Book 30-min call <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Free Mockup Form Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-100 w-full max-w-3xl">
          <div className="text-center mb-8">
            <h3 className="font-heading font-extrabold text-3xl text-[#0C2233] mb-2">
              Get my free mockup
            </h3>
            <p className="text-sm text-slate-600 font-medium">
              No credit card needed. We'll build a live preview for your business first.
            </p>
          </div>

          {form.sent ? (
            <div className="bg-emerald-50 border border-emerald-200 text-[#1E7F3E] p-6 rounded-2xl text-center font-medium">
              Thank you! Your request has been received. We'll build your free preview right away!
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
              {form.honeypot}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    BUSINESS NAME *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    required
                    placeholder="Your company name"
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    EMAIL *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder=""
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    PHONE (OPTIONAL)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder=""
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  CURRENT WEBSITE (OPTIONAL)
                </label>
                <input
                  type="text"
                  name="currentWebsite"
                  placeholder="https://yourwebsite.com"
                  className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  WHAT YOU NEED
                </label>
                <div className="flex flex-wrap gap-4 pt-1">
                  {['Launch', 'Pro', 'Not sure'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer font-medium text-sm text-[#0C2233]">
                      <input
                        type="radio"
                        name="package"
                        value={option}
                        defaultChecked={option === 'Launch'}
                        className="w-4 h-4 text-[#0B6BCB] focus:ring-[#0B6BCB]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us a little bit about what you're looking for..."
                  className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="smsConsent"
                  id="smsConsent"
                  className="mt-1 w-4 h-4 text-[#0B6BCB] rounded focus:ring-[#0B6BCB]"
                />
                <label htmlFor="smsConsent" className="text-xs text-slate-600 leading-relaxed cursor-pointer">
                  You may text me about my request. Message and data rates may apply. Reply STOP to opt out. Consent is not needed to buy.
                </label>
              </div>

              {form.failed && (
                <div className="text-red-600 text-xs text-center font-medium">
                  Failed to send request. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="w-full bg-[#0B6BCB] text-white font-semibold text-base py-4 rounded-full hover:bg-[#0957a5] transition-colors shadow-md mt-2 disabled:opacity-50"
              >
                {form.sending ? 'Sending...' : 'Get my free mockup'}
              </button>

              <div className="text-center text-xs text-slate-500 mt-2">
                By submitting, you agree to our{' '}
                <Link to="/privacy" className="text-[#0B6BCB] underline">
                  Privacy Policy
                </Link>
                .
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
