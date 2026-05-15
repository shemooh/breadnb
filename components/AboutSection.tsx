'use client'

const pillars = [
  { emoji: '🏝️', title: 'Local Sourcing',      desc: 'Every supplier is Cebu-based. We know them personally and visit their facilities.' },
  { emoji: '⚡',  title: 'Same-Day Delivery',   desc: '98% of in-stock orders placed before noon arrive at your property the same day.' },
  { emoji: '🛡️', title: 'Quality Guarantee',   desc: 'Every product is sample-tested before it enters the catalog. No exceptions.' },
  { emoji: '🌱',  title: 'Sustainability',       desc: 'We prioritize eco-conscious Cebu suppliers and recyclable packaging throughout.' },
]

const clients = [
  'Waterfront Cebu City Hotel',
  'Radisson Blu Cebu',
  'Marco Polo Plaza',
  'Crimson Resort Mactan',
  'Plantation Bay Resort',
  'Bai Hotel Cebu',
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Marquee */}
        <div className="overflow-hidden mb-20 border-y border-black/[0.06] py-5">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} className="text-[13px] font-medium text-black/25 tracking-wide">{c}</span>
            ))}
          </div>
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-black/35 mb-3">About BreadNb</p>
            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold tracking-[-0.03em] leading-[1.1] text-black mb-6">
              {"Cebu's trusted"}
              <br />
              <span className="italic font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                supply partner.
              </span>
            </h2>
            <p className="text-[16px] text-black/50 leading-[1.7] mb-4">
              BreadNb was built for hotels, resorts and restaurants right here in the Visayas.
            </p>
            <p className="text-[16px] text-black/50 leading-[1.7] mb-8">
              We built a single platform for everything a property needs — sourced locally in Cebu, delivered fast, and backed by people who actually understand Philippine hospitality.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-black border border-black/15 px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all duration-200 active:scale-95"
            >
              Get in touch
            </a>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map(p => (
              <div key={p.title} className="bg-[#f5f5f7] rounded-[16px] p-6 hover:bg-[#ebebf0] transition-colors duration-200">
                <div className="text-2xl mb-3">{p.emoji}</div>
                <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-black mb-1.5">{p.title}</h3>
                <p className="text-[13px] text-black/45 leading-[1.6]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
