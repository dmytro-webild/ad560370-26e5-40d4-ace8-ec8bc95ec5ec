import { Phone, MessageSquare, Mail, Calendar } from 'lucide-react'

export default function Book30Page() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto flex flex-col items-center text-center">
      <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] tracking-tight mb-4">
        Book your 30-minute strategy call.
      </h1>
      <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl mb-12">
        More time to dive into your custom website, mobile app features, and video advertisement campaign.
      </p>

      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 w-full max-w-xl text-left mb-16">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#1E7F3E] flex items-center justify-center mb-6">
          <Calendar className="w-6 h-6" />
        </div>
        <h2 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
          30-Minute Strategy Call with Zach
        </h2>
        <p className="text-sm text-slate-600 font-medium leading-relaxed mb-8">
          Select an available slot on Google Calendar. No obligation, no credit card required.
        </p>
        <a
          href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0jIHXg7E5PbTuYBSIx_v-favqgu3ByhTjF3moehSgHAbjG4MtcK1fedvmuMfFBhuaXnI7ARrfs"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#1E7F3E] text-white font-semibold text-base py-4 rounded-full text-center hover:bg-[#186832] transition-colors shadow-md block"
        >
          Schedule 30-Min Strategy Session
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#0C2233]">
        <a href="tel:720-772-7517" className="flex items-center gap-2 hover:text-[#0B6BCB]">
          <Phone className="w-4 h-4 text-[#0B6BCB]" /> Call (720) 772-7517
        </a>
        <a href="sms:720-503-2408" className="flex items-center gap-2 hover:text-[#0B6BCB]">
          <MessageSquare className="w-4 h-4 text-[#0B6BCB]" /> Text (720) 503-2408
        </a>
        <a href="mailto:zachcasey@caseyconsolidatedmedia.com" className="flex items-center gap-2 hover:text-[#0B6BCB]">
          <Mail className="w-4 h-4 text-[#0B6BCB]" /> Email Zach
        </a>
      </div>
    </div>
  )
}
