import { Link } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'

export default function AboutZachSection() {
  return (
    <section id="about" data-section="about-zach" className="py-24 px-4 md:px-8 bg-white scroll-mt-28">
      <div className="max-w-4xl mx-auto bg-[#F5FAFE] rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Zach Photo */}
        <div className="flex justify-center">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-2xl border-4 border-white shrink-0">
            <img
              src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789825-y7jumm0a.jpg"
              alt="Zach Casey"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Bio Text & Actions */}
        <div className="md:col-span-2 flex flex-col justify-center text-center md:text-left">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233] tracking-tight mb-2 scroll-mt-28">
            You work with Zach
          </h2>
          <div className="text-[#0B6BCB] font-heading font-bold text-sm uppercase tracking-wider mb-4">
            Zach Casey — Founder & CEO
          </div>
          <p className="text-base text-slate-700 font-medium leading-relaxed mb-6">
            Zach Casey is the founder and CEO of Casey Consolidated Media. He takes your call, reviews every project before launch and is the person you text afterwards.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link
              to="/book"
              className="bg-[#0B6BCB] text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#0957a5] transition-colors shadow-md min-h-[44px] flex items-center justify-center"
            >
              Book a call with Zach
            </Link>
            <a
              href="sms:720-503-2408"
              className="bg-white text-[#0C2233] font-semibold text-sm px-6 py-3 rounded-full hover:bg-slate-50 transition-colors shadow-sm border border-slate-200 flex items-center gap-2 min-h-[44px] justify-center"
            >
              <MessageSquare className="w-4 h-4 text-[#0B6BCB]" />
              Text Zach
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
