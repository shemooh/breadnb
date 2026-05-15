'use client'
import { useEffect, useRef } from 'react'

interface Stat { value: string; label: string }

const floatingCards = [
  { emoji: '🛏️', label: 'Premium Linen',   sub: 'Cebu Textile Mills',   cls: 'top-[22%] left-[3%]',  delay: '0s' },
  { emoji: '🍽️', label: 'Fine Tableware',  sub: 'Cebu Pottery Studio',  cls: 'top-[28%] right-[4%]', delay: '0.6s' },
  { emoji: '🪴', label: 'Eco Amenities',   sub: 'Island Naturals Cebu', cls: 'bottom-[30%] left-[4%]',delay: '1.1s' },
  { emoji: '💡', label: 'Capiz Lighting',  sub: 'Cebu Capiz Crafts',    cls: 'bottom-[22%] right-[5%]',delay: '0.3s' },
]

export default function Hero({ stats }: { stats: Stat[] }) {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('.fade-up')
    els?.forEach((el, i) => {
      setTimeout(() => el.classList.add('opacity-100', 'translate-y-0'), i * 120)
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 pt-16"
    >
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#000 1px,transparent 1px),linear-gradient(90deg,#000 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating cards — desktop */}
      {floatingCards.map(card => (
        <div
          key={card.label}
          className={`hidden lg:flex absolute items-center gap-3 bg-white border border-black/10 rounded-2xl px-4 py-3 shadow-lg ${card.cls}`}
          style={{ animation: `floatCard 6s ${card.delay} ease-in-out infinite` }}
        >
          <div className="w-9 h-9 rounded-xl bg-black/[0.04] flex items-center justify-center text-xl">{card.emoji}</div>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-black leading-none">{card.label}</p>
            <p className="text-[11px] text-black/40 mt-0.5">{card.sub}</p>
          </div>
        </div>
      ))}

      {/* Eyebrow */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 inline-flex items-center gap-3 mb-6">
        <span className="block w-6 h-px bg-black/20" />
        <span className="text-[12px] font-semibold tracking-[0.12em] uppercase text-black/40">
          Cebu Hospitality Supply Co.
        </span>
        <span className="block w-6 h-px bg-black/20" />
      </div>

      {/* Headline */}
      <h1 className="fade-up opacity-0 translate-y-6 transition-all duration-700 text-[clamp(48px,8vw,88px)] font-semibold tracking-[-0.04em] leading-[1.03] text-black mb-6">
        Everything a{' '}
        <span className="italic font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          great hotel
        </span>
        <br />
        needs, delivered.
      </h1>

      {/* Sub */}
      <p className="fade-up opacity-0 translate-y-6 transition-all duration-700 text-[clamp(16px,2vw,20px)] text-black/50 max-w-[500px] leading-[1.6] mb-10">
        Premium tableware, linen, amenities and furniture — sourced locally in Cebu and delivered to your property.
      </p>

      {/* CTAs */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 flex gap-3 flex-wrap justify-center mb-20">
        <a
          href="#products"
          className="bg-black text-white text-[15px] font-semibold px-7 py-3.5 rounded-full hover:bg-black/80 active:scale-[0.97] transition-all duration-200"
        >
          Browse Products
        </a>
        <a
          href="#contact"
          className="bg-black/[0.05] text-black text-[15px] font-semibold px-7 py-3.5 rounded-full hover:bg-black/10 active:scale-[0.97] transition-all duration-200"
        >
          Get a Quote
        </a>
      </div>

      {/* Stats */}
      <div className="fade-up opacity-0 translate-y-6 transition-all duration-700 flex flex-wrap justify-center gap-8 sm:gap-16 pb-16">
        {stats.map(s => (
          <div key={s.label} className="text-center">
            <p className="text-[32px] font-semibold tracking-[-0.04em] text-black leading-none">{s.value}</p>
            <p className="text-[11px] tracking-[0.08em] uppercase text-black/40 mt-1.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] tracking-[0.1em] uppercase text-black/50">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-black/30 to-transparent" />
      </div>
    </section>
  )
}
