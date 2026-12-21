import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSiteForm } from '../../kit/submitForm'

export default function LetsBuildYoursSection() {
  const form = useSiteForm()
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const target = e.currentTarget
    const errors: Record<string, string> = {}
    const name = (target.elements.namedItem('name') as HTMLInputElement)?.value?.trim()
    const businessName = (target.elements.namedItem('businessName') as HTMLInputElement)?.value?.trim()
    const email = (target.elements.namedItem('email') as HTMLInputElement)?.value?.trim()

    if (!name) errors.name = 'Please enter your name'
    if (!businessName) errors.businessName = 'Please enter your business name'
    if (!email) errors.email = 'Please enter your email address'

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setFieldErrors({})
    form.onSubmit(e)
  }

  return (
    <section
      id="contact"
      data-section="lets-build-yours"
      className="relative py-24 px-4 md:px-8 bg-cover bg-center bg-no-repeat overflow-hidden scroll-mt-28"
      style={{
        backgroundImage: `url('https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644067-60xcvc5i.jpg')`,
      }}
    >
      {/* Light Backdrop Overlay for Readability */}
      <div className="absolute inset-0 bg-[#F5FAFE]/80 backdrop-blur-sm z-0" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] text-center tracking-tight mb-3 scroll-mt-28">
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
              className="inline-flex items-center gap-2 text-[#0B6BCB] font-heading font-bold text-sm hover:underline min-h-[44px]"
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
              className="inline-flex items-center gap-2 text-[#0B6BCB] font-heading font-bold text-sm hover:underline min-h-[44px]"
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
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              {form.honeypot}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="form-name" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    NAME *
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                  />
                  {fieldErrors.name && (
                    <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="form-businessName" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    BUSINESS NAME *
                  </label>
                  <input
                    id="form-businessName"
                    type="text"
                    name="businessName"
                    required
                    placeholder="Your company name"
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                  />
                  {fieldErrors.businessName && (
                    <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.businessName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="form-email" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    EMAIL *
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    name="email"
                    required
                    placeholder=""
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                  />
                  {fieldErrors.email && (
                    <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="form-phone" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                    PHONE (OPTIONAL)
                  </label>
                  <input
                    id="form-phone"
                    type="tel"
                    name="phone"
                    placeholder=""
                    className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="form-website" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  CURRENT WEBSITE (OPTIONAL)
                </label>
                <input
                  id="form-website"
                  type="text"
                  name="currentWebsite"
                  placeholder="https://yourwebsite.com"
                  className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  WHAT YOU NEED
                </label>
                <div className="flex flex-wrap gap-4 pt-1">
                  {['Launch', 'Pro', 'Not sure'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer font-medium text-sm text-[#0C2233] min-h-[44px]">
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
                <label htmlFor="form-message" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us a little bit about what you're looking for..."
                  className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] transition-colors min-h-[44px]"
                />
              </div>

              {/* SMS consent checkbox: separate box, never ticked in advance, optional */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  name="smsConsent"
                  id="smsConsent"
                  className="mt-1 w-4 h-4 text-[#0B6BCB] rounded border-slate-300 focus:ring-[#0B6BCB] shrink-0 min-h-[20px] min-w-[20px]"
                />
                <label htmlFor="smsConsent" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
                  Yes, text me about my request and about Casey Consolidated Media Agency's services at the number I gave. Message frequency varies. Message and data rates may apply. Reply STOP to end or HELP for help. Agreeing is not required to buy anything.
                </label>
              </div>

              {form.failed && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm text-center font-medium">
                  Sending failed. Please try again or call or text us at (720) 772-7517.
                </div>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="w-full bg-[#0B6BCB] text-white font-semibold text-base py-4 rounded-full hover:bg-[#0957a5] transition-colors shadow-md mt-2 disabled:opacity-50 min-h-[44px] flex items-center justify-center"
              >
                {form.sending ? 'Sending...' : 'Get my free mockup'}
              </button>

              <div className="text-center text-sm text-slate-600 mt-1">
                By sending this, you agree that we may contact you about your request. See our{' '}
                <Link to="/privacy" className="text-[#0B6BCB] underline font-semibold">
                  privacy policy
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
