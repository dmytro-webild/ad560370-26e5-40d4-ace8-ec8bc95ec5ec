import LegalDocRenderer from '../components/LegalDocRenderer'
import { privacyText } from '../data/privacy'

export default function PrivacyPage() {
  return (
    <div className="w-full min-h-screen bg-white text-[#0C2233] pt-32 pb-24 px-4 sm:px-6 font-sans">
      <div className="max-w-[760px] mx-auto">
        <LegalDocRenderer content={privacyText} />
      </div>
    </div>
  )
}
