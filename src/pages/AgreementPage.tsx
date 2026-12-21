import { Printer } from 'lucide-react'

export default function AgreementPage() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-6">
          <div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233] tracking-tight mb-2">
              Website Design and Development Agreement
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Version 3.5, effective December 21, 2026. This agreement covers the Launch ($1,999) and Pro ($3,499) packages from Casey Consolidated Media. Please read it before you pay.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="bg-slate-100 text-[#0C2233] font-semibold text-xs px-4 py-2 rounded-full hover:bg-slate-200 transition-colors flex items-center gap-2 shrink-0"
          >
            <Printer className="w-4 h-4 text-[#0B6BCB]" /> Print Agreement
          </button>
        </div>

        {/* The short version */}
        <div className="bg-[#DFF0FD]/60 border border-[#0B6BCB]/30 rounded-2xl p-6 text-sm text-[#0C2233] space-y-3 font-medium">
          <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
            The short version
          </h2>
          <p>• You see a FREE mockup before you pay anything.</p>
          <p>• You pay once, or over 12 months: Launch $1,999 or $199 a month ($2,388 total), Pro $3,499 or $349 a month ($4,188 total).</p>
          <p>• Your website is ready for your review within 7 days of getting everything we need from you. If we are late, you can take 100% of your money back.</p>
          <p>• You own the website. Hosting is included for the first year.</p>
          <p>• Once the project is approved, payments are final. If you bought by phone, you have 3 business days to cancel for a full refund.</p>
          <p className="text-xs text-slate-500 pt-2 italic">This summary is for convenience. The full terms below control.</p>
        </div>

        {/* Section 1: Parties and Acceptance */}
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-extrabold text-2xl text-[#0C2233]">
            1. Parties and Acceptance
          </h2>
          <p>
            1.1 Parties. This Website Design and Development Agreement (the "Agreement") is between CaseyConsolidated LLC, a Colorado limited liability company doing business under its registered trade name Casey Consolidated Media Agency, Denver, Colorado ("Provider," "we," "us"), and the business that buys a website package ("Client," "you"). Each is a "party."
          </p>
          <p>
            1.2 Business purpose. Client confirms that it is buying the Services for its business, not for personal, family or household use, and that the person accepting this Agreement is authorized to bind Client.
          </p>
          <p>
            1.3 How this Agreement is accepted. Client accepts this Agreement by any of: (a) checking the box agreeing to it at Stripe checkout and paying; (b) signing it electronically or on paper; or (c) approving it in writing, including by email.
          </p>
        </div>

        {/* Section 2: The Project */}
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-extrabold text-2xl text-[#0C2233]">
            2. The Project
          </h2>
          <p>
            2.1 Services. Provider will design, build and launch a website for Client, together with the app and video ads included in Client's package.
          </p>
          <p>
            2.2 FREE mockups. Before Client buys anything, Provider may make a FREE mockup: a preview of how Client's website or app could look with Client's business details. A mockup costs nothing, requires no payment information and creates no obligation for either party.
          </p>
        </div>

        {/* Section 3: Timeline & 7-Day Guarantee */}
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-extrabold text-2xl text-[#0C2233]">
            3. Timeline and 7-Day Guarantee
          </h2>
          <p>
            For the Launch and Pro packages, Provider will deliver the completed Website for Client's final review within seven (7) calendar days after receiving all required content (logo, text, photos, access). If Provider misses this deadline, Client may receive a 100% full refund upon request.
          </p>
        </div>

        {/* Section 4: Rights & Hosting */}
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-heading font-extrabold text-2xl text-[#0C2233]">
            4. Ownership and Hosting
          </h2>
          <p>
            Client owns 100% of the website design and custom code upon payment. Hosting and SSL certificate are included for the first full year at no additional charge.
          </p>
        </div>
      </div>
    </div>
  )
}
