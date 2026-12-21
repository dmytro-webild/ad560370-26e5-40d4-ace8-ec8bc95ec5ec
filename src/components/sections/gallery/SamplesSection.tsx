import { useState } from 'react'
import { X, ExternalLink } from 'lucide-react'

export default function SamplesSection() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null)

  const samples = [
    {
      id: 1,
      badge: 'Sample design. Not a real client.',
      title: 'Sunny Slope, a landscaper',
      src: 'https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644069-gfy43p9k.jpg',
    },
    {
      id: 2,
      badge: 'Sample design. Not a real client.',
      title: 'Linden Row, a boutique',
      src: 'https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886644070-7nspf7e4.jpg',
    },
  ]

  return (
    <section id="samples" data-section="samples-gallery" className="py-24 px-4 md:px-8 bg-[#F5FAFE] scroll-mt-28">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] text-center tracking-tight mb-3 scroll-mt-28">
          Samples
        </h2>
        <p className="text-base text-slate-600 font-medium mb-12 text-center">
          Click any project to view full screen. Sample design. Not a real client.
        </p>

        {/* Grid of Sample Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {samples.map((sample) => (
            <div
              key={sample.id}
              onClick={() => setSelectedImage({ src: sample.src, title: sample.title })}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 cursor-pointer hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={sample.src}
                  alt={sample.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="text-sm font-heading font-bold text-[#0B6BCB] tracking-wider uppercase">
                  {sample.badge}
                </span>
                <h3 className="font-heading font-extrabold text-xl text-[#0C2233] group-hover:text-[#0B6BCB] transition-colors flex items-center justify-between">
                  <span>{sample.title}</span>
                  <span className="text-sm font-semibold text-[#0B6BCB] flex items-center gap-1">
                    Click to view full screen <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 bg-white/20 text-white p-3 rounded-full hover:bg-white/40 transition-colors"
            aria-label="Close preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full max-h-[85vh] overflow-auto rounded-2xl shadow-2xl">
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>
          <p className="text-white font-heading font-bold text-lg mt-4 text-center">
            {selectedImage.title}
          </p>
        </div>
      )}
    </section>
  )
}
