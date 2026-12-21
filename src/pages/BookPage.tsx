import { Phone, MessageSquare, Mail, Calendar } from 'lucide-react'

export default function BookPage() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-5xl mx-auto flex flex-col items-center text-center">
      <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] tracking-tight mb-4">
        Book your free call.
      </h1>
      <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl mb-12">
        Pick a time on Google Calendar that works for you. No pressure, no credit card required.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl mb-16 text-left">
        {/* 15-Minute Call */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#DFF0FD] text-[#0B6BCB] flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
              15-Minute Call
            </h2>
            <p className="text-sm text-slate-600 font-medium leading-relaxed mb-8">
              Tell us about your business and ask anything.
            </p>
          </div>
          <a
            href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1GVFQunBFAGTVcxNkEb4wsGpI2Sg1wXDKqw9btuqHytJmXCBzP3NN1GCSktfsWqE4RkpUOdzX0"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#0B6BCB] text-white font-semibold text-base py-3.5 rounded-full text-center hover:bg-[#0957a5] transition-colors shadow-md block"
          >
            Schedule 15-Min Call
          </a>
        </div>

        {/* 30-Minute Call */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#1E7F3E] flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6" />
            </div>
            <h2 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
              30-Minute Call
            </h2>
            <p className="text-sm text-slate-600 font-medium leading-relaxed mb-8">
              More time to go through your site, app or ads.
            </p>
          </div>
          <a
            href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0jIHXg7E5PbTuYBSIx_v-favqgu3ByhTjF3moehSgHAbjG4MtcK1fedvmuMfFBhuaXnI7ARrfs"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#1E7F3E] text-white font-semibold text-base py-3.5 rounded-full text-center hover:bg-[#186832] transition-colors shadow-md block"
          >
            Schedule 30-Min Call
          </a>
        </div>
      </div>

      {/* Direct Contact Links */}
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
