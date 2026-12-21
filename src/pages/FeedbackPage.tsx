import { useSiteForm } from '../components/kit/submitForm'

export default function FeedbackPage() {
  const form = useSiteForm()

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
          <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
            {form.honeypot}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                YOUR NAME *
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB]"
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                EMAIL *
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB]"
              />
            </div>
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-[#0C2233] mb-2">
                FEEDBACK / REVISION DETAILS *
              </label>
              <textarea
                name="feedback"
                required
                rows={5}
                className="w-full bg-[#F5FAFE] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0C2233] focus:outline-none focus:border-[#0B6BCB]"
              />
            </div>

            {form.failed && (
              <div className="text-red-600 text-xs text-center font-medium">
                Failed to send feedback. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={form.sending}
              className="w-full bg-[#0B6BCB] text-white font-semibold text-base py-3.5 rounded-full hover:bg-[#0957a5] transition-colors shadow-md disabled:opacity-50"
            >
              {form.sending ? 'Sending...' : 'Send Feedback'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
