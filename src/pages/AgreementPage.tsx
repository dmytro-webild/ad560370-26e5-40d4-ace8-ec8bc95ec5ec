import LegalDocRenderer from '../components/LegalDocRenderer'
import { agPart1 } from '../data/ag-part-1'
import { agPart2 } from '../data/ag-part-2'
import { agPart3 } from '../data/ag-part-3'

export default function AgreementPage() {
  return (
    <div className="w-full min-h-screen bg-white text-[#0C2233] pt-32 pb-24 px-4 sm:px-6 font-sans">
      <div className="max-w-[760px] mx-auto">
        <LegalDocRenderer content={[agPart1, agPart2, agPart3]} />
      </div>
    </div>
  )
}
