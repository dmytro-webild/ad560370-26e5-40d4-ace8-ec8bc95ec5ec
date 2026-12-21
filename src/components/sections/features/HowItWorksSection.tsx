import { useRef, useState, useEffect } from 'react'

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight
      if (totalScrollable <= 0) return
      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable))
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate sun position and sky gradient
  const sunX = scrollProgress * 80 + 10 // 10% to 90%
  const sunY = Math.sin(scrollProgress * Math.PI) * 40 // Arc height

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      data-section="how-it-works-sky"
      className="relative h-[220vh] transition-colors duration-300 scroll-mt-28"
      style={{
        background: `linear-gradient(to bottom, 
          ${scrollProgress < 0.5 ? '#5ca2ec' : '#d9776f'} 0%, 
          ${scrollProgress < 0.5 ? '#8ec4f8' : '#f5a278'} 60%, 
          #F5FAFE 100%)`
      }}
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-24 pb-12 px-4 md:px-8 overflow-hidden">
        {/* Sun Element moving in sky */}
        <div
          className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-yellow-300 via-amber-200 to-white blur-[2px] shadow-[0_0_80px_rgba(255,225,120,0.8)] transition-transform duration-75 pointer-events-none z-0"
          style={{
            left: `${sunX}%`,
            bottom: `${30 + sunY}%`,
          }}
        />

        {/* Section Headline (Always fully below floating menu) */}
        <div className="relative z-10 text-center max-w-4xl mx-auto mt-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white drop-shadow-md tracking-tight scroll-mt-28">
            Your website, ready for your review in 7 days.
          </h2>
        </div>

        {/* Sideways Cards Horizontal Container */}
        <div className="relative z-10 w-full max-w-5xl mx-auto my-auto overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-100 ease-out"
            style={{
              transform: `translateX(-${scrollProgress * 65}%)`,
            }}
          >
            {/* Card 1 */}
            <div className="w-[85vw] max-w-md shrink-0 bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 flex flex-col justify-between min-h-[260px]">
              <div>
                <span className="inline-block bg-[#DFF0FD] text-[#0B6BCB] font-heading font-bold text-sm uppercase px-3 py-1 rounded-full mb-4">
                  Day 1
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
                  Kickoff
                </h3>
                <p className="text-slate-600 font-medium text-base leading-relaxed">
                  You send your logo, photos and details.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-[85vw] max-w-md shrink-0 bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 flex flex-col justify-between min-h-[260px]">
              <div>
                <span className="inline-block bg-amber-100 text-amber-800 font-heading font-bold text-sm uppercase px-3 py-1 rounded-full mb-4">
                  Days 2 to 5
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
                  We design and build
                </h3>
                <p className="text-slate-600 font-medium text-base leading-relaxed">
                  You see it as it grows.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-[85vw] max-w-md shrink-0 bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 flex flex-col justify-between min-h-[260px]">
              <div>
                <span className="inline-block bg-emerald-100 text-[#1E7F3E] font-heading font-bold text-sm uppercase px-3 py-1 rounded-full mb-4">
                  Days 6 and 7
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-[#0C2233] mb-3">
                  Test and review
                </h3>
                <p className="text-slate-600 font-medium text-base leading-relaxed">
                  We test on phones and computers, then you review it. It goes live after you approve.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footnote Banner */}
        <div className="relative z-10 w-full max-w-3xl mx-auto text-center mb-4">
          <div className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-200/80 shadow-md text-sm text-slate-700 font-medium leading-relaxed">
            The 7 days start when we have your payment, signed agreement and content, and pause while we wait on you. App store review and domain changes are not counted.
          </div>
        </div>
      </div>
    </section>
  )
}
