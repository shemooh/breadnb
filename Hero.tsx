'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: string
  label: string
}

const floatingCards = [
  {
    label: 'Guest Experience',
    sub: '24/7 Guest Support',
    cls: 'top-[20%] left-[4%]',
    delay: '0s',
  },
  {
    label: 'Listing Management',
    sub: 'Airbnb • Booking.com',
    cls: 'top-[28%] right-[4%]',
    delay: '0.5s',
  },
  {
    label: 'Property Setup',
    sub: 'Furniture • Amenities',
    cls: 'bottom-[28%] left-[4%]',
    delay: '1s',
  },
  {
    label: 'Housekeeping',
    sub: 'Cleaning • Maintenance',
    cls: 'bottom-[20%] right-[5%]',
    delay: '0.8s',
  },
]

const stayTypes = [
  'apartment',
  'Airbnb',
  'serviced apartment',
  'vacation rental',
]

export default function Hero({ stats }: { stats: Stat[] }) {
  const heroRef = useRef<HTMLElement>(null)

  const [currentStayIndex, setCurrentStayIndex] = useState(0)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.fade-up')

    els?.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('opacity-100', 'translate-y-0')
      }, i * 120)
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true)

      setTimeout(() => {
        setCurrentStayIndex(prev => (prev + 1) % stayTypes.length)
        setIsFading(false)
      }, 250)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  const currentStayLabel = stayTypes[currentStayIndex]

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-16 text-center"
    >
      {/* Background Grid */}

      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#000 1px,transparent 1px),linear-gradient(90deg,#000 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating Cards */}

      {floatingCards.map(card => (
        <div
          key={card.label}
          className={`hidden lg:flex absolute items-center bg-black text-white rounded-xl px-4 py-3 shadow-xl ${card.cls}`}
          style={{
            animation: `floatCard 6s ${card.delay} ease-in-out infinite`,
          }}
        >
          <div className="text-left">
            <p className="text-[11px] font-semibold">{card.label}</p>

            <p className="text-[10px] text-white/60 mt-1">
              {card.sub}
            </p>
          </div>
        </div>
      ))}

      {/* Eyebrow */}

      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 inline-flex items-center gap-3 mb-6">
        <span className="w-6 h-px bg-black/20" />

        <span className="uppercase tracking-[0.12em] text-[12px] font-semibold text-black/40">
          Cebu Apartment & Airbnb Management
        </span>

        <span className="w-6 h-px bg-black/20" />
      </div>

      {/* Headline */}

      <h1 className="fade-up opacity-0 translate-y-6 transition-all duration-700 text-[clamp(52px,8vw,92px)] font-semibold tracking-[-0.05em] leading-[1.02] text-black mb-8">
        Every{' '}
        <span
          className={`italic font-light transition-opacity duration-300 ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
          }}
        >
          {currentStayLabel}
        </span>

        <br />

        Managed
      </h1>

      {/* Subtitle */}

      <p className="fade-up opacity-0 translate-y-6 transition-all duration-700 max-w-2xl text-[clamp(17px,2vw,21px)] leading-[1.8] text-black/55 mb-12">
          Professional apartment and Airbnb management with property setup, hospitality sourcing, and seamless day-to-day operations.
      </p>

            {/* CTA Buttons */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 flex flex-wrap justify-center gap-4 mb-20">
        <a
          href="#services"
          className="bg-black text-white text-[15px] font-semibold px-8 py-3.5 rounded-full hover:bg-black/80 transition-all duration-200 active:scale-[0.98]"
        >
          Explore Services
        </a>

        <a
          href="#contact"
          className="bg-black/5 text-black text-[15px] font-semibold px-8 py-3.5 rounded-full hover:bg-black/10 transition-all duration-200 active:scale-[0.98]"
        >
          Manage My Property
        </a>
      </div>

      {/* Service Highlights */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 flex flex-wrap justify-center gap-3 max-w-4xl mb-16">
        {[
          'Airbnb Management',
          'Guest Communication',
          'Housekeeping',
          'Maintenance',
          'Listing Optimization',
          'Property Setup',
          'Furniture Sourcing',
          'Hospitality Supplies',
        ].map(item => (
          <span
            key={item}
            className="px-4 py-2 rounded-full border border-black/10 bg-black/[0.03] text-[13px] font-medium text-black/70"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Stats */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 flex flex-wrap justify-center gap-10 sm:gap-16 pb-16">
        {stats.map(stat => (
          <div
            key={stat.label}
            className="text-center"
          >
            <p className="text-[34px] font-semibold tracking-[-0.04em] text-black leading-none">
              {stat.value}
            </p>

            <p className="text-[11px] uppercase tracking-[0.12em] text-black/40 mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

            {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-pulse">
        <span className="text-[10px] uppercase tracking-[0.15em] text-black/50">
          Scroll
        </span>

        <div className="w-px h-10 bg-gradient-to-b from-black/40 to-transparent" />
      </div>
    </section>
  )
}