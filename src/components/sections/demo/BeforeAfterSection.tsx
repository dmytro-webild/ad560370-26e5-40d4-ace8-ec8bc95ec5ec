import { useState, useRef, useCallback } from 'react'

export default function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50)
  const isDragging = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percent)
  }, [])

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging.current) return
      handleMove(e.touches[0].clientX)
    },
    [handleMove]
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging.current) return
      handleMove(e.clientX)
    },
    [handleMove]
  )

  return (
    <section id="before-after" data-section="before-after-slider" className="py-24 px-4 md:px-8 bg-white scroll-mt-28">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Section Heading */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] tracking-tight mb-4 scroll-mt-28">
          Same shop. New website.
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 font-medium mb-10">
          Sample design. Not a real client.
        </p>

        {/* Drag Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={() => (isDragging.current = true)}
          onMouseUp={() => (isDragging.current = false)}
          onMouseLeave={() => (isDragging.current = false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => (isDragging.current = true)}
          onTouchEnd={() => (isDragging.current = false)}
          onTouchMove={handleTouchMove}
          className="relative w-full max-w-4xl aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 cursor-ew-resize select-none"
        >
          {/* AFTER Image (Full Layer Behind) */}
          <img
            src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644070-7nspf7e4.jpg"
            alt="New website redesign (After)"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-6 right-6 z-10 bg-[#0C2233]/80 backdrop-blur-md text-white font-heading font-bold text-sm uppercase tracking-wider px-4 py-1.5 rounded-full shadow">
            AFTER
          </div>

          {/* BEFORE Image (Clipped Layer On Top) */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0 z-20"
          >
            <img
              src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644071-doop78sg.jpg"
              alt="Old shop website (Before)"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 z-10 bg-[#0C2233]/80 backdrop-blur-md text-white font-heading font-bold text-sm uppercase tracking-wider px-4 py-1.5 rounded-full shadow">
              BEFORE
            </div>
          </div>

          {/* Drag Handle Bar Line & Thumb */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="absolute top-0 bottom-0 z-30 transform -translate-x-1/2 flex items-center justify-center pointer-events-none"
          >
            <div className="w-0.5 h-full bg-white shadow" />
            <div className="absolute w-10 h-10 rounded-full bg-white text-[#0C2233] shadow-xl border border-slate-200 flex items-center justify-center gap-1 font-bold text-sm">
              ‹ ›
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
