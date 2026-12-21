import HeroGrassSection from '../components/sections/hero/HeroGrassSection'
import StepInsideVideoSection from '../components/sections/demo/StepInsideVideoSection'
import WhatYouGetSection from '../components/sections/features/WhatYouGetSection'
import BeforeAfterSection from '../components/sections/demo/BeforeAfterSection'
import HowItWorksSection from '../components/sections/features/HowItWorksSection'
import SamplesSection from '../components/sections/gallery/SamplesSection'
import AboutZachSection from '../components/sections/about/AboutZachSection'
import FaqSection from '../components/sections/faq/FaqSection'
import LetsBuildYoursSection from '../components/sections/contact/LetsBuildYoursSection'

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <HeroGrassSection />
      <StepInsideVideoSection />
      <WhatYouGetSection />
      <BeforeAfterSection />
      <HowItWorksSection />
      <SamplesSection />
      <AboutZachSection />
      <FaqSection />
      <LetsBuildYoursSection />
    </div>
  )
}
