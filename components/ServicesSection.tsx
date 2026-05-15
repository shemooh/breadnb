import type { Service } from '@/types/database'

interface Props { services: Service[] }

export default function ServicesSection({ services }: Props) {
  return (
    <section id="services" className="py-24 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">

        <div className="mb-14 max-w-xl">
          <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-white/35 mb-3">What We Offer</p>
          <h2 className="text-[clamp(32px,4.5vw,50px)] font-semibold tracking-[-0.035em] leading-[1.07] text-white">
            More than just{' '}
            <span className="italic font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              products.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(s => (
            <div
              key={s.id}
              className="group bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 rounded-[18px] p-7 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="text-3xl mb-4">{s.emoji}</div>
              <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-white mb-2">{s.name}</h3>
              <p className="text-[13px] text-white/45 leading-[1.6] mb-5">{s.description}</p>
              <ul className="flex flex-col gap-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-[12px] text-white/55">
                    <span className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
