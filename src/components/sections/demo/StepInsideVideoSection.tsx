import { useRef, useEffect } from 'react'

export default function StepInsideVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !videoRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight
      if (totalScrollable <= 0) return

      // Progress 0 to 1 as container scrolls through viewport
      const currentProgress = Math.max(0, Math.min(1, -rect.top / totalScrollable))

      if (videoRef.current.duration) {
        videoRef.current.currentTime = videoRef.current.duration * currentProgress
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={containerRef}
      id="step-inside"
      data-section="step-inside-video"
      className="relative h-[160vh] md:h-[250vh] bg-[#0C2233]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between items-center py-8">
        {/* Headline pinned at top of sticky container */}
        <h2 className="relative z-10 font-heading font-extrabold text-2xl sm:text-4xl text-white text-center tracking-tight px-4 bg-[#0C2233]/40 backdrop-blur-md py-2 px-6 rounded-full border border-white/10 mt-16">
          Step inside your new website
        </h2>

        {/* Video container */}
        <div className="absolute inset-0 w-full h-full flex items-center justify-center p-2 md:p-6">
          <video
            ref={videoRef}
            src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789822-7327fb2c.mp4"
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            className="w-full h-full object-contain md:object-cover max-w-7xl rounded-2xl md:rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
