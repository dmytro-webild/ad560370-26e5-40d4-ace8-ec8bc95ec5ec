import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useSiteForm } from '../components/kit/submitForm'

export default function FeedbackPage() {
  const form = useSiteForm()
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const target = e.currentTarget
    const errors: Record<string, string> = {}
    const name = (target.elements.namedItem('name') as HTMLInputElement)?.value?.trim()
    const email = (target.elements.namedItem('email') as HTMLInputElement)?.value?.trim()
    const feedback = (target.elements.namedItem('feedback') as HTMLTextAreaElement)?.value?.trim()

    if (!name) errors.name = 'Please enter your name'
    if (!email) errors.email = 'Please enter your email address'
    if (!feedback) errors.feedback = 'Please enter your feedback or revision details'

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setFieldErrors({})
    form.onSubmit(e)
  }

  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233] text-center tracking-tight mb-2">
          Project Feedback
        </h1>
        <p className="text-base text-slate-600 font-medium text-center mb-8">
          Send your thoughts or revision details directly to Zach.
        </p>

        {form.sent ? (
          <div className="bg-emerald-50 border border-emerald-200 text-[#1E7F3E] p-6 rounded-2xl text-center font-medium">
            Thank you! Your feedback has been sent directly to Zach.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
            {form.honeypot}
            <div>
              <label htmlFor="fb-name" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                YOUR NAME *
              </label>
              <input
                id="fb-name"
                type="text"
                name="name"
                required
                placeholder="Your full name"
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] min-h-[44px]"
              />
              {fieldErrors.name && (
                <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="fb-email" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                EMAIL *
              </label>
              <input
                id="fb-email"
                type="email"
                name="email"
                required
                placeholder=""
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] min-h-[44px]"
              />
              {fieldErrors.email && (
                <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="fb-phone" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                PHONE (OPTIONAL)
              </label>
              <input
                id="fb-phone"
                type="tel"
                name="phone"
                placeholder=""
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] min-h-[44px]"
              />
            </div>
            <div>
              <label htmlFor="fb-feedback" className="block text-sm font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                FEEDBACK / REVISION DETAILS *
              </label>
              <textarea
                id="fb-feedback"
                name="feedback"
                required
                rows={5}
                placeholder="Your notes or requested changes..."
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB] min-h-[44px]"
              />
              {fieldErrors.feedback && (
                <p className="text-red-600 text-sm font-medium mt-1">{fieldErrors.feedback}</p>
              )}
            </div>

            {/* SMS consent checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                name="smsConsent"
                id="fb-smsConsent"
                className="mt-1 w-4 h-4 text-[#0B6BCB] rounded border-slate-300 focus:ring-[#0B6BCB] shrink-0 min-h-[20px] min-w-[20px]"
              />
              <label htmlFor="fb-smsConsent" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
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
              className="w-full bg-[#0B6BCB] text-white font-semibold text-base py-3.5 rounded-full hover:bg-[#0957a5] transition-colors shadow-md disabled:opacity-50 min-h-[44px] flex items-center justify-center"
            >
              {form.sending ? 'Sending...' : 'Send Feedback'}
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
  )
}
