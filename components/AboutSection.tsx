'use client'

import {
  Building2,
  KeyRound,
  BrushCleaning,
  Sofa,
} from 'lucide-react'

const pillars = [
  {
    icon: Building2,
    title: 'Property Management',
    desc: 'Complete management for apartments and short-term rentals, from bookings to daily operations.',
  },
  {
    icon: KeyRound,
    title: 'Guest Experience',
    desc: 'Fast guest communication, seamless check-ins, and five-star hospitality.',
  },
  {
    icon: BrushCleaning,
    title: 'Operations',
    desc: 'Housekeeping, maintenance, inspections, and property coordination handled for you.',
  },
  {
    icon: Sofa,
    title: 'Property Setup',
    desc: 'Furniture, linens, amenities, and hospitality sourcing to prepare every stay.',
  },
]

const clients = [
  'Apartment Owners',
  'Airbnb Hosts',
  'Property Investors',
  'Vacation Rentals',
  'Serviced Apartments',
  'Short-Term Rentals',
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Marquee */}
        <div className="overflow-hidden mb-20 border-y border-black/[0.06] py-5">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="text-[13px] font-medium text-black/25 tracking-wide"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-black/35 mb-3">
              About BreadNb
            </p>

            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold tracking-[-0.03em] leading-[1.1] text-black mb-6">
              Hospitality,
              <br />
              <span
                className="italic font-light"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                }}
              >
                professionally managed.
              </span>
            </h2>

            <p className="text-[16px] text-black/50 leading-[1.7] mb-4">
              BreadNb is a Cebu-based apartment and Airbnb management company
              helping owners maximize revenue while delivering exceptional guest
              experiences.
            </p>

            <p className="text-[16px] text-black/50 leading-[1.7] mb-8">
              From guest communication and housekeeping to maintenance, property
              setup, and hospitality sourcing, we manage everything needed to
              keep your property performing at its best.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-black border border-black/15 px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all duration-200 active:scale-95"
            >
              Manage My Property
            </a>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#f5f5f7] rounded-[18px] p-6 hover:bg-[#ededf1] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl border border-black/10 flex items-center justify-center mb-4">
                  <Icon
                    size={22}
                    className="text-black"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mb-2">
                  {title}
                </h3>

                <p className="text-[14px] leading-[1.7] text-black/50">
                  {desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}