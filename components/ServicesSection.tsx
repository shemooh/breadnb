const services = [
  {
    icon: '🛎️',
    title: 'Guest Services',
    description:
      'Delivering exceptional guest experiences from reservation to departure.',
    features: [
      '24/7 Guest Communication',
      'Check-in Coordination',
      'Review Management',
    ],
  },
  {
    icon: '📈',
    title: 'Revenue Management',
    description:
      'Optimizing occupancy and pricing across leading booking platforms.',
    features: [
      'Dynamic Pricing',
      'Airbnb',
      'Booking.com',
    ],
  },
  {
    icon: '🏢',
    title: 'Property Operations',
    description:
      'Managing housekeeping, maintenance, and daily operations with precision.',
    features: [
      'Housekeeping',
      'Maintenance',
      'Property Inspections',
    ],
  },
  {
    icon: '🛋️',
    title: 'Property Readiness',
    description:
      'Preparing every property with premium furnishings and hospitality essentials.',
    features: [
      'Furniture',
      'Premium Linens',
      'Guest Amenities',
    ],
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-black py-28 px-6 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/35">
            Our Services
          </p>

          <h2 className="text-[clamp(34px,4.5vw,54px)] font-semibold tracking-[-0.04em] leading-[1.05]">
            Hospitality,
            <br />
            <span
              className="font-light italic"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              expertly managed.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-[16px] leading-[1.8] text-white/55">
            From reservations and guest services to operations and property
            readiness, every detail is managed with professional hospitality
            standards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-[22px] border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
            >
              <div className="mb-5 text-3xl">{service.icon}</div>

              <h3 className="mb-3 text-[17px] font-semibold tracking-[-0.02em]">
                {service.title}
              </h3>

              <p className="mb-6 text-[14px] leading-[1.7] text-white/50">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-[13px] text-white/60"
                  >
                    <span className="h-1 w-1 rounded-full bg-white/35" />
                    {feature}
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