import { Printer } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-6">
          <div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233] tracking-tight mb-2">
              Privacy policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              How Casey Consolidated Media, a trade name of CaseyConsolidated LLC, handles the information you share with us. Last updated December 21, 2026.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="bg-slate-100 text-[#0C2233] font-semibold text-xs px-4 py-2 rounded-full hover:bg-slate-200 transition-colors flex items-center gap-2 shrink-0"
          >
            <Printer className="w-4 h-4 text-[#0B6BCB]" /> Print Privacy Policy
          </button>
        </div>

        {/* Content sections */}
        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              What we collect
            </h2>
            <p>
              When you fill out a form, book a call, email, call or text us, we receive the details you choose to share: typically your name, business name, email, phone number, website address and a description of your project.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              How we use it
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To reply to your request and prepare your FREE mockup or a quote.</li>
              <li>To deliver and support any project you hire us for.</li>
              <li>To send occasional follow-ups about your request. You can opt out at any time.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              Texts and calls
            </h2>
            <p>
              If you give consent on our form, we may contact you by phone or text about your request. Message and data rates may apply. Reply STOP to any text to opt out, or tell us on a call. Consent is never a condition of any purchase. We do not share mobile numbers or text-messaging consent with third parties for their marketing.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              Sharing
            </h2>
            <p>
              We don't sell your information. We share it only with service providers that help us run the business, and only as needed to serve you, or when required by law. They include our website builder and host (Webild), which delivers contact form messages to our email; Google, for email and for booking calls on Google Calendar; and Stripe, for payments. Card and bank details go to Stripe. We do not receive or store them.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              Client website & app content
            </h2>
            <p>
              Logos, photos and text you send for your website, app or video ads are used only for your project. You confirm you have the rights to anything you provide.
            </p>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#0C2233] mb-2">
              Contact
            </h2>
            <p>
              CaseyConsolidated LLC, doing business as Casey Consolidated Media.
              <br />
              Email: caseyconsolidated@gmail.com
              <br />
              Phone: (720) 772-7517
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
