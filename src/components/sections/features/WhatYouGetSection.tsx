import { Check } from 'lucide-react'

export default function WhatYouGetSection() {
  return (
    <section id="what-you-get" data-section="what-you-get" className="py-24 px-4 md:px-8 bg-[#F5FAFE] scroll-mt-28">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#0C2233] text-center tracking-tight mb-16 scroll-mt-28">
          What you get
        </h2>

        {/* Stacking Cards Container */}
        <div className="flex flex-col gap-12 w-full">
          {/* Card 1: Website */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center sticky top-24">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233]">
                Website
              </h3>
              <p className="text-base text-slate-600 font-medium">
                Customers find you and book you.
              </p>
              <ul className="space-y-3 mt-4 text-base text-[#0C2233] font-medium">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Online booking</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Click-to-call and map</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Contact form to your inbox</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Basic search setup</span>
                </li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200/80">
              <img
                src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797888902342-8guwevoi.jpg"
                alt="Website sample preview"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Card 2: App */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center sticky top-28">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233]">
                App
              </h3>
              <p className="text-base text-slate-600 font-medium">
                Your business on their home screen.
              </p>
              <ul className="space-y-3 mt-4 text-base text-[#0C2233] font-medium">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Book from your phone</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Reminders</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>One tap to call</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>iPhone and Android</span>
                </li>
              </ul>
            </div>
            {/* 3 Mobile Phone Mockups */}
            <div className="flex items-center justify-center gap-2 sm:gap-4 overflow-hidden py-4">
              <img
                src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886340710-lhrl8gap.jpg"
                alt="App screen left"
                className="w-1/3 max-w-[150px] rounded-2xl shadow-md border border-slate-200"
              />
              <div className="w-1/3 max-w-[170px] rounded-2xl overflow-hidden shadow-xl border-2 border-[#0C2233] bg-black">
                <video
                  src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789823-0gub9tbi.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
              <img
                src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797886340711-abwu99ln.jpg"
                alt="App screen right"
                className="w-1/3 max-w-[150px] rounded-2xl shadow-md border border-slate-200"
              />
            </div>
          </div>

          {/* Card 3: Video ads */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center sticky top-32">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0C2233]">
                Video ads
              </h3>
              <p className="text-base text-slate-600 font-medium">
                Short ads made for the way people scroll.
              </p>
              <ul className="space-y-3 mt-4 text-base text-[#0C2233] font-medium">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Captions</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Original music</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Tall and square sizes</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#0B6BCB] shrink-0" />
                  <span>Edited by a person</span>
                </li>
              </ul>
            </div>
            {/* Phone video frame with NO extra badge */}
            <div className="flex justify-center items-center py-4">
              <div className="w-full max-w-[260px] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#0C2233] bg-black">
                <video
                  src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789824-uxwf06ti.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
